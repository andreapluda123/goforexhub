import { Locale } from "@/i18n/config";

// Guida mostrata nella pagina dopo il pagamento di Zone Trader XAU: cosa fa l'indicatore, come si legge il grafico,
// installazione passo passo, tutte le impostazioni, avvisi, un esempio con numeri e risoluzione dei problemi.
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
      "Hai acquistato Zone Trader XAU v1.0: un indicatore Pine Script v6 per TradingView, pensato per l'oro (XAUUSD). Non apre ordini: mostra zone, segnale, entry, stop loss e TP1/TP2/TP3.",
      "Il codice completo è più in basso: lo copi, lo incolli nel Pine Editor di TradingView e lo aggiungi al grafico. Ci vogliono circa 5 minuti, anche partendo da zero.",
      "Questa pagina resta valida (il link è anche nell'email): puoi tornare a rivedere il codice e la guida quando vuoi.",
    ],
    sections: [
      {
        id: "cosa-fa",
        title: "1. Cosa fa l'indicatore",
        intro: [
          "Zone Trader XAU non apre operazioni e non è un sistema automatico: disegna sul grafico delle aree di prezzo (zone) e, quando il prezzo le tocca, ti mostra un'etichetta BUY o SELL con un piano di trade già calcolato (entry, stop loss e tre take profit). Le decisioni restano tue.",
          "Il ragionamento è sempre lo stesso, in cinque passaggi:",
        ],
        steps: [
          { t: "Cerca un movimento impulsivo", d: "Guarda le candele del timeframe sorgente (H4 di default, anche se sul grafico hai un timeframe più piccolo). Se l'ultima candela chiusa ha un corpo di almeno 150 pips (cioè 15 $ sull'oro, perché 1 pip = 0,10 $), la considera un impulso." },
          { t: "Disegna la zona", d: "Risale alla candela di segno opposto più vicina prima dell'impulso (entro le ultime 5 candele): è la base da cui è partito il movimento. Dopo un impulso rialzista la base è l'ultima candela ribassista e nasce una zona di domanda (verde, per i BUY). Dopo un impulso ribassista la base è l'ultima candela rialzista e nasce una zona di offerta (rossa, per i SELL). Per la domanda la zona va dal minimo della candela base al massimo del suo corpo; per l'offerta dal minimo del corpo al massimo della candela." },
          { t: "Aspetta che il prezzo la tocchi", d: "Finché la zona è valida, quando una candela del tuo grafico tocca la zona e chiude compare l'etichetta BUY (zona verde) o SELL (zona rossa) e, se vuoi, scatta l'avviso. Per default ogni zona genera un solo segnale e il segnale arriva solo quando non c'è già un piano attivo." },
          { t: "Traccia il piano", d: "Disegna entry, stop loss e tre take profit. Il piano viene creato solo a candela chiusa: poi entry, stop e TP restano fissi, con le linee estese verso destra. Resta sul grafico finché il prezzo non raggiunge il TP3 o lo stop: a quel punto le linee spariscono e l'indicatore è pronto per un nuovo segnale. Una sola operazione grafica è attiva alla volta." },
          { t: "Ritira le zone vecchie", d: "Una zona smette di valere quando scade (50 candele del timeframe sorgente di default), quando viene rotta (a chiusura o a ombra, a scelta) oppure quando viene mitigata, cioè usata come bersaglio finale di un piano andato a segno." },
        ],
      },
      {
        id: "cosa-vedi",
        title: "2. Cosa vedi sul grafico (legenda)",
        rowHeads: ["Elemento", "Come si presenta", "Cosa significa"],
        rows: [
          { a: "Zona di domanda", b: "Rettangolo verde", c: "Area da cui è partito un movimento rialzista: l'indicatore cerca un BUY quando il prezzo ci torna." },
          { a: "Zona di offerta", b: "Rettangolo rosso", c: "Area da cui è partito un movimento ribassista: l'indicatore cerca un SELL quando il prezzo ci torna." },
          { a: "Zona mitigata", b: "Rettangolo grigio", c: "Zona già usata come bersaglio finale (TP3) di un piano andato a segno: non genera più segnali e non è più un bersaglio." },
          { a: "Etichetta BUY / SELL", b: "Verde sotto il prezzo / rossa sopra il prezzo", c: "Il segnale: il prezzo ha toccato una zona valida." },
          { a: "ENTRY", b: "Linea blu", c: "Prezzo di ingresso del piano (per default la chiusura della candela del segnale)." },
          { a: "SL", b: "Linea rossa", c: "Stop loss del piano (per default a 150 pips, cioè 15 $, dall'entry)." },
          { a: "TP1, TP2", b: "Linee verdi", c: "Livelli intermedi a un terzo e a due terzi del percorso verso il TP3. Sono riferimenti per eventuali chiusure parziali: l'indicatore non li considera come uscite." },
          { a: "TP3", b: "Linea verde chiaro, più spessa", c: "Bersaglio finale: la zona opposta più vicina oppure un rapporto rischio/rendimento fisso (3 di default). Quando il prezzo lo raggiunge, il piano si chiude." },
          { a: "Linea gialla + etichetta", b: "\"SUPPORT + POC\" o \"RESISTANCE + POC\"", c: "Solo con il filtro Volume profile attivo: il nodo ad alto volume vicino alla zona." },
          { a: "Pannello in alto a destra", b: "Tabella scura", c: "Riepilogo opzionale (zone fresche e mitigate, piano attivo, timeframe, direzione, filtro volume, modalità TP). Spento di default." },
        ],
      },
      {
        id: "setup-consigliato",
        title: "3. Setup consigliato",
        intro: ["Questi sono i valori con cui l'indicatore è pensato per essere usato. Sono già quelli predefiniti, quindi non devi cambiare nulla per partire."],
        bullets: [
          "Mercato: XAUUSD.",
          "Timeframe del grafico: H1 o H4.",
          "Timeframe delle zone: 4H (impostazione \"Zone source timeframe\" = 240, il valore predefinito).",
          "Take profit: \"Zone-to-zone or RR\" (predefinito).",
          "Dashboard: spenta di default, per tenere il grafico pulito.",
          "Filtro Volume profile: spento di default. Attivalo solo se vuoi filtrare le zone usando i nodi di volume.",
          "Prima di usarlo con soldi veri, provalo sul simbolo, sul broker/feed dati e sul timeframe che userai davvero: quotazioni e orari possono differire tra un feed e l'altro.",
        ],
      },
      {
        id: "installazione",
        title: "4. Installazione passo passo (anche se parti da zero)",
        intro: ["Ti serve solo un browser (o l'app desktop di TradingView) su computer. Il Pine Editor non c'è nell'app per smartphone: sul telefono vedrai l'indicatore già installato, ma l'installazione si fa da computer."],
        steps: [
          { t: "Crea o apri il tuo account TradingView", d: "Vai su tradingview.com. Se non hai un account clicca \"Registrati\" in alto a destra e creane uno gratuito (basta un'email). Non serve nessun piano a pagamento." },
          { t: "Apri il grafico dell'oro", d: "Clicca \"Grafici\" (o il logo) per aprire un grafico. In alto a sinistra clicca sul nome dello strumento e cerca XAUUSD. Scegli quello del broker che usi (per esempio OANDA:XAUUSD) oppure, per un'analisi generica, TVC:GOLD. I valori predefiniti dell'indicatore sono tarati sull'oro quotato in dollari, con 1 pip = 0,10 $." },
          { t: "Scegli un timeframe", d: "In alto, vicino al nome dello strumento, scegli il timeframe del grafico. Il timeframe consigliato per il grafico è H1 o H4. Le zone si calcolano su H4 in ogni caso." },
          { t: "Apri il Pine Editor", d: "In fondo alla pagina del grafico c'è una barra di schede (Pine Editor, Strategy Tester, Trading Panel...). Clicca \"Pine Editor\". Se non la vedi, clicca la freccia in basso al centro o i tre puntini per aprire il pannello. Il Pine Editor si apre con un piccolo script di esempio." },
          { t: "Cancella il codice di esempio", d: "Clicca dentro l'editor, seleziona tutto (Ctrl+A su Windows, Cmd+A su Mac) e premi Canc/Backspace. L'editor deve essere completamente vuoto." },
          { t: "Copia il codice qui sotto e incollalo", d: "Clicca \"Copia codice\" nel riquadro più in basso (oppure scarica il file .pine e aprilo con un editor di testo). Poi torna nel Pine Editor e incolla (Ctrl+V o Cmd+V). La prima riga deve essere un commento con il copyright e subito dopo \"//@version=6\"." },
          { t: "Salva lo script", d: "Clicca l'icona del dischetto (\"Salva\") in alto a destra dell'editor. Puoi tenere il nome proposto o chiamarlo \"Zone Trader XAU\"." },
          { t: "Aggiungilo al grafico", d: "Clicca \"Aggiungi al grafico\" (\"Add to chart\"), il pulsante in alto a destra dell'editor. Se tutto è andato bene l'indicatore compare subito sul grafico con il nome \"ZT XAU v1\" in alto a sinistra." },
          { t: "Controlla di vedere le zone", d: "Scorri il grafico all'indietro (trascina verso destra) fino a vedere rettangoli verdi e rossi: sono le zone calcolate su H4. Se non ne vedi, guarda la sezione \"Problemi comuni\" qui sotto." },
        ],
        note: "Una volta aggiunto, l'indicatore resta sul tuo layout di TradingView: la prossima volta basta riaprire il grafico. Se cambi simbolo o timeframe l'indicatore si ricalcola da solo.",
      },
      {
        id: "avvisi",
        title: "5. Ricevere una notifica quando compare un segnale",
        steps: [
          { t: "Apri il pannello degli avvisi", d: "Clic destro in un punto qualsiasi del grafico e scegli \"Aggiungi avviso\", oppure clicca l'icona a forma di sveglia nella barra a destra." },
          { t: "Scegli la condizione", d: "Nel menu \"Condizione\" seleziona \"Zone Trader XAU v1.0 - Clean Indicator (ZT XAU v1)\", poi scegli \"BUY signal\" oppure \"SELL signal\". Per avere entrambi crea due avvisi." },
          { t: "Imposta la frequenza", d: "Scegli \"Una volta per chiusura barra\" (in inglese \"Once per bar close\"). Il segnale nasce solo a candela chiusa, quindi l'avviso arriva una volta sola, alla chiusura della candela che ha toccato la zona." },
          { t: "Scegli come essere avvisato", d: "Puoi ricevere un pop-up, un suono, un'email o una notifica sull'app mobile di TradingView (se le notifiche push sono attive). Poi clicca \"Crea\". Gli avvisi su TradingView hanno un numero massimo e una scadenza in base al piano: se smettono di arrivare controlla che non siano scaduti." },
        ],
        note: "TradingView sul telefono: se salvi lo script sul tuo account da computer, lo stesso indicatore funziona anche nell'app mobile con lo stesso account. Gli avvisi li gestisce TradingView, quindi arrivano anche sul telefono se hai attivato le notifiche.",
      },
      {
        id: "esempio",
        title: "6. Come leggere un segnale: un esempio con numeri",
        intro: [
          "Impostazioni predefinite, grafico dell'oro a 1 ora. Una candela H4 rialzista con corpo di oltre 15 $ ha creato una zona di domanda che va da 4.100,00 a 4.112,00. Più tardi il prezzo scende e tocca la zona: la candela da 1 ora del contatto chiude a 4.108,00.",
        ],
        bullets: [
          "Compare l'etichetta BUY verde e l'entry è 4.108,00 (modello \"Close\": chiusura della candela del segnale).",
          "Lo stop loss è a 150 pips, cioè 15 $, sotto l'entry: 4.093,00. Il rischio del piano è quindi 15 $ per oncia.",
          "Se non c'è nessuna zona di offerta fresca e abbastanza lontana, il TP3 usa il rapporto di riserva 3:1 e sta a 4.108 + 45 = 4.153,00.",
          "TP1 e TP2 stanno a un terzo e a due terzi del percorso: TP1 = 4.123,00 (1R) e TP2 = 4.138,00 (2R).",
          "Se invece esiste una zona di offerta fresca sopra l'entry con un rapporto rischio/rendimento di almeno 1:1, il TP3 è il bordo inferiore di quella zona meno il margine di 5 pips (0,50 $), e TP1 e TP2 dividono in tre parti quella distanza.",
          "Il piano si chiude quando il prezzo tocca 4.153,00 (TP3) o 4.093,00 (stop). Se il TP3 era una zona, quella zona diventa grigia.",
        ],
        note: "I numeri sono un esempio illustrativo, non un risultato reale né una previsione. L'indicatore calcola i livelli: eseguire l'ordine, dimensionare la posizione e decidere se prendere il segnale spetta a te.",
      },
      {
        id: "impostazioni",
        title: "7. Tutte le impostazioni spiegate",
        intro: ["Clicca l'ingranaggio accanto al nome \"ZT XAU v1\" sul grafico. I nomi sono in inglese come in TradingView; tra parentesi il valore predefinito."],
        collapsed: true,
        rowHeads: ["Impostazione", "Predefinito", "A cosa serve"],
        rows: [
          { a: "Risk / Target", b: "", c: "" },
          { a: "Pip size", b: "0,10", c: "Valore di 1 pip in prezzo. Sull'oro 0,10 (1 pip = 0,10 $). Se lo usi su altri mercati cambialo (per esempio 0,0001 sul forex a 5 decimali)." },
          { a: "Reference stop loss in pips", b: "150", c: "Distanza dello stop dall'entry quando la modalità è \"Fixed pips\". 150 pips = 15 $ sull'oro." },
          { a: "Fallback RR", b: "3,0", c: "Rapporto rischio/rendimento usato per il TP3 quando non c'è una zona bersaglio (o se scegli \"Fixed RR\")." },
          { a: "Take profit mode", b: "Zone-to-zone or RR", c: "\"Fixed RR\": TP3 sempre a RR fisso. \"Zone-to-zone\": TP3 solo sulla zona opposta più vicina (se non c'è, nessun piano). \"Zone-to-zone or RR\": zona opposta se esiste, altrimenti RR fisso." },
          { a: "Minimum zone-to-zone RR", b: "1,0", c: "La zona opposta diventa bersaglio solo se offre almeno questo rapporto rischio/rendimento." },
          { a: "Zone target buffer in pips", b: "5", c: "Margine prima del bordo della zona opposta: il TP3 si ferma qualche pip prima." },
          { a: "Zone detection", b: "", c: "" },
          { a: "Zone source timeframe", b: "240 (H4)", c: "Timeframe su cui si cercano gli impulsi e si calcolano le zone, indipendentemente da quello del grafico." },
          { a: "Minimum impulse body in pips", b: "150", c: "Corpo minimo della candela impulsiva. Più è alto, meno zone (e più forti); più è basso, più zone." },
          { a: "Base candle search bars", b: "5", c: "Quante candele prima dell'impulso cercare la base (la candela di segno opposto più vicina)." },
          { a: "Maximum zone age in bars", b: "50", c: "Dopo quante candele del timeframe sorgente una zona scade e sparisce." },
          { a: "Maximum zones per side", b: "4", c: "Numero massimo di zone di domanda e di offerta tenute sul grafico; le più vecchie vengono rimosse." },
          { a: "Invalidation mode", b: "Close", c: "\"Close\": la zona sparisce se una candela del timeframe sorgente chiude oltre il suo lato opposto; \"Wick\": basta che l'ombra lo superi." },
          { a: "Invalidation buffer in pips", b: "0", c: "Margine aggiuntivo prima di considerare la zona invalidata." },
          { a: "One trade signal per zone", b: "Attivo", c: "Una zona può generare un solo segnale. Disattivandolo, la stessa zona può segnalare più volte." },
          { a: "Volume profile filter", b: "", c: "" },
          { a: "Use volume profile filter", b: "Spento", c: "Se attivo, crea solo le zone che si trovano vicino a un nodo ad alto volume, e lo segna con una linea gialla (\"SUPPORT + POC\" o \"RESISTANCE + POC\")." },
          { a: "Profile lookback bars", b: "120", c: "Quante candele del timeframe sorgente usare per costruire il profilo di volume." },
          { a: "Profile bins", b: "24", c: "In quante fasce di prezzo si divide il profilo." },
          { a: "HVN threshold % of POC", b: "70", c: "Una fascia è un nodo ad alto volume (HVN) se ha almeno questa percentuale del volume della fascia più scambiata (POC)." },
          { a: "Max zone distance from node in pips", b: "50", c: "Distanza massima tra la zona e il nodo perché la zona venga tenuta." },
          { a: "Signals", b: "", c: "" },
          { a: "Trade direction", b: "Both", c: "\"Both\", \"Long only\" (solo BUY) o \"Short only\" (solo SELL)." },
          { a: "Use session filter", b: "Spento", c: "Se attivo, i segnali compaiono solo nella fascia oraria indicata." },
          { a: "Trading session", b: "0900-2200", c: "Fascia oraria (nel fuso del grafico) in cui sono ammessi i segnali, se il filtro è attivo." },
          { a: "Trade plan", b: "", c: "" },
          { a: "Entry price model", b: "Close", c: "\"Close\": chiusura della candela del segnale; \"Zone midpoint\": metà della zona; \"Zone edge\": bordo della zona da cui il prezzo rientra." },
          { a: "Stop loss mode", b: "Fixed pips", c: "\"Fixed pips\": stop alla distanza fissa dell'impostazione sopra; \"Beyond zone\": oltre il lato opposto della zona (se non è valido, torna allo stop fisso)." },
          { a: "Beyond-zone SL buffer in pips", b: "5", c: "Margine oltre la zona quando lo stop è \"Beyond zone\"." },
          { a: "Visual", b: "", c: "" },
          { a: "Show zones", b: "Attivo", c: "Mostra o nasconde i rettangoli delle zone (i segnali restano)." },
          { a: "Show current trade plan", b: "Attivo", c: "Mostra o nasconde etichetta e linee del piano." },
          { a: "Show dashboard", b: "Spento", c: "Mostra il pannello di riepilogo in alto a destra." },
          { a: "Colori", b: "", c: "Riempimento e bordo delle zone di domanda, offerta e mitigate." },
        ],
      },
      {
        id: "filtro-volume",
        title: "8. Il filtro Volume profile (opzionale)",
        intro: [
          "Il filtro costruisce un profilo di volume approssimato: prende le ultime candele del timeframe sorgente (120 di default), divide il range di prezzo in 24 fasce, somma in ogni fascia il volume delle candele e individua i nodi ad alto volume, cioè le fasce con almeno il 70% del volume della più scambiata. Una zona viene tenuta solo se è entro 50 pips (5 $) da uno di questi nodi.",
          "Attenzione: usa il volume del tuo feed dati. Sull'oro CFD di solito è volume a tick (numero di variazioni di prezzo), non volume realmente scambiato, quindi il filtro è un'approssimazione. Non è un filtro collaudato: provalo e valuta tu se ti serve. Per default è spento.",
        ],
      },
      {
        id: "problemi",
        title: "9. Problemi comuni e soluzioni",
        collapsed: true,
        rowHeads: ["Problema", "Cosa controllare"],
        rows: [
          { a: "Non vedo nessuna zona", b: "Scorri il grafico all'indietro: le zone sono sul passato recente. Controlla di essere su un grafico dell'oro (con altri mercati devi cambiare \"Pip size\" e la soglia dell'impulso). Prova ad abbassare \"Minimum impulse body in pips\" o ad alzare \"Maximum zone age in bars\". Con il piano gratuito TradingView carica meno storico: potresti vedere meno zone." },
          { a: "\"Aggiungi al grafico\" non compare o c'è un errore di compilazione", b: "Quasi sempre il codice è stato copiato in parte o è rimasto del testo vecchio. Cancella tutto nell'editor, usa di nuovo \"Copia codice\" e incolla. La prima riga utile deve essere \"//@version=6\" e l'ultima riga deve chiudere con \"clearAllTradePlans()\". Se l'errore resta, scrivici la riga che TradingView segnala." },
          { a: "Ho un avviso sul numero massimo di indicatori", b: "Il piano gratuito di TradingView limita gli indicatori per grafico. Rimuovi un altro indicatore (clic destro > Rimuovi) oppure usa un layout diverso." },
          { a: "Vedo le zone ma nessun segnale", b: "Un segnale compare solo quando il prezzo tocca una zona valida e non scaduta, non mitigata, non già usata (con \"One trade signal per zone\" attivo), la direzione e la sessione scelte lo consentono e NON c'è già un piano attivo (finché un piano non arriva a TP3 o stop, non ne parte un altro)." },
          { a: "Il segnale è sparito o è diverso dopo aver ricaricato", b: "Il segnale e il piano di trade vengono creati solo a candela chiusa e poi restano fissi, quindi non dovrebbero cambiare. Se vedi una differenza, controlla di essere sullo stesso timeframe e sullo stesso simbolo e di avere la stessa versione del codice. Imposta gli avvisi su \"Una volta per chiusura barra\"." },
          { a: "Le linee del piano sono scomparse", b: "Il piano si chiude quando il prezzo tocca il TP3 o lo stop e le linee vengono rimosse." },
          { a: "Una zona è diventata grigia", b: "È una zona mitigata: era il TP3 di un piano andato a segno. Non genera più segnali." },
          { a: "L'indicatore è lento", b: "Tieni spento il filtro Volume profile, riduci \"Maximum zones per side\" o usa un grafico con meno storico." },
          { a: "Voglio usarlo su un altro mercato", b: "Cambia \"Pip size\" (per esempio 0,0001 sul forex a 5 decimali, 1 sul Bitcoin) e la soglia dell'impulso e lo stop in pips in modo che siano proporzionati alla volatilità dello strumento. I valori predefiniti non sono adatti a mercati diversi dall'oro." },
          { a: "Come aggiorno o recupero il codice", b: "Questa pagina e il link nell'email restano validi: riapri il link, copia di nuovo il codice, incollalo nello stesso script del Pine Editor sostituendo tutto e salva." },
        ],
      },
      {
        id: "novita-v1",
        title: "10. Novità e limiti della versione 1.0",
        collapsed: true,
        bullets: [
          "Il motore operativo è quello di sempre: zone da candele di impulso, zone di domanda verdi e di offerta rosse, TP3 zone-to-zone quando c'è una zona opposta valida, rapporto fisso come riserva, TP1 e TP2 a un terzo e a due terzi del percorso, una sola operazione grafica attiva alla volta.",
          "Il piano di trade viene creato solo su candela confermata. Entry, stop e TP restano fissi dopo la comparsa del segnale e il piano si cancella solo a TP3 o stop.",
          "Tolti gli elementi da strategia TradingView: niente etichette EXIT, niente marker di backtest.",
          "Dashboard, filtro Volume profile e filtro di sessione ci sono ma sono spenti di default, per un grafico più pulito.",
          "Limiti: è un indicatore, non un esecutore automatico; non garantisce profitti; va provato sul simbolo, sul broker/feed e sul timeframe che usi tu.",
        ],
      },
    ],
    disclaimerTitle: "Cosa NON fa e avvertenze",
    disclaimer: [
      "Non apre né chiude operazioni, non gestisce il rischio e non esegue ordini: disegna zone e livelli. L'esecuzione, la dimensione della posizione e ogni decisione di trading sono tue.",
      "Non include risultati, backtest né previsioni. I livelli sono calcolati con regole oggettive ma non c'è garanzia che il prezzo li rispetti. I risultati passati non garantiscono quelli futuri.",
      "Provalo prima su un conto demo o in replay, senza capitale reale, e controlla che le zone e i livelli siano quelli che ti aspetti sul tuo broker (quotazione, decimali e orari possono differire).",
      "Il trading comporta il rischio di perdere il capitale investito. Questo strumento ha scopo educativo e informativo e non è consulenza finanziaria.",
    ],
  },
  en: {
    tocTitle: "On this page",
    quickTitle: "In short",
    quick: [
      "You bought Zone Trader XAU v1.0: a Pine Script v6 indicator for TradingView, built for gold (XAUUSD). It does not place orders: it shows zones, signal, entry, stop loss and TP1/TP2/TP3.",
      "The full code is further down: copy it, paste it into TradingView's Pine Editor and add it to your chart. It takes about 5 minutes, even starting from zero.",
      "This page stays valid (the link is also in your email): you can come back to the code and the guide any time.",
    ],
    sections: [
      {
        id: "what-it-does",
        title: "1. What the indicator does",
        intro: [
          "Zone Trader XAU does not open trades and is not an automated system: it draws price areas (zones) on the chart and, when price touches them, shows a BUY or SELL label with a ready-made trade plan (entry, stop loss and three take profits). The decisions stay yours.",
          "The logic is always the same, in five steps:",
        ],
        steps: [
          { t: "It looks for an impulsive move", d: "It watches the candles of the source timeframe (H4 by default, even if your chart is on a smaller timeframe). If the last closed candle has a body of at least 150 pips (that is $15 on gold, because 1 pip = $0.10), it counts as an impulse." },
          { t: "It draws the zone", d: "It goes back to the nearest opposite-colour candle before the impulse (within the last 5 candles): the base the move started from. After a bullish impulse the base is the last bearish candle and a demand zone is created (green, for BUYs). After a bearish impulse the base is the last bullish candle and a supply zone is created (red, for SELLs). For demand the zone spans from the base candle's low to the top of its body; for supply from the bottom of its body to its high." },
          { t: "It waits for price to touch it", d: "While the zone is valid, when a candle on your chart touches it and closes, the BUY label (green zone) or SELL label (red zone) appears and, if you want, the alert fires. By default each zone gives one signal only, and a signal only comes when no plan is already active." },
          { t: "It plots the plan", d: "It draws entry, stop loss and three take profits. The plan is only created on a closed candle: then entry, stop and TPs stay fixed, with the lines extended to the right. It stays on the chart until price reaches TP3 or the stop: then the lines disappear and the indicator is ready for a new signal. Only one chart trade is active at a time." },
          { t: "It retires old zones", d: "A zone stops being valid when it expires (50 source-timeframe candles by default), when it is broken (on close or on wick, your choice) or when it is mitigated, i.e. used as the final target of a plan that reached it." },
        ],
      },
      {
        id: "legend",
        title: "2. What you see on the chart (legend)",
        rowHeads: ["Element", "What it looks like", "What it means"],
        rows: [
          { a: "Demand zone", b: "Green rectangle", c: "Area a bullish move started from: the indicator looks for a BUY when price comes back to it." },
          { a: "Supply zone", b: "Red rectangle", c: "Area a bearish move started from: the indicator looks for a SELL when price comes back to it." },
          { a: "Mitigated zone", b: "Grey rectangle", c: "A zone already used as the final target (TP3) of a plan that got there: it no longer gives signals and is no longer a target." },
          { a: "BUY / SELL label", b: "Green below price / red above price", c: "The signal: price has touched a valid zone." },
          { a: "ENTRY", b: "Blue line", c: "Entry price of the plan (by default the close of the signal candle)." },
          { a: "SL", b: "Red line", c: "Stop loss of the plan (by default 150 pips, i.e. $15, from the entry)." },
          { a: "TP1, TP2", b: "Green lines", c: "Intermediate levels at one third and two thirds of the way to TP3. They are references for partial exits: the indicator does not treat them as exits." },
          { a: "TP3", b: "Lime, thicker line", c: "Final target: the nearest opposite zone or a fixed risk/reward ratio (3 by default). When price reaches it, the plan closes." },
          { a: "Yellow line + label", b: "\"SUPPORT + POC\" or \"RESISTANCE + POC\"", c: "Only with the Volume profile filter on: the high-volume node near the zone." },
          { a: "Top-right panel", b: "Dark table", c: "Optional summary (fresh and mitigated zones, active plan, timeframe, direction, volume filter, TP mode). Off by default." },
        ],
      },
      {
        id: "recommended-setup",
        title: "3. Recommended setup",
        intro: ["These are the values the indicator is designed to be used with. They are already the defaults, so you don't need to change anything to start."],
        bullets: [
          "Market: XAUUSD.",
          "Chart timeframe: H1 or H4.",
          "Zone timeframe: 4H (the \"Zone source timeframe\" setting = 240, the default).",
          "Take profit: \"Zone-to-zone or RR\" (default).",
          "Dashboard: off by default, to keep the chart clean.",
          "Volume profile filter: off by default. Turn it on only if you want to filter zones using volume nodes.",
          "Before using it with real money, test it on the symbol, broker/data feed and timeframe you will actually use: quotes and trading hours can differ between feeds.",
        ],
      },
      {
        id: "install",
        title: "4. Step-by-step installation (even if you start from zero)",
        intro: ["You only need a browser (or the TradingView desktop app) on a computer. The Pine Editor is not in the smartphone app: on your phone you will see the indicator once installed, but installation is done from a computer."],
        steps: [
          { t: "Create or open your TradingView account", d: "Go to tradingview.com. If you have no account click \"Sign up\" at the top right and create a free one (just an email). No paid plan is needed." },
          { t: "Open the gold chart", d: "Open a chart. At the top left click the instrument name and search for XAUUSD. Pick the one from the broker you use (for example OANDA:XAUUSD) or, for a generic view, TVC:GOLD. The indicator's defaults are tuned for gold quoted in dollars, with 1 pip = $0.10." },
          { t: "Pick a timeframe", d: "At the top, next to the instrument name, choose the chart timeframe. The recommended chart timeframe is H1 or H4. Zones are always calculated on H4 anyway." },
          { t: "Open the Pine Editor", d: "At the bottom of the chart page there's a row of tabs (Pine Editor, Strategy Tester, Trading Panel...). Click \"Pine Editor\". If you don't see it, click the arrow at the bottom centre or the three-dot menu to open the panel. The Pine Editor opens with a small sample script." },
          { t: "Delete the sample code", d: "Click inside the editor, select all (Ctrl+A on Windows, Cmd+A on Mac) and press Delete/Backspace. The editor must be completely empty." },
          { t: "Copy the code below and paste it", d: "Click \"Copy code\" in the box further down (or download the .pine file and open it in a text editor). Then go back to the Pine Editor and paste (Ctrl+V or Cmd+V). The first line should be a copyright comment, right followed by \"//@version=6\"." },
          { t: "Save the script", d: "Click the floppy-disk icon (\"Save\") at the top right of the editor. You can keep the suggested name or call it \"Zone Trader XAU\"." },
          { t: "Add it to the chart", d: "Click \"Add to chart\", the button at the top right of the editor. If all went well the indicator appears on the chart right away with the name \"ZT XAU v1\" at the top left." },
          { t: "Check that you see zones", d: "Scroll the chart back in time (drag to the right) until you see green and red rectangles: those are the zones calculated on H4. If you see none, read the \"Common problems\" section below." },
        ],
        note: "Once added, the indicator stays in your TradingView layout: next time just reopen the chart. If you change symbol or timeframe, the indicator recalculates by itself.",
      },
      {
        id: "alerts",
        title: "5. Getting notified when a signal appears",
        steps: [
          { t: "Open the alerts panel", d: "Right-click anywhere on the chart and choose \"Add alert\", or click the alarm-clock icon in the right sidebar." },
          { t: "Choose the condition", d: "In the \"Condition\" dropdown select \"Zone Trader XAU v1.0 - Clean Indicator (ZT XAU v1)\", then \"BUY signal\" or \"SELL signal\". Create two alerts to get both." },
          { t: "Set the frequency", d: "Choose \"Once per bar close\". The signal is only created on a closed candle, so the alert arrives once, when the candle that touched the zone closes." },
          { t: "Choose how to be notified", d: "You can get a pop-up, a sound, an email or a notification on TradingView's mobile app (if push notifications are on). Then click \"Create\". TradingView alerts have a maximum number and an expiry depending on your plan: if they stop arriving, check they haven't expired." },
        ],
        note: "TradingView on your phone: if you save the script to your TradingView account from a computer, the same indicator also works in the mobile app with the same account. Alerts are handled by TradingView, so they also reach your phone if notifications are enabled.",
      },
      {
        id: "example",
        title: "6. How to read a signal: an example with numbers",
        intro: [
          "Default settings, gold on a 1-hour chart. A bullish H4 candle with a body of over $15 has created a demand zone from 4,100.00 to 4,112.00. Later price drops and touches the zone: the 1-hour candle of the touch closes at 4,108.00.",
        ],
        bullets: [
          "The green BUY label appears and the entry is 4,108.00 (\"Close\" model: close of the signal candle).",
          "The stop loss is 150 pips, i.e. $15, below the entry: 4,093.00. The plan's risk is therefore $15 per ounce.",
          "If there is no fresh supply zone far enough away, TP3 uses the fallback 3:1 ratio and sits at 4,108 + 45 = 4,153.00.",
          "TP1 and TP2 sit at one third and two thirds of the way: TP1 = 4,123.00 (1R) and TP2 = 4,138.00 (2R).",
          "If instead a fresh supply zone exists above the entry with a risk/reward of at least 1:1, TP3 is the bottom edge of that zone minus the 5-pip ($0.50) buffer, and TP1 and TP2 split that distance in three.",
          "The plan closes when price touches 4,153.00 (TP3) or 4,093.00 (stop). If TP3 was a zone, that zone turns grey.",
        ],
        note: "The numbers are an illustrative example, not a real result nor a forecast. The indicator calculates the levels: placing the order, sizing the position and deciding whether to take the signal is up to you.",
      },
      {
        id: "settings",
        title: "7. Every setting explained",
        intro: ["Click the gear next to the \"ZT XAU v1\" name on the chart. Names are in English, as in TradingView; the default is in brackets."],
        collapsed: true,
        rowHeads: ["Setting", "Default", "What it does"],
        rows: [
          { a: "Risk / Target", b: "", c: "" },
          { a: "Pip size", b: "0.10", c: "Value of 1 pip in price. On gold 0.10 (1 pip = $0.10). If you use it on other markets change it (for example 0.0001 on 5-decimal forex)." },
          { a: "Reference stop loss in pips", b: "150", c: "Stop distance from the entry when the mode is \"Fixed pips\". 150 pips = $15 on gold." },
          { a: "Fallback RR", b: "3.0", c: "Risk/reward ratio used for TP3 when there is no target zone (or if you pick \"Fixed RR\")." },
          { a: "Take profit mode", b: "Zone-to-zone or RR", c: "\"Fixed RR\": TP3 always at a fixed RR. \"Zone-to-zone\": TP3 only on the nearest opposite zone (if none, no plan). \"Zone-to-zone or RR\": opposite zone if there is one, otherwise fixed RR." },
          { a: "Minimum zone-to-zone RR", b: "1.0", c: "The opposite zone becomes a target only if it offers at least this risk/reward." },
          { a: "Zone target buffer in pips", b: "5", c: "Margin before the opposite zone's edge: TP3 stops a few pips short." },
          { a: "Zone detection", b: "", c: "" },
          { a: "Zone source timeframe", b: "240 (H4)", c: "Timeframe on which impulses are found and zones are calculated, regardless of the chart timeframe." },
          { a: "Minimum impulse body in pips", b: "150", c: "Minimum body of the impulsive candle. Higher = fewer (and stronger) zones; lower = more zones." },
          { a: "Base candle search bars", b: "5", c: "How many candles before the impulse to look for the base (the nearest opposite-colour candle)." },
          { a: "Maximum zone age in bars", b: "50", c: "After how many source-timeframe candles a zone expires and disappears." },
          { a: "Maximum zones per side", b: "4", c: "Maximum number of demand and supply zones kept on the chart; older ones are removed." },
          { a: "Invalidation mode", b: "Close", c: "\"Close\": the zone disappears if a source-timeframe candle closes beyond its far side; \"Wick\": the wick is enough." },
          { a: "Invalidation buffer in pips", b: "0", c: "Extra margin before a zone is considered invalidated." },
          { a: "One trade signal per zone", b: "On", c: "A zone can give only one signal. Turn it off and the same zone can signal several times." },
          { a: "Volume profile filter", b: "", c: "" },
          { a: "Use volume profile filter", b: "Off", c: "If on, only zones close to a high-volume node are created, and the node is marked with a yellow line (\"SUPPORT + POC\" or \"RESISTANCE + POC\")." },
          { a: "Profile lookback bars", b: "120", c: "How many source-timeframe candles are used to build the volume profile." },
          { a: "Profile bins", b: "24", c: "How many price bands the profile is split into." },
          { a: "HVN threshold % of POC", b: "70", c: "A band is a high-volume node (HVN) if it has at least this percentage of the volume of the most traded band (POC)." },
          { a: "Max zone distance from node in pips", b: "50", c: "Maximum distance between the zone and the node for the zone to be kept." },
          { a: "Signals", b: "", c: "" },
          { a: "Trade direction", b: "Both", c: "\"Both\", \"Long only\" (BUY only) or \"Short only\" (SELL only)." },
          { a: "Use session filter", b: "Off", c: "If on, signals only appear within the time window below." },
          { a: "Trading session", b: "0900-2200", c: "Time window (in the chart's time zone) in which signals are allowed, if the filter is on." },
          { a: "Trade plan", b: "", c: "" },
          { a: "Entry price model", b: "Close", c: "\"Close\": close of the signal candle; \"Zone midpoint\": middle of the zone; \"Zone edge\": the zone edge price re-enters from." },
          { a: "Stop loss mode", b: "Fixed pips", c: "\"Fixed pips\": stop at the fixed distance set above; \"Beyond zone\": beyond the zone's far side (if invalid, falls back to the fixed stop)." },
          { a: "Beyond-zone SL buffer in pips", b: "5", c: "Margin beyond the zone when the stop is \"Beyond zone\"." },
          { a: "Visual", b: "", c: "" },
          { a: "Show zones", b: "On", c: "Show or hide the zone rectangles (signals stay)." },
          { a: "Show current trade plan", b: "On", c: "Show or hide the plan's label and lines." },
          { a: "Show dashboard", b: "Off", c: "Show the summary panel at the top right." },
          { a: "Colours", b: "", c: "Fill and border of demand, supply and mitigated zones." },
        ],
      },
      {
        id: "volume-filter",
        title: "8. The Volume profile filter (optional)",
        intro: [
          "The filter builds an approximate volume profile: it takes the latest candles of the source timeframe (120 by default), splits the price range into 24 bands, sums the candles' volume into each band and finds the high-volume nodes, i.e. bands with at least 70% of the volume of the most traded one. A zone is kept only if it is within 50 pips ($5) of one of these nodes.",
          "Note: it uses your data feed's volume. On CFD gold that is usually tick volume (number of price changes), not truly traded volume, so the filter is an approximation. It is not a tested filter: try it and decide whether you need it. It is off by default.",
        ],
      },
      {
        id: "problems",
        title: "9. Common problems and fixes",
        collapsed: true,
        rowHeads: ["Problem", "What to check"],
        rows: [
          { a: "I don't see any zone", b: "Scroll the chart back: zones are in the recent past. Check you are on a gold chart (on other markets you must change \"Pip size\" and the impulse threshold). Try lowering \"Minimum impulse body in pips\" or raising \"Maximum zone age in bars\". On TradingView's free plan less history is loaded: you may see fewer zones." },
          { a: "\"Add to chart\" doesn't appear or there's a compile error", b: "Almost always the code was copied partially or old text is left over. Delete everything in the editor, use \"Copy code\" again and paste. The first useful line must be \"//@version=6\" and the last line must end with \"clearAllTradePlans()\". If the error stays, send us the line TradingView reports." },
          { a: "I get a warning about the maximum number of indicators", b: "TradingView's free plan limits indicators per chart. Remove another indicator (right-click > Remove) or use a different layout." },
          { a: "I see zones but no signal", b: "A signal only appears when price touches a valid zone that is not expired, not mitigated, not already used (with \"One trade signal per zone\" on), the chosen direction and session allow it and there is NO active plan already (until a plan reaches TP3 or stop, no other starts)." },
          { a: "The signal disappeared or is different after reloading", b: "The signal and the trade plan are only created on a closed candle and then stay fixed, so they should not change. If you see a difference, check you are on the same timeframe and symbol and have the same version of the code. Set alerts to \"Once per bar close\"." },
          { a: "The plan lines disappeared", b: "The plan closes when price touches TP3 or the stop and the lines are removed." },
          { a: "A zone turned grey", b: "It is a mitigated zone: it was the TP3 of a plan that got there. It no longer gives signals." },
          { a: "The indicator is slow", b: "Keep the Volume profile filter off, lower \"Maximum zones per side\" or use a chart with less history." },
          { a: "I want to use it on another market", b: "Change \"Pip size\" (for example 0.0001 on 5-decimal forex, 1 on Bitcoin) and the impulse threshold and stop in pips so they are proportional to the instrument's volatility. The defaults are not suited to markets other than gold." },
          { a: "How do I update or get the code again", b: "This page and the link in your email stay valid: reopen the link, copy the code again, paste it into the same Pine Editor script replacing everything and save." },
        ],
      },
      {
        id: "v1-notes",
        title: "10. What's new and limits of version 1.0",
        collapsed: true,
        bullets: [
          "The operating engine is the same as ever: zones from impulse candles, green demand zones and red supply zones, zone-to-zone TP3 when a valid opposite zone exists, fixed ratio as fallback, TP1 and TP2 at one third and two thirds of the way, one active chart trade at a time.",
          "The trade plan is only created on a confirmed candle. Entry, stop and TPs stay fixed after the signal appears and the plan is only cleared at TP3 or the stop.",
          "TradingView strategy elements removed: no EXIT labels, no backtest markers.",
          "Dashboard, Volume profile filter and session filter are there but off by default, for a cleaner chart.",
          "Limits: it is an indicator, not an automatic executor; it does not guarantee profit; test it on the symbol, broker/data feed and timeframe you use.",
        ],
      },
    ],
    disclaimerTitle: "What it does NOT do, and warnings",
    disclaimer: [
      "It does not open or close trades, manage risk or execute orders: it draws zones and levels. Execution, position size and every trading decision are yours.",
      "It includes no results, backtests or forecasts. Levels are calculated with objective rules but there is no guarantee price will respect them. Past results do not guarantee future results.",
      "Try it first on a demo account or in replay, with no real capital, and check that zones and levels are what you expect on your broker (quotes, decimals and hours may differ).",
      "Trading involves the risk of losing your capital. This tool is educational and informational and is not financial advice.",
    ],
  },
};
