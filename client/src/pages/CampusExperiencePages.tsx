import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, MapPin, Calendar, Send, CheckCircle2, Sparkles, Compass, Bell } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { VideoPlayer } from '../components/VideoPlayer';

// 1. 360° VIRTUAL CAMPUS TOUR PAGE
export function CampusTourPage() {
  const stops = [
    { id: 'academic', title: 'Academic Blocks & Lecture Amphitheatres', image: '/images/campus-hero.jpg', stats: '17 Engineering Wings • 120 Smart Studios', desc: 'Architectural black-steel and warm-glass academic blocks housing tiered amphitheatres, collaborative design studios, and faculty mentorship hubs.' },
    { id: 'library', title: 'Central Library & 24/7 Knowledge Atrium', image: '/images/campus-library.jpg', stats: '450,000+ Digital Volumes • 24/7 Study Pods', desc: 'Multi-level walnut and glass atrium with soundproof research pods, IEEE/ACM digital archive terminals, and panoramic terrace reading decks.' },
    { id: 'innovation', title: 'AI, Supercomputing & Robotics Innovation Centre', image: '/images/lab-ai-robotics.jpg', stats: 'GPU Supercluster • 6-DOF Cobot Arena', desc: 'Flagship deep-tech laboratory equipped with articulated industrial manipulators, autonomous drone arenas, and high-density GPU racks.' },
    { id: 'engineering', title: 'Aerospace, VLSI & Precision Engineering Complex', image: '/images/lab-engineering.jpg', stats: 'Wind Tunnel • Semiconductor Cleanroom', desc: 'Subsonic wind tunnel, propulsion test stand, mixed-signal VLSI cleanroom, and 5-axis CNC & metal 3D printing facilities.' },
    { id: 'aerial', title: '120-Acre Green Campus, Hostels & Sports Complex', image: '/images/campus-aerial.jpg', stats: '85% Water Recycled • Olympic Sports Complex', desc: 'Net-zero sustainable campus masterplan featuring luxury residential towers, solar microgrids, aquatic center, and landscaped reflecting gardens.' }
  ];
  const [active, setActive] = useState(0);
  const current = stops[active];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">Interactive 360° Experience</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">Campus Virtual Tour</h1>
        <p className="text-sm text-zinc-300 mt-3">Navigate VEYRA University’s architectural blocks, supercomputing laboratories, central library, and student residences.</p>
      </div>

      <div className="luxury-card rounded-3xl p-6 sm:p-8 border-[#D4AF37]/35 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <VideoPlayer
            title={current.title}
            subtitle={current.stats}
            thumbnail={current.image}
            durationLabel="3:45"
            captions={[`Now touring: ${current.title}`, current.desc, `Facility highlights: ${current.stats}`]}
          />
          <div className="p-5 rounded-2xl bg-black/45 border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h2 className="font-display text-xl text-[#F6E2B3]">{current.title}</h2>
              <span className="text-xs px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#E6C27A]">{current.stats}</span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">{current.desc}</p>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs uppercase tracking-widest text-[#E6C27A] mb-2 flex items-center gap-2">
            <Compass className="w-4 h-4" /> Tour Checkpoints
          </p>
          {stops.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActive(idx)}
              className={`w-full p-3 rounded-xl border text-left flex gap-3 items-center transition cursor-pointer ${
                idx === active ? 'bg-[#D4AF37]/15 border-[#E6C27A]' : 'bg-black/40 border-white/10 hover:border-[#D4AF37]/40'
              }`}
            >
              <img src={s.image} alt={s.title} className="w-16 h-12 rounded-lg object-cover shrink-0" />
              <div>
                <div className="text-xs font-semibold text-[#F6E2B3]">{s.title}</div>
                <div className="text-[11px] text-zinc-400">{s.stats}</div>
              </div>
            </button>
          ))}
          <Link to="/admissions" className="w-full mt-4 py-3 rounded-full gold-btn text-xs inline-flex items-center justify-center gap-2">
            Apply for 2026–27 Intake <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

