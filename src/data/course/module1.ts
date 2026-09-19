import type { CourseModule } from "./types";

export const module1: CourseModule = {
  title: "Modulo 1 — Struttura di mercato",
  summary: "Le fondamenta: come leggere un grafico in modo oggettivo, senza indicatori, prima di parlare di ICT o SMC.",
  lessons: [
    {
      slug: "struttura-di-mercato",
      title: "Struttura di mercato: swing, massimi e minimi",
      summary: "Cosa sono gli swing high e swing low e come si legge un trend guardando solo il prezzo.",
      minutes: 8,
      blocks: [
        { h: "Perché si parte dalla struttura", p: [
          "Tutti i concetti dell'approccio ICT/SMC (order block, fair value gap, liquidità) hanno senso solo dentro una lettura corretta della struttura. Se non sai dire in che fase si trova il prezzo, nessun setup ti salverà: sarà solo un disegno su un grafico.",
          "La struttura è la sequenza dei punti di svolta del prezzo. È un metodo oggettivo: si guarda ciò che il prezzo ha fatto, non ciò che 'dovrebbe' fare."] },
        { h: "Swing high e swing low", p: [
          "Uno swing high è un massimo con massimi più bassi a sinistra e a destra. Uno swing low è un minimo con minimi più alti ai due lati. In termini pratici: la candela centrale di un gruppo (spesso 3 o 5 candele) ha il massimo più alto, o il minimo più basso, delle vicine.",
          "Quante candele considerare cambia la sensibilità: con 2 candele per lato hai molti swing (rumore), con 5-10 pochi ma significativi. Non esiste il valore giusto: decidilo per timeframe e usalo in modo coerente."] },
        { h: "Trend rialzista, ribassista e range", ul: [
          "Trend rialzista: sequenza di massimi più alti (HH) e minimi più alti (HL)",
          "Trend ribassista: sequenza di massimi più bassi (LH) e minimi più bassi (LL)",
          "Range: il prezzo oscilla tra un massimo e un minimo senza fare nuovi estremi in modo duraturo"] },
        { h: "Struttura interna ed esterna", p: [
          "Nella pratica SMC si distingue la struttura maggiore (gli swing importanti del timeframe alto) da quella interna (i movimenti più piccoli dentro il tratto). Un ritracciamento nel trend rialzista maggiore può essere, sul timeframe basso, un piccolo trend ribassista. Sapere a quale livello stai guardando evita molte confusioni."] },
        { h: "Esercizio", ul: [
          "Apri un grafico H4 di una coppia major e segna a mano gli swing con 5 candele per lato",
          "Scrivi accanto a ciascuno: HH, HL, LH o LL",
          "Dichiara la struttura attuale (rialzista, ribassista o range) e il livello che, se rotto, la invaliderebbe",
          "Ripeti su altri 10 punti storici e verifica se la tua lettura 'a posteriori' era coerente"] },
      ],
    },
    {
      slug: "bos-e-choch",
      title: "Break of Structure e Change of Character",
      summary: "Quando la struttura continua (BOS) e quando cambia (CHoCH o MSS): definizioni operative senza ambiguità.",
      minutes: 9,
      blocks: [
        { h: "Break of Structure (BOS)", p: [
          "Il BOS è la rottura dello swing precedente nella direzione del trend. In un trend rialzista, quando il prezzo chiude sopra l'ultimo swing high, si ha un BOS rialzista: la struttura è confermata e si sta creando un nuovo massimo più alto.",
          "Il BOS dice che il trend continua. Non è un segnale di ingresso da solo: è un'informazione sul contesto."] },
        { h: "Change of Character (CHoCH) e Market Structure Shift (MSS)", p: [
          "Il CHoCH è la prima rottura nella direzione opposta al trend in corso: in un trend rialzista, la rottura dell'ultimo higher low. Nel linguaggio ICT si parla di Market Structure Shift (MSS), con lo stesso significato di fondo.",
          "Il CHoCH non significa che il trend è finito: significa che il trend rialzista ha perso la sua caratteristica principale (i minimi più alti). Può nascere un range, una correzione o un vero rovesciamento."] },
        { h: "Corpo o stelo?", p: [
          "Regola da scegliere e non cambiare: la rottura conta solo se una candela chiude oltre il livello (rottura a chiusura) oppure basta che lo stelo lo superi? Con la rottura a chiusura ottieni meno falsi segnali ma entri più tardi. Nel dubbio, per iniziare, usa la chiusura del corpo."] },
        { h: "Errori comuni", ul: [
          "Chiamare CHoCH ogni piccola rottura interna, senza guardare il timeframe superiore",
          "Confondere un sweep di liquidità (stelo oltre il livello e rientro) con una vera rottura",
          "Operare un CHoCH contro il trend del timeframe alto senza ulteriore conferma"] },
        { h: "Esercizio", ul: [
          "Su un grafico H1 marca 10 BOS e 10 CHoCH secondo la tua regola scritta",
          "Per ogni CHoCH annota cosa è successo nelle 20 candele successive: rovesciamento, range o ripresa del trend?",
          "Calcola quante volte il CHoCH ha portato a un rovesciamento reale. Il numero ti sorprenderà e ti insegnerà la cautela"] },
      ],
    },
    {
      slug: "analisi-multi-timeframe",
      title: "Analisi multi-timeframe: dall'alto verso il basso",
      summary: "Come usare timeframe diversi per direzione, area e ingresso senza confondersi.",
      minutes: 8,
      blocks: [
        { h: "L'idea del top-down", p: [
          "Ogni timeframe racconta una parte diversa della storia. Il timeframe alto indica il contesto e la direzione; quello medio l'area di interesse; quello basso il momento preciso di ingresso. Il principio è semplice: prima il quadro generale, poi il dettaglio."] },
        { h: "Una scala di esempio", ul: [
          "Contesto: Daily o H4, per la struttura maggiore e il bias",
          "Area: H1 o M30, per individuare la zona in cui vorresti operare",
          "Ingresso: M15, M5 o M1, per la conferma e lo stop loss stretto"] },
        { h: "Regola del rapporto", p: [
          "Un rapporto di circa 4 a 1 (o al massimo 6 a 1) tra un timeframe e il successivo mantiene i grafici coerenti. Saltare da Daily a M1 dà troppa informazione contraddittoria."] },
        { h: "Cosa succede quando i timeframe sono in conflitto", p: [
          "Se il Daily è ribassista e l'M15 sta facendo un CHoCH rialzista, il segnale sul timeframe basso è in controtendenza rispetto al contesto. Puoi decidere di non operare, di ridurre la size o di considerarlo solo un ritracciamento. L'importante è saperlo prima di entrare."] },
        { h: "Esercizio", ul: [
          "Scegli una coppia e scrivi in tre righe: struttura Daily, area H1 di interesse, condizione di ingresso M15",
          "Rivedi il grafico dopo 24 ore e valuta se la lettura era corretta",
          "Ripeti per 20 giorni consecutivi: è il modo più veloce per imparare a leggere il contesto"] },
      ],
    },
    {
      slug: "trend-range-e-fasi-di-mercato",
      title: "Trend, range e fasi del mercato",
      summary: "Riconoscere in che fase ci si trova cambia completamente quale tipo di setup ha senso.",
      minutes: 7,
      blocks: [
        { h: "Il mercato alterna fasi", p: [
          "Il prezzo passa da fasi di espansione (movimenti direzionali rapidi) a fasi di consolidamento (range) e di ritracciamento. Molti errori nascono dall'applicare un setup di trend in un range o un setup di range in un trend."] },
        { h: "Come riconoscere un range", ul: [
          "Il prezzo rimbalza più volte tra due livelli senza rompere in modo netto",
          "Le candele hanno steli lunghi e corpi piccoli",
          "La volatilità (ATR) è in calo rispetto alle settimane precedenti"] },
        { h: "Espansione, ritracciamento, continuazione", p: [
          "Un ciclo tipico: espansione forte, ritracciamento su una parte del movimento, poi continuazione o inversione. Gli approcci ICT/SMC cercano di individuare il ritracciamento in cui entrare a favore del movimento precedente."] },
        { h: "Quando non operare", p: [
          "La decisione di non fare nulla è un'operazione a tutti gli effetti. Se la struttura è confusa, il contesto non è chiaro o è in arrivo un annuncio importante nel calendario economico, restare fuori protegge il capitale."] },
        { h: "Esercizio", ul: [
          "Classifica gli ultimi 60 giorni di una coppia in giorni di trend, di range e di ritracciamento",
          "Confronta la classificazione con l'ampiezza media dei movimenti (in pip) di ciascun tipo di giorno",
          "Nota quanti setup 'da manuale' ci sarebbero stati in ciascuna fase"] },
      ],
    },
  ],
};
