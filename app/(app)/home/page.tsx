import { HomeScreen } from "@/components/screens/HomeScreen";
import { getCurrentHome, getCarsByHome, getSchedulesByCar } from "@/lib/repositories";

function greetingFor(date: Date): string {
  const h = date.getHours();
  if (h < 12) return "Morning";
  if (h < 18) return "Afternoon";
  return "Evening";
}

export default async function HomePage() {
  const home = await getCurrentHome();
  if (!home) return <EmptyState />;

  const cars = await getCarsByHome(home.id);
  const carsWithSchedules = await Promise.all(
    cars.map(async (c) => ({
      id: c.id,
      make: c.make,
      model: c.model,
      status: c.status,
      batteryPct: c.batteryPct,
      schedules: (await getSchedulesByCar(c.id)).map((s) => ({
        id: s.id,
        startTime: s.startTime,
        endTime: s.endTime,
        enabled: s.enabled,
      })),
    }))
  );

  return (
    <HomeScreen
      greeting={greetingFor(new Date())}
      initials={home.initials}
      ownerFirstName={home.ownerFirstName}
      selfSufficiencyPct={home.selfSufficiencyPct}
      homeUsageKw={home.homeUsageKw}
      solarKw={home.solarKw}
      batteryPct={home.batteryPct}
      cars={carsWithSchedules}
    />
  );
}

function EmptyState() {
  return (
    <div className="p-8 text-center text-eon-muted">
      No home found. Run <code>npm run db:seed</code>.
    </div>
  );
}
