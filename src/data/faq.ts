import type { Locale } from "@/i18n/config";
import { ACCESS_RULE as R } from "@/lib/rooms/access";

type Bi = Record<Locale, string>;

// Domande frequenti della home. Risposte sobrie: niente promesse di risultato, rischi sempre dichiarati.
export const FAQ_HOME: { q: Bi; a: Bi }[] = [
  {
    q: { it: "Davvero gratis? Qual è il trucco?", en: "Is it really free? What's the catch?" },
    a: {
      it: "Non c'è un trucco, c'è un modello: a noi non paghi nulla. Se apri un conto con Vantage, il nostro broker partner, Vantage riconosce a GoForexHub una piccola commissione sul volume che operi. È con quel compenso che finanziamo accademia, strumenti e sale segnali. Il conflitto di interessi è dichiarato qui sopra.",
      en: "There's no catch, just a business model. You pay us nothing. If you open an account with Vantage, our partner broker, Vantage pays GoForexHub a small commission based on the volume you trade. That income funds the academy, the tools and the signal rooms. We spell out the conflict of interest above.",
    },
  },
  {
    q: { it: "Quanto devo depositare per entrare nelle sale?", en: "How much do I need to deposit to get into the rooms?" },
    a: {
      it: "300 € per la sala Forex, 600 € per aggiungere XAU Smart Money, 1.000 € per avere tutte e tre le sale. Vale anche l'equivalente nella valuta del tuo conto. I livelli sono cumulativi. Non è un pagamento a noi: è il saldo sul tuo conto presso il broker, e non è un invito a depositare di più: versa solo ciò che puoi permetterti di perdere.",
      en: "€300 for the Forex room, €600 to add XAU Smart Money, and €1,000 for all three. The equivalent in your account's currency counts too. Levels stack, so each one includes the one below. This isn't a payment to us: it's the balance in your own broker account. And it isn't a nudge to deposit more: only put in what you can afford to lose.",
    },
  },
  {
    q: { it: "Il mio deposito è davvero mio?", en: "Is my deposit really mine?" },
    a: {
      it: "Sì. Il conto è intestato a te presso Vantage ed è sempre e solo tuo: non possiamo accedervi né muovere il tuo denaro. Dal portale partner di Vantage vediamo soltanto, per i conti che ci hai collegato, il numero del conto, i depositi e il volume operato, per verificare il livello e l'attività. Ricorda però che operando puoi perdere parte o tutto il saldo.",
      en: "Yes. The account is in your name at Vantage and it's always yours alone: we can't get into it or move your money. From Vantage's partner portal we only see, for the accounts you've linked to us, the account number, the deposits and the volume traded, so we can check your level and activity. Just remember that when you trade, you can lose some or all of that balance.",
    },
  },
  {
    q: { it: "Posso perdere dei soldi?", en: "Can I lose money?" },
    a: {
      it: "Sì, ed è il punto più importante. Il trading di CFD e forex con leva comporta un rischio elevato e puoi perdere tutto il capitale. I segnali sono opinioni operative, non garanzie. Per questo il modulo sul rischio è tra i primi dell'accademia.",
      en: "Yes, and it's the most important thing on this page. Trading leveraged CFDs and forex is high-risk and you can lose all your capital. Signals are trading opinions, not guarantees. That's why the risk module is one of the first things in the academy.",
    },
  },
  {
    q: { it: "Cosa devo fare per tenere l'accesso alle sale?", en: "What do I need to do to keep my access to the rooms?" },
    a: {
      it: `Il servizio è gratuito perché Vantage ci paga una commissione sul volume: per questo le sale restano aperte ai conti attivi. Servono due cose: operare almeno ${R.minLots} ${R.minLots === 1 ? "lotto" : "lotti"} ogni ${R.windowDays} giorni sul conto Vantage che ci hai collegato, e tenere versato almeno il deposito del tuo livello (se prelevi, il livello scende; le perdite di trading non contano). Se una condizione manca ti avvisiamo e hai ${R.graceDays} giorni per rimetterti in regola; dopo, l'accesso alle sale viene rimosso. Il tuo conto non viene toccato, e accademia, strumenti e Telegram restano aperti.`,
      en: `The service is free because Vantage pays us a commission on volume, so the rooms stay open for active accounts. There are two conditions: trade at least ${R.minLots} ${R.minLots === 1 ? "lot" : "lots"} every ${R.windowDays} days on the Vantage account you've linked to us, and keep at least your level's deposit in the account (if you withdraw, your level goes down; trading losses don't count). If either condition isn't met we'll tell you, and you have ${R.graceDays} days to put it right; after that, your access to the rooms is removed. Your account isn't touched, and the academy, the tools and Telegram stay open.`,
    },
  },
  {
    q: { it: "Devo per forza aprire un conto?", en: "Do I have to open an account?" },
    a: {
      it: "No. Accademia, strumenti, news e canale Telegram sono aperti a tutti senza conto. Il conto con Vantage serve solo per entrare nelle sale segnali.",
      en: "No. The academy, the tools, the news and the Telegram channel are open to everyone, with no account. You only need one with Vantage to get into the signal rooms.",
    },
  },
  {
    q: { it: "Chi fa i segnali?", en: "Who makes the signals?" },
    a: {
      it: "Trader professionisti del team. Andrea Pluda è il fondatore di GoForexHub e non è l'autore dei segnali. Sono opinioni operative e non costituiscono consulenza finanziaria.",
      en: "Professional traders on the team. Andrea Pluda founded GoForexHub and doesn't write the signals. They're trading opinions, not financial advice.",
    },
  },
  {
    q: { it: "Serve esperienza?", en: "Do I need experience?" },
    a: {
      it: "No: l'accademia parte da zero (valute, pip, lotti, leva, ordini). Ti consigliamo di completare almeno le prime sezioni e di provare in demo prima di rischiare denaro vero.",
      en: "No. The academy starts from zero: currencies, pips, lots, leverage, orders. We'd suggest working through the first sections and practising on a demo account before you risk real money.",
    },
  },
];
