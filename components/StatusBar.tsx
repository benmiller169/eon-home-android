import { Signal, Wifi, BatteryFull } from "lucide-react";

// iOS-style status bar shown at the top of the phone frame.
export function StatusBar({ dark = false }: { dark?: boolean }) {
  const color = dark ? "text-eon-ink" : "text-white";
  return (
    <div
      className={`flex items-center justify-between px-6 pt-3 text-sm font-semibold ${color}`}
    >
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={16} />
        <Wifi size={16} />
        <BatteryFull size={18} />
      </div>
    </div>
  );
}
