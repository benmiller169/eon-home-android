// E.ON wordmark stand-in. Replace with the licensed brand asset if available.
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={className}
      style={{ fontWeight: 800, letterSpacing: "-0.02em" }}
    >
      e<span className="text-eon-red">·</span>on
    </span>
  );
}
