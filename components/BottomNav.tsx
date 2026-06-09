"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, BarChart3, Lightbulb, PoundSterling } from "lucide-react";
import clsx from "clsx";

const items = [
  { href: "/home", label: "Home", Icon: House },
  { href: "/energy", label: "Energy", Icon: BarChart3 },
  { href: "/insights", label: "Insights", Icon: Lightbulb },
  { href: "/tariff", label: "Tariff", Icon: PoundSterling },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="sticky bottom-0 z-20 mt-auto flex items-center justify-around border-t border-black/5 bg-white px-2 py-2 shadow-nav">
      {items.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className="flex flex-1 flex-col items-center gap-1 py-1"
          >
            <Icon
              size={22}
              className={clsx(active ? "text-eon-red" : "text-eon-muted")}
              strokeWidth={active ? 2.4 : 2}
            />
            <span
              className={clsx(
                "text-[11px] font-semibold",
                active ? "text-eon-red" : "text-eon-muted"
              )}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
