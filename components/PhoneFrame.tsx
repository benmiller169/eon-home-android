// Centers the mobile app inside a phone-sized frame on desktop, while filling
// the viewport on actual mobile.
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full items-start justify-center bg-eon-cream sm:bg-neutral-200 sm:py-8">
      <div className="relative flex w-full max-w-[412px] flex-col overflow-hidden bg-eon-cream shadow-2xl sm:min-h-[640px] sm:rounded-[2.5rem]">
        {children}
      </div>
    </div>
  );
}
