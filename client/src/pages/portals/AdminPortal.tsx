import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, GraduationCap, UserCheck, Building2, BookOpen, FileCheck,
  TrendingUp, Briefcase, Bell, Calendar, Image, Video, Mic, FlaskConical, Settings, LogOut,
  CheckCircle2, XCircle, Trash2, Upload
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

const ADMIN_LINKS = [
  { to: '/admin/dashboard', label: 'Dashboard & Audit Logs', icon: LayoutDashboard },
  { to: '/admin/users', label: 'Approvals & Users', icon: Users },
  { to: '/admin/students', label: 'Students', icon: GraduationCap },
  { to: '/admin/faculty', label: 'Faculty & Photos', icon: UserCheck },
  { to: '/admin/departments', label: 'Departments (17)', icon: Building2 },
  { to: '/admin/courses', label: 'Courses', icon: BookOpen },
  { to: '/admin/admissions', label: 'Admissions', icon: FileCheck },
  { to: '/admin/placements', label: 'Placement Stats', icon: TrendingUp },
  { to: '/admin/companies', label: 'Companies', icon: Briefcase },
  { to: '/admin/notices', label: 'Notices', icon: Bell },
  { to: '/admin/events', label: 'Events', icon: Calendar },
  { to: '/admin/gallery', label: 'Gallery', icon: Image },
  { to: '/admin/videos', label: 'Campus Videos', icon: Video },
  { to: '/admin/interviews', label: 'Student Interviews', icon: Mic },
  { to: '/admin/research', label: 'Research', icon: FlaskConical },
  { to: '/admin/settings', label: 'Settings', icon: Settings }
];

