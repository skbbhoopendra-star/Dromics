import { motion } from 'motion/react';
import { Calendar, Check, Instagram, Linkedin, Play, TrendingUp, Youtube } from 'lucide-react';

export function ServicesSection() {
  return (
    <section id="services" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pr-16 xl:pr-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FA4100] mb-2">
              FULL-STACK CAPABILITIES
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.03em] text-3xl sm:text-4xl text-[#111111]">
              EVERYTHING UNDER ONE ROOF
            </h2>
          </div>
          <p className="text-[15px] text-[#555555] max-w-md leading-relaxed">
            Built to replace fragmented freelancers with one retention-obsessed creative studio.
          </p>
        </div>

        {/* 4-Column Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {/* ================= CARD 1: SOCIAL-FIRST CREATIVE ================= */}
          <motion.article
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#FA4100] text-white p-6 flex flex-col justify-between min-h-[340px] relative overflow-hidden shadow-xs"
          >
            <div>
              <span className="font-mono text-xs font-bold tracking-wider text-white/80">
                01 /
              </span>
              <h3 className="mt-2 font-display font-extrabold uppercase tracking-[-0.02em] text-[19px] leading-tight text-white">
                SOCIAL-FIRST CREATIVE
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-white/90">
                Lo-fi reels to high-production YouTube—engineered to stop the scroll in the first 3 seconds.
              </p>
            </div>

            {/* Mini Editing Timeline UI Graphic */}
            <div className="mt-6 rounded-xl bg-white/14 backdrop-blur-xs border border-white/25 p-3 relative overflow-hidden">
              {/* Glowing 0:03 Hook Marker */}
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#81F002] text-[#111111] font-mono text-[10px] font-bold shadow-[0_0_12px_rgba(129,240,2,0.55)]">
                  0:03 Hook
                </span>
                <span className="text-[10px] font-mono text-white/85 tabular-nums">
                  60 FPS
                </span>
              </div>

              {/* Filmstrip frames */}
              <div className="grid grid-cols-4 gap-1 mb-2">
                {['CUT 1', 'ZOOM', 'B-ROLL', 'SFX'].map((clip, i) => (
                  <div
                    key={clip}
                    className={`h-8 rounded-md flex items-center justify-center text-[8.5px] font-display font-bold ${
                      i === 0
                        ? 'bg-[#81F002] text-[#111111]'
                        : 'bg-white/20 text-white'
                    }`}
                  >
                    {clip}
                  </div>
                ))}
              </div>

              {/* Mini Audio Waveform */}
              <div className="flex items-center justify-between gap-[2px] h-5 px-1 bg-white/10 rounded">
                {[30, 65, 90, 50, 80, 95, 45, 70, 85, 40, 60, 90, 55, 75, 35, 65].map(
                  (h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`w-[3px] rounded-full ${
                        i < 5 ? 'bg-[#81F002]' : 'bg-white/80'
                      }`}
                    />
                  )
                )}
              </div>

              {/* Animated Neon Green Playhead */}
              <motion.div
                animate={{ left: ['12%', '86%'] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
                className="absolute top-2 bottom-2 w-[2px] bg-[#81F002] shadow-[0_0_8px_#81F002]"
              >
                <span className="block w-2 h-2 rounded-full bg-[#81F002] -ml-[3px] -mt-1 border border-[#111111]" />
              </motion.div>
            </div>
          </motion.article>

          {/* ================= CARD 2: ALWAYS-ON MANAGEMENT ================= */}
          <motion.article
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#81F002] text-[#111111] p-6 flex flex-col justify-between min-h-[340px] relative overflow-hidden shadow-xs"
          >
            <div>
              <span className="font-mono text-xs font-bold tracking-wider text-[#111111]/70">
                02 /
              </span>
              <h3 className="mt-2 font-display font-extrabold uppercase tracking-[-0.02em] text-[19px] leading-tight text-[#111111]">
                ALWAYS-ON MANAGEMENT
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#111111]/85">
                Scripting, scheduling, daily publishing, and community ops. You record; we run the entire machine.
              </p>
            </div>

            {/* Clean White Content Calendar UI */}
            <div className="mt-6 rounded-xl bg-white border border-[#111111]/10 p-3 shadow-xs">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#111111]/8">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#111111]">
                  <Calendar className="w-3.5 h-3.5 text-[#FA4100]" />
                  <span>WEEKLY QUEUE</span>
                </div>
                <span className="text-[9px] font-mono font-semibold text-[#555555]">
                  MON – SUN
                </span>
              </div>

              {/* Status Pills Row */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between rounded-lg bg-[#F8F8F8] px-2.5 py-1.5">
                  <span className="text-[10px] font-semibold text-[#111111]">
                    Mon • Hook Script
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#81F002] text-[#111111] text-[9.5px] font-bold">
                    Scripted <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-[#F8F8F8] px-2.5 py-1.5">
                  <span className="text-[10px] font-semibold text-[#111111]">
                    Wed • Final Cut
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#81F002]/45 text-[#111111] text-[9.5px] font-bold">
                    Edited <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-[#FFF3ED] border border-[#FA4100]/20 px-2.5 py-1.5">
                  <span className="text-[10px] font-semibold text-[#111111]">
                    Fri • Distribution
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#FA4100] text-white text-[9.5px] font-bold">
                    Live <span className="w-1.5 h-1.5 rounded-full bg-[#81F002]" />
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ================= CARD 3: PACKAGING & HOOKS ================= */}
          <motion.article
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-white text-[#111111] border-[1.5px] border-[#FA4100] p-6 flex flex-col justify-between min-h-[340px] relative overflow-hidden shadow-xs"
          >
            <div>
              <span className="font-mono text-xs font-bold tracking-wider text-[#FA4100]">
                03 /
              </span>
              <h3 className="mt-2 font-display font-extrabold uppercase tracking-[-0.02em] text-[19px] leading-tight text-[#111111]">
                PACKAGING &amp; HOOKS
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#555555]">
                Thumbnails, titles, and hook testing built on audience psychology—not guesswork.
              </p>
            </div>

            {/* Mini A/B Thumbnail Comparison UI */}
            <div className="mt-6 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                {/* Variant A (Old) */}
                <div className="rounded-lg border border-[#111111]/12 bg-[#F8F8F8] p-2 relative">
                  <span className="text-[9px] font-mono font-bold text-[#555555]">
                    VAR A
                  </span>
                  <div className="mt-1.5 h-10 rounded bg-[#E6E6E6] flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 text-[#555555]" />
                  </div>
                  <div className="mt-1.5 text-[10px] font-mono font-semibold text-[#555555] tabular-nums">
                    3.2% CTR
                  </div>
                </div>

                {/* Variant B (Winner) */}
                <div className="rounded-lg border-[1.5px] border-[#FA4100] bg-[#FFF4EF] p-2 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono font-bold text-[#FA4100]">
                      VAR B
                    </span>
                    <span className="px-1 py-0.2 rounded bg-[#81F002] text-[#111111] text-[8px] font-extrabold uppercase">
                      WIN
                    </span>
                  </div>
                  <div className="mt-1.5 h-10 rounded bg-[#FA4100] flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 fill-white text-white" />
                  </div>
                  <div className="mt-1.5 text-[10px] font-mono font-extrabold text-[#FA4100] tabular-nums">
                    11.4% CTR
                  </div>
                </div>
              </div>

              {/* Crisp Orange-Bordered CTR Pill */}
              <div className="inline-flex w-full items-center justify-center gap-1.5 px-3 py-1.5 rounded-full border-[1.5px] border-[#FA4100] bg-white text-[12px] font-display font-bold text-[#111111] tabular-nums">
                <span>3.2% → 11.4% CTR</span>
              </div>
            </div>
          </motion.article>

          {/* ================= CARD 4: DISTRIBUTION & PROOF ================= */}
          <motion.article
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#FA4100] text-white p-6 flex flex-col justify-between min-h-[340px] relative overflow-hidden shadow-xs"
          >
            <div>
              <span className="font-mono text-xs font-bold tracking-wider text-white/80">
                04 /
              </span>
              <h3 className="mt-2 font-display font-extrabold uppercase tracking-[-0.02em] text-[19px] leading-tight text-white">
                DISTRIBUTION &amp; PROOF
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-white/90">
                Every cut is tied to retention curves, CTR, and real business outcomes across YouTube, IG &amp; LinkedIn.
              </p>
            </div>

            {/* Clean White Analytics Card with Rising Bars + Platform Badges */}
            <div className="mt-6 rounded-xl bg-white text-[#111111] p-3 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#111111]">
                  <TrendingUp className="w-3.5 h-3.5 text-[#FA4100]" />
                  <span>RETENTION + REACH</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-[#FA4100] tabular-nums">
                  +240%
                </span>
              </div>

              {/* Rising Orange / Neon Green Bars */}
              <div className="h-14 flex items-end justify-between gap-1.5 pt-2 pb-1 px-1 bg-[#FFF7F4] rounded-lg border border-[#FA4100]/10">
                {[28, 38, 45, 58, 72, 86, 100].map((height, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${height}%` }}
                    className={`flex-1 rounded-t-sm ${
                      idx >= 5 ? 'bg-[#81F002]' : 'bg-[#FA4100]'
                    }`}
                  />
                ))}
              </div>

              {/* Subtle YouTube, Instagram & LinkedIn Badges */}
              <div className="mt-2.5 flex items-center justify-between gap-1.5">
                <span className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-md bg-[#F8F8F8] border border-[#111111]/8 text-[9.5px] font-semibold text-[#111111]">
                  <Youtube className="w-3 h-3 text-[#FA4100]" />
                  <span>YT</span>
                </span>
                <span className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-md bg-[#F8F8F8] border border-[#111111]/8 text-[9.5px] font-semibold text-[#111111]">
                  <Instagram className="w-3 h-3 text-[#FA4100]" />
                  <span>IG</span>
                </span>
                <span className="flex-1 inline-flex items-center justify-center gap-1 py-1 rounded-md bg-[#F8F8F8] border border-[#111111]/8 text-[9.5px] font-semibold text-[#111111]">
                  <Linkedin className="w-3 h-3 text-[#FA4100]" />
                  <span>IN</span>
                </span>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
