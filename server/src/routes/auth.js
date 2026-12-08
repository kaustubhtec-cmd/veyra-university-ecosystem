import express from 'express';
import crypto from 'node:crypto';
import { db } from '../db/database.js';
import { hashPassword, verifyPassword } from '../db/seed.js';
import { signToken, setAuthCookie, clearAuthCookie, requireAuth, logAudit } from '../middleware/auth.js';

const router = express.Router();

function isStrongPassword(pw) {
  return typeof pw === 'string' && pw.length >= 8 && /[A-Z]/.test(pw) && /[a-z]/.test(pw) && /[0-9]/.test(pw);
}

// POST /api/auth/register/student
router.post('/register/student', (req, res) => {
  const { full_name, student_id, email, phone, password, confirm_password, department_id, course_name, academic_year, semester } = req.body;

  if (!full_name || !student_id || !email || !password || !department_id) {
    return res.status(400).json({ error: 'Full name, Student ID, email, department, and password are required.' });
  }
  if (password !== confirm_password) {
    return res.status(400).json({ error: 'Passwords do not match.' });
  }
  if (!isStrongPassword(password)) {
    return res.status(400).json({ error: 'Password must be at least 8 characters with uppercase, lowercase, and a number.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail);
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }
  const existingSid = db.prepare('SELECT id FROM student_profiles WHERE student_id = ?').get(String(student_id).trim());
  if (existingSid) {
    return res.status(409).json({ error: 'This Student ID / Admission Number is already registered.' });
  }

  const verificationToken = crypto.randomBytes(24).toString('hex');
  const userRes = db.prepare(`
    INSERT INTO users (email, password_hash, full_name, phone, role, status, email_verified, email_verification_token, avatar_url)
    VALUES (?, ?, ?, ?, 'student', 'pending_approval', 0, ?, '/images/student-1.jpg')
  `).run(normalizedEmail, hashPassword(password), full_name.trim(), phone || '', verificationToken);

  const userId = Number(userRes.lastInsertRowid);

  db.prepare(`
    INSERT INTO student_profiles (user_id, student_id, department_id, course_name, academic_year, semester, fee_status)
    VALUES (?, ?, ?, ?, ?, ?, 'Pending Verification')
  `).run(userId, String(student_id).trim(), Number(department_id), course_name || 'B.Tech', academic_year || '2026-27', Number(semester) || 1);

  logAudit({ id: userId, email: normalizedEmail }, 'STUDENT_REGISTRATION_SUBMITTED', 'user', userId, { student_id });

  return res.status(201).json({
    message: 'Registration submitted! Please verify your email and wait for institutional administrator approval before signing in.',
    status: 'pending_approval',
    demo_verification_token: verificationToken
  });
});

// POST /api/auth/register/faculty
router.post('/register/faculty', (req, res) => {
  const { full_name, employee_id, email, phone, password, confirm_password, department_id, designation, qualifications, specialisation } = req.body;

  if (!full_name || !email || !password || !department_id) {
    return res.status(400).json({ error: 'Full name, email, department, and password are required.' });
  }
  if (password !== confirm_password) {
    return res.status(400).json({ error: 'Passwords do not match.' });
  }
  if (!isStrongPassword(password)) {
    return res.status(400).json({ error: 'Password must be at least 8 characters with uppercase, lowercase, and a number.' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  if (db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail)) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const verificationToken = crypto.randomBytes(24).toString('hex');
  const userRes = db.prepare(`
    INSERT INTO users (email, password_hash, full_name, phone, role, status, email_verified, email_verification_token, avatar_url)
    VALUES (?, ?, ?, ?, 'faculty', 'pending_approval', 0, ?, '/images/faculty-1.jpg')
  `).run(normalizedEmail, hashPassword(password), full_name.trim(), phone || '', verificationToken);

  const userId = Number(userRes.lastInsertRowid);
  const slug = `${full_name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${userId}`;

  db.prepare(`
    INSERT INTO faculty_profiles (
      user_id, slug, employee_id, full_name, designation, department_id, photo_url,
      qualifications, experience_years, specialisation, biography, public_email, is_demo_profile
    ) VALUES (?, ?, ?, ?, ?, ?, '/images/faculty-1.jpg', ?, 5, ?, ?, ?, 1)
  `).run(
    userId, slug, employee_id || `VEY-FAC-${userId}`, full_name.trim(),
    designation || 'Assistant Professor', Number(department_id),
    qualifications || 'Ph.D. / M.Tech (Pending Verification)',
    specialisation || 'Engineering & Applied Research',
    `${full_name.trim()} — Faculty registration pending institutional verification.`,
    normalizedEmail
  );

  logAudit({ id: userId, email: normalizedEmail }, 'FACULTY_REGISTRATION_SUBMITTED', 'user', userId, { employee_id });

  return res.status(201).json({
    message: 'Faculty registration submitted! Institutional administrator approval is required before portal access is enabled.',
    status: 'pending_approval',
    demo_verification_token: verificationToken
  });
});

// POST /api/auth/verify-email
router.post('/verify-email', (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: 'Verification token is required.' });
  const user = db.prepare('SELECT id, email FROM users WHERE email_verification_token = ?').get(token);
  if (!user) return res.status(400).json({ error: 'Invalid or already used verification token.' });

  db.prepare('UPDATE users SET email_verified = 1, email_verification_token = NULL WHERE id = ?').run(user.id);
  return res.json({ message: 'Email verified successfully. Once approved by an administrator, you can sign in.' });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { identifier, email, password, expectedRole } = req.body;
  const loginId = String(identifier || email || '').trim();

  if (!loginId || !password) {
    return res.status(400).json({ error: 'Email/ID and password are required.' });
  }

  let user = db.prepare('SELECT * FROM users WHERE lower(email) = lower(?)').get(loginId);

  // Also allow students to log in with their Student ID
  if (!user) {
    const sp = db.prepare('SELECT user_id FROM student_profiles WHERE lower(student_id) = lower(?)').get(loginId);
    if (sp) {
      user = db.prepare('SELECT * FROM users WHERE id = ?').get(sp.user_id);
    }
  }

  // Also allow faculty to log in with Employee ID
  if (!user) {
    const fp = db.prepare('SELECT user_id FROM faculty_profiles WHERE lower(employee_id) = lower(?)').get(loginId);
    if (fp && fp.user_id) {
      user = db.prepare('SELECT * FROM users WHERE id = ?').get(fp.user_id);
    }
  }

  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials. Please check your ID/email and password.' });
  }

  if (expectedRole && user.role !== expectedRole) {
    return res.status(403).json({ error: `This portal is for ${expectedRole} accounts. Please use the ${user.role} login portal.` });
  }

  if (user.status === 'pending_approval') {
    return res.status(403).json({ error: 'Your account is awaiting institutional administrator approval.' });
  }
  if (user.status !== 'approved') {
    return res.status(403).json({ error: `Your account is currently ${user.status}. Contact the Registrar Office.` });
  }

  const token = signToken(user);
  setAuthCookie(res, token);

  logAudit(user, 'USER_LOGIN', 'user', user.id, { role: user.role });

  return res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      phone: user.phone,
      role: user.role,
      status: user.status,
      avatar_url: user.avatar_url
    }
  });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  clearAuthCookie(res);
  return res.json({ message: 'Signed out successfully.' });
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  let profile = null;
  if (req.user.role === 'student') {
    profile = db.prepare(`
      SELECT sp.*, d.name as department_name, d.slug as department_slug, d.code as department_code
      FROM student_profiles sp
      LEFT JOIN departments d ON d.id = sp.department_id
      WHERE sp.user_id = ?
    `).get(req.user.id);
  } else if (req.user.role === 'faculty') {
    profile = db.prepare(`
      SELECT fp.*, d.name as department_name, d.slug as department_slug
      FROM faculty_profiles fp
      LEFT JOIN departments d ON d.id = fp.department_id
      WHERE fp.user_id = ?
    `).get(req.user.id);
  }
  return res.json({ user: req.user, profile });
});