export function AdminPortal({ section }: { section: string }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [overview, setOverview] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [faculty, setFaculty] = useState<any[]>([]);
  const [admissions, setAdmissions] = useState<any[]>([]);
  const [placements, setPlacements] = useState<any[]>([]);
  const [companies, setCompanies] = useState<any[]>([]);
  const [notices, setNotices] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [interviews, setInterviews] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [research, setResearch] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [toast, setToast] = useState('');

  // Add Faculty form
  const [facForm, setFacForm] = useState({ full_name: '', designation: 'Assistant Professor', department_id: '1', photo_url: '/images/faculty-1.jpg', qualifications: 'Ph.D. Engineering', specialisation: '', experience_years: 8 });
  // Add Company form
  const [compForm, setCompForm] = useState({ name: '', logo_text: '', industry: '', avg_package_lpa: 16, highest_package_lpa: 32, introduction: '' });
  // Add Notice form
  const [noticeForm, setNoticeForm] = useState({ title: '', category: 'Official', audience: 'all', content: '' });
  // Add Event / Interview / Video / Research
  const [eventForm, setEventForm] = useState({ title: '', category: 'Symposium', event_date: '15 May 2026', venue: 'Main Auditorium', summary: '' });
  const [intForm, setIntForm] = useState({ student_name: '', branch: 'Computer Science Engineering', year_label: '4th Year', quote: '', full_story: '' });
  const [vidForm, setVidForm] = useState({ title: '', category: 'Campus', duration: '3:00', description: '' });
  const [resForm, setResForm] = useState({ title: '', domain: 'AI & Robotics', lead_faculty: '', grant_amount: '₹1.2 Crore', summary: '' });

  const reloadAll = () => {
    apiFetch('/api/admin/overview').then(setOverview).catch(() => {});
    apiFetch('/api/admin/users').then(setUsers).catch(() => {});
    apiFetch('/api/departments').then(setDepartments).catch(() => {});
    apiFetch('/api/faculty').then(setFaculty).catch(() => {});
    apiFetch('/api/admin/admissions').then(setAdmissions).catch(() => {});
    apiFetch('/api/placements/overview').then((d) => setPlacements(d.department_records || [])).catch(() => {});
    apiFetch('/api/companies').then(setCompanies).catch(() => {});
    apiFetch('/api/notices').then(setNotices).catch(() => {});
    apiFetch('/api/events').then(setEvents).catch(() => {});
    apiFetch('/api/interviews').then(setInterviews).catch(() => {});
    apiFetch('/api/videos').then(setVideos).catch(() => {});
    apiFetch('/api/research').then(setResearch).catch(() => {});
    apiFetch('/api/gallery').then(setGallery).catch(() => {});
  };

  useEffect(() => { reloadAll(); }, []);

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 5000); };

  const updateUserStatus = async (id: number, status: string) => {
    const res = await apiFetch<{ message: string }>(`/api/admin/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
    flash(res.message);
    reloadAll();
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    const res = await apiFetch<{ url: string }>('/api/admin/upload', { method: 'POST', body: fd });
    setFacForm((f) => ({ ...f, photo_url: res.url }));
    flash(`Uploaded photo: ${res.url}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-12 gap-8">
      <aside className="lg:col-span-3 luxury-card rounded-2xl p-4 h-fit space-y-1">
        <div className="p-3 mb-3 rounded-xl bg-black/50 border border-[#D4AF37]/30">
          <p className="font-display text-xs tracking-widest uppercase text-[#E6C27A]">Admin Control Panel</p>
          <p className="text-sm text-white font-medium truncate mt-0.5">{user?.full_name}</p>
        </div>
        {ADMIN_LINKS.map((item) => {
          const active = pathname === item.to;
          return (
            <Link key={item.to} to={item.to} className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition ${active ? 'gold-btn' : 'text-zinc-300 hover:bg-white/5 hover:text-[#F6E2B3]'}`}>
              <item.icon className="w-4 h-4 shrink-0" /> {item.label}
            </Link>
          );
        })}
        <button onClick={logout} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-300 hover:bg-red-500/10 cursor-pointer mt-2">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </aside>

      <div className="lg:col-span-9 space-y-6">
        {toast && <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-xs">{toast}</div>}

        {/* DASHBOARD & AUDIT LOGS */}
        {section === 'dashboard' && overview && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{overview.stats.pendingApprovals}</div><div className="text-xs text-zinc-400">Pending Approvals</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{overview.stats.totalStudents}</div><div className="text-xs text-zinc-400">Student Accounts</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{overview.stats.totalFaculty}</div><div className="text-xs text-zinc-400">Faculty Profiles</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{overview.stats.totalAdmissions}</div><div className="text-xs text-zinc-400">Admission Apps</div></div>
            </div>

            {overview.pendingUsers?.length > 0 && (
              <div className="luxury-card rounded-2xl p-6 border-[#D4AF37]/40 space-y-3">
                <h2 className="font-display text-lg gold-text uppercase">Pending Institutional Account Approvals</h2>
                {overview.pendingUsers.map((u: any) => (
                  <div key={u.id} className="p-4 rounded-xl bg-black/50 border border-white/10 flex flex-wrap justify-between items-center gap-3 text-xs">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#F6E2B3] uppercase mr-2">{u.role}</span>
                      <strong className="text-white">{u.full_name}</strong> ({u.email})
                      <div className="text-zinc-400 mt-1">{u.student_id || u.employee_id || 'New Registration'}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => updateUserStatus(u.id, 'approved')} className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 inline-flex items-center gap-1 cursor-pointer">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button onClick={() => updateUserStatus(u.id, 'rejected')} className="px-3.5 py-1.5 rounded-full bg-red-500/20 border border-red-400/40 text-red-200 inline-flex items-center gap-1 cursor-pointer">
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="luxury-card rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-lg text-[#F6E2B3] uppercase">Administrative Audit Log</h2>
              <div className="space-y-2 text-xs max-h-80 overflow-y-auto">
                {overview.auditLogs.map((l: any) => (
                  <div key={l.id} className="p-3 rounded-xl bg-black/45 border border-white/5 flex justify-between gap-3">
                    <div><span className="font-mono text-[#E6C27A]">{l.action}</span> • <span className="text-zinc-300">{l.actor_email}</span></div>
                    <div className="text-zinc-500">{l.created_at}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* USERS & STUDENTS */}
        {(section === 'users' || section === 'students') && (
          <div className="luxury-card rounded-2xl p-6 space-y-4 overflow-x-auto">
            <h1 className="font-display text-2xl gold-text uppercase">{section === 'students' ? 'Student Accounts & Approvals' : 'All University Users & RBAC'}</h1>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#D4AF37]/25 text-[#E6C27A] uppercase"><tr><th className="py-2">Name / Email</th><th className="py-2">Role</th><th className="py-2">Status</th><th className="py-2">Actions</th></tr></thead>
              <tbody className="divide-y divide-white/5 text-zinc-300">
                {users.filter((u) => section !== 'students' || u.role === 'student').map((u) => (
                  <tr key={u.id}>
                    <td className="py-3"><div className="text-white font-medium">{u.full_name}</div><div className="text-zinc-500">{u.email}</div></td>
                    <td className="py-3 uppercase">{u.role}</td>
                    <td className="py-3"><span className={`px-2 py-0.5 rounded text-[11px] ${u.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-200'}`}>{u.status}</span></td>
                    <td className="py-3 flex gap-2">
                      {u.status !== 'approved' && <button onClick={() => updateUserStatus(u.id, 'approved')} className="px-3 py-1 rounded bg-emerald-500/20 text-emerald-200 cursor-pointer">Approve</button>}
                      {u.status !== 'suspended' && u.role !== 'admin' && <button onClick={() => updateUserStatus(u.id, 'suspended')} className="px-3 py-1 rounded bg-red-500/20 text-red-200 cursor-pointer">Suspend</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* FACULTY CMS + PHOTO UPLOAD */}
        {section === 'faculty' && (
          <div className="space-y-6">
            <div className="luxury-card rounded-2xl p-6 space-y-4">
              <h1 className="font-display text-2xl gold-text uppercase">Add Faculty Profile & Photograph</h1>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const res = await apiFetch<{ message: string }>('/api/admin/faculty', { method: 'POST', body: JSON.stringify(facForm) });
                flash(res.message);
                setFacForm({ ...facForm, full_name: '', specialisation: '' });
                reloadAll();
              }} className="grid sm:grid-cols-2 gap-3 text-sm">
                <input required value={facForm.full_name} onChange={(e) => setFacForm({ ...facForm, full_name: e.target.value })} placeholder="Faculty Full Name" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
                <input required value={facForm.designation} onChange={(e) => setFacForm({ ...facForm, designation: e.target.value })} placeholder="Designation" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
                <select value={facForm.department_id} onChange={(e) => setFacForm({ ...facForm, department_id: e.target.value })} className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white">
                  {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <input value={facForm.specialisation} onChange={(e) => setFacForm({ ...facForm, specialisation: e.target.value })} placeholder="Specialisation" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
                <label className="sm:col-span-2 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-black/45 border border-dashed border-[#D4AF37]/40 text-xs text-[#F6E2B3] cursor-pointer">
                  <Upload className="w-4 h-4" /> Upload Faculty Photograph (Current: {facForm.photo_url})
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                <button type="submit" className="sm:col-span-2 py-3 rounded-full gold-btn text-xs cursor-pointer">Create Faculty Profile</button>
              </form>
            </div>
            <div className="luxury-card rounded-2xl p-6 space-y-2 text-xs">
              <h2 className="font-display text-base text-[#F6E2B3] uppercase mb-2">Existing Faculty ({faculty.length})</h2>
              {faculty.map((f) => (
                <div key={f.id} className="flex items-center justify-between p-3 rounded-xl bg-black/45 border border-white/10">
                  <div className="flex items-center gap-3"><img src={f.photo_url} alt={f.full_name} className="w-9 h-9 rounded-lg object-cover" /><div><div className="text-white font-medium">{f.full_name}</div><div className="text-zinc-400">{f.designation} • {f.department_name}</div></div></div>
                  <button onClick={async () => { await apiFetch(`/api/admin/faculty/${f.id}`, { method: 'DELETE' }); flash('Faculty removed.'); reloadAll(); }} className="p-1.5 text-red-300 hover:bg-red-500/15 rounded cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DEPARTMENTS & COURSES */}
        {(section === 'departments' || section === 'courses') && (
          <div className="luxury-card rounded-2xl p-6 space-y-3">
            <h1 className="font-display text-2xl gold-text uppercase">All 17 Engineering Departments & Courses</h1>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {departments.map((d) => (
                <Link key={d.slug} to={`/departments/${d.slug}`} className="p-4 rounded-xl bg-black/45 border border-white/10 hover:border-[#D4AF37]/45 transition">
                  <div className="font-display text-[#F6E2B3]">{d.code} — {d.name}</div>
                  <div className="text-zinc-400 mt-1">{d.duration} • {d.total_credits} Credits</div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ADMISSIONS */}
        {section === 'admissions' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Admission Applications ({admissions.length})</h1>
            {admissions.map((a) => (
              <div key={a.id} className="p-4 rounded-xl bg-black/45 border border-white/10 flex flex-wrap justify-between items-center gap-3 text-xs">
                <div>
                  <div className="font-mono text-[#E6C27A]">{a.application_number} • {a.program_level}</div>
                  <div className="text-sm text-white font-medium">{a.full_name} ({a.email})</div>
                  <div className="text-zinc-400">{a.department_name} • Score: {a.previous_score}</div>
                </div>
                <select
                  value={a.status}
                  onChange={async (e) => {
                    const res = await apiFetch<{ message: string }>(`/api/admin/admissions/${a.id}`, { method: 'PATCH', body: JSON.stringify({ status: e.target.value }) });
                    flash(res.message);
                    reloadAll();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-black border border-[#D4AF37]/40 text-white"
                >
                  {['submitted', 'under_review', 'shortlisted', 'admitted', 'rejected'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            ))}
          </div>
        )}

        {/* PLACEMENT STATS EDITOR */}
        {section === 'placements' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Manage Department Placement Statistics</h1>
            <p className="text-xs text-zinc-400">Authorized administrators can verify and update placement metrics per engineering branch.</p>
            <div className="space-y-3 text-xs">
              {placements.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-black/45 border border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-sm text-[#F6E2B3] font-medium">{p.department_name}</div>
                    <div className="text-zinc-400">Placed: {p.students_placed}/{p.eligible_students} ({p.placement_percentage}%) • Avg ₹{p.average_package_lpa}L • Peak ₹{p.highest_package_lpa}L</div>
                  </div>
                  <button
                    onClick={async () => {
                      const res = await apiFetch<{ message: string }>(`/api/admin/placements/${p.id}`, {
                        method: 'PUT',
                        body: JSON.stringify({ ...p, students_placed: Math.min(p.eligible_students, p.students_placed + 1), is_verified_record: true })
                      });
                      flash(res.message);
                      reloadAll();
                    }}
                    className="px-3.5 py-1.5 rounded-full gold-outline-btn cursor-pointer"
                  >
                    +1 Placed & Mark Verified
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COMPANIES CMS */}
        {section === 'companies' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Manage Recruiting Companies</h1>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const res = await apiFetch<{ message: string }>('/api/admin/companies', { method: 'POST', body: JSON.stringify(compForm) });
              flash(res.message);
              setCompForm({ name: '', logo_text: '', industry: '', avg_package_lpa: 16, highest_package_lpa: 32, introduction: '' });
              reloadAll();
            }} className="grid sm:grid-cols-2 gap-3 text-sm">
              <input required value={compForm.name} onChange={(e) => setCompForm({ ...compForm, name: e.target.value })} placeholder="Company Name (Label as Demo if example)" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input required value={compForm.industry} onChange={(e) => setCompForm({ ...compForm, industry: e.target.value })} placeholder="Industry Sector" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input value={compForm.introduction} onChange={(e) => setCompForm({ ...compForm, introduction: e.target.value })} placeholder="Short Introduction" className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Add Company to Directory</button>
            </form>
            <div className="space-y-2 text-xs">
              {companies.map((c) => (
                <div key={c.id} className="flex justify-between items-center p-3 rounded-xl bg-black/45 border border-white/10">
                  <span><strong className="text-[#F6E2B3]">{c.logo_text}</strong> — {c.name} ({c.industry})</span>
                  <button onClick={async () => { await apiFetch(`/api/admin/companies/${c.id}`, { method: 'DELETE' }); flash('Company deleted.'); reloadAll(); }} className="text-red-300 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NOTICES CMS */}
        {section === 'notices' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Publish Official Notices</h1>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const res = await apiFetch<{ message: string }>('/api/admin/notices', { method: 'POST', body: JSON.stringify(noticeForm) });
              flash(res.message);
              setNoticeForm({ title: '', category: 'Official', audience: 'all', content: '' });
              reloadAll();
            }} className="space-y-3 text-sm">
              <input required value={noticeForm.title} onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })} placeholder="Notice Title" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <textarea required rows={3} value={noticeForm.content} onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })} placeholder="Notice Content" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="px-6 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Publish Notice</button>
            </form>
            <div className="space-y-2 text-xs">{notices.map((n) => <div key={n.id} className="p-3 rounded-xl bg-black/45 border border-white/10">{n.title}</div>)}</div>
          </div>
        )}

        {/* EVENTS, INTERVIEWS, VIDEOS, RESEARCH, GALLERY, SETTINGS */}
        {section === 'events' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Manage Events ({events.length})</h1>
            <form onSubmit={async (e) => { e.preventDefault(); const r = await apiFetch<{ message: string }>('/api/admin/events', { method: 'POST', body: JSON.stringify(eventForm) }); flash(r.message); reloadAll(); }} className="grid sm:grid-cols-2 gap-3 text-sm">
              <input required value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} placeholder="Event Title" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input required value={eventForm.event_date} onChange={(e) => setEventForm({ ...eventForm, event_date: e.target.value })} placeholder="Event Date" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input value={eventForm.summary} onChange={(e) => setEventForm({ ...eventForm, summary: e.target.value })} placeholder="Summary" className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Publish Event</button>
            </form>
          </div>
        )}

        {section === 'interviews' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Student Interviews ({interviews.length})</h1>
            <form onSubmit={async (e) => { e.preventDefault(); const r = await apiFetch<{ message: string }>('/api/admin/interviews', { method: 'POST', body: JSON.stringify(intForm) }); flash(r.message); reloadAll(); }} className="space-y-3 text-sm">
              <input required value={intForm.student_name} onChange={(e) => setIntForm({ ...intForm, student_name: e.target.value })} placeholder="Student Name" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input required value={intForm.quote} onChange={(e) => setIntForm({ ...intForm, quote: e.target.value })} placeholder="Headline Quote" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="px-6 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Add Student Interview</button>
            </form>
          </div>
        )}

        {section === 'videos' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Campus Videos ({videos.length})</h1>
            <form onSubmit={async (e) => { e.preventDefault(); const r = await apiFetch<{ message: string }>('/api/admin/videos', { method: 'POST', body: JSON.stringify(vidForm) }); flash(r.message); reloadAll(); }} className="space-y-3 text-sm">
              <input required value={vidForm.title} onChange={(e) => setVidForm({ ...vidForm, title: e.target.value })} placeholder="Video Title" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input value={vidForm.description} onChange={(e) => setVidForm({ ...vidForm, description: e.target.value })} placeholder="Description" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="px-6 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Add Campus Video</button>
            </form>
          </div>
        )}

        {section === 'research' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Research Projects ({research.length})</h1>
            <form onSubmit={async (e) => { e.preventDefault(); const r = await apiFetch<{ message: string }>('/api/admin/research', { method: 'POST', body: JSON.stringify(resForm) }); flash(r.message); reloadAll(); }} className="space-y-3 text-sm">
              <input required value={resForm.title} onChange={(e) => setResForm({ ...resForm, title: e.target.value })} placeholder="Project Title" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input required value={resForm.lead_faculty} onChange={(e) => setResForm({ ...resForm, lead_faculty: e.target.value })} placeholder="Lead Faculty" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="px-6 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Add Research Project</button>
            </form>
          </div>
        )}

        {section === 'gallery' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Campus Gallery Assets ({gallery.length})</h1>
            <div className="grid sm:grid-cols-3 gap-4">{gallery.map((g) => <img key={g.id} src={g.image_url} alt={g.title} className="w-full h-32 object-cover rounded-xl border border-white/10" />)}</div>
          </div>
        )}

        {section === 'settings' && (
          <div className="luxury-card rounded-2xl p-6 space-y-3 text-xs text-zinc-300">
            <h1 className="font-display text-2xl gold-text uppercase">Platform Security & CMS Settings</h1>
            <p>Role-Based Access Control (RBAC): <strong>Enforced</strong> across Student, Faculty, and Administrator API routes.</p>
            <p>Institutional Approval Gate: <strong>Active</strong> — new student & faculty registrations remain <code>pending_approval</code> until approved here.</p>
            <p>Audit Logging: <strong>Active</strong> — all administrative changes are persisted to <code>audit_logs</code>.</p>
          </div>
        )}
      </div>
    </div>
  );
}
