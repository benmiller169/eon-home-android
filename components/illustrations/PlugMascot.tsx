// Purple charging-plug character used on the Energy screen.
export function PlugMascot({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 130"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* prongs */}
      <g stroke="#211D4E" strokeWidth="6" strokeLinecap="round">
        <line x1="48" y1="14" x2="48" y2="34" />
        <line x1="72" y1="14" x2="72" y2="34" />
      </g>
      {/* plug body */}
      <rect x="34" y="34" width="52" height="46" rx="14" fill="#C9A2F0" />
      {/* cable */}
      <path
        d="M60 80 C 60 104, 90 104, 90 122"
        fill="none"
        stroke="#B47FE8"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* face */}
      <g fill="#211D4E">
        <circle cx="50" cy="54" r="4" />
        <circle cx="70" cy="54" r="4" />
        <path
          d="M50 64 q10 8 20 0"
          fill="none"
          stroke="#211D4E"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
