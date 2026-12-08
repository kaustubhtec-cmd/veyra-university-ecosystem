import jwt from 'jsonwebtoken';
import { db } from '../db/database.js';

const JWT_SECRET = process.env.JWT_SECRET || 'veyra-university-dev-jwt-secret-key-2026';

export function signToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      full_name: user.full_name,
      status: user.status
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function setAuthCookie(res, token) {
  res.cookie('veyra_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

export function clearAuthCookie(res) {
  res.clearCookie('veyra_token', { httpOnly: true, sameSite: 'lax' });
}

export function requireAuth(req, res, next) {
  const cookieToken = req.cookies?.veyra_token;
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  const token = cookieToken || bearerToken;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = db.prepare('SELECT id, email, full_name, phone, role, status, email_verified, avatar_url, created_at FROM users WHERE id = ?').get(decoded.id);
    if (!user) {
      return res.status(401).json({ error: 'Session invalid. Account not found.' });
    }
    if (user.status !== 'approved') {
      return res.status(403).json({ error: 'Your account is pending institutional approval or suspended.' });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: `Access denied. Required role: ${roles.join(' or ')}.` });
    }
    next();
  };
}

export function logAudit(actor, action, targetType, targetId, details = {}) {
  try {
    db.prepare(`
      INSERT INTO audit_logs (actor_user_id, actor_email, action, target_type, target_id, details)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      actor?.id || null,
      actor?.email || 'system',
      action,
      targetType,
      String(targetId ?? ''),
      JSON.stringify(details)
    );
  } catch (err) {
    console.error('[AUDIT LOG ERROR]', err.message);
  }
}
