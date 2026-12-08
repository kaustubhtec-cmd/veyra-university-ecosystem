import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, GraduationCap, Clock, Award } from 'lucide-react';
import { apiFetch } from '../lib/api';

export function DepartmentsListPage() {
  const [departments, setDepartments] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/api/departments')
      .then(setDepartments)
      .finally(() => setLoading(false));
  }, []);

  const filtered = departments.filter((d) => {
    const q = search.toLowerCase();
    return !q || d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q) || (d.tagline || '').toLowerCase().includes(q);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">School of Engineering & Technology</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">17 Engineering Branches</h1>
        <p className="text-sm sm:text-base text-zinc-300 mt-3">
          Select any engineering discipline below to explore its dedicated department page, semester-wise syllabus, laboratories, faculty, projects, and placement records.
        </p>
        <div className="mt-6 relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-[#E6C27A] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter branches (e.g. AI, Cybersecurity, Aerospace)..."
            className="w-full pl-11 pr-4 py-3 rounded-full bg-[#111218] border border-[#D4AF37]/30 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E6C27A]"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-zinc-400">Loading all 17 engineering departments...</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((dept) => (
            <Link
              key={dept.slug}
              to={`/departments/${dept.slug}`}
              className="luxury-card luxury-card-hover rounded-2xl overflow-hidden flex flex-col group"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={dept.hero_image} alt={dept.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D12] via-black/30 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 border border-[#D4AF37]/40 text-[11px] font-display tracking-widest text-[#F6E2B3]">
                  {dept.code}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-lg text-[#F6E2B3] group-hover:text-white transition">{dept.name}</h2>
                  <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">{dept.tagline}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-zinc-400">
                    <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> 4 Yrs</span>
                    <span className="inline-flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5 text-[#D4AF37]" /> {dept.total_credits} Cr</span>
                  </div>
                  <span className="text-[#E6C27A] font-medium inline-flex items-center gap-1">
                    Open Branch <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-12 p-5 rounded-2xl bg-white/[0.03] border border-[#D4AF37]/20 text-xs text-zinc-400 flex items-start gap-3">
        <Award className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
        <span>
          <strong>Institutional Verification Notice:</strong> Programs listed represent the VEYRA University prototype engineering ecosystem. Official program accreditation and offering status are managed and verified by authorized institutional administrators.
        </span>
      </div>
    </div>
  );
}
