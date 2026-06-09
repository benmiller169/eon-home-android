// Layered hill + tree + house scene that fills the app header background,
// echoing the E.ON Home illustration style.
export function HeaderScene({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 390 260"
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0633F" />
          <stop offset="100%" stopColor="#DE2A15" />
        </linearGradient>
      </defs>
      <rect width="390" height="260" fill="url(#sky)" />

      {/* far hill */}
      <path
        d="M0 200 C 70 168, 150 196, 230 178 C 300 162, 350 188, 390 176 L390 260 L0 260 Z"
        fill="#D5260F"
        opacity="0.55"
      />
      {/* near hill */}
      <path
        d="M0 224 C 90 200, 170 228, 250 214 C 320 202, 360 222, 390 214 L390 260 L0 260 Z"
        fill="#C62B14"
      />

      {/* trees */}
      <g fill="#B5240F" opacity="0.9">
        <circle cx="44" cy="196" r="9" />
        <rect x="42" y="196" width="4" height="12" />
        <circle cx="64" cy="200" r="7" />
        <rect x="62" y="200" width="3" height="10" />
        <circle cx="332" cy="190" r="10" />
        <rect x="330" y="190" width="4" height="13" />
        <circle cx="352" cy="196" r="7" />
        <rect x="350" y="196" width="3" height="11" />
      </g>

      {/* little house */}
      <g fill="#B5240F" opacity="0.9">
        <rect x="300" y="210" width="20" height="16" />
        <path d="M298 210 L310 200 L322 210 Z" />
      </g>
    </svg>
  );
}
