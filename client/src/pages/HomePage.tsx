import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Play, Cpu, Brain, Database, Shield, Globe, Radio, Zap, Cog, Building2, Plus,
  Award, Lightbulb, Compass, Briefcase, TrendingUp, Users, Calendar, MapPin, ChevronLeft, ChevronRight
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import { VideoPlayer } from '../components/VideoPlayer';

const BRANCH_ICON_MAP: Record<string, any> = {
  cse: Cpu,
  'ai-ml': Brain,
  'ai-ds': Database,
  cybersecurity: Shield,
  it: Globe,
  ece: Radio,
  ee: Zap,
  me: Cog,
  ce: Building2
};

const TOUR_STOPS = [
  { id: 'academic', name: 'Academic Blocks', image: '/images/campus-hero.jpg', desc: 'Smart lecture amphitheatres, collaborative design studios, and department hubs across 17 branches.' },
  { id: 'library', name: 'Central Library', image: '/images/campus-library.jpg', desc: 'Multi-story walnut-and-glass knowledge atrium open 24/7 with digital research pods and archival collections.' },
  { id: 'hostel', name: 'Luxury Residences', image: '/images/campus-aerial.jpg', desc: 'Sustainable residential towers with high-speed fiber, wellness lounges, and collaborative study decks.' },
  { id: 'sports', name: 'Sports Complex', image: '/images/campus-aerial.jpg', desc: 'Olympic-standard aquatics, indoor courts, athletics stadium, and fitness pavilions.' },
  { id: 'innovation', name: 'Innovation Centre', image: '/images/lab-ai-robotics.jpg', desc: 'GPU supercomputing cluster, robotics arena, metal 3D printing bay, and deep-tech startup incubator.' }
];

