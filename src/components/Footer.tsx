import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-muted">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="mb-3 font-semibold text-foreground">GoForexHub</p>
            <p>
              Calendario economico, news e community di trading forex in tempo reale.
              Analisi, segnali e strumenti per traders italiani.
            </p>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">Naviga</p>
            <ul className="space-y-2">
              <li><Link href="/calendario" className="hover:text-foreground">Calendario Economico</Link></li>
              <li><Link href="/news" className="hover:text-foreground">News Forex</Link></li>
              <li><Link href="/community" className="hover:text-foreground">Community</Link></li>
              <li><Link href="/broker-partner" className="hover:text-foreground">Broker Partner</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">Risorse</p>
            <ul className="space-y-2">
              <li><Link href="/segnali-telegram" className="hover:text-foreground">Sala Segnali Telegram</Link></li>
              <li><Link href="/chi-siamo" className="hover:text-foreground">Chi Siamo</Link></li>
              <li><Link href="/disclaimer" className="hover:text-foreground">Disclaimer sul Rischio</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">Avviso sul Rischio</p>
            <p className="text-xs leading-relaxed">
              Il trading su forex e CFD comporta un elevato livello di rischio e può non essere
              adatto a tutti gli investitori. I contenuti pubblicati da utenti e dall&apos;assistente
              AI hanno scopo informativo/educativo e non costituiscono consulenza finanziaria.
            </p>
          </div>
        </div>
        <p className="mt-8 border-t border-border pt-6 text-xs">
          © {new Date().getFullYear()} GoForexHub — goforexhub.com
        </p>
      </div>
    </footer>
  );
}
