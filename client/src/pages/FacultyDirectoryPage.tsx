import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, GraduationCap } from 'lucide-react';
import { apiFetch } from '../lib/api';

export function FacultyDirectoryPage() {
  const [faculty, setFaculty] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [department, setDepartment] = useState('all');
  const [designation, setDesignation] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/api/departments').then(setDepartments).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (department !== 'all') params.set('department', department);
    if (designation !== 'all') params.set('designation', designation);
    apiFetch(`/api/faculty?${params.toString()}`)
      .then(setFaculty)
      .finally(() => setLoading(false));
  }, [q, department, designation]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">Academic Leadership & Researchers</p>
        <h1 className="font-display text-3xl sm:text-5xl gold-text uppercase">Faculty Directory</h1>
        <p className="text-sm text-zinc-300 mt-3">
          Explore distinguished professors, department chairs, and principal investigators across all 17 engineering branches.
        </p>
        <div className="mt-3 inline-block px-3.5 py-1 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/30 text-[11px] text-[#F6E2B3]">
          Prototype Notice: Sample fictional faculty profiles shown for demonstration — editable by authorized administrators.
        </div>
      </div>

      {/* Search & Filters */}
      <div className="luxury-card rounded-2xl p-5 mb-10 grid md:grid-cols-12 gap-4">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#E6C27A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by faculty name, specialisation, or research area..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-[#E6C27A]"
          />
        </div>
        <div className="md:col-span-4">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-[#E6C27A]"
          >
            <option value="all">All 17 Engineering Departments</option>
            {departments.map((d) => (
              <option key={d.slug} value={d.slug}>{d.name}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/15 text-sm text-white focus:outline-none focus:border-[#E6C27A]"
          >
            <option value="all">All Designations</option>
            <option value="Professor">Professor</option>
            <option value="Associate Professor">Associate Professor</option>
            <option value="Assistant Professor">Assistant Professor</option>
            <option value="Dean">Dean / Head</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-zinc-400">Loading faculty profiles...</div>
      ) : faculty.length === 0 ? (
        <div className="text-center py-20 text-zinc-400">No faculty profiles matched your filter criteria.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculty.map((f) => (
            <div key={f.id} className="luxury-card luxury-card-hover rounded-2xl overflow-hidden flex flex-col">
              <div className="relative h-64 bg-black overflow-hidden">
                <img src={f.photo_url} alt={f.full_name} className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E14] via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-black/75 border border-[#D4AF37]/40 text-[10px] text-[#F6E2B3]">
                  Demo Profile
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-lg text-[#F6E2B3]">{f.full_name}</h2>
                  <p className="text-xs text-white font-medium mt-0.5">{f.designation}</p>
                  <p className="text-xs text-[#D4AF37] mt-1 inline-flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> {f.department_name}
                  </p>
                  <p className="text-xs text-zinc-400 mt-3 line-clamp-2">{f.specialisation}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10">
                  <Link
                    to={`/academics/faculty/${f.slug}`}
                    className="w-full py-2.5 rounded-full gold-outline-btn text-xs font-medium inline-flex items-center justify-center gap-2"
                  >
                    View Full Profile <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
