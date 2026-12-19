const MARQUEE_PHRASES = [
  'LO-FI TO HIGH PRODUCTION',
  'THUMBNAIL PSYCHOLOGY',
  'ALWAYS-ON SOCIAL',
  'SHORT-FORM RETENTION',
  'ZERO-SLOP EDITING',
  'FULL CHANNEL OPS',
];

function MarqueeTrack() {
  return (
    <div className="flex items-center shrink-0">
      {MARQUEE_PHRASES.map((phrase, index) => (
        <span
          key={`${phrase}-${index}`}
          className="inline-flex items-center font-display font-extrabold uppercase tracking-[0.04em] text-[13px] sm:text-[15px] text-[#111111] whitespace-nowrap"
        >
          <span className="mx-5 text-[#111111]" aria-hidden="true">
            ✦
          </span>
          <span>{phrase}</span>
        </span>
      ))}
    </div>
  );
}

export function MarqueeStrip() {
  return (
    <div
      className="w-full bg-[#81F002] border-y border-[#111111]/10 py-3.5 overflow-hidden select-none"
      aria-label="Core studio capabilities ticker"
    >
      <div className="animate-dromics-marquee">
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </div>
  );
}
