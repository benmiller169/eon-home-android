// Pound-coin character used on the Tariff screen.
export function CoinMascot({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 130"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="60" cy="60" r="44" fill="#FFC83D" />
      <circle cx="60" cy="60" r="44" fill="none" stroke="#E9B22F" strokeWidth="4" />
      <text
        x="60"
        y="62"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="46"
        fontWeight="800"
        fill="#211D4E"
      >
        £
      </text>
    </svg>
  );
}
