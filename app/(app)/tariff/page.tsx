import { AppHeader } from "@/components/AppHeader";
import { Card } from "@/components/Card";
import { CoinMascot } from "@/components/illustrations/CoinMascot";
import { getCurrentHome, getCurrentTariff } from "@/lib/repositories";
import { gbp } from "@/lib/format";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-sm text-eon-muted">{label}</span>
      <span className="text-sm font-bold text-eon-ink">{value}</span>
    </div>
  );
}

export default async function TariffPage() {
  const home = await getCurrentHome();
  if (!home) {
    return <div className="p-8 text-center text-eon-muted">No home found.</div>;
  }
  const tariff = await getCurrentTariff(home.id);

  return (
    <div>
      <AppHeader initials={home.initials} title="Tariff" mascot={<CoinMascot />} />

      <div className="-mt-6 space-y-4 px-4">
        {tariff ? (
          <>
            <Card>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-eon-ink">
                  {tariff.name}
                </h2>
                <span className="rounded-full bg-eon-mint/15 px-2.5 py-1 text-xs font-bold text-eon-mint">
                  Current
                </span>
              </div>
              <div className="mt-2 divide-y divide-black/5">
                <Row
                  label="Unit rate"
                  value={`${gbp(tariff.unitRate)}/kWh`}
                />
                <Row
                  label="Standing charge"
                  value={`${gbp(tariff.standingCharge)}/day`}
                />
                <Row
                  label="Off-peak rate"
                  value={`${gbp(tariff.offPeakRate)}/kWh`}
                />
                <Row label="Off-peak window" value={tariff.offPeakWindow} />
              </div>
            </Card>

            <Card>
              <p className="text-sm text-eon-muted">
                Charge your EV during the off-peak window (
                <span className="font-bold text-eon-ink">
                  {tariff.offPeakWindow}
                </span>
                ) to pay the lower rate of{" "}
                <span className="font-bold text-eon-ink">
                  {gbp(tariff.offPeakRate)}/kWh
                </span>
                .
              </p>
            </Card>
          </>
        ) : (
          <Card>
            <p className="text-center text-sm text-eon-muted">
              No tariff on file.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
