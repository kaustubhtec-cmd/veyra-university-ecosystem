import express from 'express';
import { db, parseJSON } from '../db/database.js';

const router = express.Router();

function formatDepartment(d) {
  if (!d) return null;
  return {
    ...d,
    mission: parseJSON(d.mission, []),
    peos: parseJSON(d.peos, []),
    pos: parseJSON(d.pos, []),
    learning_opportunities: parseJSON(d.learning_opportunities, []),
    academic_calendar: parseJSON(d.academic_calendar, []),
    laboratories: parseJSON(d.laboratories, []),
    student_projects: parseJSON(d.student_projects, []),
    career_opportunities: parseJSON(d.career_opportunities, {}),
    department_news: parseJSON(d.department_news, []),
    placement_summary: parseJSON(d.placement_summary, {})
  };
}

function formatFaculty(f) {
  if (!f) return null;
  return {
    ...f,
    research_interests: parseJSON(f.research_interests, []),
    publications: parseJSON(f.publications, []),
    patents: parseJSON(f.patents, []),
    projects: parseJSON(f.projects, []),
    subjects_taught: parseJSON(f.subjects_taught, []),
    achievements: parseJSON(f.achievements, [])
  };
}

function formatCompany(c) {
  if (!c) return null;
  return {
    ...c,
    departments_recruited: parseJSON(c.departments_recruited, []),
    recruitment_history: parseJSON(c.recruitment_history, [])
  };
}

// GET /api/departments
router.get('/departments', (req, res) => {
  const rows = db.prepare('SELECT * FROM departments ORDER BY id ASC').all();
  return res.json(rows.map(formatDepartment));
});

// GET /api/departments/:slug
router.get('/departments/:slug', (req, res) => {
  const dept = db.prepare('SELECT * FROM departments WHERE slug = ?').get(req.params.slug);
  if (!dept) return res.status(404).json({ error: 'Engineering department not found.' });

  const courses = db.prepare('SELECT * FROM courses WHERE department_id = ?').all(dept.id);
  const semesters = db.prepare('SELECT * FROM semesters WHERE department_id = ? ORDER BY semester_number ASC').all(dept.id);
  const subjects = db.prepare('SELECT * FROM subjects WHERE department_id = ? ORDER BY semester_number ASC, code ASC').all(dept.id);
  const faculty = db.prepare(`
    SELECT fp.*, d.name as department_name, d.slug as department_slug
    FROM faculty_profiles fp
    LEFT JOIN departments d ON d.id = fp.department_id
    WHERE fp.department_id = ?
  `).all(dept.id).map(formatFaculty);
  const placement = db.prepare('SELECT * FROM placements WHERE department_id = ? ORDER BY id DESC LIMIT 1').get(dept.id);
  const allCompanies = db.prepare('SELECT * FROM companies').all().map(formatCompany);
  const recruiters = allCompanies.filter((c) => c.departments_recruited.includes(dept.slug));
  const internships = db.prepare(`
    SELECT i.*, c.name as company_name, c.slug as company_slug
    FROM internships i
    LEFT JOIN companies c ON c.id = i.company_id
    WHERE i.department_id = ?
  `).all(dept.id);
  const research = db.prepare('SELECT * FROM research_projects WHERE department_id = ?').all(dept.id);
  const related = db.prepare('SELECT id, slug, code, name, short_name, tagline, hero_image FROM departments WHERE id != ? ORDER BY id ASC LIMIT 4').all(dept.id);

  const semesterMap = semesters.map((s) => ({
    ...s,
    subjects: subjects.filter((sub) => sub.semester_number === s.semester_number)
  }));

  return res.json({
    department: formatDepartment(dept),
    courses,
    semesters: semesterMap,
    faculty,
    placement,
    recruiters,
    internships,
    research,
    related_departments: related
  });
});

