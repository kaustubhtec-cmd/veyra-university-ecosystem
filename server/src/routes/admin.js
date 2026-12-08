import express from 'express';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db, parseJSON } from '../db/database.js';
import { requireAuth, requireRole, logAudit } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = process.env.VERCEL ? '/tmp/veyra-uploads' : path.resolve(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadsDir),
  filename: (_, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${safe}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 15 * 1024 * 1024 } });

const router = express.Router();
router.use(requireAuth, requireRole('admin'));

// GET /api/admin/overview
router.get('/overview', (req, res) => {
  const stats = {
    totalUsers: db.prepare('SELECT COUNT(*) as c FROM users').get().c,
    pendingApprovals: db.prepare("SELECT COUNT(*) as c FROM users WHERE status = 'pending_approval'").get().c,
    totalStudents: db.prepare("SELECT COUNT(*) as c FROM users WHERE role = 'student'").get().c,
    totalFaculty: db.prepare('SELECT COUNT(*) as c FROM faculty_profiles').get().c,
    totalDepartments: db.prepare('SELECT COUNT(*) as c FROM departments').get().c,
    totalCompanies: db.prepare('SELECT COUNT(*) as c FROM companies').get().c,
    totalAdmissions: db.prepare('SELECT COUNT(*) as c FROM admission_applications').get().c,
    totalEnquiries: db.prepare('SELECT COUNT(*) as c FROM contact_enquiries').get().c
  };

  const pendingUsers = db.prepare(`
    SELECT u.id, u.email, u.full_name, u.phone, u.role, u.status, u.email_verified, u.created_at,
           sp.student_id, sp.course_name, fp.employee_id, fp.designation
    FROM users u
    LEFT JOIN student_profiles sp ON sp.user_id = u.id
    LEFT JOIN faculty_profiles fp ON fp.user_id = u.id
    WHERE u.status = 'pending_approval'
    ORDER BY u.created_at DESC
  `).all();

  const auditLogs = db.prepare('SELECT * FROM audit_logs ORDER BY id DESC LIMIT 25').all()
    .map((l) => ({ ...l, details: parseJSON(l.details, {}) }));

  return res.json({ stats, pendingUsers, auditLogs });
});

// GET /api/admin/users
router.get('/users', (req, res) => {
  const { role, status } = req.query;
  let sql = `
    SELECT u.id, u.email, u.full_name, u.phone, u.role, u.status, u.email_verified, u.created_at,
           sp.student_id, sp.department_id as student_dept_id, sp.semester,
           fp.employee_id, fp.designation, fp.department_id as faculty_dept_id
    FROM users u
    LEFT JOIN student_profiles sp ON sp.user_id = u.id
    LEFT JOIN faculty_profiles fp ON fp.user_id = u.id
    WHERE 1=1
  `;
  const params = [];
  if (role && role !== 'all') { sql += ' AND u.role = ?'; params.push(role); }
  if (status && status !== 'all') { sql += ' AND u.status = ?'; params.push(status); }
  sql += ' ORDER BY u.id DESC';
  return res.json(db.prepare(sql).all(...params));
});

// PATCH /api/admin/users/:id/status (Approve / Reject / Suspend)
router.patch('/users/:id/status', (req, res) => {
  const { status } = req.body;
  if (!['approved', 'rejected', 'suspended', 'pending_approval'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }
  const target = db.prepare('SELECT id, email, role FROM users WHERE id = ?').get(req.params.id);
  if (!target) return res.status(404).json({ error: 'User not found.' });

  db.prepare("UPDATE users SET status = ?, email_verified = CASE WHEN ? = 'approved' THEN 1 ELSE email_verified END, updated_at = datetime('now') WHERE id = ?")
    .run(status, status, target.id);

  logAudit(req.user, `USER_STATUS_${status.toUpperCase()}`, 'user', target.id, { email: target.email, role: target.role });
  return res.json({ message: `Account ${target.email} updated to ${status}.` });
});

// POST /api/admin/upload (File/Photo Upload)
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });
  const url = `/uploads/${req.file.filename}`;
  logAudit(req.user, 'FILE_UPLOADED', 'media', req.file.filename, { url });
  return res.status(201).json({ url, filename: req.file.filename });
});

