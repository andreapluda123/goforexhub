import { Locale } from "@/i18n/config";

// Guida mostrata nella pagina dopo il pagamento di VIDYA XAU M30 v4: cosa fa l'indicatore, come si legge il grafico,
// installazione passo passo, modalita' di take profit, pannello, impostazioni, avvisi, un esempio con numeri e risoluzione dei problemi.
// Va tenuta allineata al codice Pine in src/lib/products/zoneTraderXau.ts (nomi delle impostazioni, valori predefiniti).

export type GuideStep = { t: string; d: string };
export type GuideRow = { a: string; b: string; c?: string };
export type GuideSection = {
  id: string;
  title: string;
  intro?: string[];
  steps?: GuideStep[];
  bullets?: string[];
  rowHeads?: [string, string, string?];
  rows?: GuideRow[];
  note?: string;
  collapsed?: boolean; // sezione ripiegabile (consultazione): impostazioni e problemi
};

export type GuideCopy = {
  tocTitle: string;
  quickTitle: string;
  quick: string[];
  sections: GuideSection[];
  disclaimerTitle: string;
  disclaimer: string[];
};

export const GUIDE: Record<Locale, GuideCopy> = {
  it: {
    tocTitle: "In questa pagina",
    quickTitle: "In breve",
    quick: [
      "Hai acquistato VIDYA XAU M30 v4: un indicatore Pine Script v6 per TradingView, pensato per l'oro (XAUUSD) sul grafico a 30 minuti. Segnala BUY e SELL all'incrocio con la media adattiva VIDYA e disegna il trade come lo strumento Long/Short Position. Non apre ordini.",
      "Il codice completo è più in basso: lo copi, lo incolli nel Pine Editor di TradingView e lo aggiungi al grafico. Ci vogliono circa 5 minuti, anche partendo da zero.",
      "Questa pagina resta valida (il link è anche nell'email): puoi tornare a rivedere il codice e la guida quando vuoi.",
    ],
    sections: [
      {
        id: "cosa-fa",
        title: "1. Cosa fa l'indicatore",
        intro: [
          "VIDYA XAU M30 v4 non apre operazioni e non è un sistema automatico: traccia una media mobile adattiva (VIDYA) e, quando il prezzo la incrocia, ti mostra un segnale BUY o SELL con un piano di trade già calcolato (entry, stop loss e take profit). Le decisioni restano tue.",
          "Il ragionamento è sempre lo stesso, in cinque passaggi:",
        ],
        steps: [
          { t: "Calcola la linea VIDYA", d: "VIDYA (Variable Index Dynamic Average) è una media mobile che si adatta al mercato: usa il momentum delle chiusure delle ultime 20 candele (impostazione \"VIDYA period\"). Quando il mercato ha direzione la linea scorre veloce, quando è laterale rallenta. La vedi in arancione sul grafico." },
          { t: "Aspetta l'incrocio", d: "Se una candela chiude sopra la linea e la chiusura precedente era sotto, è un incrocio rialzista (BUY). Se chiude sotto la linea e la precedente era sopra, è un incrocio ribassista (SELL)." },
          { t: "Genera il segnale solo a candela chiusa", d: "Il segnale compare quando la candela si chiude, non prima: per questo non cambia e non sparisce se ricarichi il grafico. L'entry del trade è la chiusura della candela del segnale." },
          { t: "Disegna il trade", d: "Calcola lo stop loss a distanza fissa in prezzo (9,2 di default, cioè 92 pips sull'oro, dove 1 pip = 0,10) e i take profit in base alla modalità scelta. Sul grafico compaiono il box verde di profitto, il box rosso di rischio, le linee con i prezzi e una scheda riassuntiva." },
          { t: "Segue il trade fino alla fine", d: "I box si allungano finché il trade, simulato sul grafico, non arriva a stop o a target. Finché un trade è aperto non parte un nuovo segnale; dopo la chiusura l'indicatore è pronto per il successivo." },
        ],
      },
      {
        id: "cosa-vedi",
        title: "2. Cosa vedi sul grafico (legenda)",
        rowHeads: ["Elemento", "Come si presenta", "Cosa significa"],
        rows: [
          { a: "Linea VIDYA", b: "Linea arancione", c: "La media adattiva. Il prezzo sopra la linea indica una fase rialzista, sotto una fase ribassista." },
          { a: "Freccia BUY", b: "Triangolo verde con la scritta BUY, sotto la candela", c: "La candela ha chiuso sopra la linea VIDYA venendo da sotto." },
          { a: "Freccia SELL", b: "Triangolo rosso con la scritta SELL, sopra la candela", c: "La candela ha chiuso sotto la linea VIDYA venendo da sopra." },
          { a: "Box di profitto", b: "Rettangolo verde", c: "Dall'entry fino al take profit finale: è la zona in cui il trade guadagna." },
          { a: "Box di rischio", b: "Rettangolo rosso", c: "Dall'entry allo stop loss: è la zona in cui il trade perde." },
          { a: "Linea ENTRY", b: "Linea blu continua, con etichetta a destra", c: "Prezzo di ingresso: la chiusura della candela del segnale." },
          { a: "Linea SL", b: "Linea rossa tratteggiata, con etichetta", c: "Stop loss, a distanza fissa in prezzo dall'entry." },
          { a: "Linee TP1, TP2, TP3", b: "Linee verdi tratteggiate (verde, verde medio, verde chiaro)", c: "Take profit. Con un solo TP vedi solo TP1; con le modalità a tre TP vedi anche TP2 e TP3." },
          { a: "Linea di trailing", b: "Linea arancione a puntini", c: "Solo nella modalità \"Single TP + trailing\": lo stop mobile, che compare quando il trade è abbastanza in profitto." },
          { a: "Scheda del trade", b: "Etichetta colorata con testo", c: "Riepilogo: direzione, simbolo, timeframe, modalità, entry, SL e TP con il loro rapporto rispetto al rischio (per esempio 1:3)." },
          { a: "Pannello", b: "Tabella in basso a sinistra", c: "Pannello di statistiche con stato, livelli e risultati della simulazione (vedi la sezione \"Il pannello di statistiche\"). È acceso di default." },
        ],
      },
      {
        id: "setup-consigliato",
        title: "3. Setup consigliato",
        intro: ["Questi sono i valori con cui l'indicatore è pensato per essere usato. Sono già quelli predefiniti, quindi non devi cambiare nulla per partire."],
        bullets: [
          "Mercato: XAUUSD (oro contro dollaro).",
          "Timeframe del grafico: 30 minuti (M30), da cui il nome dell'indicatore.",
          "Stop loss: 9,2 in prezzo (92 pips sull'oro) e take profit singolo a 3 volte lo stop (27,6).",
          "Filtro orario: spento di default. Giorni: dal lunedì al venerdì attivi, sabato e domenica spenti.",
          "Prima di usarlo con soldi veri, provalo sul simbolo, sul broker/feed dati e sul timeframe che userai davvero: quotazioni, decimali e orari possono differire tra un feed e l'altro.",
          "Se lo usi su un altro mercato o timeframe, adatta la distanza dello stop (impostazione \"Stop loss distance (price)\"): è un valore fisso in prezzo, non in percentuale.",
        ],
      },
      {
        id: "installazione",
        title: "4. Installazione passo passo (anche se parti da zero)",
        intro: ["Ti serve solo un browser (o l'app desktop di TradingView) su computer. Il Pine Editor non c'è nell'app per smartphone: sul telefono vedrai l'indicatore già installato, ma l'installazione si fa da computer."],
        steps: [
          { t: "Crea o apri il tuo account TradingView", d: "Vai su tradingview.com. Se non hai un account clicca \"Registrati\" in alto a destra e creane uno gratuito (basta un'email). Non serve nessun piano a pagamento." },
          { t: "Apri il grafico dell'oro", d: "Clicca \"Grafici\" (o il logo) per aprire un grafico. In alto a sinistra clicca sul nome dello strumento e cerca XAUUSD. Scegli quello del broker che usi (per esempio OANDA:XAUUSD) oppure, per un'analisi generica, TVC:GOLD. I valori predefiniti dell'indicatore sono tarati sull'oro quotato in dollari." },
          { t: "Scegli il timeframe a 30 minuti", d: "In alto, vicino al nome dello strumento, clicca il timeframe e scegli \"30 minuti\" (M30)." },
          { t: "Apri il Pine Editor", d: "In fondo alla pagina del grafico c'è una barra di schede (Pine Editor, Strategy Tester, Trading Panel...). Clicca \"Pine Editor\". Se non la vedi, clicca la freccia in basso al centro o i tre puntini per aprire il pannello. Il Pine Editor si apre con un piccolo script di esempio." },
          { t: "Cancella il codice di esempio", d: "Clicca dentro l'editor, seleziona tutto (Ctrl+A su Windows, Cmd+A su Mac) e premi Canc/Backspace. L'editor deve essere completamente vuoto." },
          { t: "Copia il codice qui sotto e incollalo", d: "Clicca \"Copia codice\" nel riquadro più in basso (oppure scarica il file .pine e aprilo con un editor di testo). Poi torna nel Pine Editor e incolla (Ctrl+V o Cmd+V). La prima riga è un commento con l'avviso di licenza e poco sotto c'è \"//@version=6\"." },
          { t: "Salva lo script", d: "Clicca l'icona del dischetto (\"Salva\") in alto a destra dell'editor. Puoi tenere il nome proposto o chiamarlo \"VIDYA XAU M30 v4\"." },
          { t: "Aggiungilo al grafico", d: "Clicca \"Aggiungi al grafico\" (\"Add to chart\"), il pulsante in alto a destra dell'editor. Se tutto è andato bene la linea arancione VIDYA compare subito sul grafico e l'indicatore ha il nome \"VIDYA XAU v4\" in alto a sinistra." },
          { t: "Controlla il pannello e le frecce", d: "In basso a sinistra compare il pannello di statistiche e, scorrendo il grafico all'indietro, vedi le frecce BUY e SELL con i box dei trade passati. Se non vedi nulla guarda la sezione \"Problemi comuni\" qui sotto." },
        ],
        note: "Una volta aggiunto, l'indicatore resta sul tuo layout di TradingView: la prossima volta basta riaprire il grafico. Se cambi simbolo o timeframe l'indicatore si ricalcola da solo.",
      },
      {
        id: "avvisi",
        title: "5. Ricevere una notifica quando compare un segnale",
        steps: [
          { t: "Apri il pannello degli avvisi", d: "Clic destro in un punto qualsiasi del grafico e scegli \"Aggiungi avviso\", oppure clicca l'icona a forma di sveglia nella barra a destra." },
          { t: "Scegli la condizione", d: "Nel menu \"Condizione\" seleziona \"VIDYA XAU M30 v4\", poi \"BUY signal\" oppure \"SELL signal\". Per avere entrambi crea due avvisi." },
          { t: "Imposta la frequenza", d: "Scegli \"Una volta per chiusura barra\" (in inglese \"Once per bar close\"). Il segnale nasce solo a candela chiusa, quindi l'avviso arriva una volta sola, alla chiusura della candela dell'incrocio." },
          { t: "Scegli come essere avvisato", d: "Puoi ricevere un pop-up, un suono, un'email o una notifica sull'app mobile di TradingView (se le notifiche push sono attive). Poi clicca \"Crea\". Gli avvisi su TradingView hanno un numero massimo e una scadenza in base al piano: se smettono di arrivare controlla che non siano scaduti." },
          { t: "Facoltativo: avviso con i livelli del trade", d: "Se nel menu \"Condizione\" scegli \"Qualsiasi chiamata alla funzione alert()\" (in inglese \"Any alert() function call\") ricevi un messaggio in formato JSON con simbolo, timeframe, modalità, direzione, entry, stop loss e take profit. Serve per usarlo con un webhook (il tuo piano TradingView deve consentirli); non è necessario per le semplici notifiche." },
        ],
        note: "TradingView sul telefono: se salvi lo script sul tuo account da computer, lo stesso indicatore funziona anche nell'app mobile con lo stesso account. Gli avvisi li gestisce TradingView, quindi arrivano anche sul telefono se hai attivato le notifiche.",
      },
      {
        id: "modalita-tp",
        title: "6. Le quattro modalità di take profit",
        intro: ["Si scelgono con l'impostazione \"TP mode\". La distanza dei take profit è sempre un multiplo dello stop loss (1R = la distanza dello stop). I moltiplicatori sono modificabili nel gruppo \"Take profit mode\"."],
        rowHeads: ["Modalità", "Take profit (multipli dello stop)", "Come si chiude il trade"],
        rows: [
          { a: "Single TP (predefinita)", b: "TP1 a 3x (27,6 con lo stop di default)", c: "Il trade si chiude a target quando il prezzo raggiunge TP1, o a stop quando raggiunge lo stop loss." },
          { a: "3 TP symmetric", b: "TP1 1x, TP2 2x, TP3 3x", c: "Tre livelli equidistanti. Il trade è completo quando il prezzo tocca TP3; se torna allo stop dopo aver toccato qualche TP viene contato come parziale." },
          { a: "3 TP asymmetric", b: "TP1 2x, TP2 3x, TP3 5x", c: "Tre livelli più lontani, per chi cerca movimenti ampi. Stessa logica della modalità simmetrica." },
          { a: "Single TP + trailing", b: "TP1 a 3x più stop mobile", c: "Quando il prezzo ha guadagnato 1,5x lo stop, compare uno stop mobile che segue la chiusura a distanza pari a 1x lo stop. Il trade si chiude se il prezzo torna sullo stop mobile o raggiunge TP1." },
        ],
        note: "Se in una stessa candela il prezzo tocca sia lo stop sia il target, la simulazione considera lo stop (ipotesi prudente).",
      },
      {
        id: "esempio",
        title: "7. Come leggere un segnale: un esempio con numeri",
        intro: [
          "Impostazioni predefinite, grafico dell'oro a 30 minuti. Il prezzo era sotto la linea VIDYA; una candela da 30 minuti chiude a 4.120,00, sopra la linea, e la chiusura precedente era sotto: compare l'incrocio rialzista.",
        ],
        bullets: [
          "Compare la freccia BUY verde e l'entry è 4.120,00 (la chiusura della candela del segnale).",
          "Lo stop loss è 9,2 sotto l'entry: 4.110,80. Il rischio del trade è quindi 9,2 $ per oncia (92 pips).",
          "Con \"Single TP\" il take profit è a 3 volte lo stop: 4.120 + 27,6 = 4.147,60 (rapporto 1:3).",
          "Con \"3 TP symmetric\" i take profit sono 4.129,20 (1x), 4.138,40 (2x) e 4.147,60 (3x). Con \"3 TP asymmetric\" sono 4.138,40 (2x), 4.147,60 (3x) e 4.166,00 (5x).",
          "Con \"Single TP + trailing\", quando la chiusura supera 4.133,80 (1,5x lo stop) compare lo stop mobile a 9,2 sotto la chiusura e lo segue verso l'alto.",
          "Il trade si chiude quando il prezzo tocca il target o lo stop; il box verde e quello rosso smettono di allungarsi e un nuovo segnale può partire.",
        ],
        note: "I numeri sono un esempio illustrativo, non un risultato reale né una previsione. L'indicatore calcola i livelli: eseguire l'ordine, dimensionare la posizione e decidere se prendere il segnale spetta a te.",
      },
      {
        id: "pannello",
        title: "8. Il pannello di statistiche",
        intro: [
          "In basso a sinistra c'è un pannello (spegnibile con \"Show dashboard\") che mostra lo stato del trade e i risultati di una simulazione eseguita sul grafico con lo storico che TradingView ha caricato.",
        ],
        rowHeads: ["Voce", "Cosa mostra"],
        rows: [
          { a: "State", b: "\"flat\" se non c'è un trade aperto, altrimenti BUY ACTIVE o SELL ACTIVE." },
          { a: "Entry, SL, TP1, TP2, TP3", b: "I livelli dell'ultimo trade. Accanto a ogni take profit compare \"OK\" quando il prezzo lo ha raggiunto." },
          { a: "Trades", b: "Numero di segnali generati nello storico caricato." },
          { a: "Full / Partial / Loss", b: "Trade completi (target finale raggiunto), parziali (qualche TP raggiunto poi stop con risultato positivo) e perdenti." },
          { a: "Win rate", b: "Percentuale di trade completi o parziali sul totale, con tra parentesi la percentuale dei soli completi (\"clean\")." },
          { a: "Expectancy (R) e Total R", b: "Risultato medio per trade e totale, misurati in R (1R = la distanza dello stop)." },
          { a: "Session, Day", b: "Se in questo momento il filtro orario e quello dei giorni consentono i segnali." },
        ],
        note: "Attenzione: è una simulazione, non un backtest affidabile. Non considera spread, commissioni e slippage, dipende da quanto storico carica il tuo piano TradingView e nelle modalità a tre TP il calcolo dei trade parziali è approssimato (usa sempre 1R, 2R e 3R per i tre livelli). Non è una prova che l'indicatore sia redditizio.",
      },
      {
        id: "impostazioni",
        title: "9. Tutte le impostazioni spiegate",
        intro: ["Clicca l'ingranaggio accanto al nome \"VIDYA XAU v4\" sul grafico. I nomi sono in inglese come in TradingView; nella colonna centrale c'è il valore predefinito."],
        collapsed: true,
        rowHeads: ["Impostazione", "Predefinito", "A cosa serve"],
        rows: [
          { a: "VIDYA", b: "", c: "" },
          { a: "VIDYA period", b: "20", c: "Numero di candele del calcolo. Un valore più alto rende la linea più lenta e i segnali meno frequenti; uno più basso la rende più reattiva e genera più segnali." },
          { a: "VIDYA shift", b: "0", c: "Sposta la linea indietro di un certo numero di candele (0-100). Con 0 la linea è quella corrente." },
          { a: "VIDYA color, VIDYA width", b: "Arancione, 2", c: "Colore e spessore della linea." },
          { a: "Trade - Risk", b: "", c: "" },
          { a: "Stop loss distance (price)", b: "9,2", c: "Distanza dello stop dall'entry, in prezzo (non in percentuale). Sull'oro 9,2 sono 92 pips. È la base di tutti i multipli dei take profit." },
          { a: "Take profit mode", b: "", c: "" },
          { a: "TP mode", b: "Single TP", c: "\"Single TP\", \"3 TP symmetric\", \"3 TP asymmetric\" o \"Single TP + trailing\" (vedi la sezione sulle modalità)." },
          { a: "Single TP multiplier (x SL)", b: "3,0", c: "Distanza del take profit singolo, come multiplo dello stop." },
          { a: "TP1 / TP2 / TP3 multiplier", b: "1,0 / 2,0 / 3,0", c: "Multipli dei tre take profit nella modalità simmetrica." },
          { a: "TP-A1 / TP-A2 / TP-A3 multiplier", b: "2,0 / 3,0 / 5,0", c: "Multipli dei tre take profit nella modalità asimmetrica." },
          { a: "Trailing trigger (x SL)", b: "1,5", c: "Guadagno (in multipli dello stop) a cui parte lo stop mobile." },
          { a: "Trailing distance (x SL)", b: "1,0", c: "Distanza dello stop mobile dalla chiusura, in multipli dello stop." },
          { a: "Filters", b: "", c: "" },
          { a: "Use hours filter, Trading session", b: "Spento, 08:00-20:00", c: "Se attivo, i segnali nascono solo nella fascia oraria indicata, nel fuso orario del grafico." },
          { a: "Mon ... Sun", b: "Lun-Ven attivi, Sab-Dom spenti", c: "Giorni della settimana in cui sono ammessi i segnali." },
          { a: "Allow BUY, Allow SELL", b: "Attivi", c: "Puoi tenere solo gli acquisti o solo le vendite." },
          { a: "Visual", b: "", c: "" },
          { a: "Show position boxes (TV style)", b: "Attivo", c: "Mostra i box verde di profitto e rosso di rischio." },
          { a: "Show SL / TP / Entry lines", b: "Attivo", c: "Mostra le linee di entry, stop e take profit." },
          { a: "Show price labels on right", b: "Attivo", c: "Mostra le etichette con i prezzi a destra delle linee." },
          { a: "Show trade card label", b: "Attivo", c: "Mostra la scheda riassuntiva vicino alla candela del segnale." },
          { a: "Show dashboard", b: "Attivo", c: "Mostra o nasconde il pannello di statistiche in basso a sinistra." },
          { a: "Colori", b: "", c: "Riempimento e bordo dei box, colori delle linee (entry, SL, TP1-3) e del pannello." },
        ],
      },
      {
        id: "problemi",
        title: "10. Problemi comuni e soluzioni",
        collapsed: true,
        rowHeads: ["Problema", "Cosa controllare"],
        rows: [
          { a: "Non vedo nessun segnale", b: "Un segnale compare solo quando una candela chiude dall'altro lato della linea VIDYA, nel giorno e nella fascia oraria ammessi (sabato e domenica sono spenti di default) e senza un trade già aperto. Scorri il grafico all'indietro per vedere gli incroci passati. Controlla anche \"Allow BUY\" e \"Allow SELL\"." },
          { a: "Vedo troppi segnali quando il mercato è laterale", b: "Gli incroci di una media mobile generano più segnali, spesso contrari, nei mercati senza direzione. Prova ad alzare \"VIDYA period\", a limitare giorni e orari o a tenere solo una direzione." },
          { a: "\"Aggiungi al grafico\" non compare o c'è un errore di compilazione", b: "Quasi sempre il codice è stato copiato in parte o è rimasto del testo vecchio. Cancella tutto nell'editor, usa di nuovo \"Copia codice\" e incolla. La prima riga utile deve essere \"//@version=6\". Se l'errore resta, scrivici la riga che TradingView segnala." },
          { a: "Ho un avviso sul numero massimo di indicatori", b: "Il piano gratuito di TradingView limita gli indicatori per grafico. Rimuovi un altro indicatore (clic destro > Rimuovi) oppure usa un layout diverso." },
          { a: "I box e le linee non compaiono", b: "Controlla che \"Show position boxes\" e \"Show SL / TP / Entry lines\" siano attivi. Ogni nuovo segnale cancella il disegno del trade precedente." },
          { a: "Il segnale è sparito o è diverso dopo aver ricaricato", b: "Il segnale nasce solo a candela chiusa e poi resta fisso, quindi non dovrebbe cambiare. Se vedi una differenza, controlla di essere sullo stesso timeframe e sullo stesso simbolo e di avere la stessa versione del codice. Imposta gli avvisi su \"Una volta per chiusura barra\"." },
          { a: "Le statistiche cambiano quando cambio simbolo o timeframe", b: "È normale: la simulazione si rifà su ogni grafico, con lo storico caricato. Non sono un backtest e non vanno confrontate tra grafici diversi." },
          { a: "Il pannello copre il grafico", b: "Spegni \"Show dashboard\" nelle impostazioni." },
          { a: "Voglio usarlo su un altro mercato", b: "Adatta \"Stop loss distance (price)\" alla volatilità dello strumento: è una distanza fissa in prezzo, quindi 9,2 va bene per l'oro ma non per altri mercati. I multipli dei take profit seguono lo stop." },
          { a: "Come aggiorno o recupero il codice", b: "Questa pagina e il link nell'email restano validi: riapri il link, copia di nuovo il codice, incollalo nello stesso script del Pine Editor sostituendo tutto e salva." },
        ],
      },
    ],
    disclaimerTitle: "Cosa NON fa e avvertenze",
    disclaimer: [
      "Non apre né chiude operazioni, non gestisce il rischio e non esegue ordini: disegna segnali e livelli. L'esecuzione, la dimensione della posizione e ogni decisione di trading sono tue.",
      "Non include risultati, backtest né previsioni. Le statistiche del pannello sono una simulazione sul grafico, senza spread né commissioni. I livelli sono calcolati con regole oggettive ma non c'è garanzia che il prezzo li rispetti. I risultati passati non garantiscono quelli futuri.",
      "Provalo prima su un conto demo o in replay, senza capitale reale, e controlla che i segnali e i livelli siano quelli che ti aspetti sul tuo broker (quotazione, decimali e orari possono differire).",
      "Il trading comporta il rischio di perdere il capitale investito. Questo strumento ha scopo educativo e informativo e non è consulenza finanziaria.",
    ],
  },
  en: {
    tocTitle: "On this page",
    quickTitle: "In short",
    quick: [
      "You bought VIDYA XAU M30 v4: a Pine Script v6 indicator for TradingView, built for gold (XAUUSD) on the 30-minute chart. It signals BUY and SELL when price crosses the VIDYA adaptive average and draws the trade like the Long/Short Position tool. It does not place orders.",
      "The full code is further down: you copy it, paste it into TradingView's Pine Editor and add it to the chart. It takes about 5 minutes, even if you start from zero.",
      "This page stays valid (the link is also in the email): you can come back to review the code and the guide whenever you like.",
    ],
    sections: [
      {
        id: "what-it-does",
        title: "1. What the indicator does",
        intro: [
          "VIDYA XAU M30 v4 does not open trades and is not an automated system: it plots an adaptive moving average (VIDYA) and, when price crosses it, shows a BUY or SELL signal with a trade plan already calculated (entry, stop loss and take profit). The decisions stay yours.",
          "The logic is always the same, in five steps:",
        ],
        steps: [
          { t: "It calculates the VIDYA line", d: "VIDYA (Variable Index Dynamic Average) is a moving average that adapts to the market: it uses the momentum of the closes of the last 20 candles (the \"VIDYA period\" setting). When the market is trending the line runs fast; when it is sideways it slows down. You see it in orange on the chart." },
          { t: "It waits for the cross", d: "If a candle closes above the line and the previous close was below, that is a bullish cross (BUY). If it closes below the line and the previous one was above, it is a bearish cross (SELL)." },
          { t: "It creates the signal only on a closed candle", d: "The signal appears when the candle closes, not before: that is why it doesn't change or disappear if you reload the chart. The trade's entry is the close of the signal candle." },
          { t: "It draws the trade", d: "It calculates the stop loss at a fixed distance in price (9.2 by default, i.e. 92 pips on gold, where 1 pip = 0.10) and the take profits according to the chosen mode. On the chart you get the green profit box, the red risk box, the lines with prices and a summary card." },
          { t: "It follows the trade to the end", d: "The boxes extend until the trade, simulated on the chart, reaches the stop or a target. While a trade is open no new signal starts; after it closes the indicator is ready for the next one." },
        ],
      },
      {
        id: "legend",
        title: "2. What you see on the chart (legend)",
        rowHeads: ["Element", "What it looks like", "What it means"],
        rows: [
          { a: "VIDYA line", b: "Orange line", c: "The adaptive average. Price above the line suggests an up phase, below it a down phase." },
          { a: "BUY arrow", b: "Green triangle with the text BUY, below the candle", c: "The candle closed above the VIDYA line coming from below." },
          { a: "SELL arrow", b: "Red triangle with the text SELL, above the candle", c: "The candle closed below the VIDYA line coming from above." },
          { a: "Profit box", b: "Green rectangle", c: "From the entry to the final take profit: the zone where the trade makes money." },
          { a: "Risk box", b: "Red rectangle", c: "From the entry to the stop loss: the zone where the trade loses." },
          { a: "ENTRY line", b: "Solid blue line, with a label on the right", c: "Entry price: the close of the signal candle." },
          { a: "SL line", b: "Dashed red line, with a label", c: "Stop loss, at a fixed distance in price from the entry." },
          { a: "TP1, TP2, TP3 lines", b: "Dashed green lines (green, medium green, light green)", c: "Take profits. With a single TP you only see TP1; with the three-TP modes you also see TP2 and TP3." },
          { a: "Trailing line", b: "Dotted orange line", c: "Only in \"Single TP + trailing\" mode: the trailing stop, which appears once the trade is far enough in profit." },
          { a: "Trade card", b: "Coloured label with text", c: "Summary: direction, symbol, timeframe, mode, entry, SL and TPs with their ratio to the risk (for example 1:3)." },
          { a: "Panel", b: "Bottom-left panel", c: "Statistics panel with state, levels and simulation results (see \"The statistics panel\"). It is on by default." },
        ],
      },
      {
        id: "recommended-setup",
        title: "3. Recommended setup",
        intro: ["These are the values the indicator is designed to be used with. They are already the defaults, so you don't need to change anything to start."],
        bullets: [
          "Market: XAUUSD (gold against the dollar).",
          "Chart timeframe: 30 minutes (M30), hence the indicator's name.",
          "Stop loss: 9.2 in price (92 pips on gold) and a single take profit at 3 times the stop (27.6).",
          "Hours filter: off by default. Days: Monday to Friday on, Saturday and Sunday off.",
          "Before using it with real money, test it on the symbol, broker/data feed and timeframe you will actually use: quotes, decimals and trading hours can differ between feeds.",
          "If you use it on another market or timeframe, adapt the stop distance (the \"Stop loss distance (price)\" setting): it is a fixed value in price, not a percentage.",
        ],
      },
      {
        id: "install",
        title: "4. Step-by-step installation (even if you start from zero)",
        intro: ["You only need a browser (or the TradingView desktop app) on a computer. The Pine Editor is not in the smartphone app: on your phone you will see the indicator once installed, but installation is done from a computer."],
        steps: [
          { t: "Create or open your TradingView account", d: "Go to tradingview.com. If you don't have an account click \"Sign up\" at the top right and create a free one (an email is enough). No paid plan needed." },
          { t: "Open the gold chart", d: "Click \"Chart\" (or the logo) to open a chart. At the top left click the instrument name and search for XAUUSD. Pick the one from the broker you use (for example OANDA:XAUUSD) or, for a generic view, TVC:GOLD. The indicator's defaults are tuned for gold quoted in dollars." },
          { t: "Pick the 30-minute timeframe", d: "At the top, next to the instrument name, click the timeframe and choose \"30 minutes\" (M30)." },
          { t: "Open the Pine Editor", d: "At the bottom of the chart page there's a row of tabs (Pine Editor, Strategy Tester, Trading Panel...). Click \"Pine Editor\". If you don't see it, click the arrow at the bottom centre or the three-dot menu to open the panel. The Pine Editor opens with a small sample script." },
          { t: "Delete the sample code", d: "Click inside the editor, select everything (Ctrl+A on Windows, Cmd+A on Mac) and press Delete/Backspace. The editor must be completely empty." },
          { t: "Copy the code below and paste it", d: "Click \"Copy code\" in the box further down (or download the .pine file and open it with a text editor). Then go back to the Pine Editor and paste (Ctrl+V or Cmd+V). The first line is a comment with the licence notice and a little below it there is \"//@version=6\"." },
          { t: "Save the script", d: "Click the floppy-disk icon (\"Save\") at the top right of the editor. You can keep the suggested name or call it \"VIDYA XAU M30 v4\"." },
          { t: "Add it to the chart", d: "Click \"Add to chart\", the button at the top right of the editor. If all went well the orange VIDYA line appears on the chart right away and the indicator has the name \"VIDYA XAU v4\" at the top left." },
          { t: "Check the panel and the arrows", d: "The statistics panel appears at the bottom left and, scrolling the chart back, you see the BUY and SELL arrows with the boxes of past trades. If you see nothing, check the \"Common problems\" section below." },
        ],
        note: "Once added, the indicator stays on your TradingView layout: next time just reopen the chart. If you change symbol or timeframe the indicator recalculates by itself.",
      },
      {
        id: "alerts",
        title: "5. Getting notified when a signal appears",
        steps: [
          { t: "Open the alerts panel", d: "Right-click anywhere on the chart and choose \"Add alert\", or click the alarm-clock icon in the right-hand bar." },
          { t: "Choose the condition", d: "In the \"Condition\" dropdown select \"VIDYA XAU M30 v4\", then \"BUY signal\" or \"SELL signal\". To get both, create two alerts." },
          { t: "Set the frequency", d: "Choose \"Once per bar close\". The signal is only created on a closed candle, so the alert arrives once, when the crossing candle closes." },
          { t: "Choose how to be notified", d: "You can get a pop-up, a sound, an email or a notification on the TradingView mobile app (if push notifications are on). Then click \"Create\". TradingView alerts have a maximum number and an expiry depending on your plan: if they stop arriving, check they haven't expired." },
          { t: "Optional: alert with the trade levels", d: "If in the \"Condition\" dropdown you choose \"Any alert() function call\" you get a JSON message with symbol, timeframe, mode, direction, entry, stop loss and take profit. It is meant to be used with a webhook (your TradingView plan must allow them); it isn't needed for simple notifications." },
        ],
        note: "TradingView on your phone: if you save the script to your TradingView account from a computer, the same indicator also works in the mobile app with the same account. Alerts are handled by TradingView, so they also reach your phone if notifications are enabled.",
      },
      {
        id: "tp-modes",
        title: "6. The four take profit modes",
        intro: ["You choose them with the \"TP mode\" setting. The take profit distance is always a multiple of the stop loss (1R = the stop distance). The multipliers can be changed in the \"Take profit mode\" group."],
        rowHeads: ["Mode", "Take profits (multiples of the stop)", "How the trade closes"],
        rows: [
          { a: "Single TP (default)", b: "TP1 at 3x (27.6 with the default stop)", c: "The trade closes at target when price reaches TP1, or at the stop when it reaches the stop loss." },
          { a: "3 TP symmetric", b: "TP1 1x, TP2 2x, TP3 3x", c: "Three evenly spaced levels. The trade is complete when price touches TP3; if it returns to the stop after touching some TPs it counts as partial." },
          { a: "3 TP asymmetric", b: "TP1 2x, TP2 3x, TP3 5x", c: "Three more distant levels, for those looking for wide moves. Same logic as the symmetric mode." },
          { a: "Single TP + trailing", b: "TP1 at 3x plus a trailing stop", c: "When price has gained 1.5x the stop, a trailing stop appears and follows the close at a distance of 1x the stop. The trade closes if price returns to the trailing stop or reaches TP1." },
        ],
        note: "If in the same candle price touches both the stop and the target, the simulation takes the stop (a cautious assumption).",
      },
      {
        id: "example",
        title: "7. How to read a signal: an example with numbers",
        intro: [
          "Default settings, gold on a 30-minute chart. Price was below the VIDYA line; a 30-minute candle closes at 4,120.00, above the line, and the previous close was below: the bullish cross appears.",
        ],
        bullets: [
          "The green BUY arrow appears and the entry is 4,120.00 (the close of the signal candle).",
          "The stop loss is 9.2 below the entry: 4,110.80. The trade's risk is therefore $9.2 per ounce (92 pips).",
          "With \"Single TP\" the take profit is at 3 times the stop: 4,120 + 27.6 = 4,147.60 (ratio 1:3).",
          "With \"3 TP symmetric\" the take profits are 4,129.20 (1x), 4,138.40 (2x) and 4,147.60 (3x). With \"3 TP asymmetric\" they are 4,138.40 (2x), 4,147.60 (3x) and 4,166.00 (5x).",
          "With \"Single TP + trailing\", when the close goes above 4,133.80 (1.5x the stop) the trailing stop appears 9.2 below the close and follows it upward.",
          "The trade closes when price touches the target or the stop; the green and red boxes stop extending and a new signal can start.",
        ],
        note: "The numbers are an illustrative example, not a real result nor a forecast. The indicator calculates the levels: placing the order, sizing the position and deciding whether to take the signal is up to you.",
      },
      {
        id: "panel",
        title: "8. The statistics panel",
        intro: [
          "At the bottom left there is a panel (switch it off with \"Show dashboard\") that shows the trade state and the results of a simulation run on the chart with the history TradingView has loaded.",
        ],
        rowHeads: ["Item", "What it shows"],
        rows: [
          { a: "State", b: "\"flat\" if there is no open trade, otherwise BUY ACTIVE or SELL ACTIVE." },
          { a: "Entry, SL, TP1, TP2, TP3", b: "The levels of the latest trade. Next to each take profit \"OK\" appears when price has reached it." },
          { a: "Trades", b: "Number of signals generated in the loaded history." },
          { a: "Full / Partial / Loss", b: "Complete trades (final target reached), partial ones (some TPs reached then stop with a positive result) and losing ones." },
          { a: "Win rate", b: "Percentage of complete or partial trades over the total, with the percentage of complete ones only (\"clean\") in brackets." },
          { a: "Expectancy (R) and Total R", b: "Average result per trade and total, measured in R (1R = the stop distance)." },
          { a: "Session, Day", b: "Whether right now the hours filter and the days filter allow signals." },
        ],
        note: "Careful: it is a simulation, not a reliable backtest. It ignores spread, commissions and slippage, depends on how much history your TradingView plan loads and, in the three-TP modes, the calculation of partial trades is approximate (it always uses 1R, 2R and 3R for the three levels). It is not proof that the indicator is profitable.",
      },
      {
        id: "settings",
        title: "9. Every setting explained",
        intro: ["Click the gear next to the \"VIDYA XAU v4\" name on the chart. Names are in English, as in TradingView; the middle column is the default."],
        collapsed: true,
        rowHeads: ["Setting", "Default", "What it does"],
        rows: [
          { a: "VIDYA", b: "", c: "" },
          { a: "VIDYA period", b: "20", c: "Number of candles in the calculation. A higher value makes the line slower and signals less frequent; a lower one makes it more reactive and generates more signals." },
          { a: "VIDYA shift", b: "0", c: "Shifts the line back by a number of candles (0-100). With 0 the line is the current one." },
          { a: "VIDYA color, VIDYA width", b: "Orange, 2", c: "Colour and thickness of the line." },
          { a: "Trade - Risk", b: "", c: "" },
          { a: "Stop loss distance (price)", b: "9.2", c: "Stop distance from the entry, in price (not a percentage). On gold 9.2 is 92 pips. It is the base of all take profit multiples." },
          { a: "Take profit mode", b: "", c: "" },
          { a: "TP mode", b: "Single TP", c: "\"Single TP\", \"3 TP symmetric\", \"3 TP asymmetric\" or \"Single TP + trailing\" (see the modes section)." },
          { a: "Single TP multiplier (x SL)", b: "3.0", c: "Distance of the single take profit, as a multiple of the stop." },
          { a: "TP1 / TP2 / TP3 multiplier", b: "1.0 / 2.0 / 3.0", c: "Multiples of the three take profits in the symmetric mode." },
          { a: "TP-A1 / TP-A2 / TP-A3 multiplier", b: "2.0 / 3.0 / 5.0", c: "Multiples of the three take profits in the asymmetric mode." },
          { a: "Trailing trigger (x SL)", b: "1.5", c: "Gain (in multiples of the stop) at which the trailing stop starts." },
          { a: "Trailing distance (x SL)", b: "1.0", c: "Distance of the trailing stop from the close, in multiples of the stop." },
          { a: "Filters", b: "", c: "" },
          { a: "Use hours filter, Trading session", b: "Off, 08:00-20:00", c: "If on, signals only arise within the given time window, in the chart's time zone." },
          { a: "Mon ... Sun", b: "Mon-Fri on, Sat-Sun off", c: "Days of the week on which signals are allowed." },
          { a: "Allow BUY, Allow SELL", b: "On", c: "You can keep only buys or only sells." },
          { a: "Visual", b: "", c: "" },
          { a: "Show position boxes (TV style)", b: "On", c: "Shows the green profit and red risk boxes." },
          { a: "Show SL / TP / Entry lines", b: "On", c: "Shows the entry, stop and take profit lines." },
          { a: "Show price labels on right", b: "On", c: "Shows the labels with prices to the right of the lines." },
          { a: "Show trade card label", b: "On", c: "Shows the summary card next to the signal candle." },
          { a: "Show dashboard", b: "On", c: "Shows or hides the statistics panel at the bottom left." },
          { a: "Colours", b: "", c: "Fill and border of the boxes, line colours (entry, SL, TP1-3) and the panel." },
        ],
      },
      {
        id: "problems",
        title: "10. Common problems and fixes",
        collapsed: true,
        rowHeads: ["Problem", "What to check"],
        rows: [
          { a: "I don't see any signal", b: "A signal only appears when a candle closes on the other side of the VIDYA line, on an allowed day and time window (Saturday and Sunday are off by default) and with no trade already open. Scroll the chart back to see past crosses. Also check \"Allow BUY\" and \"Allow SELL\"." },
          { a: "I see too many signals when the market is sideways", b: "Moving-average crosses generate more signals, often against each other, in markets with no direction. Try raising \"VIDYA period\", limiting days and hours or keeping one direction only." },
          { a: "\"Add to chart\" doesn't appear or there is a compile error", b: "Almost always the code was only partly copied or some old text is left. Delete everything in the editor, use \"Copy code\" again and paste. The first useful line must be \"//@version=6\". If the error remains, write to us with the line TradingView points to." },
          { a: "I get a warning about the maximum number of indicators", b: "TradingView's free plan limits indicators per chart. Remove another indicator (right-click > Remove) or use a different layout." },
          { a: "Boxes and lines don't appear", b: "Check that \"Show position boxes\" and \"Show SL / TP / Entry lines\" are on. Each new signal erases the previous trade's drawing." },
          { a: "The signal disappeared or is different after reloading", b: "The signal is only created on a closed candle and then stays fixed, so it should not change. If you see a difference, check you are on the same timeframe and symbol and have the same version of the code. Set alerts to \"Once per bar close\"." },
          { a: "The statistics change when I change symbol or timeframe", b: "That is normal: the simulation is redone on every chart, with the loaded history. They are not a backtest and should not be compared between different charts." },
          { a: "The panel covers the chart", b: "Turn off \"Show dashboard\" in the settings." },
          { a: "I want to use it on another market", b: "Adapt \"Stop loss distance (price)\" to the instrument's volatility: it is a fixed distance in price, so 9.2 suits gold but not other markets. Take profit multiples follow the stop." },
          { a: "How do I update or recover the code", b: "This page and the link in the email stay valid: reopen the link, copy the code again, paste it into the same Pine Editor script replacing everything and save." },
        ],
      },
    ],
    disclaimerTitle: "What it does NOT do, and warnings",
    disclaimer: [
      "It does not open or close trades, manage risk or execute orders: it draws signals and levels. Execution, position size and every trading decision are yours.",
      "It includes no results, backtests or forecasts. The panel statistics are a simulation on the chart, with no spread or commissions. Levels are calculated with objective rules but there is no guarantee price will respect them. Past results do not guarantee future results.",
      "Try it first on a demo account or in replay, with no real capital, and check that signals and levels are what you expect on your broker (quotes, decimals and trading hours can differ).",
      "Trading involves the risk of losing your capital. This tool is educational and informational and is not financial advice.",
    ],
  },
};