// GET /api/syllabus/:slug (Downloadable structured syllabus document)
router.get('/syllabus/:slug', (req, res) => {
  const dept = db.prepare('SELECT * FROM departments WHERE slug = ?').get(req.params.slug);
  if (!dept) return res.status(404).send('Department not found');

  const semesters = db.prepare('SELECT * FROM semesters WHERE department_id = ? ORDER BY semester_number ASC').all(dept.id);
  const subjects = db.prepare('SELECT * FROM subjects WHERE department_id = ? ORDER BY semester_number ASC, code ASC').all(dept.id);

  let text = `VEYRA UNIVERSITY OF ENGINEERING & TECHNOLOGY\n`;
  text += `OFFICIAL PROTOTYPE SYLLABUS BROCHURE (DEMONSTRATION CURRICULUM)\n`;
  text += `=================================================================\n`;
  text += `Department: ${dept.name} (${dept.code})\n`;
  text += `Duration: ${dept.duration} | Total Credits: ${dept.total_credits}\n`;
  text += `Eligibility: ${dept.eligibility}\n\n`;
  text += `VISION:\n${dept.vision}\n\n`;

  for (const sem of semesters) {
    text += `-----------------------------------------------------------------\n`;
    text += `${sem.title} (${sem.total_credits} Credits)\n`;
    text += `-----------------------------------------------------------------\n`;
    const subs = subjects.filter((s) => s.semester_number === sem.semester_number);
    for (const s of subs) {
      text += `  [${s.code}] ${s.name} — ${s.credits} Credits (${s.subject_type}, Lab: ${s.lab_hours} hrs/wk)\n`;
    }
    text += `\n`;
  }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="VEYRA-${dept.code}-Syllabus.txt"`);
  return res.send(text);
});

// GET /api/faculty
router.get('/faculty', (req, res) => {
  const { q, department, designation } = req.query;
  let sql = `
    SELECT fp.*, d.name as department_name, d.slug as department_slug, d.code as department_code
    FROM faculty_profiles fp
    LEFT JOIN departments d ON d.id = fp.department_id
    WHERE 1=1
  `;
  const params = [];

  if (department && department !== 'all') {
    sql += ' AND d.slug = ?';
    params.push(department);
  }
  if (designation && designation !== 'all') {
    sql += ' AND lower(fp.designation) LIKE lower(?)';
    params.push(`%${designation}%`);
  }
  if (q) {
    sql += ' AND (lower(fp.full_name) LIKE lower(?) OR lower(fp.specialisation) LIKE lower(?) OR lower(d.name) LIKE lower(?))';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }

  sql += ' ORDER BY fp.id ASC';
  const rows = db.prepare(sql).all(...params);
  return res.json(rows.map(formatFaculty));
});

// GET /api/faculty/:slug
router.get('/faculty/:slug', (req, res) => {
  const row = db.prepare(`
    SELECT fp.*, d.name as department_name, d.slug as department_slug, d.code as department_code
    FROM faculty_profiles fp
    LEFT JOIN departments d ON d.id = fp.department_id
    WHERE fp.slug = ?
  `).get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Faculty profile not found.' });

  const faculty = formatFaculty(row);
  const research = db.prepare('SELECT * FROM research_projects WHERE department_id = ?').all(row.department_id);
  const dept = db.prepare('SELECT student_projects FROM departments WHERE id = ?').get(row.department_id);

  return res.json({
    faculty,
    related_research: research,
    related_student_projects: dept ? parseJSON(dept.student_projects, []) : []
  });
});

// GET /api/placements/overview
router.get('/placements/overview', (req, res) => {
  const records = db.prepare(`
    SELECT p.*, d.name as department_name, d.slug as department_slug, d.short_name, d.code
    FROM placements p
    JOIN departments d ON d.id = p.department_id
    ORDER BY p.average_package_lpa DESC
  `).all();

  const totals = records.reduce(
    (acc, r) => {
      acc.eligible_students += r.eligible_students;
      acc.students_placed += r.students_placed;
      acc.internship_offers += r.internship_offers;
      acc.highest_package_lpa = Math.max(acc.highest_package_lpa, r.highest_package_lpa);
      acc.avg_sum += r.average_package_lpa;
      acc.median_sum += r.median_package_lpa;
      return acc;
    },
    { eligible_students: 0, students_placed: 0, internship_offers: 0, highest_package_lpa: 0, avg_sum: 0, median_sum: 0 }
  );

  const count = records.length || 1;
  const companies = db.prepare('SELECT * FROM companies ORDER BY highest_package_lpa DESC').all().map(formatCompany);
  const internships = db.prepare(`
    SELECT i.*, c.name as company_name, c.slug as company_slug, d.name as department_name, d.slug as department_slug
    FROM internships i
    LEFT JOIN companies c ON c.id = i.company_id
    LEFT JOIN departments d ON d.id = i.department_id
    ORDER BY i.id ASC
  `).all();

  return res.json({
    summary: {
      eligible_students: totals.eligible_students,
      students_placed: totals.students_placed,
      placement_percentage: Number(((totals.students_placed / Math.max(totals.eligible_students, 1)) * 100).toFixed(1)),
      average_package_lpa: Number((totals.avg_sum / count).toFixed(2)),
      highest_package_lpa: totals.highest_package_lpa,
      median_package_lpa: Number((totals.median_sum / count).toFixed(2)),
      internship_offers: totals.internship_offers,
      recruiting_companies: companies.length,
      disclaimer: 'Illustrative demonstration statistics stored in the VEYRA database and editable by authorized administrators.'
    },
    department_records: records,
    companies,
    internships
  });
});

// GET /api/placements/department/:slug
router.get('/placements/department/:slug', (req, res) => {
  const dept = db.prepare('SELECT * FROM departments WHERE slug = ?').get(req.params.slug);
  if (!dept) return res.status(404).json({ error: 'Department not found.' });

  const record = db.prepare('SELECT * FROM placements WHERE department_id = ? ORDER BY id DESC LIMIT 1').get(dept.id);
  const companies = db.prepare('SELECT * FROM companies').all().map(formatCompany)
    .filter((c) => c.departments_recruited.includes(dept.slug));
  const internships = db.prepare(`
    SELECT i.*, c.name as company_name, c.slug as company_slug
    FROM internships i
    LEFT JOIN companies c ON c.id = i.company_id
    WHERE i.department_id = ?
  `).all(dept.id);

  return res.json({ department: formatDepartment(dept), record, companies, internships });
});

// GET /api/placements/report/:slug (Downloadable Placement Report)
router.get('/placements/report/:slug', (req, res) => {
  const isAll = req.params.slug === 'university';
  let text = `VEYRA UNIVERSITY OF ENGINEERING & TECHNOLOGY\nPLACEMENT & CAREER OUTCOMES REPORT (DEMONSTRATION DATA)\n=================================================================\n\n`;

  if (isAll) {
    const records = db.prepare(`
      SELECT p.*, d.name as department_name, d.code
      FROM placements p JOIN departments d ON d.id = p.department_id
      ORDER BY p.average_package_lpa DESC
    `).all();
    for (const r of records) {
      text += `${r.department_name} (${r.code}): Placed ${r.students_placed}/${r.eligible_students} (${r.placement_percentage}%) | Avg: ₹${r.average_package_lpa} LPA | Highest: ₹${r.highest_package_lpa} LPA | Internships: ${r.internship_offers}\n`;
    }
  } else {
    const dept = db.prepare('SELECT * FROM departments WHERE slug = ?').get(req.params.slug);
    if (!dept) return res.status(404).send('Department not found');
    const r = db.prepare('SELECT * FROM placements WHERE department_id = ?').get(dept.id);
    text += `Department: ${dept.name} (${dept.code})\nAcademic Year: ${r?.academic_year || '2025-26'}\n`;
    text += `Eligible Students: ${r?.eligible_students}\nStudents Placed: ${r?.students_placed} (${r?.placement_percentage}%)\n`;
    text += `Average Package: ₹${r?.average_package_lpa} LPA\nHighest Package: ₹${r?.highest_package_lpa} LPA\nMedian Package: ₹${r?.median_package_lpa} LPA\nInternship Offers: ${r?.internship_offers}\n`;
  }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="VEYRA-Placement-Report-${req.params.slug}.txt"`);
  return res.send(text);
});

