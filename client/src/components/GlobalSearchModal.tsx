import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { apiFetch } from '../lib/api';

interface SearchResult {
  type: string;
  title: string;
  subtitle: string;
  url: string;
}

export function GlobalSearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const suggestions = ['Artificial Intelligence', 'Cybersecurity', 'Robotics', 'Dr. Ananya', 'Aurelia', 'TechFest', 'Quantum'];

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const data = await apiFetch<{ results: SearchResult[] }>(`/api/search?q=${encodeURIComponent(query)}&type=${type}`);
        setResults(data.results || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [query, type, open]);

  if (!open) return null;

  const goTo = (url: string) => {
    onClose();
    navigate(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4" onClick={onClose}>
      <div className="w-full max-w-2xl luxury-card rounded-2xl overflow-hidden border-[#D4AF37]/40" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#D4AF37]/20">
          <Search className="w-5 h-5 text-[#E6C27A]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search engineering branches, faculty, recruiters, research, events..."
            className="flex-1 bg-transparent text-[#F5F2EB] placeholder:text-zinc-500 focus:outline-none text-sm"
          />
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-white cursor-pointer" aria-label="Close Search">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 px-4 py-2.5 border-b border-white/5 bg-black/40">
          {['all', 'departments', 'courses', 'faculty', 'companies', 'research', 'events', 'interviews'].map((f) => (
            <button
              key={f}
              onClick={() => setType(f)}
              className={`px-2.5 py-1 rounded-full text-xs capitalize transition cursor-pointer ${
                type === f ? 'bg-[#D4AF37] text-black font-semibold' : 'bg-white/5 text-zinc-300 hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="max-h-[420px] overflow-y-auto p-4">
          {!query.trim() ? (
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-400 mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="px-3 py-1.5 rounded-lg text-xs bg-white/5 border border-[#D4AF37]/20 text-[#F6E2B3] hover:bg-[#D4AF37]/15 cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : loading ? (
            <p className="text-sm text-zinc-400 py-8 text-center">Searching VEYRA University ecosystem...</p>
          ) : results.length === 0 ? (
            <p className="text-sm text-zinc-400 py-8 text-center">No matches found for "{query}". Try another keyword or filter.</p>
          ) : (
            <div className="space-y-2">
              {results.map((r, i) => (
                <button
                  key={`${r.url}-${i}`}
                  onClick={() => goTo(r.url)}
                  className="w-full text-left p-3 rounded-xl bg-white/[0.03] hover:bg-[#D4AF37]/12 border border-white/5 hover:border-[#D4AF37]/35 flex items-center justify-between gap-3 transition cursor-pointer"
                >
                  <div>
                    <span className="inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#F6E2B3] mb-1">
                      {r.type}
                    </span>
                    <p className="text-sm font-medium text-white">{r.title}</p>
                    <p className="text-xs text-zinc-400 line-clamp-1">{r.subtitle}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E6C27A] shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
