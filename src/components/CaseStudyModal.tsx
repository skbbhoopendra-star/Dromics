import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, TrendingUp, X } from 'lucide-react';
import { CaseStudy } from '../data/content';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onBookSimilar: (context: string) => void;
}

export function CaseStudyModal({ study, onClose, onBookSimilar }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [study, onClose]);

  const toPolylinePoints = (values: number[]) =>
    values
      .map((v, i) => {
        const x = (i / (values.length - 1)) * 280 + 10;
        const y = 100 - (v / 100) * 84;
        return `${x},${y}`;
      })
      .join(' ');

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-white border-2 border-[#FA4100] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="orange-grid-surface px-6 py-6 text-white flex items-start justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#81F002] text-[#111111] font-display font-extrabold text-xs mb-3 tabular-nums">
                  {study.metricBadge}
                </span>
                <h2
                  id="case-study-modal-title"
                  className="font-display font-extrabold text-xl sm:text-2xl leading-tight"
                >
                  {study.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-white/90">
                  {study.clientType} · {study.platform} · {study.timeframe}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-7 space-y-6">
              {/* Before -> After Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {study.results.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-[#FFF6F2] border border-[#FA4100]/20 p-4"
                  >
                    <p className="text-[11px] font-semibold text-[#555555]">
                      {item.label}
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                      <span className="text-xs font-mono text-[#555555] line-through">
                        {item.before}
                      </span>
                      <span className="font-display font-extrabold text-xl text-[#FA4100]">
                        {item.after}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Retention Curve Visual Comparison */}
              <div className="rounded-2xl border border-[#111111]/10 bg-[#FAFAFA] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase text-[#111111]">
                    <TrendingUp className="w-4 h-4 text-[#FA4100]" />
                    Audience Retention Curve
                  </span>
                  <div className="flex items-center gap-4 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-[#555555]">
                      <span className="w-3 h-0.5 bg-[#BDBDBD] inline-block" /> Before
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#111111]">
                      <span className="w-3 h-1 rounded bg-[#FA4100] inline-block" /> Dromics Edit
                    </span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 300 110"
                  className="w-full h-28 overflow-visible"
                  role="img"
                  aria-label="Retention curve comparison chart"
                >
                  {/* Grid lines */}
                  {[20, 50, 80].map((y) => (
                    <line
                      key={y}
                      x1="10"
                      y1={y}
                      x2="290"
                      y2={y}
                      stroke="#111111"
                      strokeOpacity="0.08"
                      strokeDasharray="3 3"
                    />
                  ))}
                  {/* Before curve */}
                  <polyline
                    fill="none"
                    stroke="#BDBDBD"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={toPolylinePoints(study.retentionCurveBefore)}
                  />
                  {/* After curve */}
                  <polyline
                    fill="none"
                    stroke="#FA4100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={toPolylinePoints(study.retentionCurveAfter)}
                  />
                  {/* Highlight 3-second hook point */}
                  <circle cx="50" cy={100 - (study.retentionCurveAfter[1] / 100) * 84} r="5" fill="#81F002" stroke="#111111" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Challenge & Deployed System */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#FA4100]">
                    The Bottleneck
                  </h3>
                  <p className="mt-1.5 text-sm text-[#555555] leading-relaxed">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#FA4100]">
                    The Dromics System Deployed
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {study.systemDeployed.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#111111]">
                        <span className="mt-0.5 w-5 h-5 rounded-md bg-[#81F002] text-[#111111] shrink-0 inline-flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="pt-4 border-t border-[#111111]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-[#555555]">
                  Want this exact operating system installed on your channel?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const context = `Inspired by: ${study.title}`;
                    onClose();
                    onBookSimilar(context);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FA4100] hover:bg-[#e13a00] text-white font-display font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Build This System</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
