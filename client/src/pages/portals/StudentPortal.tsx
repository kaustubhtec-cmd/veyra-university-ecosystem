import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, User, CalendarCheck, Clock, Award, FileText, BookOpen,
  ClipboardList, CreditCard, Sparkles, Briefcase, TrendingUp, Bell, Settings, LogOut
} from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';

const STUDENT_LINKS = [
  { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/student/profile', label: 'My Profile', icon: User },
  { to: '/student/attendance', label: 'Attendance', icon: CalendarCheck },
  { to: '/student/timetable', label: 'Timetable', icon: Clock },
  { to: '/student/results', label: 'Academic Results', icon: Award },
  { to: '/student/assignments', label: 'Assignments', icon: FileText },
  { to: '/student/study-material', label: 'Study Material', icon: BookOpen },
  { to: '/student/examinations', label: 'Examinations', icon: ClipboardList },
  { to: '/student/fees', label: 'Fee Information', icon: CreditCard },
  { to: '/student/scholarships', label: 'Scholarships', icon: Sparkles },
  { to: '/student/internships', label: 'Internships', icon: Briefcase },
  { to: '/student/placements', label: 'Placements', icon: TrendingUp },
  { to: '/student/notices', label: 'Notices', icon: Bell },
  { to: '/student/settings', label: 'Settings', icon: Settings }
];

export function StudentPortal({ section }: { section: string }) {
  const { pathname } = useLocation();
  const { logout, refresh } = useAuth();
  const [data, setData] = useState<any>(null);
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    apiFetch('/api/student/dashboard').then((res) => {
      setData(res);
      setPhone(res.user?.phone || '');
      setFullName(res.user?.full_name || '');
    }).catch(() => {});
  }, []);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    const res = await apiFetch<{ message: string }>('/api/student/settings', {
      method: 'PUT',
      body: JSON.stringify({ full_name: fullName, phone })
    });
    setMsg(res.message);
    await refresh();
  };

  if (!data) {
    return <div className="min-h-[60vh] flex items-center justify-center text-[#E6C27A] font-display tracking-widest">LOADING STUDENT PORTAL...</div>;
  }

  const { user, profile, attendance, results, assignments, materials, notices, internships, placement, timetable, examinations } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-12 gap-8">
      {/* Sidebar */}
      <aside className="lg:col-span-3 luxury-card rounded-2xl p-4 h-fit space-y-1">
        <div className="p-3 mb-3 rounded-xl bg-black/50 border border-[#D4AF37]/25">
          <p className="font-display text-sm text-[#F6E2B3] truncate">{user.full_name}</p>
          <p className="text-[11px] text-zinc-400">{profile?.student_id}</p>
          <p className="text-[11px] text-[#E6C27A] mt-0.5">{profile?.department_name} • Sem {profile?.semester}</p>
        </div>
        {STUDENT_LINKS.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition ${
                active ? 'gold-btn' : 'text-zinc-300 hover:bg-white/5 hover:text-[#F6E2B3]'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" /> {item.label}
            </Link>
          );
        })}
        <button onClick={logout} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-300 hover:bg-red-500/10 cursor-pointer mt-2">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <div className="lg:col-span-9 space-y-6">
        {section === 'dashboard' && (
          <>
            <div className="luxury-card rounded-2xl p-6 border-[#D4AF37]/35">
              <p className="text-xs uppercase tracking-widest text-[#E6C27A]">Student Portal Dashboard</p>
              <h1 className="font-display text-2xl sm:text-3xl gold-text mt-1">Welcome, {user.full_name}</h1>
              <p className="text-xs text-zinc-400 mt-1">{profile?.course_name} • Semester {profile?.semester} • Academic Year {profile?.academic_year}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{profile?.attendance_percent}%</div><div className="text-xs text-zinc-400">Attendance Summary</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{profile?.cgpa}</div><div className="text-xs text-zinc-400">Cumulative CGPA</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{assignments.length}</div><div className="text-xs text-zinc-400">Active Assignments</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{profile?.fee_status}</div><div className="text-xs text-zinc-400">Tuition Fee Status</div></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="luxury-card rounded-2xl p-5 space-y-3">
                <h2 className="font-display text-sm uppercase text-[#F6E2B3]">Upcoming Assignments</h2>
                {assignments.slice(0, 3).map((a: any) => (
                  <div key={a.id} className="p-3 rounded-xl bg-black/45 border border-white/10 text-xs">
                    <div className="text-[#E6C27A] font-mono">{a.subject_code} • Due {a.due_date}</div>
                    <div className="text-white font-medium mt-0.5">{a.title}</div>
                  </div>
                ))}
              </div>
              <div className="luxury-card rounded-2xl p-5 space-y-3">
                <h2 className="font-display text-sm uppercase text-[#F6E2B3]">Recent Notices</h2>
                {notices.slice(0, 3).map((n: any) => (
                  <div key={n.id} className="p-3 rounded-xl bg-black/45 border border-white/10 text-xs">
                    <div className="text-[#E6C27A]">{n.category}</div>
                    <div className="text-white font-medium mt-0.5">{n.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {section === 'profile' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Student Profile</h1>
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Full Name:</strong><div className="text-white mt-1">{user.full_name}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Student ID:</strong><div className="text-white mt-1">{profile?.student_id}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Email:</strong><div className="text-white mt-1">{user.email}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Department:</strong><div className="text-white mt-1">{profile?.department_name}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Faculty Advisor:</strong><div className="text-white mt-1">{profile?.advisor_name}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#E6C27A]">Scholarship:</strong><div className="text-white mt-1">{profile?.scholarship_name}</div></div>
            </div>
          </div>
        )}

        {section === 'attendance' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Attendance Ledger ({profile?.attendance_percent}%)</h1>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#D4AF37]/25 text-[#E6C27A] uppercase"><tr><th className="py-2">Date</th><th className="py-2">Subject</th><th className="py-2">Status</th></tr></thead>
              <tbody className="divide-y divide-white/5 text-zinc-300">
                {attendance.map((a: any) => (
                  <tr key={a.id}><td className="py-2.5">{a.date}</td><td className="py-2.5">{a.subject_code} — {a.subject_name}</td><td className={`py-2.5 uppercase font-medium ${a.status === 'present' ? 'text-emerald-300' : a.status === 'late' ? 'text-amber-300' : 'text-red-300'}`}>{a.status}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === 'timetable' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Weekly Class Timetable</h1>
            <div className="space-y-3">
              {timetable.map((t: any) => (
                <div key={t.day} className="p-4 rounded-xl bg-black/45 border border-white/10">
                  <div className="text-sm font-display text-[#F6E2B3] mb-2">{t.day}</div>
                  <div className="grid sm:grid-cols-3 gap-2 text-xs text-zinc-300">
                    {t.slots.map((s: string, i: number) => <div key={i} className="p-2 rounded bg-white/5">{s}</div>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'results' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Academic Results (CGPA: {profile?.cgpa})</h1>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#D4AF37]/25 text-[#E6C27A] uppercase"><tr><th className="py-2">Code</th><th className="py-2">Subject</th><th className="py-2">Marks</th><th className="py-2">Grade</th><th className="py-2">Points</th></tr></thead>
              <tbody className="divide-y divide-white/5 text-zinc-300">
                {results.map((r: any) => (
                  <tr key={r.id}><td className="py-2.5 font-mono text-[#F6E2B3]">{r.subject_code}</td><td className="py-2.5 text-white">{r.subject_name}</td><td className="py-2.5">{r.marks_obtained}/{r.max_marks}</td><td className="py-2.5 text-emerald-300 font-semibold">{r.grade}</td><td className="py-2.5">{r.grade_points}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === 'assignments' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Course Assignments</h1>
            {assignments.map((a: any) => (
              <div key={a.id} className="p-4 rounded-xl bg-black/45 border border-white/10 space-y-1 text-xs">
                <div className="flex justify-between text-[#E6C27A]"><span className="font-mono">{a.subject_code}</span><span>Due: {a.due_date} • {a.max_marks} Marks</span></div>
                <div className="text-sm font-semibold text-white">{a.title}</div>
                <p className="text-zinc-400">{a.description}</p>
              </div>
            ))}
          </div>
        )}

        {section === 'study-material' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Study Materials & Lecture Notes</h1>
            {materials.map((m: any) => (
              <div key={m.id} className="p-4 rounded-xl bg-black/45 border border-white/10 flex flex-wrap justify-between items-center gap-3 text-xs">
                <div>
                  <div className="text-[#E6C27A] font-mono">{m.subject_code} • {m.resource_type}</div>
                  <div className="text-sm text-white font-medium mt-0.5">{m.title}</div>
                </div>
                <a href={m.file_url || '#'} className="px-4 py-1.5 rounded-full gold-outline-btn">Download</a>
              </div>
            ))}
          </div>
        )}

        {section === 'examinations' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Upcoming Examinations</h1>
            {examinations.map((ex: any, i: number) => (
              <div key={i} className="p-4 rounded-xl bg-black/45 border border-white/10 flex flex-wrap justify-between gap-2 text-xs">
                <div><div className="text-[#E6C27A] font-mono">{ex.subject_code}</div><div className="text-sm text-white font-medium">{ex.subject_name}</div></div>
                <div className="text-right text-zinc-300"><div>{ex.date} • {ex.time}</div><div className="text-zinc-500">{ex.venue}</div></div>
              </div>
            ))}
          </div>
        )}

        {section === 'fees' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Fee Ledger</h1>
            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><div className="text-zinc-400">Current Status</div><div className="text-xl font-display text-emerald-300 mt-1">{profile?.fee_status}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><div className="text-zinc-400">Outstanding Balance</div><div className="text-xl font-display gold-text mt-1">₹{profile?.fee_balance || 0}</div></div>
              <div className="p-4 rounded-xl bg-black/45 border border-white/10"><div className="text-zinc-400">Academic Year</div><div className="text-xl font-display text-white mt-1">{profile?.academic_year}</div></div>
            </div>
          </div>
        )}

        {section === 'scholarships' && (
          <div className="luxury-card rounded-2xl p-6 space-y-3">
            <h1 className="font-display text-2xl gold-text uppercase">Scholarships & Financial Aid</h1>
            <div className="p-5 rounded-xl bg-black/45 border border-[#D4AF37]/30">
              <div className="text-xs text-[#E6C27A] uppercase">Active Award</div>
              <div className="text-lg font-display text-white mt-1">{profile?.scholarship_name || 'Eligible for Merit Review'}</div>
              <p className="text-xs text-zinc-400 mt-2">Maintained by keeping CGPA ≥ 8.5 and attendance ≥ 85% across semesters.</p>
            </div>
          </div>
        )}

        {section === 'internships' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Internship Updates</h1>
            {internships.map((i: any) => (
              <div key={i.id} className="p-4 rounded-xl bg-black/45 border border-white/10 flex flex-wrap justify-between gap-2 text-xs">
                <div><div className="text-[#E6C27A]">{i.company_name}</div><div className="text-sm text-white font-medium">{i.title}</div><div className="text-zinc-400">{i.location} • {i.duration}</div></div>
                <div className="text-emerald-300 font-semibold">{i.stipend}</div>
              </div>
            ))}
          </div>
        )}

        {section === 'placements' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Department Placement Updates</h1>
            {placement && (
              <div className="grid sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-black/45 border border-white/10"><div className="text-zinc-400">Dept Placement Rate</div><div className="text-2xl font-display gold-text">{placement.placement_percentage}%</div></div>
                <div className="p-4 rounded-xl bg-black/45 border border-white/10"><div className="text-zinc-400">Average Package</div><div className="text-2xl font-display gold-text">₹{placement.average_package_lpa} LPA</div></div>
                <div className="p-4 rounded-xl bg-black/45 border border-white/10"><div className="text-zinc-400">Highest Package</div><div className="text-2xl font-display gold-text">₹{placement.highest_package_lpa} LPA</div></div>
              </div>
            )}
            <Link to="/placements" className="inline-block px-5 py-2.5 rounded-full gold-btn text-xs">Open Full Placement Portal →</Link>
          </div>
        )}

        {section === 'notices' && (
          <div className="luxury-card rounded-2xl p-6 space-y-3">
            <h1 className="font-display text-2xl gold-text uppercase">Student Notices & Announcements</h1>
            {notices.map((n: any) => (
              <div key={n.id} className="p-4 rounded-xl bg-black/45 border border-white/10 text-xs">
                <div className="text-[#E6C27A]">{n.category} • {n.created_at?.slice(0, 10)}</div>
                <div className="text-sm text-white font-medium mt-0.5">{n.title}</div>
                <p className="text-zinc-400 mt-1">{n.content}</p>
              </div>
            ))}
          </div>
        )}

        {section === 'settings' && (
          <div className="luxury-card rounded-2xl p-6 space-y-4">
            <h1 className="font-display text-2xl gold-text uppercase">Account Settings</h1>
            <form onSubmit={saveSettings} className="space-y-4 max-w-md">
              <div><label className="block text-xs text-[#F6E2B3] mb-1">Full Name</label><input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" /></div>
              <div><label className="block text-xs text-[#F6E2B3] mb-1">Mobile Number</label><input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white" /></div>
              <button type="submit" className="px-6 py-2.5 rounded-full gold-btn text-xs cursor-pointer">Save Changes</button>
              {msg && <p className="text-xs text-emerald-300">{msg}</p>}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
