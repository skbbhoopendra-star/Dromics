import { PROCESS_STEPS } from '../data/content';

export function ProcessSection() {
  return (
    <section id="process" className="w-full bg-white py-16 sm:py-20 lg:py-24 border-t border-[#111111]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-16 xl:pr-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FA4100] mb-2">
            THE PROCESS
          </p>
          <h2 className="font-display font-extrabold uppercase tracking-[-0.03em] text-3xl sm:text-4xl text-[#111111]">
            FROM RAW FOOTAGE TO COMPOUNDING REACH IN 3 STEPS
          </h2>
        </div>

        {/* 3-Step Clean Horizontal Connected Flow */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div
            className="hidden md:block absolute top-7 left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-[#FA4100]/30 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((step) => {
              const isLime = step.accent === 'lime';
              return (
                <div
                  key={step.number}
                  className="relative bg-white rounded-2xl border border-[#111111]/10 p-6 sm:p-7 flex flex-col justify-between hover:border-[#FA4100]/60 transition-colors"
                >
                  <div>
                    {/* Numbered Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl font-display font-extrabold text-xl tracking-tight tabular-nums shadow-xs ${
                          isLime
                            ? 'bg-[#81F002] text-[#111111]'
                            : 'bg-[#FA4100] text-white'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#555555]">
                        STEP {step.number}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display font-extrabold text-xl text-[#111111] tracking-tight">
                      {step.number}. {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-[#111111]/85 leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </div>

                  {/* Subtle Concrete Outcome Line */}
                  <p className="mt-6 pt-4 border-t border-[#111111]/8 text-[13px] text-[#555555] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