// Faculty CRUD
router.post('/faculty', (req, res) => {
  const { full_name, designation, department_id, photo_url, qualifications, experience_years, specialisation, biography, public_email, office_location } = req.body;
  if (!full_name || !designation || !department_id) {
    return res.status(400).json({ error: 'Full name, designation, and department are required.' });
  }
  const slug = `${full_name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
  const empId = `VEY-FAC-${Math.floor(100 + Math.random() * 900)}`;
  const result = db.prepare(`
    INSERT INTO faculty_profiles (
      slug, employee_id, full_name, designation, department_id, photo_url, qualifications,
      experience_years, specialisation, biography, public_email, office_location, is_demo_profile
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `).run(
    slug, empId, full_name, designation, Number(department_id), photo_url || '/images/faculty-1.jpg',
    qualifications || 'Ph.D. Engineering', Number(experience_years) || 10,
    specialisation || 'Engineering Research', biography || `${full_name} — Faculty Member at VEYRA University.`,
    public_email || '', office_location || 'Academic Block A'
  );
  logAudit(req.user, 'FACULTY_CREATED', 'faculty', result.lastInsertRowid, { full_name });
  return res.status(201).json({ id: Number(result.lastInsertRowid), slug, message: 'Faculty profile added.' });
});

router.delete('/faculty/:id', (req, res) => {
  db.prepare('DELETE FROM faculty_profiles WHERE id = ?').run(req.params.id);
  logAudit(req.user, 'FACULTY_DELETED', 'faculty', req.params.id, {});
  return res.json({ message: 'Faculty profile removed.' });
});

// Placement Statistics Update
router.put('/placements/:id', (req, res) => {
  const { eligible_students, students_placed, average_package_lpa, highest_package_lpa, median_package_lpa, internship_offers, recruiting_companies_count, is_verified_record } = req.body;
  const pct = eligible_students > 0 ? Number(((students_placed / eligible_students) * 100).toFixed(1)) : 0;
  db.prepare(`
    UPDATE placements
    SET eligible_students = ?, students_placed = ?, placement_percentage = ?,
        average_package_lpa = ?, highest_package_lpa = ?, median_package_lpa = ?,
        internship_offers = ?, recruiting_companies_count = ?, is_verified_record = ?,
        updated_at = datetime('now')
    WHERE id = ?
  `).run(
    Number(eligible_students), Number(students_placed), pct,
    Number(average_package_lpa), Number(highest_package_lpa), Number(median_package_lpa),
    Number(internship_offers), Number(recruiting_companies_count), is_verified_record ? 1 : 0,
    req.params.id
  );
  logAudit(req.user, 'PLACEMENT_STATS_UPDATED', 'placement', req.params.id, { students_placed, average_package_lpa });
  return res.json({ message: 'Placement record updated successfully.' });
});

// Companies CRUD
router.post('/companies', (req, res) => {
  const { name, logo_text, industry, website_url, introduction, careers_info, departments_recruited, avg_package_lpa, highest_package_lpa } = req.body;
  if (!name || !industry) return res.status(400).json({ error: 'Company name and industry are required.' });
  const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`;
  const resInsert = db.prepare(`
    INSERT INTO companies (slug, name, logo_text, industry, website_url, introduction, careers_info, departments_recruited, avg_package_lpa, highest_package_lpa, is_demo_company)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `).run(
    slug, name, logo_text || name.slice(0, 8).toUpperCase(), industry, website_url || 'https://example.com',
    introduction || 'Recruiting partner profile.', careers_info || 'Engineering roles across disciplines.',
    JSON.stringify(departments_recruited || ['cse', 'ai-ml']), Number(avg_package_lpa) || 14, Number(highest_package_lpa) || 28
  );
  logAudit(req.user, 'COMPANY_CREATED', 'company', resInsert.lastInsertRowid, { name });
  return res.status(201).json({ id: Number(resInsert.lastInsertRowid), message: 'Company added to directory.' });
});

router.delete('/companies/:id', (req, res) => {
  db.prepare('DELETE FROM companies WHERE id = ?').run(req.params.id);
  logAudit(req.user, 'COMPANY_DELETED', 'company', req.params.id, {});
  return res.json({ message: 'Company deleted.' });
});

// Admissions Management
router.get('/admissions', (req, res) => {
  const rows = db.prepare(`
    SELECT a.*, d.name as department_name
    FROM admission_applications a LEFT JOIN departments d ON d.id = a.department_id
    ORDER BY a.id DESC
  `).all();
  return res.json(rows);
});

router.patch('/admissions/:id', (req, res) => {
  const { status } = req.body;
  db.prepare('UPDATE admission_applications SET status = ? WHERE id = ?').run(status, req.params.id);
  logAudit(req.user, 'ADMISSION_STATUS_UPDATED', 'admission', req.params.id, { status });
  return res.json({ message: `Application status set to ${status}.` });
});

// Enquiries Management
router.get('/enquiries', (req, res) => {
  return res.json(db.prepare('SELECT * FROM contact_enquiries ORDER BY id DESC').all());
});

// Notices, Events, Videos, Interviews, Research, Gallery Management
router.post('/notices', (req, res) => {
  const { title, category, audience, content } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'Title and content required.' });
  const r = db.prepare('INSERT INTO notices (title, category, audience, content, published_by) VALUES (?, ?, ?, ?, ?)')
    .run(title, category || 'Official', audience || 'all', content, req.user.id);
  logAudit(req.user, 'NOTICE_PUBLISHED', 'notice', r.lastInsertRowid, { title });
  return res.status(201).json({ id: Number(r.lastInsertRowid), message: 'Notice published.' });
});

