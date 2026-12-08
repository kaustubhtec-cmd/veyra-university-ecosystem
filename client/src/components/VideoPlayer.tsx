import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Subtitles } from 'lucide-react';

interface VideoPlayerProps {
  title: string;
  subtitle?: string;
  thumbnail: string;
  videoUrl?: string;
  durationLabel?: string;
  captions?: string[];
  aspectClass?: string;
}

export function VideoPlayer({
  title,
  subtitle,
  thumbnail,
  videoUrl,
  durationLabel = '2:45',
  captions = [
    'Welcome to VEYRA University of Engineering & Technology — Think Beyond. Engineer the Future.',
    'Students collaborate across 17 specialized engineering departments, GPU supercomputing clusters, and robotics arenas.',
    'From first-year prototyping studios to global industry residencies, every breakthrough starts on campus.'
  ],
  aspectClass = 'aspect-video'
}: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const totalSec = (() => {
    const [m, s] = durationLabel.split(':').map(Number);
    return (m || 2) * 60 + (s || 45);
  })();

  useEffect(() => {
    if (videoUrl || !playing) return;
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 0;
        }
        return prev + 0.6;
      });
    }, 300);
    return () => clearInterval(id);
  }, [playing, videoUrl]);

  const togglePlay = () => {
    if (videoUrl && videoRef.current) {
      if (playing) videoRef.current.pause();
      else videoRef.current.play();
    }
    setPlaying((p) => !p);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else containerRef.current.requestFullscreen?.();
  };

  const currentSec = Math.floor((progress / 100) * totalSec);
  const fmtTime = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  const activeCaption = captions[Math.min(captions.length - 1, Math.floor((progress / 100) * captions.length))];

  return (
    <div
      ref={containerRef}
      className={`relative ${aspectClass} w-full overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-black group select-none`}
    >
      {videoUrl ? (
        <video
          ref={videoRef}
          src={videoUrl}
          poster={thumbnail}
          muted={muted}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress((v.currentTime / v.duration) * 100);
          }}
          onEnded={() => setPlaying(false)}
          className="w-full h-full object-cover"
        />
      ) : (
        <img
          src={thumbnail}
          alt={title}
          className={`w-full h-full object-cover transition-transform duration-700 ${playing ? 'animate-ken-burns brightness-90' : 'brightness-85 group-hover:scale-103'}`}
        />
      )}

      {/* Subtle cinematic vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35 pointer-events-none" />

      {/* Top badge */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
        <span className="px-2.5 py-1 rounded-full text-[11px] uppercase tracking-wider bg-black/70 border border-[#D4AF37]/40 text-[#F6E2B3] backdrop-blur-sm">
          {playing ? '● Playing Cinematic Reel' : 'VEYRA Media Showcase'}
        </span>
        {subtitle && (
          <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[11px] bg-black/65 text-zinc-300 backdrop-blur-sm">
            {subtitle}
          </span>
        )}
      </div>

      {/* Center Play Button */}
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title}`}
          className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/70 border-2 border-[#E6C27A] text-[#F6E2B3] flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:scale-110 transition-transform cursor-pointer"
        >
          <Play className="w-7 h-7 fill-current ml-1" />
        </button>
      )}

      {/* Captions Overlay when playing */}
      {playing && showCaptions && activeCaption && (
        <div className="absolute bottom-14 left-4 right-4 text-center pointer-events-none">
          <p className="inline-block px-4 py-1.5 rounded-lg bg-black/80 border border-[#D4AF37]/25 text-xs sm:text-sm text-[#F5F2EB] max-w-2xl">
            {activeCaption}
          </p>
        </div>
      )}

      {/* Bottom Controls */}
      <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/95 to-transparent">
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          aria-label="Video timeline"
          onChange={(e) => {
            const val = Number(e.target.value);
            setProgress(val);
            if (videoUrl && videoRef.current && videoRef.current.duration) {
              videoRef.current.currentTime = (val / 100) * videoRef.current.duration;
            }
          }}
          className="w-full h-1 accent-[#D4AF37] cursor-pointer mb-2"
        />
        <div className="flex items-center justify-between text-xs text-zinc-200">
          <div className="flex items-center gap-3">
            <button type="button" onClick={togglePlay} className="hover:text-[#F6E2B3] cursor-pointer" aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <span className="font-mono text-[11px] text-zinc-300">
              {fmtTime(currentSec)} / {durationLabel}
            </span>
            <span className="hidden md:inline text-zinc-400 truncate max-w-[240px]">{title}</span>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMuted((m) => !m)} className="hover:text-[#F6E2B3] cursor-pointer" aria-label="Toggle Mute">
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button type="button" onClick={() => setShowCaptions((c) => !c)} className={`cursor-pointer ${showCaptions ? 'text-[#E6C27A]' : 'text-zinc-400'}`} aria-label="Toggle Captions">
              <Subtitles className="w-4 h-4" />
            </button>
            <button type="button" onClick={toggleFullscreen} className="hover:text-[#F6E2B3] cursor-pointer" aria-label="Fullscreen">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