// GET /api/companies & /api/companies/:slug
router.get('/companies', (req, res) => {
  const { q, industry, department } = req.query;
  let rows = db.prepare('SELECT * FROM companies ORDER BY highest_package_lpa DESC').all().map(formatCompany);
  if (industry && industry !== 'all') {
    rows = rows.filter((c) => c.industry.toLowerCase().includes(String(industry).toLowerCase()));
  }
  if (department && department !== 'all') {
    rows = rows.filter((c) => c.departments_recruited.includes(String(department)));
  }
  if (q) {
    const term = String(q).toLowerCase();
    rows = rows.filter((c) => c.name.toLowerCase().includes(term) || c.industry.toLowerCase().includes(term) || c.introduction.toLowerCase().includes(term));
  }
  return res.json(rows);
});

router.get('/companies/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM companies WHERE slug = ?').get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Company not found.' });
  const company = formatCompany(row);
  const departments = db.prepare('SELECT id, slug, code, name, short_name FROM departments').all()
    .filter((d) => company.departments_recruited.includes(d.slug));
  const internships = db.prepare(`
    SELECT i.*, d.name as department_name, d.slug as department_slug
    FROM internships i LEFT JOIN departments d ON d.id = i.department_id
    WHERE i.company_id = ?
  `).all(company.id);

  return res.json({ company, departments, internships });
});

