"use client";

import { useState } from "react";
import { Zap, Sun, BatteryCharging, House, Gauge } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { PillTabs } from "@/components/PillTabs";
import { Card } from "@/components/Card";
import { MetricTile } from "@/components/MetricTile";
import { SelfSufficiencyBar } from "@/components/SelfSufficiencyBar";
import { SunMascot } from "@/components/illustrations/SunMascot";
import { ScheduleBlocks } from "@/components/ScheduleBlocks";

type Schedule = { id: string; startTime: string; endTime: string; enabled: boolean };
type Car = {
  id: string;
  make: string;
  model: string;
  status: string;
  batteryPct: number;
  schedules: Schedule[];
};

type Props = {
  greeting: string;
  initials: string;
  ownerFirstName: string;
  selfSufficiencyPct: number;
  homeUsageKw: number;
  solarKw: number;
  batteryPct: number;
  cars: Car[];
};

export function HomeScreen(props: Props) {
  const [tab, setTab] = useState<"Overview" | "EV">("Overview");
  const [carIndex, setCarIndex] = useState(0);
  const car = props.cars[carIndex];

  const isEV = tab === "EV";

  return (
    <div>
      <AppHeader
        initials={props.initials}
        subtitle={isEV ? undefined : `${props.greeting} ${props.ownerFirstName},`}
        title={
          isEV
            ? `${car ? `${car.make} ${car.model}` : "No vehicle"}`
            : `Self-sufficiency ${Math.round(props.selfSufficiencyPct)}%`
        }
        mascot={<SunMascot />}
        tall
      />

      <div className="-mt-6 px-4">
        <Card className="px-5 pt-4">
          <PillTabs
            tabs={["Overview", "EV"]}
            active={tab}
            onChange={(t) => setTab(t as "Overview" | "EV")}
          />

          {tab === "Overview" ? (
            <div className="pt-5">
              <div className="flex gap-2">
                <MetricTile
                  active
                  icon={<Zap className="h-full w-full" />}
                  value={`${props.solarKw.toFixed(1)} kW`}
                />
                <MetricTile
                  icon={<Sun className="h-full w-full" />}
                  value={`${props.solarKw.toFixed(1)} kW`}
                />
                <MetricTile
                  icon={<BatteryCharging className="h-full w-full" />}
                  value={`${Math.round(props.batteryPct)}%`}
                />
                <MetricTile
                  icon={<House className="h-full w-full" />}
                  value={`${props.homeUsageKw.toFixed(1)} kW`}
                />
                <MetricTile
                  icon={<Gauge className="h-full w-full" />}
                  value="Live"
                />
              </div>

              <div className="mt-5">
                <SelfSufficiencyBar pct={props.selfSufficiencyPct} />
                <div className="mt-2 flex justify-between text-sm">
                  <div>
                    <p className="font-extrabold text-eon-ink">
                      {props.homeUsageKw.toFixed(1)} kW
                    </p>
                    <p className="text-xs text-eon-muted">Home usage</p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-eon-ink">
                      {Math.round(props.selfSufficiencyPct)}%
                    </p>
                    <p className="text-xs text-eon-muted">Self-sufficiency</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="pt-5">
              {props.cars.length > 1 && (
                <div className="mb-3 flex gap-2 overflow-x-auto no-scrollbar">
                  {props.cars.map((c, i) => (
                    <button
                      key={c.id}
                      onClick={() => setCarIndex(i)}
                      className={
                        "whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold " +
                        (i === carIndex
                          ? "bg-eon-red text-white"
                          : "bg-eon-cream text-eon-muted")
                      }
                    >
                      {c.make} {c.model}
                    </button>
                  ))}
                </div>
              )}

              <p className="text-sm font-medium text-eon-muted">
                {car ? (
                  <>
                    <span className="font-bold text-eon-ink">
                      {car.make} {car.model}
                    </span>{" "}
                    is {car.status}
                  </>
                ) : (
                  "No vehicle linked"
                )}
              </p>

              {car && (
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-eon-ink">
                      Schedule
                    </h3>
                    <span className="rounded-full bg-eon-lilac/30 px-2.5 py-1 text-xs font-bold text-eon-ink">
                      Smart
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-eon-muted">
                    Scheduled charge · {Math.round(car.batteryPct)}% by 06:00
                  </p>
                  <div className="mt-3">
                    <ScheduleBlocks schedules={car.schedules} />
                  </div>
                  <button className="mt-5 w-full rounded-full bg-eon-red py-3 text-sm font-bold text-white">
                    Manage
                  </button>
                </div>
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
