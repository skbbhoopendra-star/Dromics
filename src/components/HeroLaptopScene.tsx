import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Camera,
  Flame,
  Heart,
  Pause,
  Play,
  Scissors,
  Sliders,
  Volume2,
} from 'lucide-react';

const WORKSPACE_IMAGE = '/src/assets/images/creator_workspace_hero_1797672016739.jpg';

const WAVEFORM_BARS = [
  32, 58, 42, 82, 95, 56, 88, 66, 44, 78, 98, 60, 48, 84, 72, 40, 66, 90, 52,
  36, 76, 86, 50, 44,
];

interface StudioMode {
  id: 'cut' | 'color' | 'sound' | 'shoot';
  label: string;
  clipName: string;
  icon: typeof Scissors;
  /** Percentage hotspot positioned directly over the matching hardware in the illustration */
  hotspotX: string;
  hotspotY: string;
}

const STUDIO_MODES: StudioMode[] = [
  {
    id: 'cut',
    label: 'Timeline',
    clipName: 'Rough Cut & Pacing',
    icon: Scissors,
    hotspotX: '58%',
    hotspotY: '36%',
  },
  {
    id: 'color',
    label: 'Grade',
    clipName: 'Look & Contrast Dial',
    icon: Sliders,
    hotspotX: '60%',
    hotspotY: '72%',
  },
  {
    id: 'sound',
    label: 'Audio',
    clipName: 'Voice & SFX Mix',
    icon: Volume2,
    hotspotX: '24%',
    hotspotY: '36%',
  },
  {
    id: 'shoot',
    label: 'Capture',
    clipName: 'Camera & Lighting',
    icon: Camera,
    hotspotX: '34%',
    hotspotY: '19%',
  },
];

const FLOATING_ICONS = [
  { id: 'f1', icon: 'heart', left: '54%', delay: 0, duration: 3.6 },
  { id: 'f2', icon: 'flame', left: '66%', delay: 1.2, duration: 3.9 },
  { id: 'f3', icon: 'lime-heart', left: '60%', delay: 2.3, duration: 3.5 },
];

