import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Film,
  GripVertical,
  Link2,
  Play,
  SlidersHorizontal,
  Sparkles,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PortfolioVideo, VideoFormat, getYouTubeThumbnail } from '../data/portfolioData';

interface SelectedWorkSectionProps {
  videos: PortfolioVideo[];
  activeTab: VideoFormat;
  onChangeTab: (tab: VideoFormat) => void;
  onSelectVideo: (video: PortfolioVideo) => void;
  onOpenPreviewTester: () => void;
}

/**
 * Renders either the user's custom `thumbnailUrl` (with automatic zero-broken-image fallback)
 * or a crisp branded DROMICS Orange/White/Neon Green editorial video cover.
 */
function VideoCardCover({ video }: { video: PortfolioVideo }) {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedThumb = video.thumbnailUrl || getYouTubeThumbnail(video.videoUrl);
  const showImage = Boolean(resolvedThumb && !imgFailed);
  const isShort = video.format === 'short';
  const theme = video.coverTheme ?? 'orange';

  if (showImage) {
    return (
      <img
        src={resolvedThumb}
        alt={video.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    );
  }

  // Branded Coded Cover for 9:16 Reels & Shorts
  if (isShort) {
    if (theme === 'orange') {
      return (
        <div className="w-full h-full orange-grid-surface p-4 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between pr-20">
            <span className="px-2 py-0.5 rounded bg-white/20 text-white text-[9.5px] font-mono font-bold uppercase tracking-wider">
              9:16 REEL
            </span>
          </div>

          <div className="my-auto space-y-2.5 text-center pt-4">
            <div className="mx-auto w-fit px-2.5 py-1 rounded-md bg-[#81F002] text-[#111111] font-display font-extrabold text-[11px] uppercase tracking-tight shadow-sm">
              0:03 HOOK LOCKED
            </div>
            <div className="rounded-xl bg-white/15 backdrop-blur-xs border border-white/25 p-2.5">
              <div className="flex items-end justify-center gap-1 h-7">
                {[38, 65, 92, 54, 88, 100, 62, 80, 48, 90].map((bar, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${bar}%` }}
                    className={`w-1.5 rounded-t-sm ${
                      idx === 2 || idx === 5 ? 'bg-[#81F002]' : 'bg-white/90'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono font-bold text-white/90">
            <span>{video.duration ?? '0:40'}</span>
            <span className="uppercase">KINETIC CUT</span>
          </div>
        </div>
      );
    }

    if (theme === 'lime') {
      return (
        <div className="w-full h-full bg-[#81F002] p-4 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between pr-20">
            <span className="px-2 py-0.5 rounded bg-[#111111] text-[#81F002] text-[9.5px] font-mono font-bold uppercase tracking-wider">
              9:16 SHORT
            </span>
          </div>

          <div className="my-auto rounded-2xl bg-white p-3.5 shadow-sm border border-[#111111]/10 space-y-2 text-left">
            <div className="inline-flex items-center gap-1 text-[9.5px] font-bold uppercase text-[#FA4100]">
              <Sparkles className="w-3 h-3" />
              <span>RETENTION FRAME</span>
            </div>
            <p className="font-display font-extrabold text-[13px] leading-snug text-[#111111] uppercase">
              &ldquo;STOP LOSING VIEWERS IN 3 SECONDS.&rdquo;
            </p>
            <div className="h-1.5 w-full rounded-full bg-[#F2F2F2] overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-[#FA4100]" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#111111]">
            <span>{video.duration ?? '0:48'}</span>
            <span className="uppercase">CAPTIONS + SFX</span>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-full bg-[#FFF5F0] p-4 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between pr-20">
          <span className="px-2 py-0.5 rounded bg-[#FA4100] text-white text-[9.5px] font-mono font-bold uppercase tracking-wider">
            9:16 CLIP
          </span>
        </div>

        <div className="my-auto rounded-2xl bg-white border-[1.5px] border-[#FA4100]/25 p-3.5 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[9px] font-mono font-bold text-[#FA4100]">
            <span>PACING RHYTHM</span>
            <span>2.4S / CUT</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className="h-7 rounded bg-[#FA4100] text-white text-[8.5px] font-bold flex items-center justify-center">
              HOOK
            </div>
            <div className="h-7 rounded bg-[#81F002] text-[#111111] text-[8.5px] font-bold flex items-center justify-center">
              PROOF
            </div>
            <div className="h-7 rounded bg-[#FA4100]/20 text-[#FA4100] text-[8.5px] font-bold flex items-center justify-center">
              LOOP
            </div>
          </div>
          <div className="h-6 rounded bg-[#FFF7F4] flex items-center justify-between px-2 text-[9px] font-bold text-[#111111]">
            <span>B-ROLL + ZOOM</span>
            <span className="text-[#FA4100]">60 FPS</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#555555]">
          <span>{video.duration ?? '0:35'}</span>
          <span className="text-[#FA4100] uppercase">STORY ARC</span>
        </div>
      </div>
    );
  }

  // Branded Coded Cover for 16:9 YouTube & Ads
  if (theme === 'orange') {
    return (
      <div className="w-full h-full orange-grid-surface p-5 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between pr-28">
          <span className="px-2.5 py-0.5 rounded bg-white/20 text-white text-[10px] font-mono font-bold uppercase tracking-wider">
            16:9 YOUTUBE DOC
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-3 items-center">
          <div className="col-span-7 rounded-xl bg-white p-3.5 shadow-md">
            <span className="text-[9px] font-mono font-bold text-[#FA4100] uppercase">
              PACKAGING WINNER
            </span>
            <p className="mt-1 font-display font-extrabold text-sm sm:text-[15px] leading-tight text-[#111111] uppercase">
              HIGH-CTR VISUAL STORYTELLING
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#F2F2F2] overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-[#81F002]" />
            </div>
          </div>
          <div className="col-span-5 flex flex-col items-end justify-center gap-1.5 text-white">
            <svg width="86" height="28" viewBox="0 0 86 28" fill="none" aria-hidden="true">
              <path
                d="M2 24L20 15L38 17L58 8L84 3"
                stroke="#81F002"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[10px] font-mono font-bold uppercase text-white/90">
              {video.duration ?? '16:20'}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono font-semibold text-white/85">
          <span>A/B/C THUMBNAIL TESTED</span>
          <span>4K MASTER</span>
        </div>
      </div>
    );
  }

  if (theme === 'lime') {
    return (
      <div className="w-full h-full bg-[#F7FFE8] border-b border-[#81F002] p-5 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between pr-28">
          <span className="px-2.5 py-0.5 rounded bg-[#111111] text-[#81F002] text-[10px] font-mono font-bold uppercase tracking-wider">
            16:9 VIDEO ESSAY
          </span>
        </div>

        <div className="my-auto rounded-xl bg-white border border-[#111111]/10 p-3.5 shadow-xs flex items-center justify-between gap-3">
          <div>
            <span className="text-[9.5px] font-mono font-bold text-[#FA4100] uppercase">
              CHAPTER PACING
            </span>
            <p className="mt-1 font-display font-extrabold text-sm leading-tight text-[#111111] uppercase">
              DATA MOTION + NARRATIVE ARC
            </p>
          </div>
          <div className="flex items-end gap-1 h-10 shrink-0">
            {[40, 58, 72, 90, 100].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`w-2 rounded-t ${i >= 3 ? 'bg-[#81F002]' : 'bg-[#FA4100]'}`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#111111]">
          <span>AVG VIEW DURATION ↑</span>
          <span>{video.duration ?? '12:18'}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#FFF5F0] border-b border-[#FA4100]/15 p-5 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.03]">
      <div className="flex items-center justify-between pr-28">
        <span className="px-2.5 py-0.5 rounded bg-[#FA4100] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
          16:9 LAUNCH AD
        </span>
      </div>

      <div className="my-auto rounded-xl bg-white border-[1.5px] border-[#FA4100]/20 p-3.5 shadow-xs flex items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-block px-2 py-0.5 rounded bg-[#81F002] text-[#111111] text-[9px] font-display font-extrabold uppercase">
            DIRECT RESPONSE
          </span>
          <p className="font-display font-extrabold text-sm leading-tight text-[#111111] uppercase">
            PRODUCT LAUNCH FILM + HOOK VARIANTS
          </p>
        </div>
        <span className="font-mono text-xs font-extrabold text-[#FA4100] shrink-0 tabular-nums">
          {video.duration ?? '1:34'}
        </span>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono font-semibold text-[#555555]">
        <span>YOUTUBE PRE-ROLL &amp; PAID</span>
        <span className="text-[#FA4100] font-bold">MOTION + SFX</span>
      </div>
    </div>
  );
}

/**
 * Interactive Draggable Split-Screen Comparison Slider:
 * Raw Footage (Left) vs. Dromics Edit (Right)
 */
function RawVsDromicsSlider() {
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, rawPct));
    setSliderPos(Math.round(clamped));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(8, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(92, p + 4));
    }
  };

  return (
    <div className="mt-16 pt-14 border-t border-[#111111]/8">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FA4100] mb-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>INTERACTIVE RETENTION COMPARISON</span>
          </p>
          <h3 className="font-display font-extrabold uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-[#111111]">
            RAW FOOTAGE VS. DROMICS EDIT
          </h3>
        </div>
        <p className="text-sm text-[#555555] max-w-md">
          Drag the handle across the frame to see how our pacing, kinetic Neon Green captions, and sound design turn flat recordings into 74% retention assets.
        </p>
      </div>

      {/* Draggable Split-Screen Canvas */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border-[1.5px] border-[#111111]/12 select-none touch-none cursor-ew-resize shadow-sm"
      >
        {/* ================= RIGHT LAYER (BASE): DROMICS EDIT ================= */}
        <div className="absolute inset-0 orange-grid-surface p-5 sm:p-8 flex flex-col justify-between">
          <div className="flex items-start justify-end">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white text-[#111111] shadow-md text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#81F002]" />
              <span>Dromics Edit</span>
              <span className="text-[#FA4100] font-mono tabular-nums">74% Retention</span>
            </div>
          </div>

          <div className="my-auto mx-auto max-w-lg w-full flex flex-col items-center text-center">
            <div className="relative w-full max-w-[360px] rounded-2xl bg-white p-4 sm:p-5 shadow-[0_20px_44px_rgba(120,24,0,0.3)] border-2 border-[#81F002]">
              <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#FA4100] mb-3">
                <span className="px-2 py-0.5 rounded bg-[#FFF3ED]">GRADE: STUDIO PUNCH</span>
                <span className="px-2 py-0.5 rounded bg-[#81F002] text-[#111111]">CUT EVERY 2.4S</span>
              </div>

              <div className="flex items-center justify-center gap-4 py-2">
                <div className="w-16 h-16 rounded-2xl bg-[#FA4100] flex items-center justify-center shadow-md relative">
                  <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
                    <circle cx="19" cy="13" r="6.5" fill="#FFFFFF" />
                    <path d="M8 31C8 24.5 12.8 21 19 21C25.2 21 30 24.5 30 31" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                  <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded bg-[#81F002] text-[#111111] text-[8px] font-extrabold">
                    ZOOM 115%
                  </span>
                </div>

                <div className="flex-1 text-left">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#111111] mb-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-[#FA4100]" />
                    <span>RISER + WHOOSH SFX</span>
                  </div>
                  <div className="flex items-center gap-[3px] h-8">
                    {[35, 70, 95, 60, 88, 100, 52, 82, 92, 48, 76, 94, 62, 85].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}%` }}
                        className={`flex-1 rounded-full ${
                          i % 3 === 0 ? 'bg-[#81F002]' : 'bg-[#FA4100]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-xl bg-[#81F002] px-3 py-2 text-[#111111] font-display font-extrabold text-sm sm:text-base uppercase tracking-tight shadow-xs">
                &ldquo;HERE&apos;S WHY 92% SCROLL PAST...&rdquo;
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-xl bg-white/95 text-[#111111] text-[11px] sm:text-xs font-semibold shadow-sm">
              <span>Dynamic Green Captions</span>
              <span aria-hidden="true">•</span>
              <span>Sound Design</span>
              <span aria-hidden="true">•</span>
              <span>Pacing Cuts</span>
              <span aria-hidden="true">•</span>
              <span className="font-extrabold text-[#FA4100] tabular-nums">74% Retention</span>
            </div>
          </div>
        </div>

        {/* ================= LEFT LAYER (CLIPPED): RAW FOOTAGE ================= */}
        <div
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          className="absolute inset-0 bg-[#EFEFEF] p-5 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex items-start justify-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#111111]/12 text-[#555555] text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#BDBDBD]" />
              <span>Raw Footage</span>
              <span className="font-mono text-[#111111] tabular-nums">22% Retention</span>
            </div>
          </div>

          <div className="my-auto mx-auto max-w-lg w-full flex flex-col items-center text-center">
            <div className="w-full max-w-[360px] rounded-2xl bg-[#F8F8F8] p-4 sm:p-5 border border-dashed border-[#111111]/25">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#777777] mb-3">
                <span>LOG_RAW_C0042.MP4</span>
                <span>STATIC WIDE</span>
              </div>

              <div className="flex items-center justify-center gap-4 py-2">
                <div className="w-16 h-16 rounded-2xl bg-[#DCDCDC] flex items-center justify-center">
                  <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
                    <circle cx="19" cy="13" r="6.5" fill="#9E9E9E" />
                    <path d="M8 31C8 24.5 12.8 21 19 21C25.2 21 30 24.5 30 31" stroke="#9E9E9E" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>

                <div className="flex-1 text-left">
                  <div className="inline-flex items-center gap-1 text-[10px] font-medium text-[#777777] mb-1.5">
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>FLAT ROOM AUDIO • NO SFX</span>
                  </div>
                  <div className="flex items-center gap-[3px] h-8">
                    {[18, 22, 16, 20, 24, 15, 19, 17, 21, 16, 18, 20, 15, 17].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-full bg-[#BDBDBD]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-xl bg-[#EAEAEA] px-3 py-2 text-[#777777] text-xs font-mono">
                [ No Captions • 14s Slow Intro ]
              </div>
            </div>
          </div>

          <div className="flex justify-start">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#111111]/10 text-[#555555] text-[11px] sm:text-xs font-medium">
              <span>Flat Lighting</span>
              <span aria-hidden="true">•</span>
              <span>Zero Hook</span>
              <span aria-hidden="true">•</span>
              <span className="font-bold text-[#111111] tabular-nums">22% Retention</span>
            </div>
          </div>
        </div>

        {/* ================= DRAGGABLE DIVIDER LINE & HANDLE ================= */}
        <div
          style={{ left: `${sliderPos}%` }}
          className="absolute top-0 bottom-0 -translate-x-1/2 w-[3px] bg-white shadow-[0_0_14px_rgba(17,17,17,0.3)] pointer-events-none z-20"
        />

        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare Raw Footage and Dromics Edit"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={sliderPos}
          onKeyDown={handleKeyDown}
          style={{ left: `${sliderPos}%` }}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#81F002] border-[3px] border-white text-[#111111] flex items-center justify-center shadow-[0_10px_24px_rgba(17,17,17,0.28)] hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA4100]"
        >
          <GripVertical className="w-5 h-5 stroke-[2.5]" />
        </div>
      </div>
    </div>
  );
}

export function SelectedWorkSection({
  videos,
  activeTab,
  onChangeTab,
  onSelectVideo,
  onOpenPreviewTester,
}: SelectedWorkSectionProps) {
  const shortVideos = videos.filter((v) => v.format === 'short');
  const longVideos = videos.filter((v) => v.format === 'long');

  return (
    <section
      id="work"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 border-t border-[#111111]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-16 xl:pr-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.03em] text-3xl sm:text-4xl text-[#FA4100]">
              SELECTED WORK
            </h2>
            <p className="mt-2 text-[15px] text-[#555555] max-w-xl">
              Switch between vertical short-form retention reels and widescreen YouTube &amp; ad campaigns. Click any card to launch the video player.
            </p>
          </div>

          {/* Subtle "Preview Own Video" Browser Tester Button */}
          <button
            type="button"
            onClick={onOpenPreviewTester}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#111111]/15 hover:border-[#FA4100] text-[#111111] hover:text-[#FA4100] text-xs font-display font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA4100]"
          >
            <Link2 className="w-3.5 h-3.5 text-[#FA4100]" />
            <span>Preview Own Video</span>
          </button>
        </div>

        {/* ================= SLEEK PILL CATEGORY FILTER TABS ================= */}
        <div
          role="tablist"
          aria-label="Portfolio video format filter"
          className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#F6F6F6] border border-[#111111]/10 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'short'}
            onClick={() => onChangeTab('short')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-display font-bold transition-all duration-150 whitespace-nowrap cursor-pointer ${
              activeTab === 'short'
                ? 'bg-[#FA4100] text-white shadow-sm'
                : 'text-[#111111] hover:text-[#FA4100]'
            }`}
          >
            <Film className="w-4 h-4 shrink-0" />
            <span>Reels &amp; Shorts (9:16)</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-extrabold tabular-nums ${
                activeTab === 'short'
                  ? 'bg-[#81F002] text-[#111111]'
                  : 'bg-white text-[#555555] border border-[#111111]/10'
              }`}
            >
              {shortVideos.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'long'}
            onClick={() => onChangeTab('long')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-display font-bold transition-all duration-150 whitespace-nowrap cursor-pointer ${
              activeTab === 'long'
                ? 'bg-[#FA4100] text-white shadow-sm'
                : 'text-[#111111] hover:text-[#FA4100]'
            }`}
          >
            <Tv className="w-4 h-4 shrink-0" />
            <span>YouTube &amp; Ads (16:9)</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-extrabold tabular-nums ${
                activeTab === 'long'
                  ? 'bg-[#81F002] text-[#111111]'
                  : 'bg-white text-[#555555] border border-[#111111]/10'
              }`}
            >
              {longVideos.length}
            </span>
          </button>
        </div>

        {/* ================= DUAL-ASPECT VIDEO GRIDS ================= */}
        <AnimatePresence mode="wait">
          {activeTab === 'short' ? (
            <motion.div
              key="grid-short"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {shortVideos.map((video) => (
                <motion.button
                  key={video.id}
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="group text-left rounded-2xl bg-white border border-[#111111]/10 hover:border-[#FA4100] overflow-hidden flex flex-col shadow-xs hover:shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA4100]"
                >
                  {/* Vertical 9:16 Stage */}
                  <div className="relative w-full aspect-[9/16] overflow-hidden">
                    <VideoCardCover video={video} />

                    {/* Top-Right Before -> After Metric Badge */}
                    <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-white text-[#111111] text-[11px] font-display font-extrabold shadow-md border border-[#111111]/10 whitespace-nowrap tabular-nums">
                      {video.metricBadge}
                    </div>

                    {/* Center Custom Orange / Neon Green Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-14 h-14 rounded-full bg-[#FA4100] group-hover:bg-[#81F002] border-[3px] border-white text-white group-hover:text-[#111111] flex items-center justify-center shadow-[0_12px_28px_rgba(17,17,17,0.28)] transition-all duration-200 group-hover:scale-110">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Caption Footer */}
                  <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FA4100]">
                        {video.niche}
                      </p>
                      <h3 className="mt-1 font-display font-bold text-[15px] leading-snug text-[#111111] group-hover:text-[#FA4100] transition-colors">
                        {video.title}
                      </h3>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#111111]/8 flex items-center justify-between text-xs font-display font-bold text-[#111111] group-hover:text-[#FA4100] transition-colors">
                      <span>Play Reel</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="grid-long"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {longVideos.map((video) => (
                <motion.button
                  key={video.id}
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="group text-left rounded-2xl bg-white border border-[#111111]/10 hover:border-[#FA4100] overflow-hidden flex flex-col shadow-xs hover:shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA4100]"
                >
                  {/* Widescreen 16:9 Stage */}
                  <div className="relative w-full aspect-video overflow-hidden">
                    <VideoCardCover video={video} />

                    {/* Top-Right Result Badge */}
                    <div className="absolute top-3.5 right-3.5 z-10 px-3 py-1.5 rounded-full bg-white text-[#111111] text-xs font-display font-extrabold shadow-md border border-[#111111]/10 whitespace-nowrap tabular-nums">
                      {video.metricBadge}
                    </div>

                    {/* Center Custom Orange / Neon Green Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-14 h-14 rounded-full bg-[#FA4100] group-hover:bg-[#81F002] border-[3px] border-white text-white group-hover:text-[#111111] flex items-center justify-center shadow-[0_12px_28px_rgba(17,17,17,0.28)] transition-all duration-200 group-hover:scale-110">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#FA4100]">
                        {video.niche}
                        {video.duration ? ` · ${video.duration}` : ''}
                      </p>
                      <h3 className="mt-2 font-display font-bold text-lg leading-snug text-[#111111] group-hover:text-[#FA4100] transition-colors">
                        {video.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#555555] leading-relaxed line-clamp-2">
                        {video.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#111111]/8 flex items-center justify-between text-xs font-display font-bold text-[#111111] group-hover:text-[#FA4100] transition-colors">
                      <span>Watch Video &amp; Breakdown</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Raw vs. Dromics Slider */}
        <RawVsDromicsSlider />
      </div>
    </section>
  );
}
