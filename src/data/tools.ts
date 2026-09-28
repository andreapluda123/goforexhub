import type { Locale } from "@/i18n/config";
import type { ToolKey } from "./toolSlugs";

export interface ToolContent {
  title: string;
  description: string;
  intro: string[];
  sections: { h: string; p?: string[]; ul?: string[] }[];
  faq: { q: string; a: string }[];
  labels: Record<string, string>;
}

export const TOOLS_UPDATED = "2026-09-19";

export const TOOLS_UI: Record<
  Locale,
  {
    hubTitle: string;
    hubSubtitle: string;
    breadcrumb: string;
    faq: string;
    related: string;
    calculator: string;
    disclaimer: string;
    open: string;
    updated: string;
  }
> = {
  it: {
    hubTitle: "Calcolatori forex gratuiti",
    hubSubtitle: "Lotti, valore del pip, margine, rischio/rendimento, interesse composto e drawdown: strumenti semplici, gratuiti e senza registrazione.",
    breadcrumb: "Strumenti",
    faq: "Domande frequenti",
    related: "Altri strumenti",
    calculator: "Calcolatore",
    disclaimer: "Strumento a scopo didattico: i risultati sono stime e dipendono dai valori inseriti. Non è consulenza finanziaria. Il trading comporta rischi.",
    open: "Apri il calcolatore",
    updated: "Aggiornato il",
  },
  en: {
    hubTitle: "Free forex calculators",
    hubSubtitle: "Lot size, pip value, margin, risk/reward, compound interest and drawdown: simple, free tools with no sign-up.",
    breadcrumb: "Tools",
    faq: "Frequently asked questions",
    related: "More tools",
    calculator: "Calculator",
    disclaimer: "Educational tool: results are estimates and depend on the values you enter. Not financial advice. Trading involves risk.",
    open: "Open the calculator",
    updated: "Updated",
  },
};

const COMMON: Record<Locale, Record<string, string>> = {
  it: {
    invalid: "Inserisci valori maggiori di zero.",
    invalidLevels: "Livelli non coerenti: per un acquisto lo stop deve stare sotto l'ingresso e il target sopra (e viceversa per una vendita).",
    invalidPct: "Inserisci una percentuale tra 0 e 100 (esclusi).",
    pip4: "Coppie a 4 decimali (0,0001) es. EUR/USD",
    pip2: "Coppie con yen (0,01) es. USD/JPY",
    custom: "Personalizzato",
  },
  en: {
    invalid: "Enter values greater than zero.",
    invalidLevels: "Inconsistent levels: for a buy the stop must be below entry and the target above (the reverse for a sell).",
    invalidPct: "Enter a percentage between 0 and 100 (exclusive).",
    pip4: "4-decimal pairs (0.0001) e.g. EUR/USD",
    pip2: "Yen pairs (0.01) e.g. USD/JPY",
    custom: "Custom",
  },
};