export function HeroLaptopScene() {
  const [activeModeIdx, setActiveModeIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);

  // Gently cycle through active studio controls while playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveModeIdx((prev) => (prev + 1) % STUDIO_MODES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeMode = STUDIO_MODES[activeModeIdx];

  return (
    <div className="relative w-full max-w-[600px] mx-auto pt-2 pb-4 select-none">
      {/* Soft white ambient glow behind the workspace */}
      <div
        className="absolute inset-x-10 top-6 bottom-12 rounded-full bg-white/14 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        {/* ================= BESPOKE CREATOR WORKSPACE ILLUSTRATION ================= */}
        <div className="relative rounded-3xl overflow-hidden bg-[#FA4100] shadow-[0_24px_54px_rgba(110,20,0,0.28)] border border-white/25 aspect-[4/3]">
          {!imgFailed ? (
            <img
              src={WORKSPACE_IMAGE}
              alt="Isometric creator studio workspace with monitor, laptop, microphone, camera, headphones, color grading dial, and neon lime desk lamp"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            /* Styled CSS/SVG fallback if asset fails to load */
            <div className="w-full h-full orange-grid-surface flex flex-col items-center justify-center p-8 text-white">
              <div className="w-24 h-16 rounded-xl bg-white border-2 border-[#111111] flex items-center justify-center shadow-lg">
                <Play className="w-7 h-7 fill-[#FA4100] text-[#FA4100] ml-0.5" />
              </div>
              <div className="mt-3 w-40 h-3 rounded-full bg-white/85 border border-[#111111]" />
            </div>
          )}

          {/* Subtle floating icon reactions emerging above the studio monitor (zero text/metrics) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {isPlaying &&
              FLOATING_ICONS.map((item) => (
                <motion.div
                  key={item.id}
                  style={{ left: item.left, top: '34%' }}
                  initial={{ opacity: 0, y: 12, scale: 0.7 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: [12, -26, -60, -84],
                    scale: [0.75, 1.04, 1, 0.85],
                  }}
                  transition={{
                    duration: item.duration,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                  className="absolute"
                >
                  {item.icon === 'heart' && (
                    <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-[0_8px_18px_rgba(17,17,17,0.18)] rotate-6">
                      <Heart className="w-4 h-4 fill-[#FA4100] text-[#FA4100]" />
                    </div>
                  )}
                  {item.icon === 'flame' && (
                    <div className="w-8 h-8 rounded-xl bg-[#FA4100] border-2 border-white flex items-center justify-center shadow-[0_8px_18px_rgba(17,17,17,0.22)] -rotate-6">
                      <Flame className="w-4 h-4 fill-[#81F002] text-[#81F002]" />
                    </div>
                  )}
                  {item.icon === 'lime-heart' && (
                    <div className="w-8 h-8 rounded-xl bg-[#81F002] border border-[#111111]/15 flex items-center justify-center shadow-[0_8px_18px_rgba(17,17,17,0.18)] rotate-3">
                      <Heart className="w-4 h-4 fill-white text-white" />
                    </div>
                  )}
                </motion.div>
              ))}
          </div>

          {/* Interactive Hotspot Markers on Workspace Gear */}
          {STUDIO_MODES.map((mode, idx) => {
            const isActive = idx === activeModeIdx;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveModeIdx(idx)}
                aria-label={`Focus ${mode.label} control`}
                style={{ left: mode.hotspotX, top: mode.hotspotY }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
              >
                <span className="relative flex h-5 w-5 items-center justify-center">
                  {isActive && (
                    <motion.span
                      animate={{ scale: [1, 1.85, 1], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inline-flex h-full w-full rounded-full bg-[#81F002]"
                    />
                  )}
                  <span
                    className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#111111] transition-colors ${
                      isActive ? 'bg-[#81F002] scale-110' : 'bg-white hover:bg-[#81F002]'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* ================= INTERACTIVE STUDIO / LAPTOP CONTROL DECK ================= */}
        {/* Zero metrics, zero percentages — pure tactile editing controls */}
        <div className="relative -mt-6 mx-3 sm:mx-5 z-30 rounded-2xl bg-white border-[1.5px] border-[#111111]/12 p-3.5 sm:p-4 shadow-[0_18px_38px_rgba(110,20,0,0.22)]">
          {/* Top Row: Play/Pause + Active Control Label + Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause studio timeline' : 'Play studio timeline'}
                className="w-9 h-9 rounded-xl bg-[#FA4100] hover:bg-[#e13a00] text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-white" />
                ) : (
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                )}
              </button>
              <div className="min-w-0">
                <p className="font-display font-extrabold text-xs sm:text-[13px] text-[#111111] leading-none truncate">
                  {activeMode.label} Studio
                </p>
                <p className="mt-1 text-[11px] text-[#555555] leading-none truncate">
                  {activeMode.clipName}
                </p>
              </div>
            </div>

            {/* Interactive Hardware Focus Tabs */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F5F5F5] border border-[#111111]/8">
              {STUDIO_MODES.map((mode, idx) => {
                const Icon = mode.icon;
                const isActive = idx === activeModeIdx;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveModeIdx(idx)}
                    aria-label={mode.label}
                    title={mode.label}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-display font-bold inline-flex items-center gap-1 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#81F002] text-[#111111] shadow-xs'
                        : 'text-[#555555] hover:text-[#111111]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden sm:inline">{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Multi-Track Timeline + Animated Audio Waveform */}
          <div className="relative rounded-xl bg-[#FFF6F2] border border-[#FA4100]/15 p-2 overflow-hidden">
            {/* Video Clips Row */}
            <div className="grid grid-cols-12 gap-1 mb-1.5">
              <div className="col-span-3 h-3.5 rounded bg-[#FA4100] text-[8px] font-display font-bold text-white px-1.5 flex items-center truncate">
                A-CAM
              </div>
              <div className="col-span-4 h-3.5 rounded bg-[#FA4100]/75 text-[8px] font-display font-bold text-white px-1.5 flex items-center truncate">
                B-ROLL
              </div>
              <div className="col-span-2 h-3.5 rounded bg-[#81F002] text-[8px] font-display font-extrabold text-[#111111] px-1 flex items-center justify-center">
                SFX
              </div>
              <div className="col-span-3 h-3.5 rounded bg-[#FA4100]/85 text-[8px] font-display font-bold text-white px-1.5 flex items-center truncate">
                GRADE
              </div>
            </div>

            {/* Waveform Row */}
            <div className="h-5 rounded bg-white border border-[#FA4100]/12 px-1.5 flex items-center gap-[3px]">
              <Volume2 className="w-3 h-3 text-[#FA4100] shrink-0 mr-1" />
              <div className="flex-1 flex items-center justify-between gap-[2px] h-full py-1">
                {WAVEFORM_BARS.map((height, idx) => (
                  <motion.span
                    key={idx}
                    animate={
                      isPlaying
                        ? { scaleY: [0.55, 1, 0.45, 0.9, 0.55] }
                        : { scaleY: 0.65 }
                    }
                    transition={
                      isPlaying
                        ? {
                            duration: 1.3,
                            delay: (idx % 6) * 0.1,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                        : { duration: 0.2 }
                    }
                    style={{ height: `${height}%` }}
                    className={`w-[3px] rounded-full origin-center ${
                      idx >= 6 && idx <= 10 ? 'bg-[#81F002]' : 'bg-[#FA4100]/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Sweeping Neon Lime Green Playhead */}
            <motion.div
              animate={isPlaying ? { left: ['4%', '95%'] } : undefined}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={!isPlaying ? { left: '38%' } : undefined}
              className="absolute top-0 bottom-0 w-[2.5px] bg-[#81F002] shadow-[0_0_8px_#81F002] pointer-events-none z-10"
            >
              <span className="block w-2.5 h-2.5 bg-[#81F002] border border-[#111111] rotate-45 -ml-[4px] -mt-[2px] rounded-[2px]" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
