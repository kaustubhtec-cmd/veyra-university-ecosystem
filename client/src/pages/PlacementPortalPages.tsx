import React, { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend
} from 'recharts';
import {
  Briefcase, TrendingUp, Users, Building2, Download, Search, ArrowRight, ArrowLeft,
  ExternalLink, CheckCircle2, Award, GraduationCap, Target
} from 'lucide-react';
import { apiFetch } from '../lib/api';

const PLACEMENT_NAV = [
  { to: '/placements', label: 'Overview' },
  { to: '/placements/statistics', label: 'Statistics & Charts' },
  { to: '/placements/departments', label: 'Department-Wise' },
  { to: '/placements/companies', label: 'Company Directory' },
  { to: '/placements/internships', label: 'Internships' },
  { to: '/placements/training', label: 'Training' },
  { to: '/placements/cdc', label: 'Career Cell (CDC)' },
  { to: '/placements/alumni', label: 'Alumni Stories' },
  { to: '/placements/process', label: 'Recruitment Process' },
  { to: '/placements/reports', label: 'Reports' }
];

function PlacementShell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="luxury-card rounded-3xl p-8 border-[#D4AF37]/35 relative overflow-hidden">
        <p className="text-xs uppercase tracking-[0.28em] text-[#E6C27A] mb-2">VEYRA Career & Placement Portal</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">Where Talent Meets Opportunity.</h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-3xl">
          All placement metrics and recruiter profiles shown below are database-backed demonstration records editable by authorized administrators.
        </p>
        <div className="flex flex-wrap gap-2 mt-6">
          {PLACEMENT_NAV.map((item) => {
            const active = pathname === item.to || (item.to !== '/placements' && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                  active ? 'gold-btn' : 'bg-white/5 text-zinc-300 hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
      {children}
    </div>
  );
}

// A. PLACEMENT OVERVIEW
export function PlacementsOverviewPage() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { apiFetch('/api/placements/overview').then(setData).catch(() => {}); }, []);
  const s = data?.summary;

  return (
    <PlacementShell>
      {s && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Eligible Students', val: s.eligible_students, icon: Users },
            { label: 'Students Placed', val: `${s.students_placed} (${s.placement_percentage}%)`, icon: CheckCircle2 },
            { label: 'Average / Median Package', val: `₹${s.average_package_lpa}L / ₹${s.median_package_lpa}L`, icon: TrendingUp },
            { label: 'Highest Package / Internships', val: `₹${s.highest_package_lpa}L • ${s.internship_offers} Int.`, icon: Briefcase }
          ].map((k) => (
            <div key={k.label} className="luxury-card rounded-2xl p-5">
              <k.icon className="w-5 h-5 text-[#D4AF37] mb-2" />
              <div className="font-display text-xl sm:text-2xl gold-text">{k.val}</div>
              <div className="text-xs text-zinc-400 mt-1">{k.label}</div>
            </div>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="luxury-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg text-[#F6E2B3] uppercase">Department Placement Spotlight</h2>
            <Link to="/placements/departments" className="text-xs text-[#E6C27A] hover:underline">Filter All 17 →</Link>
          </div>
          <div className="space-y-2.5">
            {(data?.department_records || []).slice(0, 6).map((r: any) => (
              <Link key={r.department_slug} to={`/placements/departments/${r.department_slug}`} className="flex items-center justify-between p-3 rounded-xl bg-black/45 border border-white/10 hover:border-[#D4AF37]/45 transition">
                <div>
                  <div className="text-sm font-medium text-white">{r.department_name}</div>
                  <div className="text-xs text-zinc-400">{r.students_placed}/{r.eligible_students} placed • {r.placement_percentage}%</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-display text-[#F6E2B3]">₹{r.average_package_lpa} LPA Avg</div>
                  <div className="text-[11px] text-zinc-400">Peak ₹{r.highest_package_lpa} LPA</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="luxury-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg text-[#F6E2B3] uppercase">Featured Demo Recruiters</h2>
            <Link to="/placements/companies" className="text-xs text-[#E6C27A] hover:underline">Company Directory →</Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {(data?.companies || []).slice(0, 6).map((c: any) => (
              <Link key={c.slug} to={`/placements/companies/${c.slug}`} className="p-4 rounded-xl bg-black/45 border border-white/10 hover:border-[#D4AF37]/45 transition">
                <div className="font-display text-xs tracking-widest text-[#E6C27A]">{c.logo_text}</div>
                <div className="text-sm font-medium text-white mt-1 line-clamp-1">{c.name}</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">{c.industry}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </PlacementShell>
  );
}

// B. PLACEMENT STATISTICS WITH INTERACTIVE CHARTS
export function PlacementStatsPage() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { apiFetch('/api/placements/overview').then(setData).catch(() => {}); }, []);

  const chartData = (data?.department_records || []).map((r: any) => ({
    branch: r.code,
    AvgLPA: r.average_package_lpa,
    HighestLPA: r.highest_package_lpa,
    PlacedPct: r.placement_percentage
  }));

  return (
    <PlacementShell>
      <div className="luxury-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl gold-text uppercase">Department-Wise Package Comparison (LPA)</h2>
            <p className="text-xs text-zinc-400">Interactive comparison across all 17 engineering branches (Demonstration Data)</p>
          </div>
          <a href="/api/placements/report/university" className="px-4 py-2 rounded-full gold-outline-btn text-xs inline-flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> Export Report
          </a>
        </div>
        <div className="h-[360px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="branch" stroke="#a1a1aa" fontSize={11} />
              <YAxis stroke="#a1a1aa" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#101116', borderColor: '#D4AF37', borderRadius: 12, fontSize: 12 }} />
              <Legend />
              <Bar dataKey="AvgLPA" name="Average Package (LPA)" fill="#D4AF37" radius={[4, 4, 0, 0]} />
              <Bar dataKey="HighestLPA" name="Highest Package (LPA)" fill="#F6E2B3" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="luxury-card rounded-2xl p-6 overflow-x-auto">
        <h3 className="font-display text-lg text-[#F6E2B3] uppercase mb-4">Complete 17-Branch Placement Matrix</h3>
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="border-b border-[#D4AF37]/25 text-[#E6C27A] text-xs uppercase">
            <tr>
              <th className="py-3 pr-4">Department</th>
              <th className="py-3 pr-4">Eligible</th>
              <th className="py-3 pr-4">Placed</th>
              <th className="py-3 pr-4">% Placed</th>
              <th className="py-3 pr-4">Avg (LPA)</th>
              <th className="py-3 pr-4">Median</th>
              <th className="py-3 pr-4">Highest</th>
              <th className="py-3">Internships</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-zinc-300">
            {(data?.department_records || []).map((r: any) => (
              <tr key={r.id} className="hover:bg-white/[0.02]">
                <td className="py-3 pr-4">
                  <Link to={`/placements/departments/${r.department_slug}`} className="text-[#F6E2B3] hover:underline font-medium">
                    {r.department_name}
                  </Link>
                </td>
                <td className="py-3 pr-4">{r.eligible_students}</td>
                <td className="py-3 pr-4">{r.students_placed}</td>
                <td className="py-3 pr-4 text-emerald-300">{r.placement_percentage}%</td>
                <td className="py-3 pr-4">₹{r.average_package_lpa}L</td>
                <td className="py-3 pr-4">₹{r.median_package_lpa}L</td>
                <td className="py-3 pr-4 font-semibold text-white">₹{r.highest_package_lpa}L</td>
                <td className="py-3">{r.internship_offers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PlacementShell>
  );
}

// C. DEPARTMENT-WISE PLACEMENTS (Dynamic Filtering for all 17 branches)
export function DepartmentPlacementsPage() {
  const { slug } = useParams();
  const [departments, setDepartments] = useState<any[]>([]);
  const [selected, setSelected] = useState(slug || 'ai-ml');
  const [detail, setDetail] = useState<any>(null);

  useEffect(() => { if (slug) setSelected(slug); }, [slug]);
  useEffect(() => { apiFetch('/api/departments').then(setDepartments).catch(() => {}); }, []);
  useEffect(() => {
    if (!selected) return;
    apiFetch(`/api/placements/department/${selected}`).then(setDetail).catch(() => {});
  }, [selected]);

  return (
    <PlacementShell>
      <div className="luxury-card rounded-2xl p-5 flex flex-wrap gap-2">
        {departments.map((d) => (
          <Link
            key={d.slug}
            to={`/placements/departments/${d.slug}`}
            onClick={() => setSelected(d.slug)}
            className={`px-3.5 py-1.5 rounded-full text-xs transition ${
              selected === d.slug ? 'gold-btn' : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
          >
            {d.short_name}
          </Link>
        ))}
      </div>

      {detail && (
        <div className="space-y-6">
          <div className="luxury-card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase text-[#E6C27A]">{detail.department.code} Department Placements</span>
              <h2 className="font-display text-2xl gold-text mt-1">{detail.department.name}</h2>
            </div>
            <div className="flex gap-3">
              <Link to={`/departments/${detail.department.slug}`} className="px-4 py-2 rounded-full gold-outline-btn text-xs">
                Open Department Page
              </Link>
              <a href={`/api/placements/report/${detail.department.slug}`} className="px-4 py-2 rounded-full gold-btn text-xs inline-flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" /> Download Report
              </a>
            </div>
          </div>

          {detail.record && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{detail.record.placement_percentage}%</div><div className="text-xs text-zinc-400">Placement Rate ({detail.record.students_placed}/{detail.record.eligible_students})</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">₹{detail.record.average_package_lpa} LPA</div><div className="text-xs text-zinc-400">Average Package</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">₹{detail.record.highest_package_lpa} LPA</div><div className="text-xs text-zinc-400">Highest Package</div></div>
              <div className="luxury-card rounded-2xl p-5"><div className="font-display text-2xl gold-text">{detail.record.internship_offers}</div><div className="text-xs text-zinc-400">Internship Offers</div></div>
            </div>
          )}

          <div className="luxury-card rounded-2xl p-6">
            <h3 className="font-display text-lg text-[#F6E2B3] uppercase mb-4">Demonstration Recruiters Hiring from {detail.department.short_name}</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {detail.companies.map((c: any) => (
                <Link key={c.slug} to={`/placements/companies/${c.slug}`} className="p-4 rounded-xl bg-black/45 border border-white/10 hover:border-[#D4AF37]/50 transition">
                  <div className="font-display text-xs tracking-widest text-[#E6C27A]">{c.logo_text}</div>
                  <div className="text-sm font-semibold text-white mt-1">{c.name}</div>
                  <div className="text-xs text-zinc-400 mt-1">{c.industry} • Avg ₹{c.avg_package_lpa} LPA</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </PlacementShell>
  );
}

// D. COMPANY DIRECTORY & COMPANY DETAIL PAGE
export function CompanyDirectoryPage() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    apiFetch(`/api/companies?q=${encodeURIComponent(q)}`).then(setCompanies).catch(() => {});
  }, [q]);

  return (
    <PlacementShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 text-[#E6C27A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search demonstration companies or industries..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#111218] border border-[#D4AF37]/30 text-sm text-white focus:outline-none focus:border-[#E6C27A]"
          />
        </div>
        <span className="text-xs text-zinc-400">Fictional demonstration examples clearly labeled — never misrepresented as actual recruiters.</span>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {companies.map((c) => (
          <Link key={c.slug} to={`/placements/companies/${c.slug}`} className="luxury-card luxury-card-hover rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 font-display text-xs tracking-widest text-[#F6E2B3]">
                  {c.logo_text}
                </span>
                <span className="text-[11px] text-zinc-400">{c.industry}</span>
              </div>
              <h2 className="font-display text-lg text-white">{c.name}</h2>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{c.introduction}</p>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-[#E6C27A]">Avg ₹{c.avg_package_lpa}L • Peak ₹{c.highest_package_lpa}L</span>
              <span className="text-white inline-flex items-center gap-1">View Profile <ArrowRight className="w-3.5 h-3.5" /></span>
            </div>
          </Link>
        ))}
      </div>
    </PlacementShell>
  );
}

export function CompanyDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState<any>(null);
  useEffect(() => { apiFetch(`/api/companies/${slug}`).then(setData).catch(() => setData(null)); }, [slug]);

  if (!data?.company) {
    return <PlacementShell><p className="text-zinc-400">Loading company profile...</p></PlacementShell>;
  }
  const { company: c, departments, internships } = data;

  return (
    <PlacementShell>
      <Link to="/placements/companies" className="inline-flex items-center gap-2 text-xs text-[#E6C27A] hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Company Directory
      </Link>
      <div className="luxury-card rounded-3xl p-8 border-[#D4AF37]/35 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="px-3 py-1 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 font-display text-xs tracking-widest text-[#F6E2B3]">{c.logo_text}</span>
            <h2 className="font-display text-3xl gold-text mt-3">{c.name}</h2>
            <p className="text-sm text-zinc-400 mt-1">{c.industry}</p>
          </div>
          {c.website_url && (
            <a href={c.website_url} target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-full gold-outline-btn text-xs inline-flex items-center gap-2">
              Official Website <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <p className="text-sm text-zinc-300 leading-relaxed">{c.introduction}</p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-black/45 border border-white/10 space-y-2">
            <h3 className="font-display text-sm text-[#F6E2B3] uppercase">Careers & Roles</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">{c.careers_info}</p>
            <p className="text-xs text-[#E6C27A] pt-2">Internships: {c.internship_info}</p>
          </div>
          <div className="p-5 rounded-2xl bg-black/45 border border-white/10 space-y-3">
            <h3 className="font-display text-sm text-[#F6E2B3] uppercase">Departments Recruited From</h3>
            <div className="flex flex-wrap gap-2">
              {departments.map((d: any) => (
                <Link key={d.slug} to={`/departments/${d.slug}`} className="px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-xs text-[#F6E2B3] hover:bg-[#D4AF37]/15">
                  {d.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm text-[#F6E2B3] uppercase mb-3">Recruitment History (Demonstration Records)</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {c.recruitment_history.map((h: any, i: number) => (
              <div key={i} className="p-4 rounded-xl bg-black/45 border border-white/10 text-xs">
                <div className="text-[#E6C27A] font-semibold">{h.year}</div>
                <div className="text-white mt-1">Offers Extended: {h.offers} • Avg Package: ₹{h.avgLpa} LPA</div>
                <div className="text-zinc-400 mt-1">Roles: {(h.roles || []).join(', ')}</div>
              </div>
            ))}
          </div>
        </div>

        {internships.length > 0 && (
          <div>
            <h3 className="font-display text-sm text-[#F6E2B3] uppercase mb-3">Active Internship Openings</h3>
            <div className="space-y-2">
              {internships.map((intItem: any) => (
                <div key={intItem.id} className="p-4 rounded-xl bg-black/45 border border-white/10 flex flex-wrap justify-between gap-2 text-xs">
                  <div>
                    <div className="text-white font-medium">{intItem.title}</div>
                    <div className="text-zinc-400">{intItem.location} • {intItem.duration} • {intItem.eligibility}</div>
                  </div>
                  <div className="text-[#E6C27A] font-semibold">{intItem.stipend}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PlacementShell>
  );
}

// E–J: INTERNSHIPS, TRAINING, CDC, ALUMNI, PROCESS, REPORTS
export function PlacementSubPage({ section }: { section: 'internships' | 'training' | 'cdc' | 'alumni' | 'process' | 'reports' }) {
  const [data, setData] = useState<any>(null);
  useEffect(() => { apiFetch('/api/placements/overview').then(setData).catch(() => {}); }, []);

  return (
    <PlacementShell>
      {section === 'internships' && (
        <div className="grid md:grid-cols-2 gap-5">
          {(data?.internships || []).map((i: any) => (
            <div key={i.id} className="luxury-card rounded-2xl p-6 space-y-2">
              <div className="flex justify-between items-start gap-2">
                <span className="text-xs text-[#E6C27A] font-medium">{i.company_name}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px]">{i.stipend}</span>
              </div>
              <h2 className="font-display text-lg text-white">{i.title}</h2>
              <p className="text-xs text-zinc-400">{i.department_name} • {i.duration} • {i.location}</p>
              <p className="text-xs text-zinc-300">Eligibility: {i.eligibility}</p>
              <div className="pt-2 flex justify-between items-center text-xs">
                <span className="text-zinc-500">Deadline: {i.deadline}</span>
                <Link to={`/placements/companies/${i.company_slug}`} className="text-[#E6C27A] hover:underline">Company Details →</Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {section === 'training' && (
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'DSA & Systems Design Bootcamp', desc: 'Weekly competitive programming ladders, mock whiteboarding, and distributed architecture reviews from Semester 4.' },
            { title: 'Domain-Specific Core Labs', desc: 'Specialized VLSI, CAD/FEA, Cybersecurity CTF, and Bio-Processing technical interview preparation.' },
            { title: 'Executive Communication & Mock Panels', desc: '1-on-1 resume reviews, behavioral interviews, and leadership case studies led by industry mentors.' }
          ].map((t) => (
            <div key={t.title} className="luxury-card rounded-2xl p-6 space-y-2">
              <Target className="w-6 h-6 text-[#D4AF37]" />
              <h2 className="font-display text-lg text-[#F6E2B3]">{t.title}</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      )}

      {section === 'cdc' && (
        <div className="luxury-card rounded-3xl p-8 space-y-4">
          <h2 className="font-display text-2xl gold-text uppercase">Career Development Cell (CDC)</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            The VEYRA Career Development Cell bridges academia and global industry—coordinating campus recruitment drives, 6-month Semester 8 industry residencies, international graduate-school advising, and deep-tech startup incubation.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#F6E2B3]">Corporate Relations:</strong> Campus MoUs & Technical Symposiums</div>
            <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#F6E2B3]">Higher Education Desk:</strong> MS/PhD Fellowship & GRE/GATE Mentorship</div>
            <div className="p-4 rounded-xl bg-black/45 border border-white/10"><strong className="text-[#F6E2B3]">Entrepreneurship Cell:</strong> Seed Grants & Patent Commercialization</div>
          </div>
        </div>
      )}

      {section === 'alumni' && (
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Siddharth Rao (Demo Alumni)', batch: 'B.Tech CSE, Class of 2023', role: 'Staff Distributed Systems Engineer — Aurelia Cloud (Demo)', quote: 'VEYRA’s systems studio and faculty mentorship prepared me to architect production cloud services from day one.' },
            { name: 'Neha Kulkarni (Demo Alumni)', batch: 'B.Tech AI & ML, Class of 2024', role: 'AI Research Engineer — QuantumForge Labs (Demo)', quote: 'Publishing my first conference paper as a third-year undergraduate opened doors to global AI research labs.' },
            { name: 'Rohan Deshmukh (Demo Alumni)', batch: 'B.Tech Aerospace, Class of 2023', role: 'Flight Controls Lead — AeroVanguard Dynamics (Demo)', quote: 'Building the CubeSat ADCS bus at VEYRA was the single biggest catalyst in my aerospace engineering career.' }
          ].map((a) => (
            <div key={a.name} className="luxury-card rounded-2xl p-6 space-y-3">
              <GraduationCap className="w-6 h-6 text-[#D4AF37]" />
              <h3 className="font-display text-base text-[#F6E2B3]">{a.name}</h3>
              <p className="text-xs text-white font-medium">{a.role}</p>
              <p className="text-[11px] text-zinc-500">{a.batch}</p>
              <p className="text-xs text-zinc-300 italic">“{a.quote}”</p>
            </div>
          ))}
        </div>
      )}

      {section === 'process' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            ['01', 'Recruiter Registration', 'Companies submit job descriptions, compensation bands, and eligible branches via CDC.'],
            ['02', 'Pre-Placement Talk', 'Interactive technical briefing with graduating cohorts and Q&A with engineering leaders.'],
            ['03', 'Technical Assessment', 'Proctored coding, core engineering, or case-study screening in VEYRA digital labs.'],
            ['04', 'Interview Rounds', 'Multi-stage technical architecture, portfolio review, and leadership panel interviews.'],
            ['05', 'Verified Offer Release', 'Transparent digital offer acceptance tracked inside the Student & Admin Portals.']
          ].map(([step, title, desc]) => (
            <div key={step} className="luxury-card rounded-2xl p-5 space-y-2">
              <div className="font-display text-2xl gold-text">{step}</div>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      )}

      {section === 'reports' && (
        <div className="luxury-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h2 className="font-display text-xl gold-text uppercase">Downloadable Placement Reports</h2>
              <p className="text-xs text-zinc-400">Generated directly from live VEYRA placement database records.</p>
            </div>
            <a href="/api/placements/report/university" className="px-5 py-2.5 rounded-full gold-btn text-xs inline-flex items-center gap-2">
              <Download className="w-4 h-4" /> Download Full University Report
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {(data?.department_records || []).map((r: any) => (
              <a
                key={r.department_slug}
                href={`/api/placements/report/${r.department_slug}`}
                className="p-4 rounded-xl bg-black/45 border border-white/10 hover:border-[#D4AF37]/45 flex items-center justify-between gap-3 text-xs transition"
              >
                <div>
                  <div className="font-medium text-white">{r.department_name}</div>
                  <div className="text-zinc-400">{r.placement_percentage}% Placed • Avg ₹{r.average_package_lpa}L</div>
                </div>
                <Download className="w-4 h-4 text-[#E6C27A] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}
    </PlacementShell>
  );
}