// POST /api/auth/forgot-password
router.post('/forgot-password', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email address is required.' });

  const user = db.prepare('SELECT id, email FROM users WHERE lower(email) = lower(?)').get(email.trim());
  if (!user) {
    // Do not leak whether email exists in production, return generic confirmation
    return res.json({ message: 'If an account matches this email, a password recovery token has been issued.' });
  }

  const token = crypto.randomBytes(20).toString('hex');
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  db.prepare('INSERT INTO password_reset_tokens (user_id, token, expires_at) VALUES (?, ?, ?)').run(user.id, token, expiresAt);

  return res.json({
    message: 'Password recovery token generated (valid for 1 hour). Use the token below to set a new password in this prototype environment.',
    demo_reset_token: token
  });
});

// POST /api/auth/reset-password
router.post('/reset-password', (req, res) => {
  const { token, new_password, confirm_password } = req.body;
  if (!token || !new_password) return res.status(400).json({ error: 'Reset token and new password are required.' });
  if (new_password !== confirm_password) return res.status(400).json({ error: 'Passwords do not match.' });
  if (!isStrongPassword(new_password)) {
    return res.status(400).json({ error: 'Password must be at least 8 characters with uppercase, lowercase, and a number.' });
  }

  const row = db.prepare('SELECT * FROM password_reset_tokens WHERE token = ? AND used = 0').get(token.trim());
  if (!row || new Date(row.expires_at) < new Date()) {
    return res.status(400).json({ error: 'Invalid or expired reset token.' });
  }

  db.prepare("UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?").run(hashPassword(new_password), row.user_id);
  db.prepare('UPDATE password_reset_tokens SET used = 1 WHERE id = ?').run(row.id);

  return res.json({ message: 'Password updated successfully. You may now sign in with your new password.' });
});

export default router;
