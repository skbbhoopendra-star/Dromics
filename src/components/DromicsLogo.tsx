interface DromicsLogoProps {
  size?: 'sm' | 'md';
}

export function DromicsLogo({ size = 'md' }: DromicsLogoProps) {
  const iconSize = size === 'sm' ? 28 : 32;
  const textClass =
    size === 'sm'
      ? 'text-lg font-extrabold tracking-tight text-[#FA4100]'
      : 'text-[22px] font-extrabold tracking-[-0.03em] text-[#FA4100]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer bold geometric Orange D silhouette */}
        <path
          d="M5 6.5C5 5.67157 5.67157 5 6.5 5H19.5C27.5081 5 33 10.4919 33 18C33 25.5081 27.5081 31 19.5 31H6.5C5.67157 31 5 30.3284 5 29.5V23.2H11.5V25H19.2C23.6 25 26.6 22.15 26.6 18C26.6 13.85 23.6 11 19.2 11H11.5V16.8L18.2 14.3L16.4 19.8H5V6.5Z"
          fill="#FA4100"
        />
        {/* Dynamic forward motion cut inside the D */}
        <path
          d="M3 15.8H14.5L12.7 20.6H3V15.8Z"
          fill="#FFFFFF"
        />
        <path
          d="M14.2 14.2L22.2 18L14.2 21.8V14.2Z"
          fill="#FA4100"
        />
      </svg>
      <span className={`font-display uppercase leading-none ${textClass}`}>
        DROMICS
      </span>
    </span>
  );
}
