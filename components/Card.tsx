import clsx from "clsx";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "rounded-card bg-white p-5 shadow-card",
        className
      )}
    >
      {children}
    </div>
  );
}
