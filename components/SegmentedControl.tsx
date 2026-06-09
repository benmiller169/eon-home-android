"use client";

import clsx from "clsx";

export function SegmentedControl({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex rounded-full bg-eon-cream p-1">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={clsx(
              "flex-1 rounded-full py-1.5 text-sm font-semibold transition-colors",
              active ? "bg-white text-eon-ink shadow-card" : "text-eon-muted"
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
