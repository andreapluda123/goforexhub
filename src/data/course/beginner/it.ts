import type { CourseModule } from "../types";

export const modules: CourseModule[] = [
  {
    title: "Modulo 1 — Le basi del forex",
    summary: "Cos'è il mercato dei cambi, come si leggono le quotazioni e come si calcolano pip, lotti e leva.",
    lessons: [
      {
        slug: "come-funziona-il-forex",
        title: "Come funziona il mercato forex",
        summary: "Cos'è il forex, chi lo compone, quando è aperto e perché si muove.",
        minutes: 7,
        blocks: [
          { h: "Cos'è il forex", p: [
            "Il forex (foreign exchange) è il mercato in cui si scambiano le valute. Non ha una sede unica: è un mercato decentralizzato, con banche, fondi, aziende, banche centrali e trader retail collegati elettronicamente. È il mercato più liquido al mondo, con volumi giornalieri nell'ordine di migliaia di miliardi di dollari."] },
          { h: "Perché le valute si muovono", ul: [
            "Tassi di interesse e politiche delle banche centrali",
            "Dati economici: inflazione, occupazione, crescita",
            "Flussi commerciali e di capitale",
            "Eventi politici e sentiment di rischio"] },
          { h: "Orari di mercato", p: [
            "Il forex è aperto dal lunedì al venerdì, 24 ore su 24, seguendo le sessioni di Sydney, Tokyo, Londra e New York. Il movimento è maggiore quando si sovrappongono Londra e New York."] },
          { h: "Cosa fa un trader retail", p: [
            "Speculando sulle variazioni di prezzo, compra una valuta sperando che salga rispetto a un'altra (long) o la vende sperando che scenda (short). Di solito lo fa tramite CFD offerti da un broker, senza consegna fisica delle valute."] },
          { h: "Esercizio", ul: [
            "Apri un grafico di EUR/USD e individua le ore in cui il prezzo si muove di più durante il giorno",
            "Scrivi cosa è successo attorno a un annuncio importante nel calendario economico"] },
        ],
      },
      {
        slug: "coppie-di-valute-e-quotazioni",
        title: "Coppie di valute, bid, ask e spread",
        summary: "Come si legge una quotazione e da dove nasce il costo di ogni operazione.",
        minutes: 7,
        blocks: [
          { h: "La coppia", p: [
            "Le valute si scambiano in coppie. In EUR/USD, l'euro è la valuta base e il dollaro la valuta quotata. Se EUR/USD vale 1,1000, un euro costa 1,10 dollari. Comprare la coppia significa comprare euro e vendere dollari."] },
          { h: "Major, minor ed exotic", ul: [
            "Major: coppie con il dollaro USA (EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD, NZD/USD)",
            "Minor o cross: senza dollaro (EUR/GBP, EUR/JPY, GBP/JPY)",
            "Exotic: una major con una valuta di un mercato emergente, con spread maggiori"] },
          { h: "Bid, ask e spread", p: [
            "Il prezzo bid è quello a cui puoi vendere, l'ask quello a cui puoi comprare. La differenza è lo spread, il costo implicito di ogni operazione: entri già in leggera perdita e il prezzo deve muoversi almeno dello spread per andare in pareggio."] },
          { h: "Altri costi", ul: [
            "Commissioni (su alcuni conti)",
            "Swap: interesse per tenere le posizioni aperte durante la notte",
            "Slippage: differenza tra prezzo richiesto e prezzo eseguito nei momenti volatili"] },
          { h: "Esercizio", ul: [
            "Confronta lo spread di tre coppie sulla piattaforma demo del tuo broker in ore diverse",
            "Calcola quanto costa in pip e in denaro aprire 0,10 lotti su ciascuna"] },
        ],
      },
      {
        slug: "pip-lotti-e-leva",
        title: "Pip, lotti e leva",
        summary: "Le tre unità di misura da capire prima di aprire una posizione.",
        minutes: 8,
        blocks: [
          { h: "Il pip", p: [
            "Il pip è l'unità di movimento: 0,0001 per quasi tutte le coppie e 0,01 per quelle con lo yen. Se EUR/USD passa da 1,1000 a 1,1025 ha guadagnato 25 pip."] },
          { h: "Il lotto", p: [
            "Un lotto standard vale 100.000 unità della valuta base; un mini lotto 10.000 (0,1 lotti); un micro lotto 1.000 (0,01 lotti). Su EUR/USD, con un conto in dollari, 1 pip vale circa 10 dollari per lotto standard, 1 dollaro per mini lotto e 0,10 dollari per micro lotto."] },
          { h: "La leva", p: [
            "La leva permette di controllare una posizione più grande del capitale: con leva 1:30 e 1.000 euro puoi aprire una posizione nominale di 30.000. Amplifica guadagni e perdite. Il margine è la somma bloccata dal broker per mantenere la posizione."] },
          { h: "Errore tipico dei principianti", p: [
            "Aprire la posizione più grande consentita dalla leva. Il rischio reale dipende dalla dimensione della posizione e dallo stop loss, non dalla leva massima. Nella lezione sulla gestione del rischio vedrai come calcolarlo."] },
          { h: "Esercizio", ul: [
            "Usa il calcolatore del valore del pip per una coppia con lo yen e una senza",
            "Calcola il margine richiesto per 0,5 lotti su EUR/USD con leva 1:30"] },
        ],
      },
      {
        slug: "broker-conti-e-piattaforme",
        title: "Broker, conti e piattaforme",
        summary: "Come scegliere un broker regolamentato, che conto aprire e quale piattaforma usare.",
        minutes: 7,
        blocks: [
          { h: "Regolamentazione", p: [
            "Scegli un broker regolamentato da un'autorità riconosciuta (per esempio CySEC, FCA, ASIC, BaFin, o la Consob per l'Italia) e verifica il numero di autorizzazione sul sito dell'autorità, non sul sito del broker. I fondi dei clienti devono essere segregati."] },
          { h: "Cosa confrontare", ul: [
            "Spread e commissioni sugli strumenti che operi",
            "Qualità dell'esecuzione e slippage",
            "Leva e protezione dal saldo negativo",
            "Depositi e prelievi: tempi, costi, metodi",
            "Assistenza e reputazione"] },
          { h: "Tipi di conto", ul: [
            "Demo: denaro virtuale, ideale per imparare senza rischio",
            "Standard: spread più ampi, senza commissioni",
            "Raw/ECN: spread ridotti con commissione per lotto"] },
          { h: "Piattaforme", p: [
            "Le più diffuse sono MetaTrader 4 e 5, cTrader e TradingView per l'analisi grafica. Prova la demo del broker prima di depositare e non farti attirare da bonus o promesse di guadagni garantiti."] },
          { h: "Esercizio", ul: [
            "Apri un conto demo e familiarizza con grafico, ordini e storico",
            "Scrivi una tabella di confronto tra due broker su costi e regolamentazione"] },
        ],
      },
      {
        slug: "tipi-di-ordine",
        title: "Tipi di ordine: mercato, limite, stop e protezioni",
        summary: "Come si entra e si esce da una posizione, e come si limita il rischio.",
        minutes: 7,
        blocks: [
          { h: "Ordini a mercato", p: ["Si eseguono subito al prezzo corrente. Sono immediati ma, nei momenti volatili, il prezzo di esecuzione può differire da quello visto (slippage)."] },
          { h: "Ordini pendenti", ul: [
            "Buy limit / sell limit: entri a un prezzo migliore di quello attuale, aspettando un ritracciamento",
            "Buy stop / sell stop: entri quando il prezzo rompe un livello, in direzione del movimento"] },
          { h: "Stop loss e take profit", p: [
            "Lo stop loss chiude la posizione se il prezzo va contro di te fino a un livello prestabilito, limitando la perdita. Il take profit la chiude al raggiungimento dell'obiettivo. Impostali sempre al momento dell'ingresso."] },
          { h: "Trailing stop", p: ["Lo stop segue il prezzo a una distanza fissa man mano che la posizione va in profitto: protegge i guadagni, ma può chiudere la posizione su un ritracciamento normale."] },
          { h: "Esercizio", ul: [
            "Sul conto demo apri un ordine a mercato, uno limit e uno stop, con stop loss e take profit",
            "Osserva cosa succede quando il prezzo li raggiunge"] },
        ],
      },
    ],
  },
  {
    title: "Modulo 2 — Operare con metodo",
    summary: "Analisi tecnica e fondamentale, gestione del rischio, psicologia e il tuo primo piano di trading.",
    lessons: [
      {
        slug: "analisi-tecnica-di-base",
        title: "Analisi tecnica di base",
        summary: "Grafici a candele, trend, supporti e resistenze: gli strumenti che bastano per iniziare.",
        minutes: 9,
        blocks: [
          { h: "Le candele giapponesi", p: [
            "Ogni candela mostra apertura, massimo, minimo e chiusura di un periodo. Il corpo indica la differenza tra apertura e chiusura; gli steli mostrano gli estremi raggiunti."] },
          { h: "Trend", ul: [
            "Trend rialzista: massimi e minimi via via più alti",
            "Trend ribassista: massimi e minimi via via più bassi",
            "Laterale: il prezzo oscilla tra due livelli"] },
          { h: "Supporti e resistenze", p: [
            "Un supporto è un'area in cui il prezzo ha smesso di scendere in passato; una resistenza è un'area in cui ha smesso di salire. Sono zone, non linee esatte, e quando vengono rotte spesso cambiano ruolo."] },
          { h: "Timeframe", p: ["Osserva più timeframe: il grafico giornaliero per il contesto, quello orario per l'operatività. Non cambiare timeframe continuamente alla ricerca del segnale che ti piace."] },
          { h: "Indicatori con giudizio", p: ["Medie mobili, RSI e altri indicatori derivano dal prezzo: sono utili per riassumere le informazioni ma non prevedono il futuro. Meglio pochi indicatori capiti bene che molti sovrapposti."] },
          { h: "Esercizio", ul: [
            "Su un grafico H4 traccia i due supporti e le due resistenze più evidenti",
            "Descrivi in una frase se il trend è rialzista, ribassista o laterale e perché"] },
        ],
      },
      {
        slug: "analisi-fondamentale-e-calendario",
        title: "Analisi fondamentale e calendario economico",
        summary: "Quali dati muovono le valute e come usare il calendario economico senza farsi travolgere.",
        minutes: 8,
        blocks: [
          { h: "I dati che contano", ul: [
            "Decisioni sui tassi delle banche centrali e le loro conferenze stampa",
            "Inflazione (CPI)",
            "Mercato del lavoro (per gli USA il Non-Farm Payrolls)",
            "PIL e indici PMI"] },
          { h: "Come leggere il calendario", p: [
            "Per ogni evento trovi impatto atteso (basso, medio, alto), dato precedente, previsione e dato effettivo. Il mercato reagisce alla differenza tra dato e previsione, non al numero in sé."] },
          { h: "Trading durante le news", p: [
            "Nei minuti attorno a un annuncio importante spread e volatilità aumentano. Un principiante può scegliere di restare fuori, ridurre la size o attendere che il movimento iniziale si sia calmato."] },
          { h: "Esercizio", ul: [
            "Guarda i tre eventi ad alto impatto della settimana nel calendario del sito",
            "Dopo l'evento, osserva il grafico e scrivi come ha reagito il prezzo rispetto alla previsione"] },
        ],
      },
      {
        slug: "gestione-del-rischio-per-principianti",
        title: "Gestione del rischio: la lezione più importante",
        summary: "Quanto rischiare, come calcolare la size e perché conta più di ogni strategia.",
        minutes: 9,
        blocks: [
          { h: "Perché viene prima di tutto", p: [
            "Nessuna strategia vince sempre. Ciò che decide se sopravvivi è quanto perdi quando hai torto. Con un rischio piccolo per operazione una serie di perdite è sostenibile; con un rischio grande non lo è."] },
          { h: "Le regole di base", ul: [
            "Rischia una piccola percentuale del conto per operazione (per esempio 0,5-1%)",
            "Imposta sempre lo stop loss e non allontanarlo",
            "Calcola la size dallo stop, non a sensazione",
            "Cerca un rapporto rischio/rendimento sensato (per esempio almeno 1:1,5)",
            "Fissa un limite di perdita giornaliero"] },
          { h: "Il recupero è asimmetrico", p: ["Dopo una perdita del 50% serve un guadagno del 100% per tornare in pari. Proteggere il capitale è più importante di inseguire rendimenti alti."] },
          { h: "Strumenti del sito", p: ["Usa il calcolatore di lotti per la size, quello di rischio/rendimento per verificare i livelli e quello di drawdown per capire quanto costa una perdita."] },
          { h: "Esercizio", ul: [
            "Scrivi le tue regole di rischio in cinque righe",
            "Calcola la size di tre operazioni fittizie con stop diversi mantenendo lo stesso rischio in denaro"] },
        ],
      },
      {
        slug: "psicologia-del-trading",
        title: "Psicologia del trading",
        summary: "Le trappole mentali più comuni e le abitudini che aiutano a evitarle.",
        minutes: 7,
        blocks: [
          { h: "Le trappole classiche", ul: [
            "FOMO: entrare in ritardo per paura di perdere il movimento",
            "Revenge trading: aprire subito una posizione più grande per recuperare una perdita",
            "Overtrading: operare per noia o per abitudine",
            "Aggiustare lo stop loss quando il prezzo si avvicina"] },
          { h: "Il ruolo delle regole", p: ["Le regole scritte in anticipo servono a togliere le decisioni dalle emozioni. Se prima di entrare devi spuntare una checklist, è più difficile improvvisare."] },
          { h: "Abitudini utili", ul: [
            "Tenere un diario con motivo dell'ingresso, risultato e stato d'animo",
            "Fare una pausa dopo due o tre perdite di fila",
            "Non operare quando sei stanco, arrabbiato o distratto",
            "Considerare il risultato su molte operazioni, non su una sola"] },
          { h: "Aspettative realistiche", p: ["Diffida di chi promette guadagni rapidi. La maggior parte dei trader retail perde denaro: la sopravvivenza e la costanza vengono prima del rendimento."] },
          { h: "Esercizio", ul: ["Scrivi quale trappola ti riguarda di più e la regola concreta con cui la gestirai"] },
        ],
      },
      {
        slug: "primo-trade-in-demo-e-piano",
        title: "Il primo trade in demo e il tuo piano di trading",
        summary: "Mettere insieme tutto: un piano scritto, una checklist e le prime 50 operazioni su conto demo.",
        minutes: 8,
        blocks: [
          { h: "Perché la demo", p: ["La demo permette di fare gli errori senza pagarli. Va trattata come un conto reale: stessa size, stesse regole, stesso diario. Solo così i risultati significano qualcosa."] },
          { h: "Il piano in una pagina", ul: [
            "Strumenti e orari in cui operi",
            "Condizioni di ingresso, scritte in modo verificabile",
            "Stop loss, take profit e regole di gestione",
            "Rischio per operazione e limiti giornalieri",
            "Cosa fai dopo una serie di perdite"] },
          { h: "Checklist pre-operazione", ul: [
            "Il setup rispetta tutte le mie regole?",
            "Ci sono annunci importanti a breve?",
            "Ho calcolato la size dallo stop?",
            "Il rapporto rischio/rendimento è accettabile?",
            "Sto rispettando il limite di perdita giornaliero?"] },
          { h: "Quando passare al reale", p: ["Dopo almeno 50-100 operazioni in demo seguendo il piano, con risultati e disciplina documentati nel diario. Inizia con una size minima e un capitale che puoi permetterti di perdere."] },
          { h: "Per andare avanti", p: ["Quando padroneggi queste basi puoi passare al corso avanzato su struttura di mercato, ICT, SMC e trading algoritmico. Nella community puoi condividere il tuo piano e ricevere feedback."] },
          { h: "Esercizio", ul: ["Scrivi il tuo piano in una pagina e apri la prima operazione in demo seguendo la checklist"] },
        ],
      },
    ],
  },
];