export const TOOLS: Record<ToolKey, Record<Locale, ToolContent>> = {
  "position-size": {
    it: {
      title: "Calcolatore di lotti forex (size della posizione)",
      description: "Calcola quanti lotti aprire in base a capitale, rischio percentuale e stop loss. Gratuito, con formula ed esempio pratico.",
      intro: [
        "Il calcolatore di lotti ti dice quanti lotti aprire per non perdere più di una percentuale prefissata del conto se il prezzo raggiunge lo stop loss. È lo strumento più importante della gestione del rischio: la dimensione della posizione, non la previsione, decide quanto puoi perdere.",
      ],
      sections: [
        { h: "La formula", p: ["Lotti = (capitale × rischio %) ÷ (stop loss in pip × valore di 1 pip per lotto). Il numero di lotti si arrotonda per difetto al passo consentito dal broker (di solito 0,01)."] },
        { h: "Esempio", p: ["Conto da 5.000, rischio 1% (50), stop loss di 25 pip su EUR/USD (1 pip = 10 per lotto standard): 50 ÷ (25 × 10) = 0,20 lotti, cioè 2 mini lotti."] },
        { h: "Il valore del pip", p: ["Scegli lo strumento (comprese le coppie con lo yen e l'oro) e il calcolatore usa da solo le quotazioni live del sito per trovare il valore di 1 pip in dollari: non devi inserirlo a mano. Per le coppie con il dollaro come valuta quotata (EUR/USD, GBP/USD, AUD/USD, NZD/USD) vale sempre circa 10 dollari per lotto; per le altre dipende dal cambio del momento."] },
        { h: "Errori da evitare", ul: ["Calcolare i lotti dopo aver deciso l'ingresso a sentimento invece che dallo stop", "Usare la leva massima come se fosse un obiettivo: la leva non cambia il rischio calcolato dallo stop", "Non considerare lo spread e lo slippage, che ampliano la perdita reale sullo stop"] },
      ],
      faq: [
        { q: "Quanto rischiare per operazione?", a: "Molti trader professionisti rischiano tra lo 0,25% e il 2% del conto per operazione. Meno rischi, più a lungo sopravvivi a una serie negativa. Non esiste una percentuale giusta per tutti." },
        { q: "Cos'è un lotto standard?", a: "Un lotto standard equivale a 100.000 unità della valuta base. Un mini lotto è 0,1 lotti (10.000 unità) e un micro lotto 0,01 lotti (1.000 unità)." },
        { q: "Il calcolatore funziona anche per l'oro?", a: "Sì: scegli XAUUSD nel menu. Si assume un contratto da 100 once con un pip di 0,01 (la convenzione più comune tra i broker); controlla le specifiche del tuo broker perché su alcuni può essere diversa." },
      ],
      labels: {
        ...COMMON.it,
        balance: "Capitale del conto",
        risk: "Rischio per operazione (%)",
        instrument: "Strumento (conto in USD)",
        stop: "Stop loss (pip)",
        target: "Take profit (pip, facoltativo)",
        lots: "Size consigliata",
        lotsUnit: "lotti",
        units: "Unità",
        riskAmount: "Rischio in denaro",
        pipValueAuto: "Valore di 1 pip per lotto (calcolato in automatico)",
        potentialGain: "Guadagno potenziale al take profit",
        ratio: "Rapporto rischio/rendimento",
        liveNote: "Cambi live aggiornati dal sito.",
        fallbackNote: "Cambi di riserva (dati live non disponibili in questo momento): il calcolo resta indicativo.",
        xauNote: "Oro: si assume un contratto da 100 once e un pip di 0,01 — verifica le specifiche del tuo broker, che potrebbero essere diverse.",
      },
    },
    en: {
      title: "Forex lot size calculator (position size)",
      description: "Work out how many lots to open from account balance, risk percentage and stop loss. Free, with the formula and a worked example.",
      intro: [
        "A lot size calculator tells you how many lots to open so that you don't lose more than a fixed percentage of your account if price reaches your stop loss. It is the most important risk management tool: position size, not prediction, decides how much you can lose.",
      ],
      sections: [
        { h: "The formula", p: ["Lots = (balance × risk %) ÷ (stop loss in pips × value of 1 pip per lot). Round the result down to the step allowed by your broker (usually 0.01)."] },
        { h: "Example", p: ["A 5,000 account, 1% risk (50), a 25-pip stop on EUR/USD (1 pip = 10 per standard lot): 50 ÷ (25 × 10) = 0.20 lots, i.e. 2 mini lots."] },
        { h: "Pip value", p: ["Pick the instrument (including yen pairs and gold) and the calculator uses the site's live quotes to work out the value of 1 pip in dollars by itself: you don't need to enter it. For pairs with the US dollar as the quote currency (EUR/USD, GBP/USD, AUD/USD, NZD/USD) it's always about 10 dollars per lot; for the others it depends on the current exchange rate."] },
        { h: "Mistakes to avoid", ul: ["Deciding entry by feel and only then sizing, instead of sizing from the stop", "Treating maximum leverage as a target: leverage doesn't change the risk your stop defines", "Ignoring spread and slippage, which widen the real loss at the stop"] },
      ],
      faq: [
        { q: "How much should I risk per trade?", a: "Many professional traders risk between 0.25% and 2% of the account per trade. The less you risk, the longer you survive a losing streak. There is no single right percentage for everyone." },
        { q: "What is a standard lot?", a: "A standard lot is 100,000 units of the base currency. A mini lot is 0.1 lots (10,000 units) and a micro lot is 0.01 lots (1,000 units)." },
        { q: "Does it work for gold too?", a: "Yes: pick XAUUSD from the menu. It assumes a 100-ounce contract with a 0.01 pip (the most common convention among brokers); check your broker's specifications, as some use a different one." },
      ],
      labels: {
        ...COMMON.en,
        balance: "Account balance",
        risk: "Risk per trade (%)",
        instrument: "Instrument (USD account)",
        stop: "Stop loss (pips)",
        target: "Take profit (pips, optional)",
        lots: "Suggested size",
        lotsUnit: "lots",
        units: "Units",
        riskAmount: "Amount at risk",
        pipValueAuto: "Value of 1 pip per lot (calculated automatically)",
        potentialGain: "Potential gain at take profit",
        ratio: "Risk/reward ratio",
        liveNote: "Live exchange rates from the site.",
        fallbackNote: "Backup exchange rates (live data unavailable right now): the result is indicative only.",
        xauNote: "Gold: assumes a 100-ounce contract and a 0.01 pip — check your broker's specifications, which may differ.",
      },
    },
  },

  "pip-value": {
    it: {
      title: "Calcolatore del valore del pip",
      description: "Calcola quanto vale un pip per la tua size e la valuta del tuo conto. Gratuito, con formula, esempi e domande frequenti.",
      intro: ["Il valore del pip è quanto guadagni o perdi in denaro quando il prezzo si muove di un pip. Dipende dalla dimensione della posizione, dalla coppia e dalla valuta del tuo conto."],
      sections: [
        { h: "La formula", p: ["Valore del pip (in valuta quotata) = dimensione del pip × unità della posizione. Poi si converte nella valuta del conto moltiplicando per il cambio tra valuta quotata e valuta del conto. Se la valuta quotata coincide con quella del conto, il cambio è 1."] },
        { h: "Esempio", p: ["1 lotto standard (100.000 unità) su EUR/USD con conto in dollari: 0,0001 × 100.000 = 10 USD per pip. Su USD/JPY il pip è 0,01: 0,01 × 100.000 = 1.000 yen, che a un cambio di 0,0067 dollari per yen sono circa 6,7 USD."] },
        { h: "Cos'è un pip", p: ["Il pip è l'unità minima standard di movimento: la quarta cifra decimale per quasi tutte le coppie (0,0001) e la seconda per le coppie con lo yen (0,01). Molti broker mostrano anche il pipette, un decimo di pip."] },
      ],
      faq: [
        { q: "Quanto vale un pip su EUR/USD?", a: "Con un conto in dollari vale 10 USD per lotto standard, 1 USD per mini lotto (0,1) e 0,10 USD per micro lotto (0,01)." },
        { q: "Perché il valore del pip cambia?", a: "Perché per molte coppie la valuta quotata non è quella del conto, quindi il valore in denaro si converte al cambio del momento." },
        { q: "Serve conoscere il valore del pip?", a: "Sì: senza di esso non puoi calcolare la size corretta per rischiare una percentuale precisa del conto." },
      ],
      labels: {
        ...COMMON.it,
        lots: "Dimensione (lotti)",
        pipSize: "Dimensione del pip",
        rate: "Cambio: quante unità della valuta del conto valgono 1 unità della valuta quotata (1 se coincidono)",
        inQuote: "Valore del pip nella valuta quotata",
        inAccount: "Valore del pip nella valuta del conto",
        perLot: "Per 1 lotto standard (valuta del conto)",
      },
    },
    en: {
      title: "Pip value calculator",
      description: "Calculate how much one pip is worth for your position size and account currency. Free, with formula, examples and FAQ.",
      intro: ["Pip value is how much money you win or lose when price moves one pip. It depends on your position size, the pair and your account currency."],
      sections: [
        { h: "The formula", p: ["Pip value (in quote currency) = pip size × position units. Then convert to your account currency by multiplying by the exchange rate between the quote currency and the account currency. If the quote currency is your account currency, the rate is 1."] },
        { h: "Example", p: ["1 standard lot (100,000 units) on EUR/USD with a USD account: 0.0001 × 100,000 = 10 USD per pip. On USD/JPY the pip is 0.01: 0.01 × 100,000 = 1,000 yen, which at 0.0067 dollars per yen is about 6.7 USD."] },
        { h: "What a pip is", p: ["A pip is the standard minimum unit of movement: the fourth decimal for almost all pairs (0.0001) and the second for yen pairs (0.01). Many brokers also show the pipette, a tenth of a pip."] },
      ],
      faq: [
        { q: "How much is a pip worth on EUR/USD?", a: "With a USD account it is 10 USD per standard lot, 1 USD per mini lot (0.1) and 0.10 USD per micro lot (0.01)." },
        { q: "Why does pip value change?", a: "For many pairs the quote currency isn't your account currency, so the money value is converted at the current exchange rate." },
        { q: "Do I need to know pip value?", a: "Yes: without it you can't compute the right size to risk a precise percentage of your account." },
      ],
      labels: {
        ...COMMON.en,
        lots: "Size (lots)",
        pipSize: "Pip size",
        rate: "Rate: how many units of your account currency equal 1 unit of the quote currency (1 if they are the same)",
        inQuote: "Pip value in quote currency",
        inAccount: "Pip value in account currency",
        perLot: "Per 1 standard lot (account currency)",
      },
    },
  },

  margin: {
    it: {
      title: "Calcolatore del margine forex",
      description: "Calcola il margine necessario per aprire una posizione in base a lotti, leva e cambio. Gratuito, con formula ed esempi.",
      intro: ["Il margine è la somma che il broker blocca sul tuo conto per mantenere aperta una posizione a leva. Non è un costo: torna disponibile alla chiusura. Ma se il margine libero scende troppo, rischi il margin call."],
      sections: [
        { h: "La formula", p: ["Margine = (lotti × dimensione del contratto × cambio della valuta base nella valuta del conto) ÷ leva. La dimensione del contratto standard è 100.000 unità."] },
        { h: "Esempio", p: ["1 lotto su EUR/USD con conto in dollari, cambio 1,10 e leva 1:30: (1 × 100.000 × 1,10) ÷ 30 = circa 3.667 USD di margine."] },
        { h: "Margine e rischio", p: ["Una leva alta riduce il margine richiesto ma non riduce la perdita possibile: quella dipende dalla dimensione della posizione e dallo stop. Usare tutta la leva disponibile è una delle cause più comuni di perdita del conto."] },
        { h: "Livello di margine e margin call", p: ["Il livello di margine è equity ÷ margine usato × 100. Ogni broker fissa una soglia (per esempio 100% per il margin call e 50% per lo stop out): sotto quella soglia le posizioni possono essere chiuse in automatico."] },
      ],
      faq: [
        { q: "Cos'è il margine libero?", a: "È l'equity del conto meno il margine già impegnato: indica quanto puoi ancora usare per nuove posizioni e per assorbire le perdite." },
        { q: "Quale leva scegliere?", a: "Per i clienti al dettaglio in Europa la leva massima sul forex maggiore è 1:30. Una leva più bassa non limita i guadagni se dimensioni la posizione dallo stop, ma riduce i rischi di sovraesposizione." },
        { q: "Il margine è una commissione?", a: "No. È una garanzia bloccata finché la posizione è aperta." },
      ],
      labels: {
        ...COMMON.it,
        lots: "Dimensione (lotti)",
        contract: "Dimensione del contratto (unità per lotto)",
        rate: "Valore in valuta del conto di 1 unità della valuta base (es. EUR/USD con conto USD: circa il prezzo)",
        leverage: "Leva (il numero dopo 1:, es. 30)",
        margin: "Margine richiesto",
        notional: "Valore nominale della posizione",
        marginPct: "Percentuale di margine",
      },
    },
    en: {
      title: "Forex margin calculator",
      description: "Calculate the margin required to open a position from lots, leverage and exchange rate. Free, with formula and examples.",
      intro: ["Margin is the amount your broker sets aside in your account to keep a leveraged position open. It isn't a cost: it becomes available again when you close. But if free margin drops too far, you risk a margin call."],
      sections: [
        { h: "The formula", p: ["Margin = (lots × contract size × base-currency rate in account currency) ÷ leverage. The standard contract size is 100,000 units."] },
        { h: "Example", p: ["1 lot on EUR/USD with a USD account, rate 1.10 and leverage 1:30: (1 × 100,000 × 1.10) ÷ 30 = about 3,667 USD of margin."] },
        { h: "Margin and risk", p: ["High leverage lowers the margin required but not the possible loss: that depends on position size and stop. Using all available leverage is one of the most common causes of blown accounts."] },
        { h: "Margin level and margin call", p: ["Margin level is equity ÷ used margin × 100. Each broker sets a threshold (for example 100% for a margin call and 50% for stop out): below it, positions may be closed automatically."] },
      ],
      faq: [
        { q: "What is free margin?", a: "It is account equity minus the margin already committed: it shows how much you can still use for new positions and to absorb losses." },
        { q: "Which leverage should I choose?", a: "For retail clients in Europe and the UK the maximum leverage on major forex pairs is 1:30. Lower leverage doesn't cap your gains if you size from your stop, but it reduces the risk of overexposure." },
        { q: "Is margin a fee?", a: "No. It is a deposit held while the position is open." },
      ],
      labels: {
        ...COMMON.en,
        lots: "Size (lots)",
        contract: "Contract size (units per lot)",
        rate: "Value in account currency of 1 unit of the base currency (e.g. EUR/USD with a USD account: about the price)",
        leverage: "Leverage (the number after 1:, e.g. 30)",
        margin: "Required margin",
        notional: "Notional position value",
        marginPct: "Margin percentage",
      },
    },
  },

  "risk-reward": {
    it: {
      title: "Calcolatore rischio/rendimento (risk reward)",
      description: "Calcola il rapporto rischio/rendimento, la percentuale di vincite necessaria per andare in pareggio e l'aspettativa di un trade. Gratuito.",
      intro: ["Il rapporto rischio/rendimento (R:R) confronta quanto puoi perdere con quanto puoi guadagnare in un'operazione. Insieme alla percentuale di vincite determina se un sistema guadagna nel tempo."],
      sections: [
        { h: "La formula", p: ["R:R = distanza dal target ÷ distanza dallo stop. Se rischi 30 pip per guadagnarne 90, il rapporto è 1:3."] },
        { h: "Win rate di pareggio", p: ["Percentuale di vincite minima per non perdere = 1 ÷ (1 + R:R). Con R:R 1:2 serve il 33,3%; con 1:1 il 50%; con 1:3 il 25%. Costi come spread e commissioni alzano un po' questa soglia."] },
        { h: "Aspettativa", p: ["Aspettativa (in R) = percentuale di vincite × R:R − percentuale di perdite × 1. Se è positiva, in media ogni operazione guadagna quel numero di R. Esempio: 40% di vincite con R:R 1:2,5 dà 0,4 × 2,5 − 0,6 = +0,4 R."] },
        { h: "Un rapporto alto è sempre meglio?", p: ["No. Target molto lontani vengono raggiunti più di rado. Conta la combinazione tra rapporto e percentuale di vincite, misurata su dati reali o su un backtest con costi."] },
      ],
      faq: [
        { q: "Qual è un buon rapporto rischio/rendimento?", a: "Molti trader cercano almeno 1:1,5 o 1:2, ma dipende dalla percentuale di vincite del sistema. Un sistema con il 65% di vincite può andare bene anche con 1:0,7." },
        { q: "Come si calcola in R?", a: "Si misura ogni risultato in multipli del rischio iniziale: uno stop preso è -1 R, un target a 2 volte lo stop è +2 R." },
        { q: "Cosa significa aspettativa positiva?", a: "Che, con i dati usati, il sistema guadagna in media. Non garantisce risultati futuri e richiede molte operazioni per essere affidabile." },
      ],
      labels: {
        ...COMMON.it,
        entry: "Prezzo di ingresso",
        stop: "Stop loss",
        target: "Take profit",
        pipSize: "Dimensione del pip",
        winRate: "Percentuale di vincite stimata (%)",
        direction: "Direzione",
        long: "Acquisto (long)",
        short: "Vendita (short)",
        riskPips: "Rischio (pip)",
        rewardPips: "Rendimento (pip)",
        ratio: "Rapporto rischio/rendimento",
        breakeven: "Percentuale di vincite di pareggio",
        expectancy: "Aspettativa per operazione",
      },
    },
    en: {
      title: "Risk/reward ratio calculator",
      description: "Calculate risk/reward ratio, the breakeven win rate and a trade's expectancy. Free forex risk reward calculator.",
      intro: ["The risk/reward ratio (R:R) compares how much you can lose with how much you can win on a trade. Together with your win rate it determines whether a system makes money over time."],
      sections: [
        { h: "The formula", p: ["R:R = distance to target ÷ distance to stop. If you risk 30 pips to make 90, the ratio is 1:3."] },
        { h: "Breakeven win rate", p: ["Minimum win rate to not lose = 1 ÷ (1 + R:R). With R:R 1:2 you need 33.3%; with 1:1 50%; with 1:3 25%. Costs such as spread and commissions raise this threshold a little."] },
        { h: "Expectancy", p: ["Expectancy (in R) = win rate × R:R − loss rate × 1. If positive, each trade earns that many R on average. Example: 40% wins with R:R 1:2.5 gives 0.4 × 2.5 − 0.6 = +0.4 R."] },
        { h: "Is a higher ratio always better?", p: ["No. Very distant targets are hit less often. What matters is the combination of ratio and win rate, measured on real data or a backtest that includes costs."] },
      ],
      faq: [
        { q: "What is a good risk/reward ratio?", a: "Many traders look for at least 1:1.5 or 1:2, but it depends on the system's win rate. A system that wins 65% of the time can work even at 1:0.7." },
        { q: "How do I measure in R?", a: "Measure each result in multiples of the initial risk: a stopped trade is -1 R, a target at twice the stop is +2 R." },
        { q: "What does positive expectancy mean?", a: "That, on the data used, the system earns on average. It doesn't guarantee future results and needs many trades to be reliable." },
      ],
      labels: {
        ...COMMON.en,
        entry: "Entry price",
        stop: "Stop loss",
        target: "Take profit",
        pipSize: "Pip size",
        winRate: "Estimated win rate (%)",
        direction: "Direction",
        long: "Buy (long)",
        short: "Sell (short)",
        riskPips: "Risk (pips)",
        rewardPips: "Reward (pips)",
        ratio: "Risk/reward ratio",
        breakeven: "Breakeven win rate",
        expectancy: "Expectancy per trade",
      },
    },
  },

  compound: {
    it: {
      title: "Calcolatore di interesse composto per il trading",
      description: "Simula la crescita di un conto con rendimento mensile composto e versamenti periodici. Gratuito, con avvertenze realistiche.",
      intro: ["L'interesse composto è l'effetto per cui i guadagni generano a loro volta guadagni. Nel trading si usa per simulare la crescita di un conto, ma i numeri vanno letti con cautela: i rendimenti reali non sono costanti."],
      sections: [
        { h: "La formula", p: ["Capitale finale = capitale iniziale × (1 + rendimento mensile) ^ mesi. Con versamenti mensili si aggiunge ogni mese la somma versata dopo aver applicato il rendimento."] },
        { h: "Perché le simulazioni illudono", ul: ["Assumono un rendimento costante, mentre nella realtà si alternano mesi positivi e negativi", "Ignorano il drawdown: un -20% richiede +25% per recuperare", "Con rendimenti alti come 10% al mese il capitale simulato esplode in modo irrealistico: pochi trader lo mantengono a lungo", "Non includono costi, tasse e slippage"] },
        { h: "Come usarlo bene", p: ["Usa rendimenti prudenti (per esempio 1-3% al mese) e confrontali con il tuo diario di trading. L'obiettivo non è promettere un risultato, ma capire quanto conta la costanza rispetto a un solo mese fortunato."] },
      ],
      faq: [
        { q: "Quale rendimento mensile è realistico?", a: "Non esiste un valore garantito. I fondi professionali puntano a rendimenti annui a una o due cifre. Promesse di rendimenti mensili molto alti sono un segnale d'allarme." },
        { q: "Il calcolatore tiene conto del rischio?", a: "No: mostra solo la matematica del rendimento costante. Per il rischio usa il calcolatore di drawdown e la gestione della size." },
        { q: "Cosa succede se il mese è negativo?", a: "Inserisci un rendimento negativo per simulare una serie di perdite e vedere l'effetto sul conto." },
      ],
      labels: {
        ...COMMON.it,
        start: "Capitale iniziale",
        ret: "Rendimento mensile (%)",
        months: "Durata (mesi)",
        deposit: "Versamento mensile",
        final: "Capitale finale",
        deposited: "Totale versato",
        gain: "Guadagno stimato",
        month: "Mese",
        balance: "Capitale",
        warning: "Simulazione teorica con rendimento costante: non è una previsione né una promessa di risultato.",
      },
    },
    en: {
      title: "Compound interest calculator for trading",
      description: "Simulate account growth with compounded monthly returns and regular deposits. Free, with realistic warnings.",
      intro: ["Compound interest is the effect by which gains generate further gains. In trading it is used to simulate account growth, but the numbers must be read with caution: real returns are not constant."],
      sections: [
        { h: "The formula", p: ["Final balance = starting balance × (1 + monthly return) ^ months. With monthly deposits, the amount deposited is added each month after applying the return."] },
        { h: "Why simulations mislead", ul: ["They assume a constant return, whereas reality alternates positive and negative months", "They ignore drawdown: a -20% needs +25% to recover", "With high returns such as 10% a month the simulated balance explodes unrealistically: few traders sustain it", "They exclude costs, taxes and slippage"] },
        { h: "How to use it well", p: ["Use prudent returns (for example 1-3% a month) and compare them with your trading journal. The goal isn't to promise a result but to understand how much consistency matters compared with one lucky month."] },
      ],
      faq: [
        { q: "What monthly return is realistic?", a: "There is no guaranteed value. Professional funds usually target single- or low double-digit annual returns. Promises of very high monthly returns are a red flag." },
        { q: "Does the calculator account for risk?", a: "No: it only shows the maths of a constant return. For risk use the drawdown calculator and position sizing." },
        { q: "What if a month is negative?", a: "Enter a negative return to simulate a losing streak and see the effect on the account." },
      ],
      labels: {
        ...COMMON.en,
        start: "Starting balance",
        ret: "Monthly return (%)",
        months: "Duration (months)",
        deposit: "Monthly deposit",
        final: "Final balance",
        deposited: "Total deposited",
        gain: "Estimated gain",
        month: "Month",
        balance: "Balance",
        warning: "Theoretical simulation with a constant return: not a forecast or a promise of results.",
      },
    },
  },

  drawdown: {
    it: {
      title: "Calcolatore di drawdown e recupero",
      description: "Scopri quanto devi guadagnare per recuperare una perdita percentuale del conto. Tabella dei recuperi e spiegazione.",
      intro: ["Il drawdown è il calo del conto dal suo massimo. Recuperare non è simmetrico: dopo una perdita del 50% serve un +100%, non un +50%. Per questo la gestione del rischio protegge il capitale prima ancora di cercare rendimento."],
      sections: [
        { h: "La formula", p: ["Guadagno necessario = 1 ÷ (1 − perdita) − 1. Con una perdita del 20% serve 1 ÷ 0,8 − 1 = +25%."] },
        { h: "Perché è asimmetrico", p: ["Dopo una perdita, la percentuale si applica a un capitale più piccolo. Per questo più il drawdown è profondo, più il recupero richiede tempo e rendimenti sempre più alti."] },
        { h: "Come limitare il drawdown", ul: ["Rischiare una piccola percentuale per operazione (0,5-1%)", "Fissare un limite di perdita giornaliero e settimanale", "Ridurre la size dopo una serie di perdite", "Non compensare una perdita aumentando il rischio (revenge trading)"] },
      ],
      faq: [
        { q: "Cos'è il drawdown massimo?", a: "È la perdita più grande dal picco al minimo successivo del capitale in un periodo. Nei backtest è una delle misure di rischio più importanti." },
        { q: "Quanto drawdown è accettabile?", a: "Dipende dalla tua tolleranza: molti trader cercano di restare sotto il 10-20%. Definiscilo prima di operare." },
        { q: "Perché -50% richiede +100%?", a: "Da 10.000 a 5.000 (-50%): per tornare a 10.000 devi raddoppiare, cioè +100%." },
      ],
      labels: {
        ...COMMON.it,
        loss: "Perdita del conto (%)",
        needed: "Guadagno necessario per recuperare",
        tableLoss: "Perdita",
        tableGain: "Guadagno per recuperare",
      },
    },
    en: {
      title: "Drawdown and recovery calculator",
      description: "Find out how much you must gain to recover a percentage loss on your account. Recovery table and explanation.",
      intro: ["Drawdown is the drop of the account from its peak. Recovery isn't symmetrical: after a 50% loss you need +100%, not +50%. That is why risk management protects capital before chasing returns."],
      sections: [
        { h: "The formula", p: ["Required gain = 1 ÷ (1 − loss) − 1. With a 20% loss you need 1 ÷ 0.8 − 1 = +25%."] },
        { h: "Why it is asymmetric", p: ["After a loss, the percentage applies to a smaller balance. So the deeper the drawdown, the more time and the higher the returns recovery needs."] },
        { h: "How to limit drawdown", ul: ["Risk a small percentage per trade (0.5-1%)", "Set daily and weekly loss limits", "Reduce size after a losing streak", "Don't try to make up a loss by raising risk (revenge trading)"] },
      ],
      faq: [
        { q: "What is maximum drawdown?", a: "It is the largest peak-to-trough loss of capital over a period. In backtests it is one of the most important risk measures." },
        { q: "How much drawdown is acceptable?", a: "It depends on your tolerance: many traders try to stay under 10-20%. Define it before you trade." },
        { q: "Why does -50% need +100%?", a: "From 10,000 to 5,000 (-50%): to get back to 10,000 you must double, i.e. +100%." },
      ],
      labels: {
        ...COMMON.en,
        loss: "Account loss (%)",
        needed: "Gain needed to recover",
        tableLoss: "Loss",
        tableGain: "Gain to recover",
      },
    },
  },
};

export const TOOL_RELATED: Record<ToolKey, ToolKey[]> = {
  "position-size": ["pip-value", "risk-reward", "margin"],
  "pip-value": ["position-size", "margin", "risk-reward"],
  margin: ["position-size", "pip-value", "drawdown"],
  "risk-reward": ["position-size", "drawdown", "compound"],
  compound: ["drawdown", "risk-reward", "position-size"],
  drawdown: ["position-size", "compound", "risk-reward"],
};
