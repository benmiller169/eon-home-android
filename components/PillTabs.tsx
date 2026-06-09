"use client";

import clsx from "clsx";

type Props = {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
};

export function PillTabs({ tabs, active, onChange }: Props) {
  return (
    <div className="flex justify-center gap-8 border-b border-black/5">
      {tabs.map((tab) => {
        const isActive = tab === active;
        return (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={clsx(
              "relative pb-3 text-base font-bold transition-colors",
              isActive ? "text-eon-ink" : "text-eon-muted"
            )}
          >
            {tab}
            {isActive && (
              <span className="absolute -bottom-px left-0 h-1 w-full rounded-full bg-eon-red" />
            )}
          </button>
        );
      })}
    </div>
  );
}