// 2. STUDENT INTERVIEWS LIST & DETAIL PAGE
export function InterviewsListPage() {
  const [interviews, setInterviews] = useState<any[]>([]);
  useEffect(() => { apiFetch('/api/interviews').then(setInterviews).catch(() => {}); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">Beyond The Classroom</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">Student Stories & Interviews</h1>
        <p className="text-sm text-zinc-300 mt-3">Watch student video interviews and read inspiring journeys from VEYRA engineers (illustrative demonstration stories).</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {interviews.map((item) => (
          <Link key={item.slug} to={`/interviews/${item.slug}`} className="luxury-card luxury-card-hover rounded-2xl overflow-hidden flex flex-col">
            <img src={item.thumbnail_url} alt={item.student_name} className="w-full h-56 object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#E6C27A]">{item.year_label} • {item.branch}</span>
                <h2 className="font-display text-xl text-white mt-1">{item.student_name}</h2>
                <p className="font-serif-luxury italic text-sm text-zinc-300 mt-2">“{item.quote}”</p>
              </div>
              <span className="text-xs text-[#E6C27A] font-medium inline-flex items-center gap-1">
                Watch Interview & Read Full Story <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function InterviewDetailPage() {
  const { slug } = useParams();
  const [story, setStory] = useState<any>(null);
  useEffect(() => { apiFetch(`/api/interviews/${slug}`).then(setStory).catch(() => setStory(null)); }, [slug]);

  if (!story) return <div className="min-h-[50vh] flex items-center justify-center text-zinc-400">Loading student interview...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <Link to="/interviews" className="inline-flex items-center gap-2 text-xs text-[#E6C27A] hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Student Interviews
      </Link>
      <VideoPlayer
        title={`${story.student_name} — ${story.branch}`}
        subtitle={story.year_label}
        thumbnail={story.thumbnail_url}
        videoUrl={story.video_url}
        durationLabel={story.duration}
        captions={[`"${story.quote}"`, story.full_story.slice(0, 170)]}
      />
      <div className="luxury-card rounded-3xl p-8 space-y-5">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#E6C27A]">{story.year_label} • {story.branch}</span>
          <h1 className="font-display text-3xl gold-text mt-1">{story.student_name}</h1>
        </div>
        <blockquote className="font-serif-luxury italic text-xl text-[#F6E2B3] border-l-2 border-[#D4AF37] pl-4">
          “{story.quote}”
        </blockquote>
        <p className="text-sm text-zinc-300 leading-relaxed">{story.full_story}</p>
        {story.highlights?.length > 0 && (
          <div className="pt-4 border-t border-white/10">
            <h3 className="font-display text-xs uppercase tracking-widest text-[#E6C27A] mb-3">Key Milestones</h3>
            <div className="flex flex-wrap gap-2">
              {story.highlights.map((h: string) => (
                <span key={h} className="px-3 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs text-[#F6E2B3]">{h}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 3. RESEARCH & INNOVATION PAGE
export function ResearchPage() {
  const [projects, setProjects] = useState<any[]>([]);
  useEffect(() => { apiFetch('/api/research').then(setProjects).catch(() => {}); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">Innovating for a Smarter Tomorrow</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">Research & Innovation</h1>
        <p className="text-sm text-zinc-300 mt-3">Interdisciplinary Centers of Excellence spanning AI & Robotics, Quantum Computing, Clean Energy, Post-Quantum Security, and Smart IoT.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((rp) => (
          <div key={rp.id} className="luxury-card luxury-card-hover rounded-2xl overflow-hidden flex flex-col">
            <img src={rp.image_url || '/images/research-ai.jpg'} alt={rp.title} className="w-full h-48 object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="px-2.5 py-0.5 rounded bg-[#D4AF37]/15 text-[#F6E2B3] text-[11px]">{rp.domain}</span>
                <h2 className="font-display text-lg text-white mt-2">{rp.title}</h2>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{rp.summary}</p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs space-y-1 text-zinc-400">
                <div><strong className="text-zinc-200">Lead:</strong> {rp.lead_faculty}</div>
                <div><strong className="text-zinc-200">Grant:</strong> {rp.grant_amount} ({rp.funding_agency})</div>
                {rp.department_slug && (
                  <Link to={`/departments/${rp.department_slug}`} className="inline-block text-[#E6C27A] hover:underline pt-1">
                    Department of {rp.department_name} →
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 4. ADMISSIONS APPLICATION PAGE
export function AdmissionsPage() {
  const [searchParams] = useSearchParams();
  const [departments, setDepartments] = useState<any[]>([]);
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '', department_id: '', program_level: 'B.Tech',
    previous_score: '', entrance_exam: '', statement_of_purpose: ''
  });
  const [result, setResult] = useState<{ appNo?: string; message?: string; error?: string }>({});

  useEffect(() => {
    apiFetch<any[]>('/api/departments').then((list) => {
      setDepartments(list);
      const branchSlug = searchParams.get('branch');
      const matched = list.find((d) => d.slug === branchSlug) || list[0];
      if (matched) setForm((f) => ({ ...f, department_id: String(matched.id) }));
    });
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult({});
    try {
      const res = await apiFetch<{ application_number: string; message: string }>('/api/admissions', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      setResult({ appNo: res.application_number, message: res.message });
      setForm({ ...form, full_name: '', email: '', phone: '', previous_score: '', entrance_exam: '', statement_of_purpose: '' });
    } catch (err: any) {
      setResult({ error: err.message });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">Admissions 2026–27</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">Apply to VEYRA University</h1>
        <p className="text-sm text-zinc-300 mt-3">Submit your online engineering admission application across B.Tech, M.Tech, and Ph.D. programs.</p>
      </div>

      <div className="luxury-card rounded-3xl p-6 sm:p-10 border-[#D4AF37]/35">
        {result.appNo && (
          <div className="mb-6 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-400/40 text-emerald-200 text-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Application Submitted — {result.appNo}</p>
              <p className="text-xs mt-1">{result.message}</p>
            </div>
          </div>
        )}
        {result.error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-400/40 text-red-200 text-xs">{result.error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs text-[#F6E2B3] mb-1.5">Applicant Full Name *</label>
              <input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs text-[#F6E2B3] mb-1.5">Email Address *</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs text-[#F6E2B3] mb-1.5">Mobile Number *</label>
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs text-[#F6E2B3] mb-1.5">Degree Level *</label>
              <select value={form.program_level} onChange={(e) => setForm({ ...form, program_level: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none">
                <option value="B.Tech">B.Tech (4 Years)</option>
                <option value="M.Tech">M.Tech (2 Years)</option>
                <option value="Ph.D.">Ph.D. Research</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#F6E2B3] mb-1.5">Preferred Engineering Branch *</label>
              <select required value={form.department_id} onChange={(e) => setForm({ ...form, department_id: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none">
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[#F6E2B3] mb-1.5">10+2 / Degree Aggregate Score</label>
              <input value={form.previous_score} onChange={(e) => setForm({ ...form, previous_score: e.target.value })} placeholder="e.g. 94.5% PCM" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#F6E2B3] mb-1.5">Entrance Exam & Rank / Percentile</label>
            <input value={form.entrance_exam} onChange={(e) => setForm({ ...form, entrance_exam: e.target.value })} placeholder="e.g. VEYRA-EET / JEE Main / GATE" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none" />
          </div>

          <div>
            <label className="block text-xs text-[#F6E2B3] mb-1.5">Statement of Purpose & Engineering Interests</label>
            <textarea rows={4} value={form.statement_of_purpose} onChange={(e) => setForm({ ...form, statement_of_purpose: e.target.value })} placeholder="Share your projects, aspirations, and why VEYRA..." className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:border-[#E6C27A] focus:outline-none" />
          </div>

          <button type="submit" className="w-full py-3.5 rounded-full gold-btn text-sm inline-flex items-center justify-center gap-2 cursor-pointer">
            <Sparkles className="w-4 h-4" /> Submit Official Admission Application
          </button>
        </form>
      </div>
    </div>
  );
}

// 5. ABOUT, EVENTS & NOTICES, GALLERY, CONTACT PAGES
export function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">University Heritage & Vision</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">About VEYRA University</h1>
        <p className="font-serif-luxury italic text-lg text-[#F6E2B3] mt-3">“Think Beyond. Engineer the Future.”</p>
      </div>
      <div className="luxury-card rounded-3xl overflow-hidden grid lg:grid-cols-2">
        <img src="/images/campus-hero.jpg" alt="VEYRA Campus" className="w-full h-full min-h-[280px] object-cover" />
        <div className="p-8 space-y-4 text-sm text-zinc-300 leading-relaxed">
          <h2 className="font-display text-2xl gold-text">Reimagining Engineering Education</h2>
          <p>VEYRA University of Engineering & Technology is architected as a multidisciplinary research university where deep mathematical rigor meets hands-on fabrication, supercomputing, and ethical technology leadership.</p>
          <p>Across 17 specialized engineering branches, students learn inside architectural studios, GPU clusters, cleanrooms, wind tunnels, and robotics arenas guided by global faculty researchers.</p>
          <div className="pt-3 flex flex-wrap gap-3">
            <Link to="/departments" className="px-5 py-2.5 rounded-full gold-btn text-xs">Explore 17 Branches</Link>
            <Link to="/academics/faculty" className="px-5 py-2.5 rounded-full gold-outline-btn text-xs">Meet Our Faculty</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventsNoticesPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [notices, setNotices] = useState<any[]>([]);
  useEffect(() => {
    apiFetch('/api/events').then(setEvents).catch(() => {});
    apiFetch('/api/notices').then(setNotices).catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">Stay Updated, Stay Ahead</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">Campus News, Events & Notices</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map((ev) => (
          <div key={ev.id} className="luxury-card rounded-2xl overflow-hidden flex flex-col">
            <img src={ev.image_url || '/images/campus-hero.jpg'} alt={ev.title} className="w-full h-48 object-cover" />
            <div className="p-6 space-y-2 flex-1">
              <div className="text-[11px] uppercase text-[#E6C27A]">{ev.category}</div>
              <h2 className="font-semibold text-lg text-white">{ev.title}</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">{ev.details}</p>
              <div className="pt-3 text-xs text-zinc-400 flex items-center gap-3">
                <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#D4AF37]" /> {ev.event_date}</span>
                <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> {ev.venue}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="luxury-card rounded-3xl p-8">
        <h2 className="font-display text-2xl gold-text uppercase mb-5 flex items-center gap-2">
          <Bell className="w-5 h-5 text-[#D4AF37]" /> Official University Notices
        </h2>
        <div className="space-y-3">
          {notices.map((n) => (
            <div key={n.id} className="p-4 rounded-xl bg-black/45 border border-white/10">
              <div className="flex items-center justify-between text-xs text-[#E6C27A] mb-1">
                <span>{n.category}</span>
                <span className="text-zinc-500">{n.created_at?.slice(0, 10)}</span>
              </div>
              <h3 className="text-sm font-semibold text-white">{n.title}</h3>
              <p className="text-xs text-zinc-400 mt-1">{n.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GalleryPage() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { apiFetch('/api/gallery').then(setItems).catch(() => {}); }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">Architectural & Campus Photography</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">Campus Gallery</h1>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((g) => (
          <div key={g.id} className="luxury-card luxury-card-hover rounded-2xl overflow-hidden">
            <img src={g.image_url} alt={g.title} className="w-full h-56 object-cover" />
            <div className="p-5">
              <span className="text-[10px] uppercase tracking-widest text-[#E6C27A]">{g.category}</span>
              <h2 className="font-display text-base text-white mt-1">{g.title}</h2>
              <p className="text-xs text-zinc-400 mt-1">{g.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('');
    try {
      const res = await apiFetch<{ message: string }>('/api/enquiries', { method: 'POST', body: JSON.stringify(form) });
      setStatus(res.message);
      setForm({ full_name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err: any) {
      setStatus(`Error: ${err.message}`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-5">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A]">University Offices</p>
        <h1 className="font-display text-3xl sm:text-4xl gold-text uppercase">Contact VEYRA</h1>
        <p className="text-sm text-zinc-300">Connect with our Admissions Office, Placement Cell, or Registrar Desk.</p>
        <div className="luxury-card rounded-2xl p-6 space-y-3 text-xs text-zinc-300">
          <div><strong className="text-[#F6E2B3]">Campus Address:</strong> VEYRA Innovation Boulevard, Knowledge City, Sector 14 (Prototype Address)</div>
          <div><strong className="text-[#F6E2B3]">Admissions Desk:</strong> admissions@veyra.edu (Demo)</div>
          <div><strong className="text-[#F6E2B3]">Placement Cell:</strong> placements@veyra.edu (Demo)</div>
        </div>
      </div>
      <div className="lg:col-span-7 luxury-card rounded-3xl p-8 border-[#D4AF37]/35">
        <form onSubmit={submit} className="space-y-4">
          <input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
          <div className="grid sm:grid-cols-2 gap-4">
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
          </div>
          <input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Subject" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
          <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white" />
          <button type="submit" className="w-full py-3.5 rounded-full gold-btn text-sm inline-flex items-center justify-center gap-2 cursor-pointer">
            <Send className="w-4 h-4" /> Send Message
          </button>
          {status && <p className="text-xs text-[#F6E2B3] bg-[#D4AF37]/15 border border-[#D4AF37]/35 p-3 rounded-xl">{status}</p>}
        </form>
      </div>
    </div>
  );
}
