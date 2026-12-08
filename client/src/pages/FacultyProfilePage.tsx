import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Mail, MapPin, Award, BookOpen, FileText, Briefcase, ArrowLeft, Cpu } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { VideoPlayer } from '../components/VideoPlayer';

export function FacultyProfilePage() {
  const { slug } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiFetch(`/api/faculty/${slug}`)
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center text-[#E6C27A] font-display tracking-widest">LOADING FACULTY PROFILE...</div>;
  }

  if (!data?.faculty) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl gold-text mb-4">Faculty Profile Not Found</h1>
        <Link to="/academics/faculty" className="px-6 py-3 rounded-full gold-btn text-sm">Return to Faculty Directory</Link>
      </div>
    );
  }

  const { faculty: f, related_student_projects } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <Link to="/academics/faculty" className="inline-flex items-center gap-2 text-xs text-[#E6C27A] hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Faculty Directory
      </Link>

      {/* Profile Header Card */}
      <div className="luxury-card rounded-3xl p-6 sm:p-10 border-[#D4AF37]/35 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4">
          <img
            src={f.photo_url}
            alt={f.full_name}
            className="w-full max-w-sm mx-auto aspect-square object-cover object-top rounded-2xl border-2 border-[#D4AF37]/45 shadow-2xl"
          />
        </div>
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[11px] text-[#F6E2B3]">
            Fictional Demonstration Faculty Profile
          </span>
          <h1 className="font-display text-3xl sm:text-4xl gold-text">{f.full_name}</h1>
          <p className="text-base text-white font-medium">{f.designation}</p>
          <Link to={`/departments/${f.department_slug}`} className="inline-block text-sm text-[#E6C27A] hover:underline">
            Department of {f.department_name} →
          </Link>

          <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs text-zinc-300">
            <div className="p-3 rounded-xl bg-black/45 border border-white/10">
              <div className="text-[#E6C27A] uppercase text-[10px]">Educational Qualifications</div>
              <div className="mt-1">{f.qualifications}</div>
            </div>
            <div className="p-3 rounded-xl bg-black/45 border border-white/10">
              <div className="text-[#E6C27A] uppercase text-[10px]">Teaching & Research Experience</div>
              <div className="mt-1">{f.experience_years}+ Years Academic Leadership</div>
            </div>
            <div className="p-3 rounded-xl bg-black/45 border border-white/10">
              <div className="text-[#E6C27A] uppercase text-[10px]">Specialisation</div>
              <div className="mt-1">{f.specialisation}</div>
            </div>
            <div className="p-3 rounded-xl bg-black/45 border border-white/10 space-y-1">
              <div className="text-[#E6C27A] uppercase text-[10px]">Authorised Public Contact</div>
              <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> {f.public_email || 'Available via Department Office'}</div>
              <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> {f.office_location}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Biography & Research Interests */}
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 luxury-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl gold-text uppercase">Professional Biography</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">{f.biography}</p>

          <h3 className="font-display text-sm uppercase tracking-wider text-[#F6E2B3] pt-3">Research Interests</h3>
          <div className="flex flex-wrap gap-2">
            {f.research_interests.map((r: string) => (
              <span key={r} className="px-3 py-1.5 rounded-full bg-[#D4AF37]/12 border border-[#D4AF37]/30 text-xs text-[#F6E2B3]">{r}</span>
            ))}
          </div>

          <h3 className="font-display text-sm uppercase tracking-wider text-[#F6E2B3] pt-3">Subjects Taught</h3>
          <ul className="space-y-1.5 text-xs text-zinc-300">
            {f.subjects_taught.map((s: string, i: number) => <li key={i} className="flex items-center gap-2"><BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" /> {s}</li>)}
          </ul>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="luxury-card rounded-2xl p-6">
            <h3 className="font-display text-base text-[#F6E2B3] uppercase mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4AF37]" /> Honors & Achievements
            </h3>
            <ul className="space-y-2 text-xs text-zinc-300">
              {f.achievements.map((a: string, i: number) => <li key={i}>• {a}</li>)}
            </ul>
          </div>

          <div className="luxury-card rounded-2xl p-6">
            <h3 className="font-display text-base text-[#F6E2B3] uppercase mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#D4AF37]" /> Patents & Sponsored Projects
            </h3>
            <ul className="space-y-2 text-xs text-zinc-300">
              {f.patents.map((p: string, i: number) => <li key={`pat-${i}`} className="text-[#F6E2B3]">★ {p}</li>)}
              {f.projects.map((p: string, i: number) => <li key={`proj-${i}`}>• {p}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Faculty Intro & Research Videos */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <h3 className="font-display text-sm uppercase tracking-wider text-[#F6E2B3]">Faculty Introduction Video</h3>
          <VideoPlayer
            title={f.intro_video_title || `Meet ${f.full_name}`}
            subtitle="Faculty Introduction"
            thumbnail={f.photo_url}
            durationLabel="2:15"
            captions={[
              `Hello, I am ${f.full_name}, ${f.designation} at VEYRA University.`,
              `Our laboratory focuses on ${f.specialisation} with hands-on undergraduate research.`,
              'I welcome students passionate about deep engineering inquiry to join our research group.'
            ]}
          />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-sm uppercase tracking-wider text-[#F6E2B3]">Research Presentation & Interview</h3>
          <VideoPlayer
            title={f.research_video_title || `Research Spotlight: ${f.specialisation}`}
            subtitle="Research Colloquium"
            thumbnail="/images/lab-ai-robotics.jpg"
            durationLabel="4:10"
            captions={[
              `Research Spotlight: ${f.research_interests[0] || f.specialisation}`,
              `Exploring breakthroughs published in peer-reviewed demonstration journals and industry testbeds.`,
              'View related publications and student capstone projects below.'
            ]}
          />
        </div>
      </div>

      {/* Publications & Related Student Projects */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="luxury-card rounded-2xl p-6">
          <h2 className="font-display text-xl gold-text uppercase mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#D4AF37]" /> Selected Publications
          </h2>
          <div className="space-y-3">
            {f.publications.map((pub: any, i: number) => (
              <div key={i} className="p-4 rounded-xl bg-black/45 border border-white/10">
                <p className="text-sm font-medium text-white">{pub.title}</p>
                <p className="text-xs text-[#E6C27A] mt-1">{pub.journal} • {pub.year}</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">DOI: {pub.doi}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="luxury-card rounded-2xl p-6">
          <h2 className="font-display text-xl gold-text uppercase mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#D4AF37]" /> Related Student Projects
          </h2>
          <div className="space-y-3">
            {related_student_projects.map((p: any, i: number) => (
              <div key={i} className="p-4 rounded-xl bg-black/45 border border-white/10">
                <p className="text-sm font-medium text-[#F6E2B3]">{p.title}</p>
                <p className="text-xs text-zinc-400 mt-1">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
