import { EnergyScreen } from "@/components/screens/EnergyScreen";
import { getCurrentHome, getEnergyReadings } from "@/lib/repositories";

function label(ts: Date): string {
  const fmt = (d: Date) =>
    `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(
      2,
      "0"
    )}`;
  const end = new Date(ts.getTime() + 30 * 60 * 1000);
  return `${fmt(ts)} - ${fmt(end)}`;
}

export default async function EnergyPage() {
  const home = await getCurrentHome();
  if (!home) {
    return (
      <div className="p-8 text-center text-eon-muted">No home found.</div>
    );
  }

  const readings = await getEnergyReadings(home.id, "halfhour");
  const bars = readings.map((r) => ({
    label: label(new Date(r.ts)),
    value: r.kWh,
  }));
  const totalKwh = readings.reduce((sum, r) => sum + r.kWh, 0);

  return (
    <EnergyScreen
      initials={home.initials}
      bars={bars}
      totalKwh={totalKwh}
    />
  );
}
