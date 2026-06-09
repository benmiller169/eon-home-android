import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clean slate
  await prisma.energyReading.deleteMany();
  await prisma.chargeSchedule.deleteMany();
  await prisma.chargeSession.deleteMany();
  await prisma.tariff.deleteMany();
  await prisma.car.deleteMany();
  await prisma.home.deleteMany();

  const home = await prisma.home.create({
    data: {
      ownerFirstName: "Mark",
      initials: "MF",
      selfSufficiencyPct: 77,
      homeUsageKw: 0.2,
      solarKw: 2.4,
      batteryPct: 64,
    },
  });

  // Primary car (matches screenshots)
  const audi = await prisma.car.create({
    data: {
      homeId: home.id,
      make: "Audi",
      model: "A3 e-tron",
      status: "idle",
      batteryPct: 77,
    },
  });

  // Second car proves multi-car-per-home support
  const tesla = await prisma.car.create({
    data: {
      homeId: home.id,
      make: "Tesla",
      model: "Model 3",
      status: "charging",
      batteryPct: 42,
    },
  });

  // Charge sessions -- the first matches the Insights screenshot exactly
  await prisma.chargeSession.createMany({
    data: [
      {
        carId: audi.id,
        date: new Date("2025-12-31T16:18:00"),
        startTime: "04:18pm",
        endTime: "08:48pm",
        durationMinutes: 269, // 4h 29m
        amountKwh: 6.61,
        costGbp: 1.72,
      },
      {
        carId: audi.id,
        date: new Date("2025-12-28T23:30:00"),
        startTime: "11:30pm",
        endTime: "04:10am",
        durationMinutes: 280,
        amountKwh: 7.42,
        costGbp: 1.93,
      },
      {
        carId: audi.id,
        date: new Date("2025-12-24T01:00:00"),
        startTime: "01:00am",
        endTime: "05:15am",
        durationMinutes: 255,
        amountKwh: 6.05,
        costGbp: 1.57,
      },
      {
        carId: tesla.id,
        date: new Date("2025-12-30T22:00:00"),
        startTime: "10:00pm",
        endTime: "02:30am",
        durationMinutes: 270,
        amountKwh: 18.4,
        costGbp: 4.78,
      },
    ],
  });

  await prisma.chargeSchedule.createMany({
    data: [
      { carId: audi.id, startTime: "00:30", endTime: "02:00", enabled: true },
      { carId: audi.id, startTime: "04:00", endTime: "05:30", enabled: true },
      { carId: audi.id, startTime: "06:00", endTime: "07:00", enabled: false },
    ],
  });

  await prisma.tariff.create({
    data: {
      homeId: home.id,
      name: "Next Drive",
      unitRate: 0.2685,
      standingCharge: 0.4721,
      offPeakRate: 0.075,
      offPeakWindow: "00:30 - 05:30",
      isCurrent: true,
    },
  });

  // Half-hourly EV charging readings for the Energy bar chart (48 buckets)
  const base = new Date("2025-12-16T00:00:00");
  const profile = [
    0.4, 0.5, 0.9, 1.6, 2.8, 4.1, 5.2, 6.04, 5.6, 4.8, 3.9, 3.1, 2.6, 2.1, 1.7,
    1.4, 1.2, 1.0, 0.9, 0.8, 0.7, 0.6, 0.6, 0.5, 0.5, 0.6, 0.8, 1.1, 1.5, 2.0,
    2.6, 3.1, 3.4, 3.2, 2.8, 2.3, 1.9, 1.5, 1.2, 1.0, 0.8, 0.7, 0.6, 0.5, 0.5,
    0.4, 0.4, 0.3,
  ];
  const readings = profile.map((kWh, i) => ({
    homeId: home.id,
    ts: new Date(base.getTime() + i * 30 * 60 * 1000),
    kWh,
    type: "ev_charging",
    granularity: "halfhour",
  }));
  await prisma.energyReading.createMany({ data: readings });

  console.log(
    `Seeded home ${home.id} (${home.ownerFirstName}) with ${2} cars and ${profile.length} readings.`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
