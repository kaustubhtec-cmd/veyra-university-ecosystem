import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, ChevronDown, ArrowRight, ShieldCheck, GraduationCap, UserCheck } from 'lucide-react';
import { VeyraCrest } from './VeyraCrest';
import { GlobalSearchModal } from './GlobalSearchModal';
import { useAuth } from '../context/AuthContext';

const TOP_BRANCHES = [
  { slug: 'cse', name: 'Computer Science Engineering' },
  { slug: 'ai-ml', name: 'Artificial Intelligence & ML' },
  { slug: 'ai-ds', name: 'Artificial Intelligence & DS' },
  { slug: 'cybersecurity', name: 'Cybersecurity Engineering' },
  { slug: 'it', name: 'Information Technology' },
  { slug: 'software-engineering', name: 'Software Engineering' },
  { slug: 'ece', name: 'Electronics & Communication' },
  { slug: 'robotics-automation', name: 'Robotics & Automation' },
  { slug: 'aerospace', name: 'Aerospace Engineering' }
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const dashboardHref =
    user?.role === 'admin' ? '/admin/dashboard' : user?.role === 'faculty' ? '/faculty/dashboard' : '/student/dashboard';

  return (
    <div className="min-h-screen flex flex-col bg-[#070709] text-[#F5F2EB]">
      {/* Top Announcement & Portal Utility Bar */}
      <div className="bg-[#0B0C10] border-b border-[#D4AF37]/20 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#F6E2B3] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              Admissions Open 2026–27
            </span>
            <span className="text-zinc-600">|</span>
            <Link to="/admissions" className="text-[#E6C27A] hover:underline inline-flex items-center gap-1">
              Apply Now <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-zinc-300">
            {user ? (
              <>
                <Link to={dashboardHref} className="text-[#F6E2B3] hover:underline font-medium inline-flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" /> {user.full_name} ({user.role})
                </Link>
                <button onClick={logout} className="text-zinc-400 hover:text-white cursor-pointer">Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/student/login" className="hover:text-[#F6E2B3] transition inline-flex items-center gap-1">
                  <GraduationCap className="w-3.5 h-3.5 text-[#D4AF37]" /> Student Login
                </Link>
                <span className="text-zinc-700">|</span>
                <Link to="/faculty/login" className="hover:text-[#F6E2B3] transition">Faculty Login</Link>
                <span className="text-zinc-700">|</span>
                <Link to="/admin/login" className="hover:text-[#F6E2B3] transition inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> Admin
                </Link>
                <span className="text-zinc-700 hidden sm:inline">|</span>
                <Link to="/placements/alumni" className="hidden sm:inline hover:text-[#F6E2B3] transition">Alumni</Link>
              </>
            )}
            <button
              onClick={() => setSearchOpen(true)}
              className="ml-1 p-1.5 rounded-lg bg-white/5 hover:bg-[#D4AF37]/20 text-[#E6C27A] transition cursor-pointer inline-flex items-center gap-1.5"
              aria-label="Global Search"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px] text-zinc-400">Ctrl+K</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#070709]/90 backdrop-blur-xl border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <VeyraCrest className="w-11 h-11 transition-transform group-hover:scale-105" />
            <div className="leading-tight">
              <div className="font-display text-xl tracking-[0.2em] gold-text font-bold">VEYRA</div>
              <div className="text-[10px] tracking-[0.22em] text-zinc-400 uppercase">University of Engineering</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-sm text-zinc-200">
            <Link to="/" className="hover:text-[#F6E2B3] transition">Home</Link>
            <Link to="/about" className="hover:text-[#F6E2B3] transition">About</Link>

            {/* Academics Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('academics')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 hover:text-[#F6E2B3] py-2 cursor-pointer">
                Academics <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
              {openDropdown === 'academics' && (
                <div className="absolute left-0 top-full w-[520px] luxury-card rounded-2xl p-5 grid grid-cols-2 gap-3 shadow-2xl">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#E6C27A] mb-2">Engineering Branches</p>
                    <div className="space-y-1">
                      {TOP_BRANCHES.map((b) => (
                        <Link key={b.slug} to={`/departments/${b.slug}`} className="block px-2.5 py-1.5 rounded-lg text-xs text-zinc-300 hover:bg-[#D4AF37]/15 hover:text-[#F6E2B3]">
                          {b.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="border-l border-white/10 pl-4 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#E6C27A] mb-2">Explore Academics</p>
                      <Link to="/departments" className="block px-2.5 py-2 rounded-lg text-xs font-medium text-[#F6E2B3] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 mb-1.5">
                        All 17 Engineering Branches →
                      </Link>
                      <Link to="/academics/faculty" className="block px-2.5 py-2 rounded-lg text-xs text-zinc-300 hover:bg-white/5 hover:text-white mb-1">
                        Faculty Directory & Profiles
                      </Link>
                      <Link to="/research" className="block px-2.5 py-2 rounded-lg text-xs text-zinc-300 hover:bg-white/5 hover:text-white mb-1">
                        Research & Innovation Labs
                      </Link>
                      <Link to="/student" className="block px-2.5 py-2 rounded-lg text-xs text-zinc-300 hover:bg-white/5 hover:text-white">
                        Student Portal
                      </Link>
                    </div>
                    <div className="p-3 rounded-xl bg-black/50 border border-[#D4AF37]/20 text-[11px] text-zinc-400">
                      17 specialized branches with semester-wise syllabi, labs, and capstone tracks.
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/admissions" className="hover:text-[#F6E2B3] transition">Admissions</Link>
            <Link to="/research" className="hover:text-[#F6E2B3] transition">Research</Link>

            {/* Placements Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('placements')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 hover:text-[#F6E2B3] py-2 cursor-pointer">
                Placements <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
              {openDropdown === 'placements' && (
                <div className="absolute left-0 top-full w-64 luxury-card rounded-2xl p-3 space-y-1 shadow-2xl">
                  {[
                    ['/placements', 'Placement Overview'],
                    ['/placements/statistics', 'Placement Statistics & Charts'],
                    ['/placements/departments', 'Department-Wise Placements'],
                    ['/placements/companies', 'Company Directory'],
                    ['/placements/internships', 'Internship Opportunities'],
                    ['/placements/training', 'Placement Training'],
                    ['/placements/cdc', 'Career Development Cell'],
                    ['/placements/alumni', 'Alumni Success Stories'],
                    ['/placements/process', 'Recruitment Process'],
                    ['/placements/reports', 'Placement Reports']
                  ].map(([to, label]) => (
                    <Link key={to} to={to} className="block px-3 py-1.5 rounded-lg text-xs text-zinc-300 hover:bg-[#D4AF37]/15 hover:text-[#F6E2B3]">
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Campus Life Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('campus')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 hover:text-[#F6E2B3] py-2 cursor-pointer">
                Campus Life <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37]" />
              </button>
              {openDropdown === 'campus' && (
                <div className="absolute left-0 top-full w-56 luxury-card rounded-2xl p-3 space-y-1 shadow-2xl">
                  <Link to="/campus-tour" className="block px-3 py-1.5 rounded-lg text-xs text-zinc-300 hover:bg-[#D4AF37]/15 hover:text-[#F6E2B3]">360° Virtual Campus Tour</Link>
                  <Link to="/interviews" className="block px-3 py-1.5 rounded-lg text-xs text-zinc-300 hover:bg-[#D4AF37]/15 hover:text-[#F6E2B3]">Student Interviews & Stories</Link>
                  <Link to="/events" className="block px-3 py-1.5 rounded-lg text-xs text-zinc-300 hover:bg-[#D4AF37]/15 hover:text-[#F6E2B3]">News, Events & Notices</Link>
                  <Link to="/gallery" className="block px-3 py-1.5 rounded-lg text-xs text-zinc-300 hover:bg-[#D4AF37]/15 hover:text-[#F6E2B3]">Campus Gallery</Link>
                </div>
              )}
            </div>

            <Link to="/gallery" className="hover:text-[#F6E2B3] transition">Gallery</Link>
            <Link to="/contact" className="hover:text-[#F6E2B3] transition">Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/admissions" className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full gold-btn text-xs tracking-wide">
              Apply Now <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 rounded-lg border border-[#D4AF37]/30 text-[#F6E2B3] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0B0C11] border-t border-[#D4AF37]/20 px-5 py-5 space-y-2 text-sm max-h-[80vh] overflow-y-auto">
            {[
              ['/', 'Home'],
              ['/about', 'About VEYRA'],
              ['/departments', 'All 17 Engineering Branches'],
              ['/academics/faculty', 'Faculty Directory'],
              ['/admissions', 'Admissions 2026–27'],
              ['/research', 'Research & Innovation'],
              ['/placements', 'Placements & Careers'],
              ['/placements/companies', 'Company Directory'],
              ['/campus-tour', '360° Campus Virtual Tour'],
              ['/interviews', 'Student Interviews'],
              ['/events', 'News & Events'],
              ['/gallery', 'Gallery'],
              ['/contact', 'Contact Us'],
              ['/student/login', 'Student Portal'],
              ['/faculty/login', 'Faculty Portal'],
              ['/admin/login', 'Administrator Panel']
            ].map(([to, label]) => (
              <Link key={to} to={to} className="block py-2 border-b border-white/5 text-zinc-200 hover:text-[#F6E2B3]">
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Luxury Footer */}
      <footer className="bg-[#050507] border-t border-[#D4AF37]/25 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <VeyraCrest className="w-10 h-10" />
              <div>
                <div className="font-display text-lg tracking-[0.2em] gold-text font-bold">VEYRA</div>
                <div className="text-[10px] tracking-[0.18em] text-zinc-400 uppercase">University of Engineering & Technology</div>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              A next-generation engineering ecosystem uniting luxury architectural learning spaces, deep-tech research laboratories, and global industry partnerships.
            </p>
            <p className="font-serif-luxury italic text-sm text-[#E6C27A]">Think Beyond. Engineer the Future.</p>
          </div>

          <div>
            <h4 className="font-display text-xs tracking-widest uppercase text-[#F6E2B3] mb-4">Engineering Branches</h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              {TOP_BRANCHES.slice(0, 6).map((b) => (
                <li key={b.slug}>
                  <Link to={`/departments/${b.slug}`} className="hover:text-[#F6E2B3] transition">{b.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/departments" className="text-[#E6C27A] hover:underline">View All 17 Branches →</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs tracking-widest uppercase text-[#F6E2B3] mb-4">University Ecosystem</h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><Link to="/academics/faculty" className="hover:text-[#F6E2B3]">Faculty Directory</Link></li>
              <li><Link to="/placements" className="hover:text-[#F6E2B3]">Placement & Career Portal</Link></li>
              <li><Link to="/placements/companies" className="hover:text-[#F6E2B3]">Recruiter Directory</Link></li>
              <li><Link to="/research" className="hover:text-[#F6E2B3]">Research & Innovation</Link></li>
              <li><Link to="/campus-tour" className="hover:text-[#F6E2B3]">360° Campus Virtual Tour</Link></li>
              <li><Link to="/interviews" className="hover:text-[#F6E2B3]">Student Stories & Interviews</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs tracking-widest uppercase text-[#F6E2B3] mb-4">Portals & Contact</h4>
            <ul className="space-y-2 text-xs text-zinc-400 mb-4">
              <li><Link to="/student/login" className="hover:text-[#F6E2B3]">Student Portal Login</Link></li>
              <li><Link to="/faculty/login" className="hover:text-[#F6E2B3]">Faculty Portal Login</Link></li>
              <li><Link to="/admin/login" className="hover:text-[#F6E2B3]">Administrator Control Panel</Link></li>
              <li><Link to="/admissions" className="hover:text-[#F6E2B3]">Admissions Application</Link></li>
              <li><Link to="/contact" className="hover:text-[#F6E2B3]">Contact & Campus Enquiries</Link></li>
            </ul>
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full py-2 px-3 rounded-lg border border-[#D4AF37]/30 text-xs text-[#F6E2B3] hover:bg-[#D4AF37]/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" /> Search Entire University
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 px-4 sm:px-6 text-center text-[11px] text-zinc-500">
          <p className="max-w-5xl mx-auto">
            © 2026 VEYRA University of Engineering & Technology. Prototype digital university platform — sample faculty profiles, demonstration companies, and illustrative placement metrics are clearly labeled as demonstration content until replaced with verified institutional records via the Admin CMS.
          </p>
        </div>
      </footer>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
