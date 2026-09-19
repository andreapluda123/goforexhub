import type { CourseModule } from "./types";

export const module3: CourseModule = {
  title: "Modulo 3 — Timing e modelli operativi",
  summary: "Sessioni, killzone, bias giornaliero e un modello di ingresso completo con stop, target e piano scritto.",
  lessons: [
    {
      slug: "sessioni-e-killzone",
      title: "Sessioni e killzone: quando operare",
      summary: "Le finestre orarie in cui l'approccio ICT cerca i setup e come tradurle nel tuo fuso orario.",
      minutes: 7,
      blocks: [
        { h: "Perché conta l'orario", p: [
          "La volatilità non è distribuita in modo uniforme: si concentra all'apertura di Londra e di New York. Operare quando c'è movimento migliora spread e possibilità di raggiungere il target; farlo a mercato fermo produce ingressi che vanno a vuoto."] },
        { h: "Le killzone (orari indicativi in ora di New York, ET)", ul: [
          "Asia: circa 20:00-00:00, fase di range che crea i massimi e minimi da sweepare",
          "Londra: circa 02:00-05:00, spesso il primo movimento direzionale del giorno",
          "New York: circa 07:00-10:00, sovrapposizione con Londra e dati macroeconomici USA",
          "Chiusura di Londra: circa 10:00-12:00, possibili ritracciamenti"] },
        { h: "Tradurre in ora italiana", p: [
          "Quando Stati Uniti ed Europa sono entrambe in ora legale (o entrambe in ora solare), New York è 6 ore indietro all'Italia: la killzone di Londra corrisponde a circa 08:00-11:00 e quella di New York a circa 13:00-16:00. Nelle settimane in cui i cambi di ora non coincidono, la differenza è di 5 ore: controlla sempre."] },
        { h: "Il calendario economico", p: [
          "Molte killzone contengono annunci importanti. Prima di operare controlla il calendario economico del sito: se c'è un evento ad alto impatto, decidi in anticipo se restare fuori, ridurre la size o operare solo dopo la reazione iniziale."] },
        { h: "Esercizio", ul: [
          "Scegli una killzone sola e limitati a quella per 30 giorni",
          "Registra quanti setup validi compaiono al giorno: quasi sempre meno di uno"] },
      ],
    },
    {
      slug: "power-of-3",
      title: "Power of 3: accumulazione, manipolazione, distribuzione",
      summary: "Il modello concettuale che descrive la giornata tipica in tre fasi, e come si usa senza forzarlo.",
      minutes: 7,
      blocks: [
        { h: "Le tre fasi", ul: [
          "Accumulazione: il prezzo consolida in un range (tipicamente nella sessione asiatica)",
          "Manipolazione: un falso movimento in una direzione, che sweeppa la liquidità di un lato (spesso all'apertura di Londra)",
          "Distribuzione: il movimento vero, nella direzione opposta alla manipolazione, che porta il prezzo verso il target"] },
        { h: "Come si legge sul grafico", p: [
          "Se il prezzo fa un falso movimento al rialzo oltre il massimo asiatico e poi rientra e rompe al ribasso, il modello suggerisce che la direzione del giorno sia ribassista. Nel linguaggio ICT questo movimento è chiamato anche 'Judas swing'."] },
        { h: "Limite fondamentale", p: [
          "È un modello descrittivo: molti giorni non lo seguono. Alcune giornate sono di trend puro dall'apertura, altre restano in range tutto il giorno. Prima di tradurlo in regole devi misurare con che frequenza, sul tuo strumento e nel tuo periodo, il modello si presenta."] },
        { h: "Esercizio", ul: [
          "Per 40 giorni classifica ciascuna giornata: modello completo, solo trend, solo range, altro",
          "Calcola la percentuale di giorni in cui il modello si è verificato: è la tua base per decidere se usarlo"] },
      ],
    },
    {
      slug: "daily-bias",
      title: "Come costruire il bias giornaliero",
      summary: "Un metodo semplice e ripetibile per decidere se cercare acquisti o vendite prima dell'apertura.",
      minutes: 8,
      blocks: [
        { h: "Cos'è il bias", p: [
          "Il bias è la direzione preferenziale che ti aspetti dal prezzo nella giornata. Non è una previsione certa: è il filtro che ti dice di cercare solo acquisti, solo vendite, oppure di restare fuori."] },
        { h: "Procedura in cinque passi", ul: [
          "1. Struttura sul Daily e H4: trend rialzista, ribassista o range?",
          "2. Il prezzo è in premium o discount rispetto all'ultimo range maggiore?",
          "3. Quali livelli di liquidità sono vicini (massimo e minimo di ieri, massimo e minimo della settimana)?",
          "4. Quali aree di interesse ci sono sopra e sotto (order block e FVG dei timeframe alti)?",
          "5. Ci sono annunci importanti oggi? Se sì, quando?"] },
        { h: "Come tradurlo in una regola", p: [
          "Esempio: Daily rialzista, prezzo in discount rispetto al range settimanale, massimo di ieri come liquidità sopra. Bias rialzista: cerchi acquisti dopo uno sweep del minimo asiatico. Se manca una delle condizioni, il bias diventa neutrale e non operi."] },
        { h: "Errore tipico", p: [
          "Cambiare il bias a metà giornata dopo una candela contraria. Se le condizioni che hai scritto non sono cambiate, il bias resta. Se cambia la struttura sul timeframe che hai scelto, lo ridefinisci, ma lo scrivi nel diario."] },
        { h: "Esercizio", ul: [
          "Ogni sera scrivi il bias del giorno dopo e le condizioni che lo motivano",
          "La sera successiva verifica: giusto, sbagliato o neutrale. Dopo 30 giorni hai una statistica del tuo bias"] },
      ],
    },
    {
      slug: "modello-sweep-mss-fvg",
      title: "Modello operativo: sweep, MSS e ingresso su FVG",
      summary: "Un setup completo passo per passo, dalle condizioni al piano di uscita, da testare prima di usare.",
      minutes: 11,
      blocks: [
        { h: "Panoramica", p: [
          "Questo modello unisce i concetti visti finora. Nota: è un esempio didattico per imparare a scrivere regole precise. Non è una strategia dimostrata come profittevole: va testato con il metodo del modulo 4."] },
        { h: "Condizioni, in ordine", ul: [
          "1. Bias giornaliero definito (per esempio rialzista) e killzone attiva",
          "2. Il prezzo sweeppa una liquidità sell-side (per esempio il minimo del range asiatico) e rientra",
          "3. Sul timeframe di esecuzione (M5 o M15) compare uno spostamento di struttura (MSS) nella direzione del bias, con candele di forza",
          "4. Lo spostamento lascia un fair value gap (o un order block)",
          "5. Attendi il ritracciamento nel FVG, idealmente in zona discount o OTE",
          "6. Ingresso a mercato o limite, con conferma sul timeframe inferiore se vuoi ridurre i falsi segnali"] },
        { h: "Stop loss e target", ul: [
          "Stop: sotto il minimo dello sweep (nel caso rialzista), con un piccolo buffer per lo spread",
          "Primo target: l'ultimo swing high interno o l'equilibrium del range",
          "Target finale: la liquidità buy-side successiva (massimo del giorno precedente o della settimana)",
          "Rapporto minimo: non entrare se il rischio/rendimento fino al primo target è inferiore a 1:2"] },
        { h: "Quando non entrare", ul: [
          "Se il MSS avviene senza un vero sweep prima",
          "Se il target è troppo vicino rispetto allo stop",
          "Se manca meno di mezz'ora a un annuncio ad alto impatto",
          "Se hai già raggiunto la perdita massima giornaliera"] },
        { h: "Scrivilo come regola", p: [
          "Ogni voce sopra deve diventare una frase verificabile con sì o no. 'Uno spostamento con candele di forza' non lo è: 'una candela con corpo maggiore di 1,5 volte l'ATR che chiude oltre lo swing' sì. Questa precisione è ciò che ti permette di testare il modello e, nel modulo 5, di automatizzarlo."] },
      ],
    },
    {
      slug: "gestione-del-trade",
      title: "Gestione del trade: stop, target e uscite parziali",
      summary: "Come dimensionare, come proteggere e quando uscire, con regole decise prima dell'ingresso.",
      minutes: 8,
      blocks: [
        { h: "La size viene dal rischio", p: [
          "Decidi quanto sei disposto a perdere (per esempio lo 0,5-1% del conto), poi calcola i lotti dalla distanza dello stop. Trovi il metodo e un calcolatore nella guida dedicata al calcolo della size."] },
        { h: "Le uscite", ul: [
          "Uscita parziale al primo target (per esempio chiudi il 50%) per ridurre il rischio emotivo",
          "Stop a pareggio dopo il primo target: proteggi il capitale ma rischi di essere fermato prima del movimento vero",
          "Trailing stop sotto gli swing successivi: lascia correre i profitti ma restituisce parte del guadagno"] },
        { h: "Non esiste l'uscita perfetta", p: [
          "Spostare lo stop a pareggio troppo presto riduce la percentuale di vincite. Non spostarlo mai aumenta i pareggi che diventano perdite. Scegli una regola, testala su almeno 50 operazioni e non cambiarla a metà."] },
        { h: "Rischio giornaliero e settimanale", ul: [
          "Perdita massima giornaliera (per esempio 2%): raggiunta, si smette",
          "Numero massimo di operazioni al giorno (per esempio 2 o 3)",
          "Perdita massima settimanale, oltre la quale si fa pausa e si rivede il diario"] },
        { h: "Esercizio", ul: [
          "Scrivi in un foglio le tue regole di gestione: dimensione, stop, target, parziali e limiti",
          "Stampalo e tienilo davanti a te mentre operi"] },
      ],
    },
    {
      slug: "piano-di-trading-e-checklist",
      title: "Piano di trading e checklist pre-operazione",
      summary: "Trasformare tutto in un documento operativo e in una checklist di dieci secondi da usare prima di ogni ingresso.",
      minutes: 7,
      blocks: [
        { h: "Cosa contiene un piano", ul: [
          "Strumenti operati e orari",
          "Condizioni di ingresso scritte in modo verificabile",
          "Gestione del rischio: percentuale per operazione, limiti giornalieri e settimanali",
          "Regole di uscita e di gestione del trade",
          "Cosa fare dopo una serie di perdite"] },
        { h: "Checklist pre-operazione (esempio)", ul: [
          "Il bias del giorno è definito e questo ingresso è coerente?",
          "Sono in una killzone e non ci sono annunci imminenti?",
          "C'è stato uno sweep di liquidità e un MSS?",
          "Lo stop è in un punto che invalida l'idea, non dove mi fa comodo?",
          "Il rapporto rischio/rendimento è almeno 1:2?",
          "Ho ancora margine di rischio giornaliero?"] },
        { h: "Il diario", p: [
          "Ogni operazione va registrata con screenshot prima e dopo, motivo dell'ingresso, risultato in R e nota sullo stato emotivo. Senza dati non puoi sapere se il tuo approccio funziona o se hai avuto solo fortuna (o sfortuna)."] },
        { h: "Esercizio", ul: [
          "Redigi il tuo piano in una pagina e la checklist in massimo dieci righe",
          "Per due settimane, per ogni operazione, spunta la checklist prima di entrare"] },
      ],
    },
  ],
};
