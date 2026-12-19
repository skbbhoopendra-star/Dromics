import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { DromicsLogo } from './DromicsLogo';

interface FinalCtaAndFooterProps {
  onOpenBooking: (sourcePlan?: string) => void;
}

export function FinalCtaAndFooter({ onOpenBooking }: FinalCtaAndFooterProps) {
  const [copiedHandle, setCopiedHandle] = useState(false);

  const handleCopySocial = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('@dromics_media').catch(() => {});
    }
    setCopiedHandle(true);
    window.setTimeout(() => setCopiedHandle(false), 2000);
  };

  return (
    <>
      {/* ================= FINAL CTA BANNER ================= */}
      <section className="w-full bg-white pt-6 pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-16 xl:pr-8">
          <div className="relative rounded-3xl orange-grid-surface px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 overflow-hidden shadow-[0_24px_54px_rgba(250,65,0,0.22)]">
            <div className="relative z-10 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/90 mb-4">
                Q1 AVAILABILITY • 2 RETAINER SPOTS REMAINING
              </p>

              <h2 className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[1.04] text-3xl sm:text-5xl lg:text-[52px] text-white text-balance">
                READY TO TURN RAW FOOTAGE INTO REAL GROWTH?
              </h2>

              <p className="mt-5 text-base sm:text-lg text-white/95 max-w-xl leading-relaxed">
                Bring your channel link and rough goals. In 25 minutes we&apos;ll map your exact hook leaks, packaging wins, and 90-day publishing cadence.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-white hover:bg-[#81F002] text-[#111111] font-display font-extrabold text-[15px] sm:text-base transition-colors duration-150 shadow-lg whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FA4100]"
                >
                  <span>Book Your Strategy Call</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.5] transition-transform duration-150 group-hover:translate-x-1" />
                </button>

                <span className="text-xs sm:text-sm font-medium text-white/90">
                  Free channel teardown included • Zero obligation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MINIMALIST PURE WHITE FOOTER ================= */}
      <footer className="w-full bg-white border-t border-[#111111]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-16 xl:pr-8 py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <a href="#" aria-label="DROMICS Home">
                <DromicsLogo size="sm" />
              </a>
              <span className="text-xs text-[#555555]">
                © {new Date().getFullYear()} DROMICS Media. All rights reserved.
              </span>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
              <a
                href="#work"
                className="text-sm font-medium text-[#111111] hover:text-[#FA4100] transition-colors"
              >
                Work
              </a>
              <a
                href="#services"
                className="text-sm font-medium text-[#111111] hover:text-[#FA4100] transition-colors"
              >
                Services
              </a>
              <a
                href="#process"
                className="text-sm font-medium text-[#111111] hover:text-[#FA4100] transition-colors"
              >
                Process
              </a>
              <a
                href="#pricing"
                className="text-sm font-medium text-[#111111] hover:text-[#FA4100] transition-colors"
              >
                Pricing
              </a>

              <button
                type="button"
                onClick={handleCopySocial}
                title="Copy @dromics_media handle"
                className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#FA4100] hover:underline cursor-pointer"
              >
                {copiedHandle ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#111111]" />
                    <span className="text-[#111111]">Copied @dromics_media</span>
                  </>
                ) : (
                  <span>@dromics_media</span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
