import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Film,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { PortfolioVideo, parseVideoSource } from '../data/portfolioData';

interface VideoLightboxModalProps {
  video: PortfolioVideo | null;
  onClose: () => void;
  onBookSimilar: (context: string) => void;
}

export function VideoLightboxModal({
  video,
  onClose,
  onBookSimilar,
}: VideoLightboxModalProps) {
  const [videoError, setVideoError] = useState(false);

  // Reset fallback state whenever a different video opens
  useEffect(() => {
    setVideoError(false);
  }, [video?.id, video?.videoUrl]);

  // Close on Escape
  useEffect(() => {
    if (!video) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [video, onClose]);

  const parsed = video ? parseVideoSource(video.videoUrl) : null;
  const isShort = video?.format === 'short';

  return (
    <AnimatePresence>
      {video && parsed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-lightbox-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111]/55 backdrop-blur-xs"
          />

          {/* Modal Surface (Pure White with Vibrant Orange Border) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full rounded-3xl bg-white border-2 border-[#FA4100] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto ${
              isShort ? 'max-w-3xl' : 'max-w-4xl'
            }`}
          >
            {/* Top Orange Header Strip */}
            <div className="bg-[#FA4100] px-5 sm:px-6 py-4 text-white flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-1 rounded-full bg-[#81F002] text-[#111111] font-display font-extrabold text-xs whitespace-nowrap tabular-nums">
                  {video.metricBadge}
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/90 truncate">
                  {isShort ? '9:16 REEL / SHORT' : '16:9 YOUTUBE / AD'} · {video.niche}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Responsive Body: Side-by-side for 9:16 Reels on desktop, Stacked for 16:9 Widescreen */}
            <div
              className={
                isShort
                  ? 'grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-6 items-start'
                  : 'p-5 sm:p-6 space-y-6'
              }
            >
              {/* ================= VIDEO PLAYER STAGE ================= */}
              <div className={isShort ? 'md:col-span-5 flex justify-center' : 'w-full'}>
                <div
                  className={`relative overflow-hidden rounded-2xl border-[1.5px] border-[#111111]/12 bg-[#FFF6F2] shadow-sm ${
                    isShort
                      ? 'w-full max-w-[290px] aspect-[9/16]'
                      : 'w-full aspect-video'
                  }`}
                >
                  {!videoError && (parsed.kind === 'youtube' || parsed.kind === 'vimeo') ? (
                    <iframe
                      src={parsed.embedUrl}
                      title={video.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : !videoError && parsed.kind === 'mp4' ? (
                    <video
                      key={parsed.embedUrl}
                      src={parsed.embedUrl}
                      controls
                      autoPlay
                      playsInline
                      poster={video.thumbnailUrl || undefined}
                      onError={() => setVideoError(true)}
                      className="w-full h-full object-cover bg-[#111111]"
                    />
                  ) : (
                    /* Clean DROMICS Fallback Preview if offline or broken URL */
                    <div className="w-full h-full orange-grid-surface p-6 flex flex-col items-center justify-center text-center text-white">
                      <div className="w-14 h-14 rounded-2xl bg-[#81F002] text-[#111111] flex items-center justify-center mb-3 shadow-md">
                        <Film className="w-7 h-7" />
                      </div>
                      <p className="font-display font-extrabold text-base uppercase tracking-tight">
                        Video Stream Unavailable
                      </p>
                      <p className="mt-1.5 text-xs text-white/90 max-w-xs leading-relaxed">
                        This URL could not be played directly in the preview frame. Paste a public/unlisted YouTube, Vimeo, or direct .mp4 link in{' '}
                        <code className="px-1 py-0.5 rounded bg-white/20 font-mono">
                          src/data/portfolioData.ts
                        </code>
                        .
                      </p>
                      {video.videoUrl && (
                        <a
                          href={video.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#111111] text-xs font-display font-bold hover:bg-[#81F002] transition-colors"
                        >
                          <span>Open Source Link</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* ================= PROJECT BREAKDOWN ================= */}
              <div
                className={
                  isShort
                    ? 'md:col-span-7 flex flex-col justify-between h-full space-y-5'
                    : 'space-y-5'
                }
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#555555]">
                    <span className="inline-flex items-center gap-1 text-[#FA4100] font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      Project Breakdown
                    </span>
                    {video.duration && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">Runtime {video.duration}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="uppercase font-mono text-[11px]">
                      {parsed.kind === 'mp4'
                        ? 'HTML5 MP4 Player'
                        : parsed.kind === 'youtube'
                          ? 'YouTube Embed'
                          : parsed.kind === 'vimeo'
                            ? 'Vimeo Embed'
                            : 'Custom Preview'}
                    </span>
                  </div>

                  <h2
                    id="video-lightbox-title"
                    className="mt-2 font-display font-extrabold text-xl sm:text-2xl text-[#111111] leading-tight"
                  >
                    {video.title}
                  </h2>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#555555] leading-relaxed">
                    {video.description}
                  </p>
                </div>

                {/* Deliverables / What We Built */}
                {video.deliverables && video.deliverables.length > 0 && (
                  <div className="rounded-2xl bg-[#FFF7F4] border border-[#FA4100]/18 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FA4100] mb-2.5">
                      What DROMICS Handled
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {video.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#111111]"
                        >
                          <span className="w-5 h-5 rounded-md bg-[#81F002] text-[#111111] inline-flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom Action Row */}
                <div className="pt-4 border-t border-[#111111]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#555555]">
                    <span className="w-7 h-7 rounded-lg bg-[#FFF3ED] text-[#FA4100] inline-flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 fill-[#FA4100]" />
                    </span>
                    <span>Want edits at this exact quality bar?</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const title = video.title;
                      onClose();
                      onBookSimilar(`Inspired by: ${title}`);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FA4100] hover:bg-[#e13a00] text-white font-display font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                  >
                    <span>Book a Similar Edit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