export function HomePage() {
  const [departments, setDepartments] = useState<any[]>([]);
  const [interviews, setInterviews] = useState<any[]>([]);
  const [activeInterview, setActiveInterview] = useState(0);
  const [activeTourStop, setActiveTourStop] = useState(0);
  const [placements, setPlacements] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    apiFetch('/api/departments').then(setDepartments).catch(() => {});
    apiFetch('/api/interviews').then(setInterviews).catch(() => {});
    apiFetch('/api/placements/overview').then(setPlacements).catch(() => {});
    apiFetch('/api/events').then(setEvents).catch(() => {});
  }, []);

  const currentStory = interviews[activeInterview];
  const featuredBranches = departments.slice(0, 9);
  const currentTour = TOUR_STOPS[activeTourStop];

  return (
    <div>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[82vh] flex items-center overflow-hidden border-b border-[#D4AF37]/20">
        <div className="absolute inset-0">
          <img
            src="/images/campus-hero.jpg"
            alt="VEYRA University of Engineering & Technology Twilight Campus"
            className="w-full h-full object-cover animate-ken-burns opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#D4AF37]/40 text-xs tracking-[0.22em] uppercase text-[#F6E2B3]">
                Engineering Tomorrow
              </div>
              <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.06] gold-text">
                Building the Future
              </h1>
              <p className="text-base sm:text-lg text-zinc-200 max-w-xl leading-relaxed">
                Empowering visionary minds through engineering, innovation and world-class education across 17 specialized engineering disciplines.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/departments" className="px-7 py-3.5 rounded-full gold-btn text-sm inline-flex items-center gap-2">
                  Explore Programs <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/campus-tour" className="px-7 py-3.5 rounded-full gold-outline-btn text-sm inline-flex items-center gap-2">
                  <Play className="w-4 h-4 fill-current" /> Watch Campus Tour
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                to="/campus-tour"
                className="group luxury-card p-6 rounded-2xl max-w-xs w-full text-center border-[#D4AF37]/40 hover:border-[#F6E2B3] transition"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#D4AF37]/15 border-2 border-[#E6C27A] flex items-center justify-center text-[#F6E2B3] group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <p className="font-display text-sm tracking-widest uppercase text-[#F6E2B3]">Campus Virtual Tour</p>
                <p className="text-xs text-zinc-400 mt-1.5">Explore our 120-acre campus, labs & innovation hub in 360°</p>
              </Link>
            </div>
          </div>

          {/* 4 Brand Pillars */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-[#D4AF37]/25">
            {[
              { icon: Award, label: 'Excellence', sub: '17 Engineering Disciplines' },
              { icon: Lightbulb, label: 'Innovation', sub: 'AI, Robotics & Quantum Labs' },
              { icon: Cog, label: 'Engineering', sub: 'Studio-First Practical Rigor' },
              { icon: Compass, label: 'Global Vision', sub: 'Industry & Research Pathways' }
            ].map((p) => (
              <div key={p.label} className="flex items-center gap-3.5 p-3 rounded-xl bg-black/45 border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6C27A] shrink-0">
                  <p.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-xs tracking-wider text-[#F6E2B3] uppercase">{p.label}</div>
                  <div className="text-[11px] text-zinc-400">{p.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BEYOND THE CLASSROOM — STUDENT INTERVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-4xl tracking-[0.14em] gold-text uppercase">Beyond The Classroom</h2>
          <p className="text-sm sm:text-base text-zinc-300 mt-2">Real Stories. Real Inspiration.</p>
          <div className="gold-divider max-w-xs mx-auto mt-5" />
        </div>

        {currentStory && (
          <div className="luxury-card rounded-3xl p-6 sm:p-8 border-[#D4AF37]/30">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <VideoPlayer
                  title={`${currentStory.student_name} — ${currentStory.branch}`}
                  subtitle={`${currentStory.year_label} • Demo Student Interview`}
                  thumbnail={currentStory.thumbnail_url}
                  videoUrl={currentStory.video_url}
                  durationLabel={currentStory.duration}
                  captions={[
                    `"${currentStory.quote}" — ${currentStory.student_name} (${currentStory.year_label})`,
                    currentStory.full_story.slice(0, 160) + '...',
                    'Explore full project showcases and academic journeys at VEYRA University.'
                  ]}
                />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <div className="text-5xl font-serif-luxury text-[#D4AF37]/60 leading-none">“</div>
                <blockquote className="font-serif-luxury text-xl sm:text-2xl text-[#F5F2EB] leading-snug -mt-4">
                  {currentStory.quote}
                </blockquote>
                <div>
                  <p className="font-semibold text-[#F6E2B3]">— {currentStory.student_name}</p>
                  <p className="text-xs text-zinc-400">{currentStory.year_label} • {currentStory.branch}</p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to={`/interviews/${currentStory.slug}`}
                    className="px-6 py-2.5 rounded-full gold-outline-btn text-xs font-medium inline-flex items-center gap-2"
                  >
                    Read Full Story <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/interviews"
                    className="px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-200 text-xs font-medium inline-flex items-center gap-2"
                  >
                    View More Stories →
                  </Link>
                </div>
              </div>
            </div>

            {/* Thumbnail Switcher Carousel */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
              <button
                onClick={() => setActiveInterview((i) => (i - 1 + interviews.length) % interviews.length)}
                className="p-2 rounded-full border border-[#D4AF37]/40 text-[#E6C27A] hover:bg-[#D4AF37]/15 cursor-pointer shrink-0"
                aria-label="Previous Interview"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
                {interviews.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveInterview(idx)}
                    className={`relative rounded-xl overflow-hidden border text-left transition cursor-pointer ${
                      idx === activeInterview ? 'border-[#E6C27A] ring-1 ring-[#D4AF37]' : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={item.thumbnail_url} alt={item.student_name} className="w-full h-20 object-cover" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2">
                      <p className="text-[11px] font-medium text-white truncate">{item.student_name}</p>
                      <p className="text-[10px] text-[#E6C27A] truncate">{item.year_label}</p>
                    </div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setActiveInterview((i) => (i + 1) % interviews.length)}
                className="p-2 rounded-full border border-[#D4AF37]/40 text-[#E6C27A] hover:bg-[#D4AF37]/15 cursor-pointer shrink-0"
                aria-label="Next Interview"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 3. ENGINEERING PROGRAMS — ALL 17 BRANCHES */}
      <section className="py-20 bg-[#0B0C11] border-y border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-4xl tracking-[0.14em] gold-text uppercase">Engineering Programs</h2>
            <p className="text-sm sm:text-base text-zinc-300 mt-2">Discover Your Potential Across 17 Specialized Engineering Branches</p>
            <div className="gold-divider max-w-xs mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {featuredBranches.map((dept) => {
              const Icon = BRANCH_ICON_MAP[dept.slug] || Cpu;
              return (
                <Link
                  key={dept.slug}
                  to={`/departments/${dept.slug}`}
                  className="luxury-card luxury-card-hover rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/12 border border-[#D4AF37]/35 flex items-center justify-center text-[#E6C27A] group-hover:bg-[#D4AF37]/25 transition">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-[#F6E2B3] group-hover:text-white transition">
                      {dept.short_name}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-1 line-clamp-1">{dept.name}</div>
                  </div>
                </Link>
              );
            })}

            <Link
              to="/departments"
              className="luxury-card luxury-card-hover rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3 border-[#D4AF37]/45 bg-[#D4AF37]/5 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/20 border border-[#E6C27A] flex items-center justify-center text-[#F6E2B3]">
                <Plus className="w-7 h-7" />
              </div>
              <div>
                <div className="font-display text-sm font-semibold text-[#F6E2B3]">More +</div>
                <div className="text-[11px] text-zinc-400 mt-1">All 17 Branches</div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-10">
            <Link to="/departments" className="px-8 py-3.5 rounded-full gold-btn text-sm inline-flex items-center gap-2">
              Explore All 17 Programs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. CAMPUS VIRTUAL TOUR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-4xl tracking-[0.14em] gold-text uppercase">Campus Virtual Tour</h2>
          <p className="text-sm sm:text-base text-zinc-300 mt-2">Explore Our World-Class Campus</p>
          <div className="gold-divider max-w-xs mx-auto mt-5" />
        </div>

        <div className="luxury-card rounded-3xl p-6 sm:p-8 border-[#D4AF37]/30 grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <VideoPlayer
              title={`360° Virtual Tour — ${currentTour.name}`}
              subtitle="Interactive Panoramic Preview"
              thumbnail={currentTour.image}
              durationLabel="4:15"
              captions={[
                `Exploring ${currentTour.name} at VEYRA University of Engineering & Technology.`,
                currentTour.desc,
                'Launch the full interactive 360° Campus Tour to navigate every facility.'
              ]}
            />
            <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
              <div className="flex items-center gap-2 text-xs text-[#F6E2B3]">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>360° Virtual Tour • {currentTour.name}</span>
              </div>
              <Link to="/campus-tour" className="px-6 py-2.5 rounded-full gold-btn text-xs inline-flex items-center gap-2">
                Start Full Tour <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            {TOUR_STOPS.map((stop, idx) => (
              <button
                key={stop.id}
                onClick={() => setActiveTourStop(idx)}
                className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition cursor-pointer ${
                  idx === activeTourStop
                    ? 'bg-[#D4AF37]/15 border-[#E6C27A] text-white'
                    : 'bg-black/40 border-white/10 text-zinc-300 hover:border-[#D4AF37]/40'
                }`}
              >
                <img src={stop.image} alt={stop.name} className="w-16 h-11 rounded-lg object-cover shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-[#F6E2B3]">{stop.name}</div>
                  <div className="text-[11px] text-zinc-400 line-clamp-1">{stop.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PLACEMENTS & CAREER HIGHLIGHTS */}
      <section className="py-20 bg-[#0B0C11] border-y border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="luxury-card rounded-3xl p-8 sm:p-10 border-[#D4AF37]/35">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#E6C27A] mb-2">Where Talent Meets Opportunity</p>
                <h2 className="font-display text-2xl sm:text-4xl gold-text uppercase">Your Future Starts Here</h2>
                <p className="text-sm text-zinc-300 mt-1">From Campus to Global Careers (Illustrative Demonstration Records — Admin Editable)</p>
              </div>
              <Link to="/placements" className="px-6 py-3 rounded-full gold-btn text-xs inline-flex items-center gap-2">
                Explore Placement Portal <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              <div className="p-6 rounded-2xl bg-black/55 border border-[#D4AF37]/25 text-center">
                <Briefcase className="w-7 h-7 text-[#E6C27A] mx-auto mb-3" />
                <div className="font-display text-4xl font-bold gold-text">
                  {placements?.summary?.placement_percentage || 93.1}%
                </div>
                <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">Placement Record (Demo)</div>
              </div>
              <div className="p-6 rounded-2xl bg-black/55 border border-[#D4AF37]/25 text-center">
                <TrendingUp className="w-7 h-7 text-[#E6C27A] mx-auto mb-3" />
                <div className="font-display text-4xl font-bold gold-text">
                  ₹{placements?.summary?.highest_package_lpa || 45} LPA
                </div>
                <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">Highest Package (Demo)</div>
              </div>
              <div className="p-6 rounded-2xl bg-black/55 border border-[#D4AF37]/25 text-center">
                <Users className="w-7 h-7 text-[#E6C27A] mx-auto mb-3" />
                <div className="font-display text-4xl font-bold gold-text">
                  {placements?.summary?.internship_offers || 1600}+
                </div>
                <div className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">Internship Offers (Demo)</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
              <Link to="/placements/companies" className="px-5 py-2.5 rounded-full gold-outline-btn text-xs inline-flex items-center gap-2">
                Our Demonstration Recruiters <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <div className="flex flex-wrap items-center gap-3">
                {(placements?.companies || []).slice(0, 5).map((c: any) => (
                  <Link
                    key={c.slug}
                    to={`/placements/companies/${c.slug}`}
                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 font-display text-xs tracking-widest text-zinc-200 hover:text-[#F6E2B3] transition"
                  >
                    {c.logo_text}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RESEARCH & INNOVATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="luxury-card rounded-3xl overflow-hidden border-[#D4AF37]/30 grid lg:grid-cols-12">
          <div className="lg:col-span-6 relative min-h-[320px]">
            <img src="/images/research-ai.jpg" alt="VEYRA Research & Innovation" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#101116] hidden lg:block" />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
            <h2 className="font-display text-2xl sm:text-4xl gold-text uppercase">Research & Innovation</h2>
            <p className="text-sm text-zinc-300 mt-2 mb-6">Innovating for a Smarter Tomorrow</p>
            <div className="space-y-3 mb-8">
              {[
                'AI & Autonomous Robotics',
                'Quantum Computing & Algorithms',
                'Renewable Energy & Smart Microgrids',
                'Post-Quantum Cybersecurity',
                'IoT, VLSI & Smart Systems'
              ].map((domain) => (
                <div key={domain} className="flex items-center gap-3 text-sm text-zinc-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
                  <span>{domain}</span>
                </div>
              ))}
            </div>
            <div>
              <Link to="/research" className="px-7 py-3 rounded-full gold-btn text-sm inline-flex items-center gap-2">
                Explore Research <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LATEST NEWS & EVENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl gold-text uppercase">Latest News & Events</h2>
            <p className="text-sm text-zinc-400 mt-1">Stay Updated, Stay Ahead</p>
          </div>
          <Link to="/events" className="text-sm text-[#E6C27A] hover:underline inline-flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {events.slice(0, 3).map((ev) => (
            <Link key={ev.id} to="/events" className="luxury-card luxury-card-hover rounded-2xl overflow-hidden flex flex-col">
              <img src={ev.image_url || '/images/campus-hero.jpg'} alt={ev.title} className="w-full h-48 object-cover" />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#E6C27A]">{ev.category}</span>
                  <h3 className="font-semibold text-base text-white mt-1.5 mb-2">{ev.title}</h3>
                  <p className="text-xs text-zinc-400 line-clamp-2">{ev.summary}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-400 mt-5 pt-4 border-t border-white/10">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{ev.event_date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
