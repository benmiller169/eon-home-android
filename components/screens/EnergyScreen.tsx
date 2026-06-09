"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Card } from "@/components/Card";
import { SegmentedControl } from "@/components/SegmentedControl";
import { EnergyBarChart, type Bar } from "@/components/EnergyBarChart";
import { PlugMascot } from "@/components/illustrations/PlugMascot";

export function EnergyScreen({
  initials,
  bars,
  totalKwh,
}: {
  initials: string;
  bars: Bar[];
  totalKwh: number;
}) {
  const [range, setRange] = useState("Day");
  const peakIndex = bars.reduce(
    (best, b, i, arr) => (b.value > arr[best].value ? i : best),
    0
  );

  return (
    <div>
      <AppHeader
        initials={initials}
        title="Energy"
        mascot={<PlugMascot />}
      />

      <div className="-mt-6 space-y-4 px-4">
        <Card>
          <SegmentedControl
            options={["Day", "Week", "Month", "Year"]}
            value={range}
            onChange={setRange}
          />

          <div className="mt-4 flex items-center justify-between">
            <button className="text-eon-muted">
              <ChevronLeft size={20} />
            </button>
            <div className="text-center">
              <p className="text-xs font-semibold text-eon-muted">
                EV charging
              </p>
              <p className="text-sm font-bold text-eon-ink">Tue 16 Dec</p>
            </div>
            <button className="text-eon-muted">
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="mt-4">
            <EnergyBarChart bars={bars} defaultIndex={peakIndex} />
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-black/5 pt-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-[#EA63C8]" />
              <span className="text-sm text-eon-muted">EV charging</span>
            </div>
            <span className="text-sm font-bold text-eon-ink">
              {totalKwh.toFixed(2)} kWh
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
}
