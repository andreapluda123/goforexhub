import Link from "next/link";
import { Locale } from "@/i18n/config";
import { Dictionary } from "@/i18n/dictionaries";
import { path } from "@/i18n/routes";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-muted">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="mb-3 font-semibold text-foreground">GoForexHub</p>
            <p>{dict.footer.description}</p>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">{dict.footer.navigate}</p>
            <ul className="space-y-2">
              <li><Link href={path("calendario", locale)} className="hover:text-foreground">{dict.header.nav.calendar}</Link></li>
              <li><Link href={path("news", locale)} className="hover:text-foreground">{dict.header.nav.news}</Link></li>
              <li><Link href={path("community", locale)} className="hover:text-foreground">{dict.header.nav.community}</Link></li>
              <li><Link href={path("analisi", locale)} className="hover:text-foreground">{dict.header.nav.analysis}</Link></li>
              <li><Link href={path("guide", locale)} className="hover:text-foreground">{dict.header.nav.guides}</Link></li>
              <li><Link href={path("strumenti", locale)} className="hover:text-foreground">{dict.header.nav.tools}</Link></li>
              <li><Link href={path("broker-partner", locale)} className="hover:text-foreground">{dict.header.nav.broker}</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">{dict.footer.resources}</p>
            <ul className="space-y-2">
              <li><Link href={path("segnali-telegram", locale)} className="hover:text-foreground">{dict.footer.signalsRoom}</Link></li>
              <li><Link href={path("carta-crypto", locale)} className="hover:text-foreground">{dict.footer.cryptoCardLink}</Link></li>
              <li><Link href={path("chi-siamo", locale)} className="hover:text-foreground">{dict.footer.aboutUs}</Link></li>
              <li><Link href={path("disclaimer", locale)} className="hover:text-foreground">{dict.footer.disclaimerLink}</Link></li>
              <li><Link href={path("privacy", locale)} className="hover:text-foreground">{dict.footer.privacyLink}</Link></li>
              <li><Link href={path("termini", locale)} className="hover:text-foreground">{dict.footer.termsLink}</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">{dict.footer.riskWarningTitle}</p>
            <p className="text-xs leading-relaxed">{dict.footer.riskWarningText}</p>
          </div>
        </div>
        <p className="mt-8 border-t border-border pt-6 text-xs">
          © {new Date().getFullYear()} GoForexHub — goforexhub.com
        </p>
      </div>
    </footer>
  );
}
