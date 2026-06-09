// Lilac lightning-bolt character with sunglasses (from the Insights screen).
export function LightningMascot({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 130"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* bolt body */}
      <path
        d="M64 8 L30 70 L54 70 L44 122 L92 54 L66 54 L80 8 Z"
        fill="#C9A2F0"
        stroke="#B47FE8"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* sunglasses */}
      <g fill="#211D4E">
        <rect x="40" y="44" width="18" height="12" rx="3" />
        <rect x="62" y="44" width="18" height="12" rx="3" />
        <rect x="57" y="48" width="6" height="3" />
      </g>
      {/* smile */}
      <path
        d="M52 64 q9 8 18 0"
        fill="none"
        stroke="#211D4E"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
