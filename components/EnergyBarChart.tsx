"use client";

import { useState } from "react";

export type Bar = { label: string; value: number };

// Lightweight SVG bar chart with a tappable bar + tooltip, matching the
// magenta E.ON Energy chart.
export function EnergyBarChart({
  bars,
  defaultIndex,
}: {
  bars: Bar[];
  defaultIndex?: number;
}) {
  const [selected, setSelected] = useState<number | null>(defaultIndex ?? null);

  const width = 340;
  const height = 200;
  const top = 10;
  const padBottom = 14;
  const max = Math.max(...bars.map((b) => b.value), 1);
  const gap = 2;
  const barW = (width - gap * (bars.length - 1)) / bars.length;
  const sel = selected !== null ? bars[selected] : null;

  return (
    <div className="w-full">
      <div className="mb-2 flex h-7 justify-center">
        {sel && (
          <div className="rounded-full bg-eon-ink px-3 py-1 text-xs font-semibold text-white shadow-card">
            {sel.value.toFixed(2)} kWh{" "}
            <span className="opacity-70">{sel.label}</span>
          </div>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        role="img"
        aria-label="Energy usage chart"
      >
        {bars.map((bar, i) => {
          const h = (bar.value / max) * (height - padBottom - top);
          const x = i * (barW + gap);
          const y = height - padBottom - h;
          const isSel = selected === i;
          return (
            <g key={i} onClick={() => setSelected(i)} className="cursor-pointer">
              <rect
                x={x}
                y={top}
                width={barW}
                height={height - padBottom - top}
                fill="transparent"
              />
              <rect
                x={x}
                y={y}
                width={barW}
                height={Math.max(h, 1)}
                rx={1.5}
                fill={isSel ? "#211D4E" : "#EA63C8"}
                opacity={selected === null || isSel ? 1 : 0.85}
              />
            </g>
          );
        })}
        <line
          x1={0}
          y1={height - padBottom}
          x2={width}
          y2={height - padBottom}
          stroke="#211D4E"
          strokeWidth={1}
          opacity={0.12}
        />
      </svg>
    </div>
  );
}
