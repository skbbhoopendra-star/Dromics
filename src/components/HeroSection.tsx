import { ArrowRight, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroLaptopScene } from './HeroLaptopScene';

interface HeroSectionProps {
  onOpenBooking: (sourcePlan?: string) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative w-full orange-grid-surface overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-16 xl:pr-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-left"
          >
            {/* Eyebrow */}
            <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-white/90 mb-5">
              THE MODERN CONTENT &amp; GROWTH PARTNER
            </p>

            {/* Massive Stacked Display Headline */}
            <h1 className="font-display font-extrabold uppercase tracking-[-0.035em] leading-[1.02] text-[42px] sm:text-[56px] lg:text-[60px] xl:text-[64px] text-white">
              <span className="block">BUILT TO HOLD</span>
              <span className="block mt-1">
                <span className="relative inline-block text-[#81F002]">
                  ATTENTION
                  {/* 4-Point Green Sparkle Accent at top-right */}
                  <svg
                    className="w-6 h-6 sm:w-8 sm:h-8 absolute -top-3 -right-6 sm:-top-4 sm:-right-8 text-[#81F002]"
                    viewBox="0 0 32 32"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16 0C16.9 9.2 22.8 15.1 32 16C22.8 16.9 16.9 22.8 16 32C15.1 22.8 9.2 16.9 0 16C9.2 15.1 15.1 9.2 16 0Z" />
                  </svg>

                  {/* Hand-drawn Neon Green Underline SVG */}
                  <svg
                    className="absolute left-0 -bottom-2.5 sm:-bottom-3 w-full h-3.5 sm:h-4 overflow-visible"
                    viewBox="0 0 240 18"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M3 11.5C62 5.2 156 3.8 236 8.5"
                      stroke="#81F002"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, delay: 0.25, ease: 'easeOut' }}
                    />
                    <motion.path
                      d="M28 15.5C94 11.5 162 11.8 214 14.2"
                      stroke="#81F002"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeOpacity="0.85"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.55, delay: 0.45, ease: 'easeOut' }}
                    />
                  </svg>
                </span>
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="mt-8 text-base sm:text-[18px] leading-[1.6] text-white/95 max-w-[540px] font-normal">
              Most agencies just edit and post. We turn your raw footage into a
              predictable growth engine—handling hooks, editing, packaging, and
              daily channel management under one roof.
            </p>

            {/* CTA Button Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-[#81F002] text-[#111111] font-display font-bold text-[15px] transition-colors duration-150 shadow-[0_12px_28px_rgba(120,24,0,0.22)] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FA4100]"
              >
                <span>Book a Strategy Call</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <a
                href="#work"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border-[1.5px] border-white/85 text-white hover:bg-white/12 font-display font-semibold text-[15px] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                See the Work
              </a>
            </div>

            {/* Single Clean White Trust Line */}
            <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] sm:text-sm font-medium text-white/95">
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 fill-[#81F002] text-[#81F002] shrink-0" />
                <span>48-Hr Turnaround</span>
              </span>
              <span aria-hidden="true" className="text-white/60">
                •
              </span>
              <span>Dedicated Creative Team</span>
              <span aria-hidden="true" className="text-white/60">
                •
              </span>
              <span>Built for Creators</span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Isometric Laptop + Audience Scene */}
          <div className="lg:col-span-6">
            <HeroLaptopScene />
          </div>
        </div>
      </div>
    </section>
  );
}
