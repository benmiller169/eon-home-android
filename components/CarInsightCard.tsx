"use client";

import { useState } from "react";
import { ChevronDown, Zap } from "lucide-react";
import clsx from "clsx";
import { gbp, shortDate, duration, kwh } from "@/lib/format";

export type SessionData = {
  id: string;
  date: string; // ISO
  startTime: string;
  endTime: string;
  durationMinutes: number;
  amountKwh: number;
  costGbp: number;
};

export type CarData = {
  id: string;
  make: string;
  model: string;
  latestSession: SessionData | null;
  sessions: SessionData[];
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-sm text-eon-muted">{label}</span>
      <span className="text-sm font-bold text-eon-ink">{value}</span>
    </div>
  );
}

export function CarInsightCard({
  car,
  defaultOpen = false,
}: {
  car: CarData;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [showHistory, setShowHistory] = useState(false);
  const s = car.latestSession;

  return (
    <div className="rounded-card bg-white shadow-card">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-5 py-4"
      >
        <span className="text-lg font-extrabold text-eon-ink">
          {car.make} {car.model}
        </span>
        <ChevronDown
          size={22}
          className={clsx(
            "text-eon-ink transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="px-5 pb-5">
          {s ? (
            <>
              <div className="divide-y divide-black/5">
                <Row label="Last session" value={shortDate(new Date(s.date))} />
                <Row label="Duration" value={duration(s.durationMinutes)} />
                <Row
                  label="Last session"
                  value={`${s.startTime} to ${s.endTime}`}
                />
                <Row label="Charge amount" value={kwh(s.amountKwh)} />
              </div>

              <div className="mt-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-eon-lilac">
                  <Zap size={14} className="text-eon-ink" fill="#211D4E" />
                </span>
                <span className="text-base font-bold text-eon-ink">
                  Cost of charge
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm text-eon-muted">Cost</span>
                <span className="text-sm font-bold text-eon-ink">
                  {gbp(s.costGbp)}
                </span>
              </div>

              <button
                onClick={() => setShowHistory((h) => !h)}
                className="mt-5 w-full rounded-full border-2 border-eon-ink/15 py-3 text-sm font-bold text-eon-ink"
              >
                {showHistory ? "Hide history" : "View history"}
              </button>

              {showHistory && (
                <ul className="mt-4 divide-y divide-black/5">
                  {car.sessions.map((h) => (
                    <li
                      key={h.id}
                      className="flex items-center justify-between py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-eon-ink">
                          {shortDate(new Date(h.date))}
                        </p>
                        <p className="text-xs text-eon-muted">
                          {h.startTime} - {h.endTime} · {kwh(h.amountKwh)}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-eon-ink">
                        {gbp(h.costGbp)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-4 text-center text-[11px] text-eon-muted">
                Calculated using your current tariff
              </p>
            </>
          ) : (
            <p className="py-6 text-center text-sm text-eon-muted">
              No charge sessions yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