router.delete('/notices/:id', (req, res) => {
  db.prepare('DELETE FROM notices WHERE id = ?').run(req.params.id);
  logAudit(req.user, 'NOTICE_DELETED', 'notice', req.params.id, {});
  return res.json({ message: 'Notice deleted.' });
});

router.post('/events', (req, res) => {
  const { title, category, event_date, venue, image_url, summary, details } = req.body;
  if (!title || !event_date) return res.status(400).json({ error: 'Title and event date required.' });
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`;
  const r = db.prepare('INSERT INTO events (slug, title, category, event_date, venue, image_url, summary, details) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .run(slug, title, category || 'University Event', event_date, venue || 'Main Auditorium', image_url || '/images/campus-hero.jpg', summary || title, details || summary || title);
  logAudit(req.user, 'EVENT_CREATED', 'event', r.lastInsertRowid, { title });
  return res.status(201).json({ id: Number(r.lastInsertRowid), message: 'Event published.' });
});

router.post('/interviews', (req, res) => {
  const { student_name, branch, year_label, quote, full_story, thumbnail_url, video_url, duration } = req.body;
  if (!student_name || !quote) return res.status(400).json({ error: 'Student name and quote required.' });
  const slug = `${student_name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`;
  const r = db.prepare('INSERT INTO interviews (slug, student_name, branch, year_label, quote, full_story, thumbnail_url, video_url, duration, is_demo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)')
    .run(slug, student_name, branch || 'Engineering', year_label || '3rd Year', quote, full_story || quote, thumbnail_url || '/images/student-1.jpg', video_url || '', duration || '2:45');
  logAudit(req.user, 'INTERVIEW_CREATED', 'interview', r.lastInsertRowid, { student_name });
  return res.status(201).json({ id: Number(r.lastInsertRowid), message: 'Student interview added.' });
});

router.post('/videos', (req, res) => {
  const { title, category, thumbnail_url, video_url, duration, description } = req.body;
  if (!title) return res.status(400).json({ error: 'Video title required.' });
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`;
  const r = db.prepare('INSERT INTO videos (slug, title, category, thumbnail_url, video_url, duration, description) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(slug, title, category || 'Campus', thumbnail_url || '/images/campus-hero.jpg', video_url || '', duration || '3:00', description || title);
  logAudit(req.user, 'VIDEO_CREATED', 'video', r.lastInsertRowid, { title });
  return res.status(201).json({ id: Number(r.lastInsertRowid), message: 'Campus video added.' });
});

router.post('/research', (req, res) => {
  const { title, domain, lead_faculty, funding_agency, grant_amount, summary, image_url } = req.body;
  if (!title || !domain) return res.status(400).json({ error: 'Title and domain required.' });
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`;
  const r = db.prepare('INSERT INTO research_projects (slug, title, domain, lead_faculty, funding_agency, grant_amount, summary, image_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(slug, title, domain, lead_faculty || 'VEYRA Research Group', funding_agency || 'VEYRA Grant', grant_amount || '₹1.0 Crore', summary || title, image_url || '/images/research-ai.jpg', 'Ongoing');
  logAudit(req.user, 'RESEARCH_CREATED', 'research', r.lastInsertRowid, { title });
  return res.status(201).json({ id: Number(r.lastInsertRowid), message: 'Research project added.' });
});

export default router;
