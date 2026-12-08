import express from 'express';
import { db } from '../db/database.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth, requireRole('student'));

function getStudentProfile(userId) {
  return db.prepare(`
    SELECT sp.*, d.name as department_name, d.slug as department_slug, d.code as department_code
    FROM student_profiles sp
    LEFT JOIN departments d ON d.id = sp.department_id
    WHERE sp.user_id = ?
  `).get(userId);
}

// GET /api/student/dashboard
router.get('/dashboard', (req, res) => {
  const profile = getStudentProfile(req.user.id);
  const deptId = profile?.department_id;
  const sem = profile?.semester || 1;

  const attendance = db.prepare('SELECT * FROM attendance WHERE student_user_id = ? ORDER BY date DESC').all(req.user.id);
  const results = db.prepare('SELECT * FROM results WHERE student_user_id = ? ORDER BY semester DESC, subject_code ASC').all(req.user.id);
  const assignments = db.prepare('SELECT * FROM assignments WHERE department_id = ? ORDER BY due_date ASC').all(deptId);
  const materials = db.prepare('SELECT * FROM study_materials WHERE department_id = ? ORDER BY id DESC').all(deptId);
  const subjects = db.prepare('SELECT * FROM subjects WHERE department_id = ? AND semester_number = ?').all(deptId, sem);
  const notices = db.prepare("SELECT * FROM notices WHERE (audience IN ('all', 'student')) AND (department_id IS NULL OR department_id = ?) ORDER BY id DESC LIMIT 12").all(deptId);
  const internships = db.prepare(`
    SELECT i.*, c.name as company_name, c.slug as company_slug
    FROM internships i LEFT JOIN companies c ON c.id = i.company_id
    WHERE i.department_id = ? OR i.department_id IS NULL
  `).all(deptId);
  const placement = db.prepare('SELECT * FROM placements WHERE department_id = ?').get(deptId);

  const timetable = [
    { day: 'Monday', slots: ['09:00 – 10:30 Core Theory Lecture', '11:00 – 12:30 Advanced Systems Lab', '14:00 – 15:30 Elective Seminar'] },
    { day: 'Tuesday', slots: ['09:00 – 10:30 Core Engineering Studio', '11:00 – 13:00 Department Laboratory', '14:30 – 16:00 Research Mentorship'] },
    { day: 'Wednesday', slots: ['09:00 – 10:30 Algorithms & Systems', '11:00 – 12:30 Industry Colloquium', '14:00 – 16:00 Capstone Project Lab'] },
    { day: 'Thursday', slots: ['09:00 – 10:30 Core Theory II', '11:00 – 13:00 Computing / Hardware Lab', '14:30 – 16:00 Placement Training Session'] },
    { day: 'Friday', slots: ['09:00 – 10:30 Elective Studio', '11:00 – 12:30 Tutorial & Quiz Review', '14:00 – 16:00 Innovation Hub / Club Sprint'] }
  ];

  const examinations = subjects.map((s, idx) => ({
    subject_code: s.code,
    subject_name: s.name,
    exam_type: 'End-Semester Theory & Practical',
    date: `2026-05-${String(14 + idx * 2).padStart(2, '0')}`,
    time: '09:30 AM – 12:30 PM',
    venue: `Examination Hall ${String.fromCharCode(65 + (idx % 3))}`
  }));

  return res.json({
    user: req.user,
    profile,
    subjects,
    attendance,
    results,
    assignments,
    materials,
    notices,
    internships,
    placement,
    timetable,
    examinations
  });
});

// PUT /api/student/settings
router.put('/settings', (req, res) => {
  const { full_name, phone } = req.body;
  db.prepare("UPDATE users SET full_name = COALESCE(?, full_name), phone = COALESCE(?, phone), updated_at = datetime('now') WHERE id = ?")
    .run(full_name || null, phone || null, req.user.id);
  return res.json({ message: 'Student profile settings updated successfully.' });
});

export default router;
