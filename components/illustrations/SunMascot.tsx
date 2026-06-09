export function SunMascot({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 120"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* rays */}
      <g stroke="#FFC83D" strokeWidth="6" strokeLinecap="round">
        <line x1="70" y1="6" x2="70" y2="20" />
        <line x1="34" y1="18" x2="42" y2="30" />
        <line x1="106" y1="18" x2="98" y2="30" />
        <line x1="14" y1="52" x2="28" y2="56" />
        <line x1="126" y1="52" x2="112" y2="56" />
      </g>
      {/* sun body */}
      <circle cx="70" cy="64" r="38" fill="#FFC83D" />
      {/* face */}
      <g fill="#211D4E">
        <circle cx="56" cy="60" r="4.5" />
        <circle cx="84" cy="60" r="4.5" />
        <path
          d="M56 76 q14 14 28 0"
          fill="none"
          stroke="#211D4E"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      {/* cheeks */}
      <circle cx="49" cy="70" r="4" fill="#F4895E" opacity="0.8" />
      <circle cx="91" cy="70" r="4" fill="#F4895E" opacity="0.8" />
    </svg>
  );
}
