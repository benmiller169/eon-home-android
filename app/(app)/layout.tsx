import { PhoneFrame } from "@/components/PhoneFrame";
import { BottomNav } from "@/components/BottomNav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PhoneFrame>
      <main className="no-scrollbar flex-1 overflow-y-auto pb-4">
        {children}
      </main>
      <BottomNav />
    </PhoneFrame>
  );
}
