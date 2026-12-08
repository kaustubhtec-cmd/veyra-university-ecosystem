import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight, Download, BookOpen, CheckCircle2, FlaskConical, Users, Briefcase,
  Cpu, Newspaper, Send, GraduationCap, Calendar, Building2, TrendingUp
} from 'lucide-react';
import { apiFetch } from '../lib/api';

export function DepartmentDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeSem, setActiveSem] = useState(1);

  const [enquiry, setEnquiry] = useState({ full_name: '', email: '', phone: '', message: '' });
  const [enquiryStatus, setEnquiryStatus] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setActiveSem(1);
    apiFetch(`/api/departments/${slug}`)
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  const submitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryStatus('');
    try {
      const res = await apiFetch<{ message: string }>('/api/enquiries', {
        method: 'POST',
        body: JSON.stringify({
          ...enquiry,
          department_slug: slug,
          subject: `Department Admission Enquiry — ${data?.department?.name}`
        })
      });
      setEnquiryStatus(res.message);
      setEnquiry({ full_name: '', email: '', phone: '', message: '' });
    } catch (err: any) {
      setEnquiryStatus(`Error: ${err.message}`);
    }
  };

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center text-[#E6C27A] font-display tracking-widest">LOADING DEPARTMENT...</div>;
  }
  if (error || !data) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl gold-text mb-3">Department Not Found</h1>
        <p className="text-zinc-400 mb-6">{error}</p>
        <Link to="/departments" className="px-6 py-3 rounded-full gold-btn text-sm">Browse All 17 Branches</Link>
      </div>
    );
  }

  const { department: dept, semesters, faculty, placement, recruiters, internships, related_departments } = data;
  const currentSemObj = semesters.find((s: any) => s.semester_number === activeSem) || semesters[0];

  return (
    <div>
      {/* A. DEPARTMENT HERO */}
      <section className="relative min-h-[56vh] flex items-end overflow-hidden border-b border-[#D4AF37]/25">
        <img src={dept.hero_image} alt={dept.name} className="absolute inset-0 w-full h-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/75 to-black/35" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 w-full">
          <div className="flex flex-wrap items-center gap-2 mb-4 text-xs">
            <Link to="/departments" className="text-zinc-400 hover:text-[#F6E2B3]">All Engineering Branches</Link>
            <span className="text-zinc-600">/</span>
            <span className="px-2.5 py-0.5 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F6E2B3] font-display">{dept.code}</span>
            <span className="px-2.5 py-0.5 rounded bg-white/10 text-zinc-300">{dept.program_status_label}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl gold-text leading-tight max-w-4xl">
            Department of {dept.name}
          </h1>
          <p className="text-sm sm:text-lg text-zinc-200 max-w-3xl mt-4 leading-relaxed">{dept.tagline}</p>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link to={`/admissions?branch=${dept.slug}`} className="px-7 py-3 rounded-full gold-btn text-sm inline-flex items-center gap-2">
              Apply Now <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`/api/syllabus/${dept.slug}`} className="px-6 py-3 rounded-full gold-outline-btn text-sm inline-flex items-center gap-2">
              <Download className="w-4 h-4" /> Download Syllabus
            </a>
            <a href="#curriculum" className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#E6C27A]" /> Explore Curriculum
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* B. DEPARTMENT OVERVIEW */}
        <section className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-2xl gold-text uppercase mb-3">Department Overview</h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{dept.introduction}</p>
            </div>

            <div className="luxury-card rounded-2xl p-6">
              <h3 className="font-display text-sm tracking-widest uppercase text-[#F6E2B3] mb-2">Vision</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{dept.vision}</p>
            </div>

            <div className="luxury-card rounded-2xl p-6">
              <h3 className="font-display text-sm tracking-widest uppercase text-[#F6E2B3] mb-3">Mission</h3>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                {dept.mission.map((m: string, i: number) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="luxury-card rounded-2xl p-6">
              <h3 className="font-display text-sm tracking-widest uppercase text-[#F6E2B3] mb-3">Educational Objectives (PEOs)</h3>
              <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
                {dept.peos.map((p: string, i: number) => <li key={i}>• {p}</li>)}
              </ul>
            </div>

            <div className="luxury-card rounded-2xl p-6">
              <h3 className="font-display text-sm tracking-widest uppercase text-[#F6E2B3] mb-3">Programme Outcomes (POs)</h3>
              <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed">
                {dept.pos.map((p: string, i: number) => <li key={i}>• {p}</li>)}
              </ul>
            </div>

            <div className="luxury-card rounded-2xl p-6 border-[#D4AF37]/35">
              <h3 className="font-display text-sm tracking-widest uppercase text-[#F6E2B3] mb-3">Learning Opportunities</h3>
              <div className="flex flex-wrap gap-2">
                {dept.learning_opportunities.map((l: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-[#D4AF37]/12 border border-[#D4AF37]/25 text-xs text-[#F6E2B3]">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* C. ACADEMIC INFORMATION & SEMESTER-WISE SYLLABUS */}
        <section id="curriculum" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl gold-text uppercase">Academic Information & Curriculum</h2>
              <p className="text-sm text-zinc-400 mt-1">8-Semester credit structure, laboratory sessions, eligibility, and academic calendar</p>
            </div>
            <a href={`/api/syllabus/${dept.slug}`} className="px-5 py-2.5 rounded-full gold-outline-btn text-xs inline-flex items-center gap-2">
              <Download className="w-3.5 h-3.5" /> Download Complete Syllabus
            </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="luxury-card rounded-2xl p-5">
              <div className="text-xs uppercase text-[#E6C27A] mb-1">Course Duration & Credits</div>
              <div className="text-base font-semibold text-white">{dept.duration}</div>
              <div className="text-xs text-zinc-400 mt-1">Total Credits: {dept.total_credits}</div>
            </div>
            <div className="luxury-card rounded-2xl p-5">
              <div className="text-xs uppercase text-[#E6C27A] mb-1">Eligibility</div>
              <div className="text-xs text-zinc-300 leading-relaxed">{dept.eligibility}</div>
            </div>
            <div className="luxury-card rounded-2xl p-5">
              <div className="text-xs uppercase text-[#E6C27A] mb-1">Admission Requirements</div>
              <div className="text-xs text-zinc-300 leading-relaxed">{dept.admission_requirements}</div>
            </div>
          </div>

          {/* Interactive 8-Semester Tabs */}
          <div className="luxury-card rounded-2xl p-6">
            <div className="flex flex-wrap gap-2 mb-6">
              {semesters.map((s: any) => (
                <button
                  key={s.semester_number}
                  onClick={() => setActiveSem(s.semester_number)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                    activeSem === s.semester_number
                      ? 'gold-btn'
                      : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                  }`}
                >
                  Sem {s.semester_number}
                </button>
              ))}
            </div>

            {currentSemObj && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="font-display text-lg text-[#F6E2B3]">{currentSemObj.title}</h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#F6E2B3]">
                    {currentSemObj.total_credits} Semester Credits
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-[#D4AF37]/25 text-[#E6C27A] text-xs uppercase">
                      <tr>
                        <th className="py-3 pr-4">Code</th>
                        <th className="py-3 pr-4">Subject Title</th>
                        <th className="py-3 pr-4">Category</th>
                        <th className="py-3 pr-4">Credits</th>
                        <th className="py-3">Lab Hrs/Wk</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-zinc-300">
                      {currentSemObj.subjects.map((sub: any) => (
                        <tr key={sub.id} className="hover:bg-white/[0.02]">
                          <td className="py-3 pr-4 font-mono text-[#F6E2B3]">{sub.code}</td>
                          <td className="py-3 pr-4 font-medium text-white">{sub.name}</td>
                          <td className="py-3 pr-4">{sub.subject_type}</td>
                          <td className="py-3 pr-4">{sub.credits}</td>
                          <td className="py-3">{sub.lab_hours} hrs</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Academic Calendar */}
          <div className="luxury-card rounded-2xl p-6">
            <h3 className="font-display text-sm uppercase tracking-widest text-[#F6E2B3] mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#D4AF37]" /> Academic Calendar Highlights
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {dept.academic_calendar.map((c: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl bg-black/45 border border-white/10">
                  <div className="text-xs font-semibold text-[#E6C27A] mb-1.5">{c.term}</div>
                  <div className="text-xs text-zinc-400 leading-relaxed">{c.milestone}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* D. LABORATORY INFORMATION */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl gold-text uppercase flex items-center gap-2.5">
            <FlaskConical className="w-6 h-6 text-[#D4AF37]" /> Specialized Laboratories
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {dept.laboratories.map((lab: any, i: number) => (
              <div key={i} className="luxury-card rounded-2xl overflow-hidden">
                <img src={lab.image} alt={lab.name} className="w-full h-52 object-cover" />
                <div className="p-6 space-y-3 text-xs">
                  <h3 className="font-display text-lg text-[#F6E2B3]">{lab.name}</h3>
                  <div><strong className="text-zinc-200">Equipment:</strong> <span className="text-zinc-400">{lab.equipment}</span></div>
                  <div><strong className="text-zinc-200">Software Stack:</strong> <span className="text-zinc-400">{lab.software}</span></div>
                  <div><strong className="text-zinc-200">Key Experiments:</strong> <span className="text-zinc-400">{lab.experiments}</span></div>
                  <div><strong className="text-zinc-200">Lab Projects:</strong> <span className="text-zinc-400">{lab.projects}</span></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* E. DEPARTMENT FACULTY */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl gold-text uppercase flex items-center gap-2.5">
              <Users className="w-6 h-6 text-[#D4AF37]" /> Meet Our Faculty (Demo Profiles)
            </h2>
            <Link to="/academics/faculty" className="text-xs text-[#E6C27A] hover:underline">View Full Faculty Directory →</Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faculty.map((f: any) => (
              <Link key={f.id} to={`/academics/faculty/${f.slug}`} className="luxury-card luxury-card-hover rounded-2xl p-5 flex gap-4 items-center">
                <img src={f.photo_url} alt={f.full_name} className="w-20 h-20 rounded-xl object-cover border border-[#D4AF37]/40 shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-semibold text-white text-sm truncate">{f.full_name}</h3>
                  <p className="text-xs text-[#E6C27A] truncate">{f.designation}</p>
                  <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1">{f.specialisation}</p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{f.experience_years}+ Yrs Experience • {f.qualifications.split(',')[0]}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* F. STUDENT PROJECTS */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl gold-text uppercase flex items-center gap-2.5">
            <Cpu className="w-6 h-6 text-[#D4AF37]" /> Student Projects & Research Showcases
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {dept.student_projects.map((p: any, i: number) => (
              <div key={i} className="luxury-card rounded-2xl overflow-hidden grid sm:grid-cols-5">
                <img src={p.image} alt={p.title} className="sm:col-span-2 w-full h-full min-h-[170px] object-cover" />
                <div className="sm:col-span-3 p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-[#F6E2B3] text-base">{p.title}</h3>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{p.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {(p.technologies || []).map((t: string) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-white/5 border border-[#D4AF37]/25 text-[11px] text-zinc-200">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* G. CAREER OPPORTUNITIES & H. PLACEMENTS */}
        <section className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 luxury-card rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-xl gold-text uppercase flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#D4AF37]" /> Career Opportunities
            </h2>
            <div>
              <div className="text-xs uppercase text-[#E6C27A] mb-2">Target Career Roles</div>
              <div className="flex flex-wrap gap-2">
                {(dept.career_opportunities?.paths || []).map((p: string) => (
                  <span key={p} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-200">{p}</span>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 text-xs pt-2">
              <div>
                <div className="text-[#E6C27A] uppercase mb-1">Industry Sectors</div>
                <p className="text-zinc-400">{(dept.career_opportunities?.sectors || []).join(', ')}</p>
              </div>
              <div>
                <div className="text-[#E6C27A] uppercase mb-1">Core Skills Built</div>
                <p className="text-zinc-400">{(dept.career_opportunities?.skills || []).join(', ')}</p>
              </div>
            </div>
            <div className="text-xs text-zinc-300 pt-2 border-t border-white/10">
              <strong className="text-[#F6E2B3]">Higher Education:</strong> {dept.career_opportunities?.higherEd}
            </div>
          </div>

          <div className="lg:col-span-6 luxury-card rounded-2xl p-6 space-y-5 border-[#D4AF37]/35">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl gold-text uppercase flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#D4AF37]" /> {dept.short_name} Placements
              </h2>
              <Link to={`/placements/departments/${dept.slug}`} className="text-xs text-[#E6C27A] hover:underline">
                Full Placement Analytics →
              </Link>
            </div>
            {placement && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-xl bg-black/50 border border-white/10">
                  <div className="font-display text-xl gold-text">{placement.placement_percentage}%</div>
                  <div className="text-[10px] text-zinc-400 uppercase mt-0.5">Placed</div>
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-white/10">
                  <div className="font-display text-xl gold-text">₹{placement.average_package_lpa}L</div>
                  <div className="text-[10px] text-zinc-400 uppercase mt-0.5">Avg Pkg</div>
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-white/10">
                  <div className="font-display text-xl gold-text">₹{placement.highest_package_lpa}L</div>
                  <div className="text-[10px] text-zinc-400 uppercase mt-0.5">Highest</div>
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-white/10">
                  <div className="font-display text-xl gold-text">{placement.internship_offers}</div>
                  <div className="text-[10px] text-zinc-400 uppercase mt-0.5">Internships</div>
                </div>
              </div>
            )}
            <div>
              <div className="text-xs uppercase text-zinc-400 mb-2">Demonstration Recruiters Hiring from {dept.short_name}</div>
              <div className="flex flex-wrap gap-2">
                {recruiters.map((c: any) => (
                  <Link key={c.slug} to={`/placements/companies/${c.slug}`} className="px-3 py-1.5 rounded-lg bg-white/5 border border-[#D4AF37]/25 hover:border-[#E6C27A] text-xs text-[#F6E2B3]">
                    {c.logo_text}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={`/api/placements/report/${dept.slug}`} className="px-4 py-2 rounded-full gold-outline-btn text-xs inline-flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" /> Download {dept.code} Placement Report
              </a>
              <Link to="/placements/internships" className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-xs text-zinc-200">
                View {internships.length} Active Internships
              </Link>
            </div>
          </div>
        </section>

        {/* I. DEPARTMENT NEWS & J. RELATED + ADMISSION ENQUIRY */}
        <section className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <div className="luxury-card rounded-2xl p-6">
              <h2 className="font-display text-xl gold-text uppercase mb-4 flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-[#D4AF37]" /> Department News & Events
              </h2>
              <div className="space-y-3">
                {dept.department_news.map((n: any, i: number) => (
                  <div key={i} className="p-4 rounded-xl bg-black/45 border border-white/10">
                    <div className="flex items-center justify-between text-[11px] text-[#E6C27A] mb-1">
                      <span>{n.type}</span>
                      <span className="text-zinc-500">{n.date}</span>
                    </div>
                    <p className="text-sm text-white font-medium">{n.title}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="luxury-card rounded-2xl p-6">
              <h3 className="font-display text-base text-[#F6E2B3] uppercase mb-3 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#D4AF37]" /> Related Engineering Branches
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {related_departments.map((rd: any) => (
                  <Link key={rd.slug} to={`/departments/${rd.slug}`} className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#D4AF37]/45 transition">
                    <div className="text-xs font-display text-[#F6E2B3]">{rd.name}</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5 line-clamp-1">{rd.tagline}</div>
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex gap-3 text-xs">
                <Link to="/interviews" className="text-[#E6C27A] hover:underline">Student Stories →</Link>
                <Link to="/academics/faculty" className="text-[#E6C27A] hover:underline">Meet All Faculty →</Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 luxury-card rounded-2xl p-6 sm:p-8 border-[#D4AF37]/35">
            <h2 className="font-display text-xl gold-text uppercase mb-2 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#D4AF37]" /> {dept.short_name} Admission Enquiry
            </h2>
            <p className="text-xs text-zinc-400 mb-6">Have questions about syllabus, labs, or scholarships for {dept.name}? Send an enquiry directly to the department office.</p>
            <form onSubmit={submitEnquiry} className="space-y-4">
              <input
                required
                value={enquiry.full_name}
                onChange={(e) => setEnquiry({ ...enquiry, full_name: e.target.value })}
                placeholder="Your Full Name"
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-[#E6C27A]"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  required
                  type="email"
                  value={enquiry.email}
                  onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-[#E6C27A]"
                />
                <input
                  value={enquiry.phone}
                  onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                  placeholder="Mobile Number"
                  className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-[#E6C27A]"
                />
              </div>
              <textarea
                required
                rows={4}
                value={enquiry.message}
                onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                placeholder={`Ask about ${dept.name} admissions, labs, or curriculum...`}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-[#E6C27A]"
              />
              <button type="submit" className="w-full py-3 rounded-full gold-btn text-sm inline-flex items-center justify-center gap-2 cursor-pointer">
                <Send className="w-4 h-4" /> Submit Department Enquiry
              </button>
              {enquiryStatus && (
                <p className="text-xs text-[#F6E2B3] bg-[#D4AF37]/15 border border-[#D4AF37]/35 rounded-xl p-3">{enquiryStatus}</p>
              )}
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
