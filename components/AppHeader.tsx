import { HeaderScene } from "@/components/illustrations/HeaderScene";
import { StatusBar } from "@/components/StatusBar";

type Props = {
  title: string;
  subtitle?: React.ReactNode;
  initials: string;
  mascot?: React.ReactNode;
  tall?: boolean;
};

export function AppHeader({ title, subtitle, initials, mascot, tall }: Props) {
  return (
    <header
      className={`relative overflow-hidden ${tall ? "pb-28" : "pb-20"}`}
    >
      <HeaderScene className="absolute inset-0 h-full w-full" />

      <div className="relative z-10">
        <StatusBar />

        <div className="flex items-center justify-between px-5 pt-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-sm font-bold text-eon-ink">
            {initials}
          </div>
        </div>

        <div className="px-6 pt-2 text-center">
          {subtitle && (
            <p className="text-sm font-medium text-white/90">{subtitle}</p>
          )}
          <h1 className="text-2xl font-extrabold text-white">{title}</h1>
        </div>

        {mascot && (
          <div className="mt-2 flex justify-center">
            <div className="h-24 w-28">{mascot}</div>
          </div>
        )}
      </div>
    </header>
  );
}