// GET /api/research, /api/interviews, /api/videos, /api/gallery, /api/events, /api/notices
router.get('/research', (req, res) => {
  const rows = db.prepare(`
    SELECT rp.*, d.name as department_name, d.slug as department_slug
    FROM research_projects rp LEFT JOIN departments d ON d.id = rp.department_id
    ORDER BY rp.id ASC
  `).all();
  return res.json(rows);
});

router.get('/interviews', (req, res) => {
  const rows = db.prepare('SELECT * FROM interviews ORDER BY id ASC').all()
    .map((r) => ({ ...r, highlights: parseJSON(r.highlights, []) }));
  return res.json(rows);
});

router.get('/interviews/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM interviews WHERE slug = ?').get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Student interview not found.' });
  return res.json({ ...row, highlights: parseJSON(row.highlights, []) });
});

router.get('/videos', (req, res) => {
  return res.json(db.prepare('SELECT * FROM videos ORDER BY id ASC').all());
});

router.get('/gallery', (req, res) => {
  return res.json(db.prepare('SELECT * FROM gallery ORDER BY id ASC').all());
});

router.get('/events', (req, res) => {
  return res.json(db.prepare('SELECT * FROM events ORDER BY id ASC').all());
});

router.get('/notices', (req, res) => {
  return res.json(db.prepare("SELECT * FROM notices WHERE audience = 'all' ORDER BY id DESC").all());
});

