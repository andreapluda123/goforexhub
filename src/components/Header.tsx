import Link from "next/link";
import { TrendingUp, Send } from "lucide-react";
import { Locale } from "@/i18n/config";
import { Dictionary } from "@/i18n/dictionaries";
import { path } from "@/i18n/routes";
import ThemeToggle from "@/components/ThemeToggle";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import MobileNav from "@/components/MobileNav";
import UserMenu from "@/components/UserMenu";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_SIGNALS_URL || "#";

  const NAV = [
    { href: path("accademia", locale), label: locale === "it" ? "Accademia" : "Academy" },
    { href: path("sale-segnali", locale), label: locale === "it" ? "Sale segnali" : "Signal rooms" },
    { href: path("calendario", locale), label: dict.header.nav.calendar },
    { href: path("news", locale), label: dict.header.nav.news },
    { href: path("community", locale), label: dict.header.nav.community },
    { href: path("analisi", locale), label: dict.header.nav.analysis },
    { href: path("guide", locale), label: dict.header.nav.guides },
    { href: path("strumenti", locale), label: dict.header.nav.tools },
    { href: path("broker-partner", locale), label: dict.header.nav.broker },
  ];

  return (
    <header className="relative sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4">
        <div className="flex items-center gap-2">
          <MobileNav
            items={NAV}
            footer={
              <UserMenu
                variant="mobile"
                loginHref={path("login", locale)}
                progressHref={path("progressi", locale)}
                progressLabel={locale === "it" ? "Progressi" : "Progress"}
                loginLabel={dict.header.login}
                logoutLabel={dict.header.logout}
              />
            }
          />
          <Link href={`/${locale}`} className="flex items-center gap-2 text-base font-bold tracking-tight sm:text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
              <TrendingUp size={18} />
            </span>
            Go<span className="text-accent-2">Forex</span>Hub
          </Link>
        </div>

        <nav className="hidden items-center gap-4 whitespace-nowrap text-sm font-medium text-muted lg:flex xl:gap-6">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LocaleSwitcher currentLocale={locale} />
          <ThemeToggle label={dict.header.themeToggle} />
          <UserMenu
            loginHref={path("login", locale)}
            progressHref={path("progressi", locale)}
            progressLabel={locale === "it" ? "Progressi" : "Progress"}
            loginLabel={dict.header.login}
            logoutLabel={dict.header.logout}
          />
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-accent px-2.5 py-2 text-sm font-semibold text-black sm:px-3 transition hover:opacity-90"
          >
            <Send size={16} />
            <span className="hidden sm:inline">{dict.header.freeSignals}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
