import type { Locale } from "@/i18n/config";

export interface Term {
  term: string;
  def: string;
}

export const GLOSSARY: Record<Locale, Term[]> = {
  it: [
    { term: "Pip", def: "Unità di misura standard della variazione di prezzo: 0,0001 sulla maggior parte delle coppie, 0,01 su quelle con lo yen." },
    { term: "Lotto", def: "Unità di misura della dimensione di una posizione. Un lotto standard equivale a 100.000 unità della valuta base." },
    { term: "Leva finanziaria", def: "Rapporto tra il valore della posizione e il margine richiesto. Amplifica sia i guadagni sia le perdite." },
    { term: "Margine", def: "Somma di denaro che il broker blocca sul conto per mantenere aperta una posizione a leva." },
    { term: "Margin call", def: "Avviso o chiusura automatica delle posizioni quando il capitale disponibile scende sotto il livello minimo richiesto dal broker." },
    { term: "Spread", def: "Differenza tra prezzo di acquisto (ask) e prezzo di vendita (bid). È il costo principale di molte operazioni." },
    { term: "Bid e Ask", def: "Il bid è il prezzo a cui si può vendere, l'ask quello a cui si può comprare." },
    { term: "Stop loss", def: "Ordine che chiude automaticamente una posizione in perdita a un livello prestabilito, per limitare il rischio." },
    { term: "Take profit", def: "Ordine che chiude automaticamente una posizione in profitto al raggiungimento di un obiettivo prestabilito." },
    { term: "Slippage", def: "Differenza tra il prezzo richiesto e quello a cui l'ordine viene effettivamente eseguito, frequente durante annunci e alta volatilità." },
    { term: "Drawdown", def: "Calo del capitale dal suo massimo recente, espresso di solito in percentuale." },
    { term: "Equity", def: "Valore del conto comprensivo dei profitti e delle perdite delle posizioni aperte." },
    { term: "Swap (rollover)", def: "Costo o credito applicato per mantenere una posizione aperta oltre la fine della giornata, legato alla differenza dei tassi tra le due valute." },
    { term: "Ordine a mercato", def: "Ordine eseguito subito al miglior prezzo disponibile." },
    { term: "Ordine limite", def: "Ordine di comprare o vendere solo a un prezzo pari o migliore di quello indicato." },
    { term: "Ordine stop", def: "Ordine che diventa attivo solo quando il prezzo raggiunge un livello indicato, usato per entrare su un breakout o per uscire in perdita." },
    { term: "Risk/reward", def: "Rapporto tra la perdita potenziale e il guadagno potenziale di un'operazione. Un rapporto 1:2 significa rischiare 1 per guadagnare 2." },
    { term: "Volatilità", def: "Misura dell'ampiezza dei movimenti di prezzo in un certo periodo." },
    { term: "Liquidità", def: "Facilità con cui si può comprare o vendere senza spostare il prezzo. Le coppie major sono le più liquide." },
    { term: "Valuta base e di quotazione", def: "In una coppia come EUR/USD, EUR è la valuta base e USD la valuta di quotazione: il prezzo indica quanti dollari servono per un euro." },
    { term: "Breakout", def: "Rottura di un livello di prezzo importante, come un supporto o una resistenza." },
    { term: "Pullback", def: "Ritracciamento temporaneo del prezzo contro il movimento principale, prima di riprendere la direzione precedente." },
  ],
  en: [
    { term: "Pip", def: "Standard unit for measuring price changes: 0.0001 on most pairs, 0.01 on pairs involving the yen." },
    { term: "Lot", def: "Unit for measuring position size. A standard lot equals 100,000 units of the base currency." },
    { term: "Leverage", def: "The ratio between the value of the position and the margin required. It magnifies both gains and losses." },
    { term: "Margin", def: "Money the broker sets aside in your account to keep a leveraged position open." },
    { term: "Margin call", def: "A warning, or automatic closing of positions, when available capital falls below the minimum level required by the broker." },
    { term: "Spread", def: "The difference between the buy (ask) and sell (bid) price. It is the main cost of many trades." },
    { term: "Bid and Ask", def: "The bid is the price at which you can sell; the ask is the price at which you can buy." },
    { term: "Stop loss", def: "An order that automatically closes a losing position at a preset level to limit risk." },
    { term: "Take profit", def: "An order that automatically closes a winning position when a preset target is reached." },
    { term: "Slippage", def: "The difference between the requested price and the price at which the order is actually filled, common during news and high volatility." },
    { term: "Drawdown", def: "The decline in account capital from its recent peak, usually expressed as a percentage." },
    { term: "Equity", def: "Account value including the profits and losses of open positions." },
    { term: "Swap (rollover)", def: "A cost or credit applied for holding a position past the end of the day, linked to the interest rate difference between the two currencies." },
    { term: "Market order", def: "An order executed immediately at the best available price." },
    { term: "Limit order", def: "An order to buy or sell only at a price equal to or better than the one specified." },
    { term: "Stop order", def: "An order that becomes active only when price reaches a specified level, used to enter on a breakout or to exit a losing trade." },
    { term: "Risk/reward", def: "The ratio between the potential loss and the potential gain of a trade. A 1:2 ratio means risking 1 to make 2." },
    { term: "Volatility", def: "A measure of how large price movements are over a given period." },
    { term: "Liquidity", def: "How easily you can buy or sell without moving the price. The major pairs are the most liquid." },
    { term: "Base and quote currency", def: "In a pair like EUR/USD, EUR is the base currency and USD the quote currency: the price shows how many dollars one euro costs." },
    { term: "Breakout", def: "A break through an important price level, such as support or resistance." },
    { term: "Pullback", def: "A temporary retracement against the main move before price resumes its previous direction." },
  ],
};

export const GLOSSARY_TITLE: Record<Locale, string> = {
  it: "Glossario del forex: i termini più importanti spiegati semplice",
  en: "Forex glossary: the most important terms explained simply",
};
export const GLOSSARY_DESC: Record<Locale, string> = {
  it: "Pip, lotto, leva, spread, stop loss, margin call e altri termini del trading forex spiegati in modo chiaro, con definizioni brevi.",
  en: "Pip, lot, leverage, spread, stop loss, margin call and other forex trading terms explained clearly, with short definitions.",
};
