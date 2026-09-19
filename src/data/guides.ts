import type { Locale } from "@/i18n/config";
import type { GuideKey } from "./guideSlugs";

export type Block = { h: string; p?: string[]; ul?: string[] };

export interface Guide {
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  blocks: Record<Locale, Block[]>;
  related: GuideKey[];
  calculator?: boolean;
}

export const GUIDES_UPDATED = "2026-09-19";

export const GUIDES: Record<Exclude<GuideKey, "glossary">, Guide> = {
  "what-is-forex": {
    title: {
      it: "Cos'è il forex e come funziona: guida per principianti",
      en: "What is forex and how does it work: a beginner's guide",
    },
    description: {
      it: "Il forex è il mercato delle valute. Scopri come funziona, chi lo usa, come si legge una coppia come EUR/USD e quali rischi comporta.",
      en: "Forex is the currency market. Learn how it works, who trades it, how to read a pair like EUR/USD and what the risks are.",
    },
    related: ["pips-lots-leverage", "economic-calendar", "sessions"],
    blocks: {
      it: [
        { h: "Il mercato delle valute", p: [
          "Il forex (foreign exchange) è il mercato in cui si scambiano le valute. Secondo le rilevazioni della Banca dei Regolamenti Internazionali è il più grande mercato finanziario del mondo, con volumi giornalieri che superano i 7.000 miliardi di dollari.",
          "Non esiste una borsa centrale: gli scambi avvengono direttamente tra banche, intermediari e operatori, in modalità elettronica, 24 ore su 24 dal lunedì al venerdì."] },
        { h: "Come si legge una coppia di valute", p: [
          "Le valute si scambiano sempre in coppia. In EUR/USD = 1,1000 la prima valuta (EUR) è la valuta base e la seconda (USD) è la valuta di quotazione: significa che 1 euro costa 1,10 dollari.",
          "Comprare EUR/USD significa puntare sul rafforzamento dell'euro rispetto al dollaro; venderlo significa puntare sul contrario."] },
        { h: "Le coppie principali", p: ["Le cosiddette major sono le coppie che includono il dollaro statunitense e sono le più liquide:"],
          ul: ["EUR/USD (euro / dollaro)", "GBP/USD (sterlina / dollaro)", "USD/JPY (dollaro / yen)", "USD/CHF (dollaro / franco svizzero)", "USD/CAD (dollaro / dollaro canadese)", "AUD/USD e NZD/USD (dollaro australiano e neozelandese)"] },
        { h: "Chi partecipa al mercato", p: ["Banche commerciali e d'investimento, banche centrali, fondi, aziende che pagano o incassano in valuta estera e trader individuali. Il trader retail rappresenta una piccola parte dei volumi."] },
        { h: "Cosa muove i prezzi", ul: [
          "Le decisioni sui tassi di interesse delle banche centrali e le loro dichiarazioni",
          "I dati macroeconomici: inflazione, occupazione, crescita del PIL",
          "Eventi geopolitici e variazioni del sentiment di rischio",
          "Flussi di capitale e domanda di valute rifugio"],
          p: ["Molti di questi eventi sono programmati e si possono seguire nel calendario economico."] },
        { h: "I rischi da conoscere", p: [
          "Il trading su forex e CFD è a leva: amplifica i guadagni ma anche le perdite, che possono superare quanto ci si aspettava. I broker europei sono obbligati a pubblicare la percentuale di clienti retail che perde denaro, che di solito supera il 70%.",
          "Prima di rischiare denaro reale è ragionevole iniziare con un conto demo, imparare la gestione del rischio e tenere un diario delle operazioni."] },
      ],
      en: [
        { h: "The currency market", p: [
          "Forex (foreign exchange) is the market where currencies are traded. According to the Bank for International Settlements it is the largest financial market in the world, with daily turnover above 7 trillion US dollars.",
          "There is no central exchange: trading happens directly between banks, dealers and other participants, electronically, 24 hours a day from Monday to Friday."] },
        { h: "How to read a currency pair", p: [
          "Currencies are always traded in pairs. In EUR/USD = 1.1000 the first currency (EUR) is the base and the second (USD) is the quote currency: 1 euro costs 1.10 US dollars.",
          "Buying EUR/USD means betting that the euro will strengthen against the dollar; selling means betting on the opposite."] },
        { h: "The major pairs", p: ["The majors are the pairs that include the US dollar, and they are the most liquid:"],
          ul: ["EUR/USD (euro / US dollar)", "GBP/USD (pound / US dollar)", "USD/JPY (US dollar / yen)", "USD/CHF (US dollar / Swiss franc)", "USD/CAD (US dollar / Canadian dollar)", "AUD/USD and NZD/USD (Australian and New Zealand dollars)"] },
        { h: "Who trades the market", p: ["Commercial and investment banks, central banks, funds, companies paying or receiving foreign currency, and individual traders. Retail traders make up a small share of total volume."] },
        { h: "What moves prices", ul: [
          "Central bank interest rate decisions and their statements",
          "Macroeconomic data: inflation, employment, GDP growth",
          "Geopolitical events and shifts in risk sentiment",
          "Capital flows and demand for safe-haven currencies"],
          p: ["Many of these events are scheduled and can be followed in the economic calendar."] },
        { h: "The risks you need to know", p: [
          "Trading forex and CFDs is leveraged: it magnifies gains but also losses, which can exceed what you expected. European brokers must publish the percentage of retail clients who lose money, which usually exceeds 70%.",
          "Before risking real money it makes sense to start with a demo account, learn risk management and keep a trading journal."] },
      ],
    },
  },

  "pips-lots-leverage": {
    title: { it: "Pip, lotti e leva nel forex: cosa sono e come si calcolano", en: "Pips, lots and leverage in forex: what they are and how to calculate them" },
    description: {
      it: "Le basi di ogni operazione forex: cos'è un pip, come funzionano i lotti standard, mini e micro e cosa comporta la leva finanziaria.",
      en: "The basics of every forex trade: what a pip is, how standard, mini and micro lots work and what financial leverage really means.",
    },
    related: ["position-size", "what-is-forex", "glossary"],
    blocks: {
      it: [
        { h: "Cos'è un pip", p: [
          "Il pip è l'unità di misura standard della variazione di prezzo. Sulla maggior parte delle coppie vale 0,0001 (la quarta cifra decimale); sulle coppie con lo yen vale 0,01.",
          "Esempio: se EUR/USD passa da 1,1000 a 1,1025, si è mosso di 25 pip."] },
        { h: "I lotti", p: ["La dimensione della posizione si misura in lotti:"],
          ul: ["Lotto standard: 100.000 unità della valuta base", "Mini lotto: 10.000 unità (0,1 lotti)", "Micro lotto: 1.000 unità (0,01 lotti)"] },
        { h: "Quanto vale un pip", p: [
          "Su EUR/USD, con un lotto standard, 1 pip vale circa 10 dollari. Con un micro lotto vale circa 0,10 dollari. Il valore esatto dipende dalla coppia e dalla valuta del conto: la piattaforma lo calcola automaticamente.",
          "Esempio: 20 pip su un micro lotto di EUR/USD valgono circa 2 dollari; su un lotto standard, circa 200 dollari."] },
        { h: "La leva finanziaria", p: [
          "La leva permette di controllare una posizione più grande del capitale versato come margine. Con leva 30:1, 1.000 euro di margine controllano una posizione da 30.000 euro. Per i clienti retail nell'Unione Europea il limite sulle principali coppie di valute è 30:1.",
          "La leva non cambia il rischio in sé: lo determinano dimensione della posizione e stop loss. Ma leve alte rendono facile aprire per errore posizioni troppo grandi, ed è così che si perdono i conti."] },
        { h: "Come procedere", p: ["Parti da micro lotti, decidi quanto sei disposto a perdere per operazione e calcola la dimensione della posizione di conseguenza. Trovi il metodo nella guida al calcolo della size."] },
      ],
      en: [
        { h: "What is a pip", p: [
          "A pip is the standard unit for measuring price changes. On most pairs it is 0.0001 (the fourth decimal place); on pairs involving the Japanese yen it is 0.01.",
          "Example: if EUR/USD moves from 1.1000 to 1.1025, it has moved 25 pips."] },
        { h: "Lots", p: ["Position size is measured in lots:"],
          ul: ["Standard lot: 100,000 units of the base currency", "Mini lot: 10,000 units (0.1 lots)", "Micro lot: 1,000 units (0.01 lots)"] },
        { h: "How much is a pip worth", p: [
          "On EUR/USD, with a standard lot, 1 pip is worth about 10 US dollars. With a micro lot it is about 0.10 dollars. The exact value depends on the pair and your account currency: the platform calculates it automatically.",
          "Example: 20 pips on a EUR/USD micro lot are worth about 2 dollars; on a standard lot, about 200 dollars."] },
        { h: "Financial leverage", p: [
          "Leverage lets you control a position larger than the capital you put up as margin. With 30:1 leverage, 1,000 euros of margin control a 30,000 euro position. For retail clients in the European Union the cap on major currency pairs is 30:1.",
          "Leverage does not change the risk in itself: position size and stop loss determine it. But high leverage makes it easy to open an oversized position by mistake, and that is how accounts get wiped out."] },
        { h: "How to proceed", p: ["Start with micro lots, decide how much you are willing to lose per trade and calculate position size accordingly. You will find the method in our position size guide."] },
      ],
    },
  },

  "economic-calendar": {
    title: { it: "Come leggere il calendario economico forex", en: "How to read the forex economic calendar" },
    description: {
      it: "Impatto, valore attuale, previsto e precedente: come leggere il calendario economico e usarlo per non farsi sorprendere dagli annunci.",
      en: "Impact, actual, forecast and previous values: how to read the economic calendar and use it so news releases don't catch you off guard.",
    },
    related: ["nfp", "sessions", "what-is-forex"],
    blocks: {
      it: [
        { h: "A cosa serve", p: ["Il calendario economico elenca gli eventi programmati che possono muovere i mercati: dati su inflazione e occupazione, decisioni delle banche centrali, discorsi dei loro membri. Serve a sapere quando la volatilità può aumentare e a non aprire posizioni senza accorgersene poco prima di un annuncio importante."] },
        { h: "Le colonne principali", ul: [
          "Ora: quando viene pubblicato l'evento. Controlla sempre il fuso orario mostrato",
          "Valuta: la valuta su cui l'evento ha maggiore effetto",
          "Impatto: alto, medio o basso, cioè quanto ci si aspetta che muova il prezzo",
          "Evento: il nome del dato o dell'appuntamento",
          "Attuale (actual): il valore appena pubblicato, disponibile dopo il rilascio",
          "Previsto (forecast): la stima media degli analisti",
          "Precedente (previous): il valore dell'ultima pubblicazione, a volte già rivisto"] },
        { h: "Cosa conta davvero", p: [
          "Il mercato reagisce soprattutto alla differenza tra dato attuale e dato previsto, non al valore assoluto. Un dato positivo ma inferiore alle attese può far scendere una valuta.",
          "Contano anche le revisioni dei dati precedenti, il tono dei comunicati delle banche centrali e la reazione del prezzo nei primi minuti, spesso caotica."] },
        { h: "Come usarlo nella pratica", ul: [
          "Filtra per le valute delle coppie che operi",
          "Segna gli eventi ad alto impatto della giornata prima di aprire il grafico",
          "Decidi in anticipo se restare fuori dal mercato, ridurre la size o operare dopo l'annuncio",
          "Ricorda che spread e slippage aumentano nei secondi attorno alla pubblicazione"] },
        { h: "Dove trovarlo", p: ["Il calendario economico di GoForexHub è aggiornato in tempo reale e mostra gli eventi di ogni giorno con impatto, valore attuale, previsto e precedente."] },
      ],
      en: [
        { h: "What it is for", p: ["The economic calendar lists scheduled events that can move markets: inflation and employment data, central bank decisions and speeches by their members. It tells you when volatility may rise so you don't open positions just before a major announcement without realising."] },
        { h: "The main columns", ul: [
          "Time: when the event is released. Always check the time zone shown",
          "Currency: the currency most affected by the event",
          "Impact: high, medium or low, meaning how much price is expected to move",
          "Event: the name of the data release or appointment",
          "Actual: the value just published, available after the release",
          "Forecast: the average analyst estimate",
          "Previous: the value from the last release, sometimes already revised"] },
        { h: "What really matters", p: [
          "The market reacts mainly to the difference between the actual and forecast figures, not to the absolute value. A positive number that is below expectations can weaken a currency.",
          "Revisions to previous data, the tone of central bank statements and the price reaction in the first minutes, often chaotic, also matter."] },
        { h: "How to use it in practice", ul: [
          "Filter for the currencies of the pairs you trade",
          "Mark the day's high-impact events before opening your chart",
          "Decide in advance whether to stay out, reduce size or trade after the release",
          "Remember that spreads and slippage widen in the seconds around the release"] },
        { h: "Where to find it", p: ["The GoForexHub economic calendar is updated in real time and shows each day's events with impact, actual, forecast and previous values."] },
      ],
    },
  },

  nfp: {
    title: { it: "NFP (Non-Farm Payrolls): cos'è e come leggerlo", en: "NFP (Non-Farm Payrolls) explained: what it is and how to read it" },
    description: {
      it: "Il Non-Farm Payrolls è il rapporto mensile sull'occupazione USA e uno degli eventi più seguiti dal forex. Cos'è, quando esce e cosa guardare oltre il dato principale.",
      en: "The Non-Farm Payrolls report is the monthly US jobs report and one of the most watched events in forex. What it is, when it's released and what to look at beyond the headline.",
    },
    related: ["economic-calendar", "sessions", "glossary"],
    blocks: {
      it: [
        { h: "Cos'è il NFP", p: ["Il Non-Farm Payrolls (NFP) è il rapporto mensile sull'occupazione negli Stati Uniti, pubblicato dal Bureau of Labor Statistics. Indica quanti posti di lavoro sono stati creati o persi nel mese, esclusi il settore agricolo e pochi altri."] },
        { h: "Quando esce", p: ["Di norma il primo venerdì del mese alle 8:30 ora di New York, cioè alle 14:30 in Italia (con l'ora legale allineata tra Europa e Stati Uniti). Controlla sempre la data nel calendario economico, perché in alcuni mesi può slittare."] },
        { h: "Perché muove il mercato", p: ["L'occupazione è uno dei due riferimenti principali della Federal Reserve insieme all'inflazione. Un mercato del lavoro molto forte o molto debole cambia le aspettative sui tassi, e quindi il dollaro, i titoli di Stato, l'oro e gli indici."] },
        { h: "Cosa guardare oltre il numero principale", ul: [
          "Le revisioni dei due mesi precedenti, a volte più importanti del dato nuovo",
          "Il tasso di disoccupazione",
          "La crescita dei salari orari, che dà indicazioni sull'inflazione",
          "Il confronto tra dato attuale e previsione degli analisti"] },
        { h: "Come si comporta il prezzo", p: ["Nei secondi successivi alla pubblicazione spread larghi, slippage e movimenti in entrambe le direzioni sono normali. Molti trader restano fuori dal mercato prima dell'evento o aspettano che la volatilità si assesti. Non c'è una regola valida sempre: l'importante è decidere il piano prima, non durante."] },
      ],
      en: [
        { h: "What is the NFP", p: ["Non-Farm Payrolls (NFP) is the monthly US employment report published by the Bureau of Labor Statistics. It shows how many jobs were created or lost in the month, excluding the farm sector and a few others."] },
        { h: "When is it released", p: ["Usually on the first Friday of the month at 8:30 a.m. New York time, which is 13:30 UK time. Always check the date in the economic calendar, because in some months it can shift."] },
        { h: "Why it moves the market", p: ["Employment is one of the Federal Reserve's two main reference points, together with inflation. A very strong or very weak labour market changes rate expectations and therefore the dollar, government bonds, gold and equity indices."] },
        { h: "What to look at beyond the headline number", ul: [
          "Revisions to the previous two months, sometimes more important than the new figure",
          "The unemployment rate",
          "Average hourly earnings growth, which hints at inflation",
          "The comparison between the actual figure and analyst forecasts"] },
        { h: "How price behaves", p: ["In the seconds after the release, wide spreads, slippage and moves in both directions are normal. Many traders stay out of the market before the event or wait for volatility to settle. There is no rule that always works: what matters is to decide your plan beforehand, not during the release."] },
      ],
    },
  },

  sessions: {
    title: { it: "Sessioni di mercato forex: orari di Tokyo, Londra e New York", en: "Forex trading sessions: Tokyo, London and New York hours" },
    description: {
      it: "Il forex è aperto 24 ore su 24 ma non tutte le ore sono uguali. Orari indicativi delle sessioni asiatica, londinese e newyorkese e quando c'è più volatilità.",
      en: "Forex is open 24 hours a day but not every hour is the same. Approximate hours of the Asian, London and New York sessions and when volatility is highest.",
    },
    related: ["economic-calendar", "nfp", "what-is-forex"],
    blocks: {
      it: [
        { h: "Le tre sessioni principali", p: ["Orari indicativi in UTC. Con l'ora legale si spostano di un'ora e in Europa e Stati Uniti il cambio non avviene nello stesso giorno, quindi controlla sempre gli orari aggiornati:"],
          ul: ["Asia (Tokyo): circa 00:00-09:00", "Londra: circa 07:00-16:00", "New York: circa 13:00-22:00"] },
        { h: "Quando c'è più movimento", p: ["La sovrapposizione tra Londra e New York (circa 13:00-16:00 UTC) è di solito la fase con più volumi e volatilità: spread più bassi e movimenti più ampi sulle coppie in euro, sterlina e dollaro."] },
        { h: "La sessione asiatica", p: ["Tende a essere più tranquilla sulle coppie in euro e dollaro, ma è centrale per yen, dollaro australiano e neozelandese, perché è quando escono i dati di quei paesi."] },
        { h: "Come sfruttare le sessioni", ul: [
          "Scegli le coppie che si muovono di più nelle ore in cui sei davanti al grafico",
          "Controlla gli annunci economici della sessione nel calendario",
          "Evita di operare durante i rollover di fine giornata, quando gli spread si allargano",
          "Ricorda che il venerdì sera e la domenica sera la liquidità è più bassa"] },
      ],
      en: [
        { h: "The three main sessions", p: ["Approximate hours in UTC. They shift by one hour with daylight saving time, and Europe and the US do not change clocks on the same day, so always check updated times:"],
          ul: ["Asia (Tokyo): about 00:00-09:00", "London: about 07:00-16:00", "New York: about 13:00-22:00"] },
        { h: "When there is more movement", p: ["The overlap between London and New York (about 13:00-16:00 UTC) is usually the phase with the highest volume and volatility: tighter spreads and larger moves on euro, sterling and dollar pairs."] },
        { h: "The Asian session", p: ["It tends to be quieter on euro and dollar pairs, but it is central for the yen, Australian and New Zealand dollars, because that is when data from those countries is released."] },
        { h: "How to use the sessions", ul: [
          "Pick the pairs that move most during the hours you are at the chart",
          "Check the session's economic releases in the calendar",
          "Avoid trading during the end-of-day rollover, when spreads widen",
          "Remember that liquidity is lower late on Friday and on Sunday evening"] },
      ],
    },
  },

  "position-size": {
    calculator: true,
    title: { it: "Calcolo della size della posizione: formula e calcolatore", en: "Position size calculator: formula and worked example" },
    description: {
      it: "Come calcolare quanti lotti aprire partendo dal rischio massimo per operazione. Formula, esempio pratico e calcolatore gratuito.",
      en: "How to work out how many lots to open from your maximum risk per trade. Formula, worked example and a free calculator.",
    },
    related: ["pips-lots-leverage", "what-is-forex", "glossary"],
    blocks: {
      it: [
        { h: "Perché la size si calcola", p: ["La dimensione della posizione non si sceglie a sensazione: si ricava dal rischio che si è disposti a perdere. Così ogni operazione ha lo stesso peso sul conto, indipendentemente da quanto è largo lo stop loss."] },
        { h: "La formula", p: ["Size (in lotti) = rischio in denaro / (stop loss in pip x valore di 1 pip per lotto)"] },
        { h: "Esempio", p: [
          "Conto da 5.000 euro, rischio 1% = 50 euro. Stop loss a 25 pip su EUR/USD. Il valore di 1 pip è circa 10 per lotto standard.",
          "Size = 50 / (25 x 10) = 0,2 lotti, cioè 2 mini lotti o 20 micro lotti. Se lo stop fosse a 50 pip, la size dimezzerebbe a 0,1 lotti."] },
        { h: "Regole pratiche", ul: [
          "Molti trader usano un rischio tra lo 0,5% e il 2% del conto per operazione",
          "Lo stop va messo dove l'idea di trading è invalidata, non dove fa comodo per la size",
          "Se lo stop è largo, si riduce la size, non si stringe lo stop",
          "Il valore del pip varia con la coppia e la valuta del conto: verifica quello del tuo broker"] },
        { h: "Calcolatore", p: ["Inserisci i tuoi dati. Il risultato è indicativo e non tiene conto di spread e commissioni."] },
      ],
      en: [
        { h: "Why position size is calculated", p: ["Position size is not chosen by feel: it comes from the amount you are willing to lose. That way every trade weighs the same on your account, no matter how wide the stop loss is."] },
        { h: "The formula", p: ["Size (in lots) = money at risk / (stop loss in pips x value of 1 pip per lot)"] },
        { h: "Example", p: [
          "5,000 euro account, 1% risk = 50 euros. Stop loss at 25 pips on EUR/USD. The value of 1 pip is about 10 per standard lot.",
          "Size = 50 / (25 x 10) = 0.2 lots, that is 2 mini lots or 20 micro lots. If the stop were at 50 pips, size would halve to 0.1 lots."] },
        { h: "Practical rules", ul: [
          "Many traders risk between 0.5% and 2% of the account per trade",
          "Place the stop where the trade idea is invalidated, not where it suits your size",
          "If the stop is wide, reduce size; don't tighten the stop",
          "Pip value varies with the pair and your account currency: check your broker's figure"] },
        { h: "Calculator", p: ["Enter your numbers. The result is indicative and does not account for spread and commissions."] },
      ],
    },
  },

  "forex-factory-alternative": {
    title: { it: "Alternativa a Forex Factory: calendario economico, news e community", en: "A Forex Factory alternative: economic calendar, news and community" },
    description: {
      it: "Cerchi un'alternativa a Forex Factory? GoForexHub offre calendario economico in tempo reale, news forex, una community di trader e un assistente AI, in italiano e inglese.",
      en: "Looking for a Forex Factory alternative? GoForexHub offers a real-time economic calendar, forex news, a trader community and an AI assistant, in Italian and English.",
    },
    related: ["economic-calendar", "what-is-forex", "sessions"],
    blocks: {
      it: [
        { h: "Cosa cercano i trader", p: ["Chi segue il forex ha bisogno di poche cose ogni giorno: sapere quali dati escono e quando, leggere le notizie che muovono il mercato e confrontarsi con altri trader. GoForexHub riunisce questi strumenti in un unico sito, gratuito e pensato per funzionare bene anche da telefono."] },
        { h: "Cosa trovi su GoForexHub", ul: [
          "Calendario economico in tempo reale con impatto, valore attuale, previsto e precedente",
          "News forex aggiornate e quotazioni delle principali coppie",
          "Community per condividere analisi e trade idea, con voto sul bias (long, short, neutral)",
          "Assistente AI che spiega eventi del calendario e concetti di trading",
          "Tema chiaro e scuro, interfaccia in italiano e inglese",
          "Sala segnali gratuita su Telegram"] },
        { h: "Come iniziare", p: ["Vai al calendario economico per vedere gli eventi di oggi, leggi le news e, quando vuoi, entra nella community con un accesso senza password: basta la tua email."] },
        { h: "Nota", p: ["Forex Factory è un marchio dei rispettivi proprietari e non è affiliato a GoForexHub. Il trading comporta rischi: i contenuti di questo sito hanno scopo informativo e non sono consulenza finanziaria."] },
      ],
      en: [
        { h: "What traders look for", p: ["Anyone following forex needs a few things every day: knowing which data is coming and when, reading the news that moves the market and exchanging views with other traders. GoForexHub brings these tools together on one free site designed to work well on a phone too."] },
        { h: "What you get on GoForexHub", ul: [
          "Real-time economic calendar with impact, actual, forecast and previous values",
          "Up-to-date forex news and quotes for the main pairs",
          "A community to share analysis and trade ideas, with votes on the bias (long, short, neutral)",
          "An AI assistant that explains calendar events and trading concepts",
          "Light and dark theme, interface in Italian and English",
          "A free signal room on Telegram"] },
        { h: "How to get started", p: ["Open the economic calendar to see today's events, read the news and, whenever you like, join the community with a passwordless login: just your email."] },
        { h: "Note", p: ["Forex Factory is a trademark of its respective owners and is not affiliated with GoForexHub. Trading involves risk: the content of this site is for information only and is not financial advice."] },
      ],
    },
  },
};
