import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Code2, Copy, Link2, Play, Plus, X } from 'lucide-react';
import { PortfolioVideo, VideoFormat, parseVideoSource } from '../data/portfolioData';

interface PreviewOwnVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAndPlay: (video: PortfolioVideo, playImmediately: boolean) => void;
}

export function PreviewOwnVideoModal({
  isOpen,
  onClose,
  onAddAndPlay,
}: PreviewOwnVideoModalProps) {
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [title, setTitle] = useState('');
  const [niche, setNiche] = useState('Creator Brand');
  const [metricBadge, setMetricBadge] = useState('78% Avg. Hold');
  const [format, setFormat] = useState<VideoFormat>('short');
  const [description, setDescription] = useState(
    'Custom video test loaded directly into the DROMICS portfolio showcase.'
  );
  const [error, setError] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const detectedSource = parseVideoSource(videoUrl);

  const buildVideoObject = (): PortfolioVideo => {
    const cleanUrl = videoUrl.trim();
    return {
      id: `custom-${Date.now()}`,
      title: title.trim() || (format === 'short' ? 'My Custom Reel Edit' : 'My Custom YouTube Video'),
      format,
      niche: niche.trim() || 'Client Showcase',
      metricBadge: metricBadge.trim() || '74% Avg. Hold',
      thumbnailUrl: thumbnailUrl.trim(),
      videoUrl: cleanUrl,
      description:
        description.trim() ||
        'Custom portfolio video previewed directly in the DROMICS showcase.',
      deliverables: ['Custom Video Test', 'DROMICS Lightbox Player'],
      coverTheme: format === 'short' ? 'lime' : 'orange',
    };
  };

  const handleAction = (playImmediately: boolean) => {
    if (!videoUrl.trim() || detectedSource.kind === 'unknown') {
      setError('Paste a valid YouTube, YouTube Shorts, Vimeo, or direct .mp4 URL first.');
      return;
    }
    setError('');
    const newVideo = buildVideoObject();
    onAddAndPlay(newVideo, playImmediately);
    onClose();
  };

  const handleCopySnippet = () => {
    const entry = buildVideoObject();
    const snippet = `{
  id: '${entry.id}',
  title: '${entry.title.replace(/'/g, "\\'")}',
  format: '${entry.format}',
  niche: '${entry.niche.replace(/'/g, "\\'")}',
  metricBadge: '${entry.metricBadge.replace(/'/g, "\\'")}',
  thumbnailUrl: '${entry.thumbnailUrl}',
  videoUrl: '${entry.videoUrl}',
  description: '${entry.description.replace(/'/g, "\\'")}',
},`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(snippet).catch(() => {});
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-own-video-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111]/45 backdrop-blur-xs"
          />

          {/* Pure White Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white border-2 border-[#FA4100] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-[#FA4100] px-6 py-4 text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#81F002]">
                  LIVE PORTFOLIO TESTER
                </p>
                <h2
                  id="preview-own-video-title"
                  className="font-display font-extrabold text-xl uppercase tracking-tight"
                >
                  Preview Your Own Video
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video preview modal"
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-[#555555] leading-relaxed">
                Paste any <strong className="text-[#111111]">YouTube / Unlisted</strong>,{' '}
                <strong className="text-[#111111]">Vimeo</strong>, or direct{' '}
                <strong className="text-[#111111]">.mp4</strong> URL to test it live in the DROMICS player &amp; grid. To save permanently, edit{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#FFF3ED] text-[#FA4100] font-mono font-semibold">
                  src/data/portfolioData.ts
                </code>
                .
              </p>

              {/* Format Switcher */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                  Video Aspect Ratio
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormat('short')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                      format === 'short'
                        ? 'bg-[#81F002] border-[#111111] text-[#111111]'
                        : 'bg-white border-[#111111]/15 text-[#555555] hover:border-[#FA4100]'
                    }`}
                  >
                    Reels &amp; Shorts (9:16)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat('long')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                      format === 'long'
                        ? 'bg-[#81F002] border-[#111111] text-[#111111]'
                        : 'bg-white border-[#111111]/15 text-[#555555] hover:border-[#FA4100]'
                    }`}
                  >
                    YouTube &amp; Ads (16:9)
                  </button>
                </div>
              </div>

              {/* Video URL */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="custom-video-url"
                    className="text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Video URL (YouTube, Vimeo, or MP4)
                  </label>
                  {videoUrl.trim() && detectedSource.kind !== 'unknown' && (
                    <span className="px-2 py-0.5 rounded bg-[#81F002] text-[#111111] text-[10px] font-mono font-bold uppercase">
                      Detected: {detectedSource.kind}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Link2 className="w-4 h-4 text-[#FA4100] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="custom-video-url"
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=... or https://.../video.mp4"
                    className="w-full rounded-xl border border-[#111111]/15 bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#555555]/50 focus:outline-none focus:border-[#FA4100] focus:ring-2 focus:ring-[#FA4100]/20"
                  />
                </div>
              </div>

              {/* Title + Result Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="custom-video-title"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                  >
                    Card Title
                  </label>
                  <input
                    id="custom-video-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Client Launch Reel"
                    className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#FA4100]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-video-metric"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                  >
                    Result Badge
                  </label>
                  <input
                    id="custom-video-metric"
                    type="text"
                    value={metricBadge}
                    onChange={(e) => setMetricBadge(e.target.value)}
                    placeholder="e.g. 74% Avg. Hold"
                    className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#FA4100]"
                  />
                </div>
              </div>

              {/* Niche + Optional Thumbnail */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="custom-video-niche"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                  >
                    Client Niche
                  </label>
                  <input
                    id="custom-video-niche"
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="e.g. SaaS Founder"
                    className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#FA4100]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-video-thumb"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                  >
                    Thumbnail URL (Optional)
                  </label>
                  <input
                    id="custom-video-thumb"
                    type="url"
                    value={thumbnailUrl}
                    onChange={(e) => setThumbnailUrl(e.target.value)}
                    placeholder="Leave blank for branded cover"
                    className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#FA4100]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-video-desc"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                >
                  Short Breakdown
                </label>
                <textarea
                  id="custom-video-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2 text-sm text-[#111111] focus:outline-none focus:border-[#FA4100] resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-[#FFF3ED] border border-[#FA4100] px-3.5 py-2 text-xs font-semibold text-[#FA4100]"
                >
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => handleAction(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FA4100] hover:bg-[#e13a00] text-white font-display font-bold text-sm transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Play in Lightbox</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAction(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#81F002] hover:bg-[#73d800] text-[#111111] font-display font-bold text-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Add to Grid</span>
                </button>
              </div>

              {/* Copy portfolioData.ts Entry Button */}
              <button
                type="button"
                onClick={handleCopySnippet}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#111111]/12 bg-[#FAFAFA] hover:border-[#FA4100] text-xs font-mono font-bold text-[#111111] transition-colors cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#FA4100]" />
                    <span>Copied snippet for src/data/portfolioData.ts!</span>
                  </>
                ) : (
                  <>
                    <Code2 className="w-3.5 h-3.5 text-[#FA4100]" />
                    <Copy className="w-3 h-3 text-[#555555]" />
                    <span>Copy Entry Snippet for portfolioData.ts</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
