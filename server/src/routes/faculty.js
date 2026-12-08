import express from 'express';
import { db, parseJSON } from '../db/database.js';
import { requireAuth, requireRole, logAudit } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth, requireRole('faculty'));

function getFacultyProfile(userId) {
  const row = db.prepare(`
    SELECT fp.*, d.name as department_name, d.slug as department_slug, d.code as department_code
    FROM faculty_profiles fp
    LEFT JOIN departments d ON d.id = fp.department_id
    WHERE fp.user_id = ?
  `).get(userId);
  if (!row) return null;
  return {
    ...row,
    research_interests: parseJSON(row.research_interests, []),
    subjects_taught: parseJSON(row.subjects_taught, []),
    publications: parseJSON(row.publications, [])
  };
}

// GET /api/faculty-portal/dashboard
router.get('/dashboard', (req, res) => {
  const profile = getFacultyProfile(req.user.id);
  const deptId = profile?.department_id || 1;

  const students = db.prepare(`
    SELECT u.id as user_id, u.full_name, u.email, sp.student_id, sp.semester, sp.cgpa, sp.attendance_percent, d.name as department_name
    FROM student_profiles sp
    JOIN users u ON u.id = sp.user_id
    LEFT JOIN departments d ON d.id = sp.department_id
    WHERE u.status = 'approved'
    ORDER BY sp.department_id = ? DESC, u.full_name ASC
  `).all(deptId);

  const subjects = db.prepare('SELECT * FROM subjects WHERE department_id = ? ORDER BY semester_number ASC LIMIT 12').all(deptId);
  const assignments = db.prepare('SELECT * FROM assignments WHERE department_id = ? ORDER BY id DESC').all(deptId);
  const materials = db.prepare('SELECT * FROM study_materials WHERE department_id = ? ORDER BY id DESC').all(deptId);
  const notices = db.prepare("SELECT * FROM notices WHERE audience IN ('all', 'faculty', 'student') ORDER BY id DESC LIMIT 15").all();
  const recentAttendance = db.prepare(`
    SELECT a.*, u.full_name as student_name
    FROM attendance a JOIN users u ON u.id = a.student_user_id
    ORDER BY a.id DESC LIMIT 20
  `).all();

  return res.json({
    user: req.user,
    profile,
    students,
    subjects,
    assignments,
    materials,
    notices,
    recentAttendance
  });
});

// POST /api/faculty-portal/attendance
router.post('/attendance', (req, res) => {
  const { student_user_id, subject_code, subject_name, date, status } = req.body;
  if (!student_user_id || !subject_code || !date || !status) {
    return res.status(400).json({ error: 'Student, subject, date, and status are required.' });
  }
  db.prepare(`
    INSERT INTO attendance (student_user_id, subject_code, subject_name, date, status, marked_by)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(Number(student_user_id), subject_code, subject_name || subject_code, date, status, req.user.id);

  logAudit(req.user, 'MARK_ATTENDANCE', 'student', student_user_id, { subject_code, date, status });
  return res.status(201).json({ message: 'Attendance recorded successfully.' });
});

// POST /api/faculty-portal/assignments
router.post('/assignments', (req, res) => {
  const profile = getFacultyProfile(req.user.id);
  const { subject_code, title, description, due_date, max_marks, semester } = req.body;
  if (!subject_code || !title || !due_date) {
    return res.status(400).json({ error: 'Subject code, title, and due date are required.' });
  }
  db.prepare(`
    INSERT INTO assignments (department_id, semester, subject_code, title, description, due_date, max_marks, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(profile?.department_id || 1, Number(semester) || 6, subject_code, title, description || '', due_date, Number(max_marks) || 100, req.user.id);

  logAudit(req.user, 'CREATE_ASSIGNMENT', 'assignment', title, { subject_code });
  return res.status(201).json({ message: 'Assignment published to students.' });
});

// POST /api/faculty-portal/study-material
router.post('/study-material', (req, res) => {
  const profile = getFacultyProfile(req.user.id);
  const { subject_code, title, resource_type, file_url, semester } = req.body;
  if (!subject_code || !title) {
    return res.status(400).json({ error: 'Subject code and title are required.' });
  }
  db.prepare(`
    INSERT INTO study_materials (department_id, semester, subject_code, title, resource_type, file_url, uploaded_by)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(profile?.department_id || 1, Number(semester) || 6, subject_code, title, resource_type || 'Lecture Notes', file_url || '/api/syllabus/cse', req.user.id);

  logAudit(req.user, 'UPLOAD_STUDY_MATERIAL', 'study_material', title, { subject_code });
  return res.status(201).json({ message: 'Study material uploaded successfully.' });
});

// POST /api/faculty-portal/notices
router.post('/notices', (req, res) => {
  const profile = getFacultyProfile(req.user.id);
  const { title, category, audience, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required.' });
  }
  db.prepare(`
    INSERT INTO notices (title, category, audience, department_id, content, published_by)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(title, category || 'Department Announcement', audience || 'student', profile?.department_id || null, content, req.user.id);

  logAudit(req.user, 'PUBLISH_NOTICE', 'notice', title, { audience });
  return res.status(201).json({ message: 'Notice published successfully.' });
});

// PUT /api/faculty-portal/settings
router.put('/settings', (req, res) => {
  const { full_name, phone, office_location, biography } = req.body;
  db.prepare("UPDATE users SET full_name = COALESCE(?, full_name), phone = COALESCE(?, phone), updated_at = datetime('now') WHERE id = ?")
    .run(full_name || null, phone || null, req.user.id);
  db.prepare('UPDATE faculty_profiles SET full_name = COALESCE(?, full_name), office_location = COALESCE(?, office_location), biography = COALESCE(?, biography) WHERE user_id = ?')
    .run(full_name || null, office_location || null, biography || null, req.user.id);
  return res.json({ message: 'Faculty profile updated.' });
});

export default router;
