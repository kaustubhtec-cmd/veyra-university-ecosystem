import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, GraduationCap, Users, CheckCircle2, AlertCircle, KeyRound } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { VeyraCrest } from '../../components/VeyraCrest';

export function PortalHubPage({ role }: { role: 'student' | 'faculty' }) {
  const { user } = useAuth();
  if (user && user.role === role) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl gold-text uppercase">Welcome back, {user.full_name}</h1>
        <Link to={`/${role}/dashboard`} className="inline-block px-7 py-3 rounded-full gold-btn text-sm">
          Open {role === 'student' ? 'Student' : 'Faculty'} Dashboard →
        </Link>
      </div>
    );
  }
  return <PortalAuthPage role={role} mode="login" />;
}

export function PortalAuthPage({ role, mode }: { role: 'student' | 'faculty' | 'admin'; mode: 'login' | 'register' | 'forgot-password' }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [departments, setDepartments] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [demoToken, setDemoToken] = useState('');
  const [loading, setLoading] = useState(false);

  // Login state
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);

  // Register state
  const [reg, setReg] = useState({
    full_name: '', student_id: '', employee_id: '', email: '', phone: '',
    password: '', confirm_password: '', department_id: '1', course_name: 'B.Tech',
    academic_year: '2026-27', semester: '1', designation: 'Assistant Professor',
    qualifications: '', specialisation: ''
  });

  // Forgot / Reset state
  const [resetEmail, setResetEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  useEffect(() => {
    setError('');
    setSuccess('');
    setDemoToken('');
    if (mode === 'register') {
      apiFetch<any[]>('/api/departments').then((list) => {
        setDepartments(list);
        if (list[0]) setReg((r) => ({ ...r, department_id: String(list[0].id) }));
      }).catch(() => {});
    }
  }, [role, mode]);

  const roleMeta = {
    student: { title: 'Student Portal', icon: GraduationCap, demoEmail: 'student@veyra.edu', demoPass: 'Student@1234', idLabel: 'Student ID or Email' },
    faculty: { title: 'Faculty Portal', icon: Users, demoEmail: 'faculty@veyra.edu', demoPass: 'Faculty@1234', idLabel: 'Employee ID or Email' },
    admin: { title: 'Administrator Control Panel', icon: ShieldCheck, demoEmail: 'admin@veyra.edu', demoPass: 'Admin@1234', idLabel: 'Administrator Email' }
  }[role];

  const Icon = roleMeta.icon;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(identifier, password, role);
      navigate(`/${role}/dashboard`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const endpoint = role === 'student' ? '/api/auth/register/student' : '/api/auth/register/faculty';
      const res = await apiFetch<{ message: string; demo_verification_token?: string }>(endpoint, {
        method: 'POST',
        body: JSON.stringify(reg)
      });
      setSuccess(res.message);
      if (res.demo_verification_token) setDemoToken(res.demo_verification_token);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyDemoEmail = async () => {
    try {
      const res = await apiFetch<{ message: string }>('/api/auth/verify-email', {
        method: 'POST',
        body: JSON.stringify({ token: demoToken })
      });
      setSuccess(res.message);
      setDemoToken('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await apiFetch<{ message: string; demo_reset_token?: string }>('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: resetEmail })
      });
      setSuccess(res.message);
      if (res.demo_reset_token) setResetToken(res.demo_reset_token);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await apiFetch<{ message: string }>('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token: resetToken, new_password: newPassword, confirm_password: confirmNewPassword })
      });
      setSuccess(res.message);
      setResetToken('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-14">
      <div className="luxury-card rounded-3xl p-7 sm:p-10 border-[#D4AF37]/35 space-y-6">
        <div className="text-center space-y-2">
          <VeyraCrest className="w-12 h-12 mx-auto" />
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#E6C27A]">
            <Icon className="w-4 h-4" /> {roleMeta.title}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl gold-text uppercase">
            {mode === 'login' ? 'Secure Sign In' : mode === 'register' ? `${role === 'student' ? 'Student' : 'Faculty'} Registration` : 'Password Recovery'}
          </h1>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-400/40 text-red-200 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /> <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/40 text-emerald-200 text-xs space-y-2">
            <div className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> <span>{success}</span></div>
            {demoToken && (
              <button onClick={verifyDemoEmail} type="button" className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 text-xs cursor-pointer">
                Click to Complete Prototype Email Verification
              </button>
            )}
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-[#F6E2B3] mb-1.5">{roleMeta.idLabel}</label>
              <input
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={roleMeta.demoEmail}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-[#F6E2B3] mb-1.5">Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-[#D4AF37]" />
                Remember me
              </label>
              {role !== 'admin' && (
                <Link to={`/${role}/forgot-password`} className="text-[#E6C27A] hover:underline">Forgot password?</Link>
              )}
            </div>
            <button disabled={loading} type="submit" className="w-full py-3.5 rounded-full gold-btn text-sm cursor-pointer disabled:opacity-60">
              {loading ? 'Authenticating...' : `Sign In to ${roleMeta.title}`}
            </button>

            <div className="p-4 rounded-xl bg-black/45 border border-[#D4AF37]/25 text-xs space-y-2">
              <div className="text-[#E6C27A] font-medium">Prototype Demo Account ({role}):</div>
              <div className="text-zinc-300 font-mono text-[11px]">{roleMeta.demoEmail} / {roleMeta.demoPass}</div>
              <button
                type="button"
                onClick={() => { setIdentifier(roleMeta.demoEmail); setPassword(roleMeta.demoPass); }}
                className="text-[#F6E2B3] underline cursor-pointer"
              >
                Auto-fill demo credentials
              </button>
            </div>

            {role !== 'admin' && (
              <p className="text-center text-xs text-zinc-400">
                New to VEYRA?{' '}
                <Link to={`/${role}/register`} className="text-[#E6C27A] hover:underline">
                  Register for {role === 'student' ? 'Student' : 'Faculty'} Account
                </Link>
              </p>
            )}
          </form>
        )}

        {/* REGISTRATION FORM */}
        {mode === 'register' && role !== 'admin' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="p-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[11px] text-[#F6E2B3]">
              Institutional Security Policy: Self-registered {role} accounts require email verification and authorized administrator approval before portal login is activated.
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required value={reg.full_name} onChange={(e) => setReg({ ...reg, full_name: e.target.value })} placeholder="Full Name *" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
              {role === 'student' ? (
                <input required value={reg.student_id} onChange={(e) => setReg({ ...reg, student_id: e.target.value })} placeholder="Student ID / Admission No *" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
              ) : (
                <input value={reg.employee_id} onChange={(e) => setReg({ ...reg, employee_id: e.target.value })} placeholder="Employee ID (Optional)" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
              )}
              <input required type="email" value={reg.email} onChange={(e) => setReg({ ...reg, email: e.target.value })} placeholder="Email Address *" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
              <input required value={reg.phone} onChange={(e) => setReg({ ...reg, phone: e.target.value })} placeholder="Mobile Number *" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
              <select value={reg.department_id} onChange={(e) => setReg({ ...reg, department_id: e.target.value })} className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white sm:col-span-2">
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
              {role === 'student' ? (
                <>
                  <input value={reg.course_name} onChange={(e) => setReg({ ...reg, course_name: e.target.value })} placeholder="Course (e.g. B.Tech)" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
                  <div className="grid grid-cols-2 gap-2">
                    <input value={reg.academic_year} onChange={(e) => setReg({ ...reg, academic_year: e.target.value })} placeholder="Year (2026-27)" className="px-3 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white" />
                    <input type="number" min={1} max={8} value={reg.semester} onChange={(e) => setReg({ ...reg, semester: e.target.value })} placeholder="Sem" className="px-3 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white" />
                  </div>
                </>
              ) : (
                <>
                  <input value={reg.designation} onChange={(e) => setReg({ ...reg, designation: e.target.value })} placeholder="Designation" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
                  <input value={reg.qualifications} onChange={(e) => setReg({ ...reg, qualifications: e.target.value })} placeholder="Qualifications (e.g. Ph.D.)" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
                </>
              )}
              <input required type="password" value={reg.password} onChange={(e) => setReg({ ...reg, password: e.target.value })} placeholder="Password (8+ chars, Aa1) *" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
              <input required type="password" value={reg.confirm_password} onChange={(e) => setReg({ ...reg, confirm_password: e.target.value })} placeholder="Confirm Password *" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
            </div>
            <button disabled={loading} type="submit" className="w-full py-3.5 rounded-full gold-btn text-sm cursor-pointer">
              {loading ? 'Submitting...' : 'Submit Registration for Approval'}
            </button>
            <p className="text-center text-xs text-zinc-400">
              Already approved? <Link to={`/${role}/login`} className="text-[#E6C27A] hover:underline">Sign In</Link>
            </p>
          </form>
        )}

        {/* FORGOT / RESET PASSWORD */}
        {mode === 'forgot-password' && (
          <div className="space-y-6">
            <form onSubmit={handleForgot} className="space-y-3">
              <label className="block text-xs text-[#F6E2B3]">Registered University Email</label>
              <input required type="email" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} placeholder="student@veyra.edu" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
              <button type="submit" className="w-full py-3 rounded-full gold-outline-btn text-xs font-medium inline-flex items-center justify-center gap-2 cursor-pointer">
                <KeyRound className="w-4 h-4" /> Request Password Recovery Token
              </button>
            </form>

            {resetToken && (
              <form onSubmit={handleReset} className="space-y-3 pt-4 border-t border-white/10">
                <p className="text-xs text-[#E6C27A]">Reset Token Generated — Set New Password:</p>
                <input required value={resetToken} onChange={(e) => setResetToken(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/15 text-xs font-mono text-zinc-300" />
                <input required type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New Password (8+ chars, Aa1)" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
                <input required type="password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} placeholder="Confirm New Password" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
                <button type="submit" className="w-full py-3 rounded-full gold-btn text-xs cursor-pointer">Update Password</button>
              </form>
            )}

            <p className="text-center text-xs text-zinc-400">
              <Link to={`/${role}/login`} className="text-[#E6C27A] hover:underline">← Back to Sign In</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
