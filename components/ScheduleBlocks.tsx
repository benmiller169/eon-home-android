import clsx from "clsx";

type Schedule = { id: string; startTime: string; endTime: string; enabled: boolean };

export function ScheduleBlocks({ schedules }: { schedules: Schedule[] }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {schedules.map((s) => (
        <div
          key={s.id}
          className={clsx(
            "rounded-xl px-3 py-2 text-center text-sm font-bold",
            s.enabled
              ? "bg-eon-mint/15 text-eon-mint"
              : "bg-eon-cream text-eon-muted line-through"
          )}
        >
          {s.startTime} - {s.endTime}
        </div>
      ))}
    </div>
  );
}
