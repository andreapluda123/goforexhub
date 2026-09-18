import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer sul Rischio",
  description: "Informazioni sul rischio di trading, contenuti generati dagli utenti e dall'assistente AI su GoForexHub.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-4 text-2xl font-bold">Disclaimer sul Rischio</h1>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        <p>
          Il trading su forex, CFD e prodotti a leva finanziaria comporta un elevato livello di
          rischio e può non essere adatto a tutti gli investitori. È possibile perdere parte o
          la totalità del capitale investito.
        </p>
        <p>
          Le analisi, i segnali e le trade idea pubblicati dagli utenti nella Community, nella
          sala segnali Telegram o generati dall&apos;assistente AI &quot;Hub&quot; hanno finalità
          esclusivamente informativa ed educativa. Non costituiscono consulenza finanziaria,
          raccomandazione di investimento personalizzata né sollecitazione all&apos;acquisto o
          vendita di strumenti finanziari.
        </p>
        <p>
          GoForexHub non è un consulente finanziario autorizzato. Prima di fare trading, valuta
          attentamente i tuoi obiettivi, la tua esperienza e la tua tolleranza al rischio, ed
          eventualmente consulta un consulente finanziario indipendente.
        </p>
        <p>
          GoForexHub collabora con broker partner tramite programmi di affiliazione: alcuni link
          presenti sul sito generano una commissione in caso di apertura conto, senza costi
          aggiuntivi per l&apos;utente.
        </p>
      </div>
    </div>
  );
}
