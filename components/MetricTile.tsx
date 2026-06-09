import clsx from "clsx";

type Props = {
  icon: React.ReactNode;
  value: string;
  active?: boolean;
};

export function MetricTile({ icon, value, active }: Props) {
  return (
    <div
      className={clsx(
        "flex flex-1 flex-col items-center gap-1.5 rounded-2xl px-2 py-3",
        active ? "bg-eon-red text-white" : "bg-eon-cream text-eon-ink"
      )}
    >
      <div className="h-5 w-5">{icon}</div>
      <span className="text-xs font-bold">{value}</span>
    </div>
  );
}
