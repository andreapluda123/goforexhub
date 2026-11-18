"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, GraduationCap, Home, User, Zap } from "lucide-react";

type Item = { href: string; label: string; key: "home" | "academy" | "signals" | "notifications" | "dashboard" };

// Barra di navigazione in basso, solo sul telefono: Home, Accademia, Segnali (al centro, con il pallino live), Notifiche, Cruscotto.
export default function MobileTabBar({ items, liveLabel }: { items: Item[]; liveLabel: string }) {
  const pathname = usePathname() ?? "";
  const active = (it: Item) => (it.key === "home" ? pathname === it.href || pathname === `${it.href}/` : it.key === "dashboard" ? pathname.startsWith(it.href) && !pathname.startsWith(items.find((x) => x.key === "notifications")?.href ?? "~") : pathname.startsWith(it.href));
  const icon = { home: Home, academy: GraduationCap, signals: Zap, notifications: Bell, dashboard: User } as const;
  return (
    <nav aria-label="Menu" className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5 items-end px-1">
        {items.map((it) => {
          const Icon = icon[it.key];
          const on = active(it);
          if (it.key === "signals") {
            return (
              <li key={it.key} className="flex justify-center">
                <Link href={it.href} aria-current={on ? "page" : undefined} className="-mt-5 flex flex-col items-center gap-1 pb-1.5 text-[11px] font-bold">
                  <span className={`relative flex h-14 w-14 items-center justify-center rounded-full border-4 border-background shadow-lg ${on ? "bg-accent text-black" : "bg-foreground text-background"}`}>
                    <Icon size={22} />
                    <span className="live-dot absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-background bg-accent" title={liveLabel} />
                  </span>
                  <span className={on ? "text-foreground" : "text-muted"}>{it.label}</span>
                </Link>
              </li>
            );
          }
          return (
            <li key={it.key}>
              <Link href={it.href} aria-current={on ? "page" : undefined} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold ${on ? "text-foreground" : "text-muted"}`}>
                <Icon size={20} className={on ? "text-accent" : ""} />
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
