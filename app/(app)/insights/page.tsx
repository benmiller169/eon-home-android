import { AppHeader } from "@/components/AppHeader";
import { LightningMascot } from "@/components/illustrations/LightningMascot";
import { CarInsightCard, type CarData } from "@/components/CarInsightCard";
import {
  getCurrentHome,
  getCarsByHome,
  getSessionsByCar,
} from "@/lib/repositories";

export default async function InsightsPage() {
  const home = await getCurrentHome();
  if (!home) {
    return <div className="p-8 text-center text-eon-muted">No home found.</div>;
  }

  const cars = await getCarsByHome(home.id);
  const carData: CarData[] = await Promise.all(
    cars.map(async (c) => {
      const sessions = (await getSessionsByCar(c.id)).map((s) => ({
        id: s.id,
        date: s.date.toISOString(),
        startTime: s.startTime,
        endTime: s.endTime,
        durationMinutes: s.durationMinutes,
        amountKwh: s.amountKwh,
        costGbp: s.costGbp,
      }));
      return {
        id: c.id,
        make: c.make,
        model: c.model,
        latestSession: sessions[0] ?? null,
        sessions,
      };
    })
  );

  return (
    <div>
      <AppHeader
        initials={home.initials}
        title="Insights"
        mascot={<LightningMascot />}
      />

      <div className="-mt-6 space-y-4 px-4">
        {carData.map((car, i) => (
          <CarInsightCard key={car.id} car={car} defaultOpen={i === 0} />
        ))}
      </div>
    </div>
  );
}
