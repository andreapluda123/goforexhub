import type { Locale } from "@/i18n/config";

type Bi = Record<Locale, string>;

// Domande frequenti della home. Risposte sobrie: niente promesse di risultato, rischi sempre dichiarati.
export const FAQ_HOME: { q: Bi; a: Bi }[] = [
  {
    q: { it: "Davvero gratis? Qual è il trucco?", en: "Really free? What's the catch?" },
    a: {
      it: "Non c'è un trucco, c'è un modello: a noi non paghi nulla. Se apri un conto con un broker partner, il broker riconosce a GoForexHub un compenso sul volume che operi. È con quel compenso che finanziamo accademia, strumenti e sale segnali. Il conflitto di interessi è dichiarato qui sopra.",
      en: "There's no catch, there's a model: you pay us nothing. If you open an account with a partner broker, the broker pays GoForexHub a fee on the volume you trade. That fee funds the academy, tools and signal rooms. The conflict of interest is stated above.",
    },
  },
  {
    q: { it: "Quanto devo depositare per entrare nelle sale?", en: "How much do I need to deposit to enter the rooms?" },
    a: {
      it: "300 € per la sala Forex, 600 € per aggiungere XAU Smart Money, 1.000 € per avere tutte e tre le sale. Vale anche l'equivalente nella valuta del tuo conto. I livelli sono cumulativi. Non è un pagamento a noi: è il saldo sul tuo conto presso il broker, e non è un invito a depositare di più: versa solo ciò che puoi permetterti di perdere.",
      en: "€300 for the Forex room, €600 to add XAU Smart Money, €1,000 for all three rooms. The equivalent in your account currency also counts. Levels are cumulative. It is not a payment to us: it is the balance in your own broker account, and it is not an invitation to deposit more: only put in what you can afford to lose.",
    },
  },
  {
    q: { it: "Il mio deposito è davvero mio?", en: "Is my deposit really mine?" },
    a: {
      it: "Sì. Il conto è intestato a te presso il broker e noi non vi abbiamo accesso: ci serve solo il numero del conto per verificare che il livello sia raggiunto. Ricorda però che operando puoi perdere parte o tutto il saldo.",
      en: "Yes. The account is in your name with the broker and we have no access to it: we only need the account number to verify the level has been reached. Remember, though, that by trading you can lose part or all of the balance.",
    },
  },
  {
    q: { it: "Posso perdere dei soldi?", en: "Can I lose money?" },
    a: {
      it: "Sì, ed è il punto più importante. Il trading di CFD e forex con leva comporta un rischio elevato e puoi perdere tutto il capitale. I segnali sono opinioni operative, non garanzie. Per questo il modulo sul rischio è tra i primi dell'accademia.",
      en: "Yes, and it's the most important point. Trading leveraged CFDs and forex carries a high risk and you can lose all your capital. Signals are operational opinions, not guarantees. That's why the risk module is among the first in the academy.",
    },
  },
  {
    q: { it: "Devo per forza aprire un conto?", en: "Do I have to open an account?" },
    a: {
      it: "No. Accademia, strumenti, news e canale Telegram sono aperti a tutti senza conto. Il conto con un broker partner serve solo per entrare nelle sale segnali.",
      en: "No. Academy, tools, news and the Telegram channel are open to everyone without an account. An account with a partner broker is only needed to enter the signal rooms.",
    },
  },
  {
    q: { it: "Chi fa i segnali?", en: "Who makes the signals?" },
    a: {
      it: "Trader professionisti del team. Andrea Pluda è il fondatore di GoForexHub e non è l'autore dei segnali. Sono opinioni operative e non costituiscono consulenza finanziaria.",
      en: "Professional traders on the team. Andrea Pluda is the founder of GoForexHub and is not the author of the signals. They are operational opinions and do not constitute financial advice.",
    },
  },
  {
    q: { it: "Serve esperienza?", en: "Do I need experience?" },
    a: {
      it: "No: l'accademia parte da zero (valute, pip, lotti, leva, ordini). Ti consigliamo di completare almeno le prime sezioni e di provare in demo prima di rischiare denaro vero.",
      en: "No: the academy starts from zero (currencies, pips, lots, leverage, orders). We recommend completing at least the first sections and practising on a demo before risking real money.",
    },
  },
];
