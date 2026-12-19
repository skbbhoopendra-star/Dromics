import { useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

const INK_PATH_D =
  'M 28 24 C 44 108, 12 184, 28 268 C 44 352, 12 428, 28 512 C 44 596, 12 672, 28 756 C 44 824, 16 868, 28 916';

const MILESTONES = [
  { id: '01', yPct: 0.03, label: 'Start' },
  { id: '02', yPct: 0.25, label: 'Services' },
  { id: '03', yPct: 0.48, label: 'Work' },
  { id: '04', yPct: 0.71, label: 'Process' },
  { id: '05', yPct: 0.92, label: 'Pricing' },
];

/**
 * Dynamic Stylus / Creative Pen Scroll Effect.
 *
 * As the user scrolls down the page:
 * - A sculpted precision stylus rides along the right viewport rail.
 * - Its nib draws a smooth Orange (#FA4100) ink curve with a glowing
 *   Neon Lime Green (#81F002) pressure trail directly behind it.
 * - Scroll velocity dynamically tilts the stylus angle and pulses the collar
 *   so it feels physically reactive like sketching edits on a timeline.
 * - On mobile/tablet (< lg), renders a crisp horizontal ink line + sliding
 *   nib right under the sticky top navigation bar.
 */
export function StylusScrollEffect() {
  const { scrollYProgress } = useScroll();

  // Smooth spring progress for liquid ink drawing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 28,
    mass: 0.35,
  });

  // Scroll velocity tilts the stylus dynamically while scrolling
  const rawVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(rawVelocity, {
    stiffness: 180,
    damping: 24,
  });

  const penTilt = useTransform(smoothVelocity, [-1.8, 0, 1.8], [-22, -32, -44]);
  const penPressureScale = useTransform(smoothVelocity, [-1.6, 0, 1.6], [1.14, 1, 1.18]);

  // Move stylus vertically along the viewport rail matched to SVG y=24..916 in viewBox 0..940
  const penTop = useTransform(smoothProgress, [0, 1], ['2.55%', '97.45%']);

  // Track subtle horizontal weave synchronized with the S-curve path
  const penX = useTransform(
    smoothProgress,
    [0, 0.14, 0.28, 0.42, 0.56, 0.7, 0.84, 1],
    [0, 7, -7, 7, -7, 7, -5, 0]
  );

  // Subtle glowing lime trail length slightly trailing the main ink stroke
  const trailLength = useTransform(smoothProgress, (p) => Math.min(1, p + 0.004));

  // Mobile horizontal ink bar width via scaleX (compositor-only)
  const mobileScaleX = smoothProgress;

  // Track discrete milestone highlights & current active section label
  const [pct, setPct] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPct(latest);
  });

  return (
    <>
      {/* ================= MOBILE / TABLET: SLEEK HORIZONTAL STYLUS PROGRESS RAIL ================= */}
      <div
        aria-hidden="true"
        className="lg:hidden fixed top-[72px] left-0 right-0 z-40 h-[3px] bg-[#111111]/8 pointer-events-none"
      >
        <motion.div
          style={{ scaleX: mobileScaleX }}
          className="h-full origin-left bg-gradient-to-r from-[#FA4100] via-[#FA4100] to-[#81F002]"
        />
      </div>

      {/* ================= DESKTOP (lg+): VERTICAL DYNAMIC STYLUS & INK TRAIL ================= */}
      <div
        aria-hidden="true"
        className="hidden lg:block fixed top-[72px] right-2 xl:right-4 bottom-0 w-14 z-40 pointer-events-none select-none"
      >
        {/* Background Guide Track & Live Ink Drawing SVG */}
        <svg
          viewBox="0 0 56 940"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
        >
          {/* Faint dashed blueprint guide curve */}
          <path
            d={INK_PATH_D}
            fill="none"
            stroke="#111111"
            strokeOpacity="0.11"
            strokeWidth="2"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />

          {/* Outer Neon Lime Green energy halo behind ink line */}
          <motion.path
            d={INK_PATH_D}
            fill="none"
            stroke="#81F002"
            strokeWidth="7"
            strokeOpacity="0.35"
            strokeLinecap="round"
            style={{ pathLength: trailLength }}
          />

          {/* Main Vibrant Orange precision ink stroke drawn by the stylus */}
          <motion.path
            d={INK_PATH_D}
            fill="none"
            stroke="#FA4100"
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{ pathLength: smoothProgress }}
          />

          {/* Milestone dots along the creative path */}
          {MILESTONES.map((m) => {
            const cy = 24 + m.yPct * 892;
            const reached = pct >= m.yPct - 0.02;
            return (
              <g key={m.id}>
                <circle
                  cx={28}
                  cy={cy}
                  r={reached ? 6 : 4}
                  fill={reached ? '#81F002' : '#FFFFFF'}
                  stroke={reached ? '#111111' : '#FA4100'}
                  strokeWidth={reached ? 2 : 1.5}
                  strokeOpacity={reached ? 1 : 0.45}
                />
              </g>
            );
          })}
        </svg>

        {/* Moving Precision Stylus / Pen Body anchored right at the ink tip */}
        <motion.div
          style={{
            top: penTop,
            x: penX,
          }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 will-change-transform"
        >
          {/* Active Neon Green Nib Contact Pulse */}
          <motion.span
            style={{ scale: penPressureScale }}
            className="absolute -left-2 -top-2 w-4 h-4 rounded-full bg-[#81F002]/65 blur-[3px]"
          />
          <span className="absolute -left-[4px] -top-[4px] w-2 h-2 rounded-full bg-[#81F002] border border-[#111111]" />

          {/* Tilting Vector Stylus SVG (nib point at exact 10,58 mapped to origin 0,0) */}
          <motion.svg
            style={{
              rotate: penTilt,
              transformOrigin: '10px 58px',
            }}
            width="64"
            height="68"
            viewBox="0 0 64 68"
            fill="none"
            className="absolute -left-[10px] -top-[58px] overflow-visible drop-shadow-[0_10px_18px_rgba(17,17,17,0.22)]"
          >
            {/* Precision Stylus Nib Tip */}
            <path
              d="M10 58L13.5 47.5L19.5 53.5L10 58Z"
              fill="#111111"
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            {/* Glowing Lime Nib Tip Highlight */}
            <circle cx="10.2" cy="57.6" r="1.8" fill="#81F002" />

            {/* White Precision Collar */}
            <path
              d="M13.5 47.5L18.5 42.5L24.5 48.5L19.5 53.5L13.5 47.5Z"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {/* Vibrant Orange Knurled Grip Band */}
            <path
              d="M18.5 42.5L25.5 35.5L31.5 41.5L24.5 48.5L18.5 42.5Z"
              fill="#FA4100"
              stroke="#111111"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Subtle grip lines */}
            <path d="M21 40L27 46" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.65" />
            <path d="M23.3 37.7L29.3 43.7" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.65" />

            {/* Neon Lime Green Active Pressure Ring */}
            <path
              d="M25.5 35.5L28 33L34 39L31.5 41.5L25.5 35.5Z"
              fill="#81F002"
              stroke="#111111"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />

            {/* Pure White Anodized Stylus Barrel */}
            <path
              d="M28 33L46 15L52 21L34 39L28 33Z"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Subtle Orange Side Clip Accent */}
            <path
              d="M35.5 23.5L47.5 11.5C48.8 10.2 50.8 10.2 52 11.5"
              stroke="#FA4100"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Rounded Orange Top Cap / Eraser Button */}
            <path
              d="M46 15L49.5 11.5C51.2 9.8 53.9 9.8 55.5 11.5C57.2 13.1 57.2 15.8 55.5 17.5L52 21L46 15Z"
              fill="#FA4100"
              stroke="#111111"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>

        {/* Crisp tiny progress percentage pill at bottom */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full bg-white/95 border border-[#111111]/12 text-[9px] font-mono font-bold text-[#111111] shadow-xs tabular-nums whitespace-nowrap">
          {Math.round(pct * 100)}%
        </div>
      </div>
    </>
  );
}