// GET /api/search?q=...&type=...
router.get('/search', (req, res) => {
  const q = String(req.query.q || '').trim();
  const type = String(req.query.type || 'all').toLowerCase();
  const like = `%${q}%`;

  const results = [];

  if (!q) {
    return res.json({ query: q, results: [], suggestions: ['Artificial Intelligence', 'Cybersecurity', 'Robotics', 'Dr. Ananya', 'Aurelia', 'TechFest', 'Quantum Computing'] });
  }

  if (type === 'all' || type === 'departments') {
    const depts = db.prepare('SELECT slug, name, code, tagline FROM departments WHERE lower(name) LIKE lower(?) OR lower(code) LIKE lower(?) OR lower(tagline) LIKE lower(?) LIMIT 8').all(like, like, like);
    for (const d of depts) {
      results.push({ type: 'Department', title: d.name, subtitle: `${d.code} — ${d.tagline}`, url: `/departments/${d.slug}` });
    }
  }

  if (type === 'all' || type === 'courses') {
    const courses = db.prepare(`
      SELECT c.code, c.title, d.slug as dept_slug FROM courses c
      JOIN departments d ON d.id = c.department_id
      WHERE lower(c.title) LIKE lower(?) OR lower(c.code) LIKE lower(?) LIMIT 6
    `).all(like, like);
    for (const c of courses) {
      results.push({ type: 'Course', title: c.title, subtitle: c.code, url: `/departments/${c.dept_slug}` });
    }
  }

  if (type === 'all' || type === 'faculty') {
    const facs = db.prepare(`
      SELECT fp.slug, fp.full_name, fp.designation, fp.specialisation, d.name as dept_name
      FROM faculty_profiles fp LEFT JOIN departments d ON d.id = fp.department_id
      WHERE lower(fp.full_name) LIKE lower(?) OR lower(fp.specialisation) LIKE lower(?) OR lower(fp.designation) LIKE lower(?) LIMIT 8
    `).all(like, like, like);
    for (const f of facs) {
      results.push({ type: 'Faculty', title: f.full_name, subtitle: `${f.designation} • ${f.dept_name || ''}`, url: `/academics/faculty/${f.slug}` });
    }
  }

  if (type === 'all' || type === 'companies') {
    const comps = db.prepare('SELECT slug, name, industry FROM companies WHERE lower(name) LIKE lower(?) OR lower(industry) LIKE lower(?) LIMIT 6').all(like, like);
    for (const c of comps) {
      results.push({ type: 'Company', title: c.name, subtitle: c.industry, url: `/placements/companies/${c.slug}` });
    }
  }

  if (type === 'all' || type === 'research') {
    const rps = db.prepare('SELECT slug, title, domain, lead_faculty FROM research_projects WHERE lower(title) LIKE lower(?) OR lower(domain) LIKE lower(?) OR lower(summary) LIKE lower(?) LIMIT 6').all(like, like, like);
    for (const r of rps) {
      results.push({ type: 'Research', title: r.title, subtitle: `${r.domain} • ${r.lead_faculty}`, url: `/research` });
    }
  }

  if (type === 'all' || type === 'events') {
    const evs = db.prepare('SELECT slug, title, category, event_date FROM events WHERE lower(title) LIKE lower(?) OR lower(summary) LIKE lower(?) LIMIT 6').all(like, like);
    for (const e of evs) {
      results.push({ type: 'Event', title: e.title, subtitle: `${e.category} • ${e.event_date}`, url: `/events` });
    }
  }

  if (type === 'all' || type === 'interviews') {
    const ints = db.prepare('SELECT slug, student_name, branch, quote FROM interviews WHERE lower(student_name) LIKE lower(?) OR lower(branch) LIKE lower(?) OR lower(quote) LIKE lower(?) LIMIT 5').all(like, like, like);
    for (const i of ints) {
      results.push({ type: 'Student Story', title: `${i.student_name} — ${i.branch}`, subtitle: i.quote, url: `/interviews/${i.slug}` });
    }
  }

  return res.json({ query: q, results });
});

// POST /api/admissions
router.post('/admissions', (req, res) => {
  const { full_name, email, phone, department_id, program_level, previous_score, entrance_exam, statement_of_purpose } = req.body;
  if (!full_name || !email || !phone || !department_id) {
    return res.status(400).json({ error: 'Full name, email, phone, and preferred department are required.' });
  }
  const appNo = `VEY-ADM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  db.prepare(`
    INSERT INTO admission_applications (application_number, full_name, email, phone, department_id, program_level, previous_score, entrance_exam, statement_of_purpose)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(appNo, full_name.trim(), email.trim(), phone.trim(), Number(department_id), program_level || 'B.Tech', previous_score || '', entrance_exam || '', statement_of_purpose || '');

  return res.status(201).json({
    application_number: appNo,
    message: `Admission application ${appNo} submitted successfully! Our Admissions Office will review your dossier shortly.`
  });
});

// POST /api/enquiries
router.post('/enquiries', (req, res) => {
  const { full_name, email, phone, department_slug, subject, message } = req.body;
  if (!full_name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  db.prepare(`
    INSERT INTO contact_enquiries (full_name, email, phone, department_slug, subject, message)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(full_name.trim(), email.trim(), phone || '', department_slug || '', subject || 'General University Enquiry', message.trim());

  return res.status(201).json({ message: 'Thank you! Your enquiry has been recorded and routed to the appropriate VEYRA University office.' });
});

export default router;
