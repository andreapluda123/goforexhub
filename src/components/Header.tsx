import Link from "next/link";
import { TrendingUp, Send, User } from "lucide-react";

const NAV = [
  { href: "/calendario", label: "Calendario" },
  { href: "/news", label: "News" },
  { href: "/community", label: "Community" },
  { href: "/broker-partner", label: "Broker" },
];

export default function Header() {
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
            <TrendingUp size={18} />
          </span>
          Go<span className="text-accent-2">Forex</span>Hub
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted transition hover:text-foreground sm:flex"
          >
            <User size={15} /> Accedi
          </Link>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-black transition hover:opacity-90"
          >
            <Send size={16} />
            <span className="hidden sm:inline">Segnali Gratis</span>
          </a>
        </div>
      </div>
    </header>
  );
}
