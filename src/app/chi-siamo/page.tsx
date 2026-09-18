import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chi Siamo",
  description: "GoForexHub è la piattaforma italiana che unisce calendario economico, news e community di trading forex.",
  alternates: { canonical: "/chi-siamo" },
};

export default function ChiSiamoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-4 text-2xl font-bold">Chi Siamo</h1>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        <p>
          GoForexHub nasce per dare ai traders italiani un punto di riferimento moderno per i
          mercati forex: calendario economico in tempo reale, news aggiornate e una community
          dove analisi e trade idea si condividono davvero, senza il rumore di fondo dei forum
          datati.
        </p>
        <p>
          Il nostro obiettivo è restare 100% gratuito per gli utenti. Per farlo, ci sosteniamo
          tramite pubblicità e collaborazioni di affiliazione con broker regolamentati: quando
          apri un conto tramite i nostri link, riceviamo una commissione senza alcun costo
          aggiuntivo per te.
        </p>
        <p>
          Offriamo inoltre una sala segnali gratuita su Telegram e un assistente AI integrato nel
          sito per aiutarti a capire meglio calendario economico, news e discussioni della
          community.
        </p>
      </div>
    </div>
  );
}
