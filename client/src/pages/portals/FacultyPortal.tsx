import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, User, BookOpen, CalendarCheck, FileText, Users, Bell, Upload, Settings, LogOut
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

const FACULTY_LINKS = [
  { to: '/faculty/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/faculty/profile', label: 'Faculty Profile', icon: User },
  { to: '/faculty/classes', label: 'Assigned Classes', icon: BookOpen },
  { to: '/faculty/attendance', label: 'Mark Attendance', icon: CalendarCheck },
  { to: '/faculty/assignments', label: 'Assignments', icon: FileText },
  { to: '/faculty/students', label: 'Students & Performance', icon: Users },
  { to: '/faculty/study-material', label: 'Study Materials', icon: Upload },
  { to: '/faculty/notices', label: 'Notices', icon: Bell },
  { to: '/faculty/settings', label: 'Settings', icon: Settings }
];

export function FacultyPortal({ section }: { section: string }) {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const [data, setData] = useState<any>(null);
  const [feedback, setFeedback] = useState('');

  // Action forms
  const [attForm, setAttForm] = useState({ student_user_id: '', subject_code: 'AIML306', subject_name: 'Generative AI & Foundation Models', date: '2026-04-22', status: 'present' });
  const [assignForm, setAssignForm] = useState({ subject_code: 'AIML306', title: '', description: '', due_date: '2026-05-15', max_marks: 100 });
  const [matForm, setMatForm] = useState({ subject_code: 'AIML306', title: '', resource_type: 'Lecture Notes', file_url: '/api/syllabus/ai-ml' });
  const [noticeForm, setNoticeForm] = useState({ title: '', category: 'Department Announcement', audience: 'student', content: '' });

  const load = () => {
    apiFetch('/api/faculty-portal/dashboard').then((res) => {
      setData(res);
      if (res.students?.[0]) setAttForm((f) => ({ ...f, student_user_id: String(res.students[0].user_id) }));
    }).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const submitAction = async (url: string, body: any, reset?: () => void) => {
    setFeedback('');
    try {
      const res = await apiFetch<{ message: string }>(url, { method: 'POST', body: JSON.stringify(body) });
      setFeedback(res.message);
      reset?.();
      load();
    } catch (err: any) {
      setFeedback(`Error: ${err.message}`);
    }
  };

  if (!data) {
    return <div className="min-h-[60vh] flex items-center justify-center text-[#E6C27A] font-display tracking-widest">LOADING FACULTY PORTAL...</div>;
  }

  const { user, profile, students, subjects, assignments, materials, notices, recentAttendance } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-12 gap-8">
      <aside className="lg:col-span-3 luxury-card rounded-2xl p-4 h-fit space-y-1">
        <div className="p-3 mb-3 rounded-xl bg-black/50 border border-[#D4AF37]/25">
          <p className="font-display text-sm text-[#F6E2B3] truncate">{user.full_name}</p>
          <p className="text-[11px] text-zinc-400">{profile?.designation}</p>
          <p className="text-[11px] text-[#E6C27A] mt-0.5">{profile?.department_name}</p>
        </div>
        {FACULTY_LINKS.map((item) => {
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
        {feedback && <div className="p-3.5 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F6E2B3] text-xs">{feedback}</div>}

        {section === 'dashboard' && (
          <>
            <div className="luxury-card rounded-2xl p-6 border-[#D4AF37]/35">
              <p className="text-xs uppercase tracking-widest text-[#E6C27A]">Faculty Academic Workspace</p>
              <h1 className="font-display text-2xl sm:text-3xl gold-text mt-1">Welcome, {user.full_name}</h1>
              <p className="text-xs text-zinc-400 mt-1">{profile?.designation} • Department of {profile?.department_name}</p>
            </div>
            <div className="grid sm:grid-cols-4 gap-4">
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{subjects.length}</div><div className="text-xs text-zinc-400">Assigned Subjects</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{students.length}</div><div className="text-xs text-zinc-400">Active Students</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{assignments.length}</div><div className="text-xs text-zinc-400">Assignments Issued</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{materials.length}</div><div className="text-xs text-zinc-400">Uploaded Materials</div></div>
            </div>
          </>
        )}

        {section === 'profile' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Faculty Profile</h1>
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Employee ID:</strong><div className="text-white mt-1">{profile?.employee_id}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Department:</strong><div className="text-white mt-1">{profile?.department_name}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Specialisation:</strong><div className="text-white mt-1">{profile?.specialisation}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Office:</strong><div className="text-white mt-1">{profile?.office_location}</div></div>
            </div>
            {profile?.slug && <Link to={`/academics/faculty/${profile.slug}`} className="inline-block text-xs text-[#E6C27A] hover:underline">View Public Faculty Profile →</Link>}
          </div>
        )}

        {section === 'classes' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Assigned Subjects & Class Schedule</h1>
            <div className="grid sm:grid-cols-2 gap-3">
              {subjects.map((s: any) => (
                <div key={s.id} className="p-4 rounded-xl bg-black/45 border border-white/10 text-xs">
                  <div className="font-mono text-[#E6C27A]">{s.code} • Sem {s.semester_number}</div>
                  <div className="text-sm text-white font-medium mt-0.5">{s.name}</div>
                  <div className="text-zinc-400 mt-1">{s.credits} Credits • {s.lab_hours} Lab Hrs/Wk</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'attendance' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Record Student Attendance</h1>
            <form onSubmit={(e) => { e.preventDefault(); submitAction('/api/faculty-portal/attendance', attForm); }} className="grid sm:grid-cols-2 gap-4 text-sm">
              <select value={attForm.student_user_id} onChange={(e) => setAttForm({ ...attForm, student_user_id: e.target.value })} className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white">
                {students.map((st: any) => <option key={st.user_id} value={st.user_id}>{st.full_name} ({st.student_id})</option>)}
              </select>
              <input value={attForm.subject_code} onChange={(e) => setAttForm({ ...attForm, subject_code: e.target.value })} placeholder="Subject Code" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input type="date" value={attForm.date} onChange={(e) => setAttForm({ ...attForm, date: e.target.value })} className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <select value={attForm.status} onChange={(e) => setAttForm({ ...attForm, status: e.target.value })} className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white">
                <option value="present">Present</option><option value="absent">Absent</option><option value="late">Late</option>
              </select>
              <button type="submit" className="sm:col-span-2 py-3 rounded-full gold-btn text-xs cursor-pointer">Save Attendance Entry</button>
            </form>
            <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
              <div className="text-[#E6C27A] uppercase">Recent Attendance Entries</div>
              {recentAttendance.slice(0, 6).map((a: any) => (
                <div key={a.id} className="flex justify-between p-2.5 rounded-lg bg-black/40 border border-white/5">
                  <span>{a.student_name} • {a.subject_code}</span>
                  <span className="uppercase text-[#F6E2B3]">{a.date} — {a.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'assignments' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Publish Assignment</h1>
            <form onSubmit={(e) => { e.preventDefault(); submitAction('/api/faculty-portal/assignments', assignForm, () => setAssignForm({ ...assignForm, title: '', description: '' })); }} className="space-y-3 text-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                <input required value={assignForm.subject_code} onChange={(e) => setAssignForm({ ...assignForm, subject_code: e.target.value })} placeholder="Subject Code" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
                <input required type="date" value={assignForm.due_date} onChange={(e) => setAssignForm({ ...assignForm, due_date: e.target.value })} className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              </div>
              <input required value={assignForm.title} onChange={(e) => setAssignForm({ ...assignForm, title: e.target.value })} placeholder="Assignment Title" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <textarea required rows={3} value={assignForm.description} onChange={(e) => setAssignForm({ ...assignForm, description: e.target.value })} placeholder="Instructions & grading rubric..." className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="px-6 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Publish Assignment</button>
            </form>
            <div className="space-y-2 pt-3 border-t border-white/10 text-xs">
              {assignments.map((a: any) => (
                <div key={a.id} className="p-3 rounded-xl bg-black/45 border border-white/10">
                  <div className="text-[#E6C27A] font-mono">{a.subject_code} • Due {a.due_date}</div>
                  <div className="text-white font-medium">{a.title}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'students' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Enrolled Students & Performance</h1>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#D4AF37]/25 text-[#E6C27A] uppercase"><tr><th className="py-2">Student ID</th><th className="py-2">Name</th><th className="py-2">Department</th><th className="py-2">Sem</th><th className="py-2">CGPA</th><th className="py-2">Attendance</th></tr></thead>
              <tbody className="divide-y divide-white/5 text-zinc-300">
                {students.map((s: any) => (
                  <tr key={s.user_id}><td className="py-2.5 font-mono text-[#F6E2B3]">{s.student_id}</td><td className="py-2.5 text-white">{s.full_name}</td><td className="py-2.5">{s.department_name}</td><td className="py-2.5">{s.semester}</td><td className="py-2.5">{s.cgpa}</td><td className="py-2.5">{s.attendance_percent}%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === 'study-material' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Upload Study Material</h1>
            <form onSubmit={(e) => { e.preventDefault(); submitAction('/api/faculty-portal/study-material', matForm, () => setMatForm({ ...matForm, title: '' })); }} className="grid sm:grid-cols-2 gap-3 text-sm">
              <input required value={matForm.subject_code} onChange={(e) => setMatForm({ ...matForm, subject_code: e.target.value })} placeholder="Subject Code" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input required value={matForm.resource_type} onChange={(e) => setMatForm({ ...matForm, resource_type: e.target.value })} placeholder="Type (Lecture Slides / Lab Manual)" className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <input required value={matForm.title} onChange={(e) => setMatForm({ ...matForm, title: e.target.value })} placeholder="Resource Title" className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="sm:col-span-2 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Publish Study Resource</button>
            </form>
            <div className="space-y-2 text-xs">
              {materials.map((m: any) => <div key={m.id} className="p-3 rounded-xl bg-black/45 border border-white/10"><span className="text-[#E6C27A] font-mono">{m.subject_code}</span> — {m.title}</div>)}
            </div>
          </div>
        )}

        {section === 'notices' && (
          <div className="luxury-card rounded-2xl p-6 space-y-5">
            <h1 className="font-display text-2xl gold-text uppercase">Department Announcements & Notices</h1>
            <form onSubmit={(e) => { e.preventDefault(); submitAction('/api/faculty-portal/notices', noticeForm, () => setNoticeForm({ ...noticeForm, title: '', content: '' })); }} className="space-y-3 text-sm">
              <input required value={noticeForm.title} onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })} placeholder="Announcement Title" className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <textarea required rows={3} value={noticeForm.content} onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })} placeholder="Notice details..." className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white" />
              <button type="submit" className="px-6 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Publish Notice</button>
            </form>
            <div className="space-y-2 text-xs">
              {notices.map((n: any) => <div key={n.id} className="p-3 rounded-xl bg-black/45 border border-white/10"><div className="text-[#E6C27A]">{n.category}</div><div className="text-white font-medium">{n.title}</div></div>)}
            </div>
          </div>
        )}

        {section === 'settings' && (
          <div className="luxury-card rounded-2xl p-6 space-y-3">
            <h1 className="font-display text-2xl gold-text uppercase">Faculty Settings</h1>
            <p className="text-xs text-zinc-400">Signed in as {user.email}. Role: Faculty (RBAC Verified).</p>
          </div>
        )}
      </div>
    </div>
  );
}
