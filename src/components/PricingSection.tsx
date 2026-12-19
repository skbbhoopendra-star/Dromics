import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PRICING_TIERS } from '../data/content';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 border-t border-[#111111]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-16 xl:pr-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FA4100] mb-2">
            TAILORED PARTNERSHIPS
          </p>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.03em] text-3xl sm:text-4xl text-[#111111]">
            PREDICTABLE PRICING. ZERO SURPRISES.
          </h2>
          <p className="mt-2.5 text-[15px] text-[#555555] leading-relaxed">
            Every engagement is scoped around your channel cadence and goals—pick the tier that fits your stage and reach out to lock in your pod.
          </p>
        </div>

        {/* 3 Clean Tier Cards (No numeric fee figures) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <motion.div
              key={tier.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-2xl bg-white p-7 flex flex-col justify-between ${
                tier.popular
                  ? 'border-2 border-[#FA4100] shadow-[0_18px_40px_rgba(250,65,0,0.12)]'
                  : 'border border-[#111111]/12 shadow-xs'
              }`}
            >
              {/* Neon Green "Most Popular" Badge on Full-Stack Channel Ops */}
              {tier.popular && (
                <div className="absolute -top-3.5 left-6 px-3.5 py-1 rounded-full bg-[#81F002] text-[#111111] font-display font-extrabold text-xs uppercase tracking-wide shadow-xs border border-[#111111]/10">
                  Most Popular
                </div>
              )}

              <div>
                <div className="pb-5 border-b border-[#111111]/8">
                  <h3 className="font-display font-extrabold text-2xl tracking-tight text-[#111111]">
                    {tier.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#555555] leading-relaxed">
                    {tier.tagline}
                  </p>
                </div>

                {/* Deliverables */}
                <ul className="mt-6 space-y-3.5">
                  {tier.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#111111]"
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md shrink-0 inline-flex items-center justify-center ${
                          tier.popular
                            ? 'bg-[#81F002] text-[#111111]'
                            : 'bg-[#FFF3ED] text-[#FA4100]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Contact / Action Button */}
              <button
                type="button"
                onClick={() => onSelectPlan(tier.name)}
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-display font-bold text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA4100] focus-visible:ring-offset-2 ${
                  tier.popular
                    ? 'bg-[#FA4100] hover:bg-[#e13a00] text-white'
                    : 'bg-white border-[1.5px] border-[#FA4100] text-[#FA4100] hover:bg-[#FA4100] hover:text-white'
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
