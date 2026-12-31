export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 392 148" role="img" aria-label="nöou" className={className} fill="none">
      <path d="M107 34Q150-4 193 34" stroke="#b026ee" strokeWidth="18" strokeLinecap="round" />
      <g stroke="#fff" strokeWidth="25">
        <path d="M14.5 146V54M14.5 146V96a27 27 0 0 1 54 0v50" />
        <circle cx="148" cy="100" r="34" />
        <circle cx="248" cy="100" r="34" />
        <path d="M377.5 54v92M377.5 54v50a28 28 0 0 1-56 0V54" />
      </g>
    </svg>
  );
}

const crescent =
  "M1098 492C985 492 912 590 912 717S985 944 1098 944C1158 940 1160 860 1110 842 1050 822 1020 780 1020 717S1050 610 1110 590C1160 570 1155 494 1098 492Z";

/** Isotipo gigante de neón. Comparte coordenadas con mascota-hero.webp (1236×1080). */
export function NeonMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1236 1080" aria-hidden className={`overflow-visible ${className}`}>
      <defs>
        <linearGradient id="nm-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a620e8" />
          <stop offset=".5" stopColor="#8b10cf" />
          <stop offset="1" stopColor="#a51fe6" />
        </linearGradient>
        <filter id="nm-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id="nm-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <clipPath id="nm-clip"><path d={crescent} /></clipPath>
        <g id="nm-c">
          <path d={crescent} fill="url(#nm-fill)" />
          <g clipPath="url(#nm-clip)" fill="none">
            <path d={crescent} stroke="#d65cff" strokeWidth="26" filter="url(#nm-soft)" />
          </g>
          <path d={crescent} fill="none" stroke="#f0a6ff" strokeWidth="3.5" />
        </g>
      </defs>
      <g className="animate-pulse-glow" fill="#a31bea" filter="url(#nm-glow)" opacity=".75">
        <path d={crescent} />
        <path d={crescent} transform="matrix(-1 0 0 1 1820 0)" />
      </g>
      {/* canto lateral: da el volumen */}
      <g fill="#6a08ab" stroke="#c94bf5" strokeWidth="2">
        <path d={crescent} transform="translate(-13 5)" />
        <path d={crescent} transform="matrix(-1 0 0 1 1807 5)" />
      </g>
      <use href="#nm-c" transform="matrix(-1 0 0 1 1820 0)" />
      <use href="#nm-c" />
    </svg>
  );
}

/** Isotipo plano */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="660 480 500 476" aria-hidden className={className} fill="currentColor">
      <path d={crescent} />
      <path d={crescent} transform="matrix(-1 0 0 1 1820 0)" />
    </svg>
  );
}
