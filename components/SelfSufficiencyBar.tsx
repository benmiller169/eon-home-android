export function SelfSufficiencyBar({ pct }: { pct: number }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-eon-ink/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-eon-coral to-eon-red"
        style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
      />
    </div>
  );
}
