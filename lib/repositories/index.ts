// Single data-access surface for the app. Pages and components call these
// functions only -- never the Prisma client directly. To move to Supabase
// later, reimplement these function bodies against the Supabase client and
// the rest of the app is unchanged.
import { prisma } from "@/lib/prisma";

export async function getCurrentHome() {
  return prisma.home.findFirst({ orderBy: { createdAt: "asc" } });
}

export async function getCarsByHome(homeId: string) {
  return prisma.car.findMany({
    where: { homeId },
    orderBy: { createdAt: "asc" },
  });
}

export async function getLatestSessionByCar(carId: string) {
  return prisma.chargeSession.findFirst({
    where: { carId },
    orderBy: { date: "desc" },
  });
}

export async function getSessionsByCar(carId: string) {
  return prisma.chargeSession.findMany({
    where: { carId },
    orderBy: { date: "desc" },
  });
}

export async function getSchedulesByCar(carId: string) {
  return prisma.chargeSchedule.findMany({
    where: { carId },
    orderBy: { startTime: "asc" },
  });
}

export async function getCurrentTariff(homeId: string) {
  return prisma.tariff.findFirst({
    where: { homeId, isCurrent: true },
  });
}

export async function getEnergyReadings(
  homeId: string,
  granularity: "halfhour" | "day" | "month" = "halfhour"
) {
  return prisma.energyReading.findMany({
    where: { homeId, granularity },
    orderBy: { ts: "asc" },
  });
}

// Convenience aggregate used by the Insights and Home screens.
export async function getCarsWithLatestSession(homeId: string) {
  const cars = await getCarsByHome(homeId);
  return Promise.all(
    cars.map(async (car) => ({
      ...car,
      latestSession: await getLatestSessionByCar(car.id),
    }))
  );
}
