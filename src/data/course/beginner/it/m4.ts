import { lesson, type CourseModule } from "../../types";

export const m4: CourseModule = {
  title: "Modulo 4 — Dal piano alla pratica",
  summary: "Costruire una strategia con regole scritte, verificarla con un backtest onesto e mettere tutto insieme in un piano di trading e in un percorso graduale dalla demo al conto reale.",
  lessons: [
    lesson(
      "costruire-una-strategia",
      "Costruire una strategia: da un'idea a regole scritte e verificabili",
      "Cos'è un vantaggio statistico, i principali stili di trading, come scrivere regole senza ambiguità e un esempio completo passo passo.",
      `Fin qui hai imparato gli strumenti: mercato, costi, ordini, grafici, indicatori, fondamentali, rischio, mente. Ora li mettiamo insieme. Una **strategia** non è un indicatore magico e non è "compro quando mi sembra": è un insieme di **regole scritte** che dicono quando entrare, dove mettere lo stop, quando uscire e quanto rischiare, in modo talmente preciso che un'altra persona, applicandole, arriverebbe alla stessa decisione.

## Cosa cerchiamo: un vantaggio statistico (edge)

Un **edge** è una condizione che, ripetuta molte volte, produce un'aspettativa positiva: nel lungo periodo guadagni più di quanto perdi, costi inclusi. Non significa vincere sempre: significa avere la matematica dalla tua parte (lezione sull'aspettativa). Un edge nasce da:

- **Una ragione plausibile:** perché dovrebbe funzionare? (per esempio: nei trend forti i ritracciamenti verso la media tendono a essere ripresi; oppure: molti stop sono piazzati sopra i massimi evidenti.)
- **Una regola precisa** che lo cattura.
- **Una gestione del rischio** che ti fa sopravvivere alle serie negative.
- **Una verifica** su dati storici e in demo (prossima lezione).

Diffida degli edge "misteriosi" senza spiegazione: spesso sono adattamenti casuali al passato.

## I principali stili di strategia

| Stile | Idea | Timeframe tipici | Pro | Contro |
|---|---|---|---|---|
| Trend following | Seguire il trend finché dura | H4, D1 | Pochi trade, grandi vincite | Molte piccole perdite nei range |
| Pullback / continuazione | Entrare sui ritracciamenti a favore del trend | H1, H4 | Stop corti, buon R:R | Richiede pazienza e contesto |
| Breakout | Entrare alla rottura di un range | H1, H4 | Cattura le espansioni | Falsi breakout frequenti |
| Mean reversion (range) | Comprare ai minimi e vendere ai massimi del range | M15, H1 | Alta frequenza | Perde nei trend forti |
| News trading | Reagire ai dati economici | M1-M15 | Movimenti rapidi | Slippage e spread, rischio alto |

Per un principiante lo stile più sensato è quasi sempre il **pullback in trend**: sfrutta la struttura, permette stop corti e ha un rapporto rischio/rendimento naturalmente favorevole.

## Le quattro componenti di ogni strategia

Ogni strategia completa risponde a quattro domande:

1. **Contesto (filtro):** quando *cerco* setup? (trend rialzista sul D1, fascia oraria, niente news imminenti).
2. **Setup (area):** dove mi aspetto una reazione? (supporto, media mobile, ritracciamento).
3. **Trigger (ingresso):** cosa mi fa premere il tasto? (una candela di conferma, una rottura).
4. **Gestione (uscita e rischio):** dove metto stop e target, quanto rischio, quando chiudo o sposto a pareggio.

## Come scrivere regole senza ambiguità

La regola vaga ("entro quando il prezzo sembra forte") non è testabile. La regola precisa ("entro quando una candela H1 chiude sopra il massimo della precedente, con corpo maggiore di 1,2 volte l'ATR") sì. Prova sempre a rendere le condizioni **sì/no**.

Cattiva: "Compro su un supporto importante con un buon pattern."
Buona: "Compro se: (1) il D1 è in trend rialzista (HH e HL, prezzo sopra EMA 50); (2) il prezzo tocca la zona di supporto identificata prima; (3) su H1 si forma una candela rialzista che chiude sopra la precedente; (4) non ci sono news ad alto impatto nelle 2 ore successive."

## Un esempio completo: pullback su EMA in trend

Ecco un esempio didattico, completo. Non è una strategia dimostrata come profittevole: è un modello per imparare a scrivere e testare regole.

:::example Strategia "Pullback sulla EMA 50"
**Strumento e orari:** EUR/USD, GBP/USD; finestra 9:00-17:00 ora italiana.
**Contesto:** su H4 prezzo sopra EMA 50 e EMA 50 in salita (per gli acquisti; opposto per le vendite). Niente operazioni 30 minuti prima e dopo news ad alto impatto.
**Setup:** su H1, il prezzo ritraccia fino a toccare o avvicinarsi (entro 5 pip) alla EMA 50.
**Trigger:** una candela H1 che chiude nella direzione del trend e sopra il massimo della candela precedente (per gli acquisti) con RSI(14) sopra 45.
**Stop:** sotto il minimo del pullback (ultimo swing) meno 3 pip di margine, mai oltre 1,5 volte l'ATR(14) H1; altrimenti niente operazione.
**Target:** 2R; chiudo metà a 1R e sposto lo stop a pareggio.
**Rischio:** 0,75% per operazione, massimo 2 operazioni aperte non correlate, massimo 2 operazioni al giorno; se perdo 2% in un giorno, stop.
:::

Guarda come ogni voce è verificabile. Puoi provare a cercarla tu su un grafico reale:

@@chart FX:EURUSD | 60 | STD;EMA,STD;RSI,STD;Average_True_Range | EUR/USD H1 con EMA, RSI e ATR. Cerca un pullback sulla EMA in un trend e vedi se le condizioni sopra sarebbero state rispettate.

## I parametri: pochi e semplici

Ogni parametro (periodo della media, soglia dell'RSI, moltiplicatore dell'ATR) è un grado di libertà con cui potresti adattare la strategia al passato. Più ne hai, più è probabile che il tuo sistema sia un'illusione. **Usa valori standard** (EMA 50, RSI 14, ATR 14) e non ottimizzarli per far quadrare i risultati.

## Come si costruisce nella pratica (metodo in 6 passi)

1. **Osserva** il mercato per settimane e nota ciò che si ripete (trend, ritracciamenti, orari).
2. **Formula un'ipotesi** in una frase: "Nei trend forti su H4, i pullback sulla EMA 50 in H1 tendono a riprendere la direzione".
3. **Scrivi le regole** nelle quattro componenti.
4. **Testa a mano** su dati storici (prossima lezione), registrando ogni caso.
5. **Analizza** aspettativa, drawdown, numero di operazioni.
6. **Prova in demo** per almeno qualche decina di operazioni, poi al reale con rischio minimo.

## Errori tipici nella costruzione

- **Troppe regole:** più condizioni metti, meno segnali ottieni e più adatti il sistema al passato.
- **Copiare la strategia di un influencer** senza capirne la logica né verificarla.
- **Cambiarla dopo ogni perdita.**
- **Ignorare i costi** (spread, commissioni).
- **Trascurare la gestione del rischio** e concentrarsi solo sull'ingresso.
- **Cercare la strategia "senza perdite".**

## In sintesi

- Una strategia è un insieme di regole scritte e verificabili; l'obiettivo è un'aspettativa positiva.
- Per iniziare, il pullback in trend è lo stile più adatto: stop corti e buon R:R.
- Ogni strategia ha contesto, setup, trigger e gestione.
- Le regole devono essere sì/no e con pochi parametri standard.
- Procedi per ipotesi → regole → test → demo → reale.

## Esercizio pratico

1. Scrivi una tua strategia nelle quattro componenti, in una pagina, con condizioni sì/no.
2. Chiedi a un'altra persona di leggerla: arriverebbe alla stessa decisione su un grafico? Se no, è ambigua.
3. Cerca sul grafico 10 esempi storici in cui le condizioni sarebbero state rispettate e annota il risultato in R.

?? Cos'è un edge? || Un indicatore segreto | Una condizione che produce aspettativa positiva nel lungo periodo | Una leva più alta || 2 || È un vantaggio statistico: ripetuto molte volte, guadagna più di quanto perde.
?? Quale stile è consigliato a un principiante? || Scalping su M1 | Pullback in trend | News trading || 2 || Sfrutta la struttura e permette stop corti con buon rapporto rischio/rendimento.
?? Perché usare pochi parametri? || Perché ogni parametro in più aumenta il rischio di adattare il sistema al passato | Perché il broker lo vieta | Perché è più bello || 1 || L'ottimizzazione eccessiva porta a sistemi che falliscono sul futuro.
?? Una buona regola di ingresso è: || Vaga e flessibile | Verificabile con un sì o un no | Basata sull'istinto || 2 || Regole non ambigue sono testabili e replicabili.`
    ),

    lesson(
      "backtest-e-validazione",
      "Backtest e validazione: verificare una strategia senza raccontarsi storie",
      "Come testare a mano una strategia su dati storici, i bias che ingannano, quanti dati servono, cosa sono in-sample/out-of-sample e come passare alla demo.",
      `Hai scritto una strategia: bene. Ora arriva la domanda scomoda: **funziona davvero?** L'unico modo onesto per saperlo è misurarla su molti casi, con regole fisse e costi inclusi. Farlo prima di rischiare denaro vero è ciò che distingue il trader che costruisce da quello che spera. Questa lezione ti insegna il backtest manuale (il più utile per iniziare), i bias che lo falsano e come interpretare i risultati.

## Cos'è un backtest

Un **backtest** è la simulazione di una strategia sui dati passati: applichi le regole a ogni situazione storica e registri cosa sarebbe successo. Ci sono due modi:

- **Manuale:** scorri il grafico candela per candela nascondendo il futuro (con la funzione *replay* di TradingView o coprendo lo schermo) e registri ogni operazione che le regole avrebbero generato. Lento, ma ti insegna moltissimo.
- **Automatico:** si scrive un programma che applica le regole ai dati (cosa che vedrai nel corso avanzato). Veloce e su tanti dati, ma richiede competenze di programmazione.

## Procedura per un backtest manuale corretto

1. **Scrivi le regole** completa (contesto, setup, trigger, stop, target, rischio) *prima* di guardare i dati.
2. **Scegli il campione:** una coppia, un periodo (per esempio 12 mesi), più regimi di mercato (trend, range, alta/bassa volatilità).
3. **Nascondi il futuro:** usa il replay o scorri manualmente. Non guardare cosa succede dopo.
4. **Registra ogni operazione** che le regole generano: data, ingresso, stop, target, esito in R, note. **Anche quelle scomode.**
5. **Non cambiare le regole** mentre testi. Se vuoi modificarle, ricomincia da capo su dati nuovi.
6. **Includi i costi:** sottrai lo spread e la commissione da ogni operazione (per esempio 1 pip per EUR/USD, di più per le altre).
7. **Raggiungi un campione sufficiente:** almeno 100 operazioni; con meno, i risultati sono instabili.

## I bias che falsano un backtest

- **Look-ahead (guardare il futuro):** "riconoscere" il setup solo perché conosci già l'esito. Il replay serve a evitarlo.
- **Bias di selezione:** contare solo i setup belli o saltare quelli "dubbi". Se le regole dicono di entrare, entri.
- **Sopravvivenza / cherry-picking:** scegliere il periodo o la coppia in cui il sistema va bene.
- **Overfitting (adattamento eccessivo):** ritoccare parametri finché il passato quadra. Il sistema impara il rumore, non il segnale.
- **Costi ignorati:** spread, commissioni e slippage riducono ogni operazione; su timeframe bassi possono azzerare l'edge.
- **Campione piccolo:** 20 operazioni non provano nulla.
- **Ottimismo sull'esecuzione:** nella realtà entrerai un po' dopo e con slippage.

:::warning "Troppo bello per essere vero"
Se il tuo backtest mostra il 90% di vincite e nessun drawdown, hai quasi certamente un errore (di solito look-ahead). Un sistema reale ha serie negative e risultati imperfetti. Cerca l'errore prima di crederci.
:::

## Come dividere i dati: in-sample e out-of-sample

Un metodo semplice per non ingannarti:

- **In-sample (sviluppo):** una parte dei dati (per esempio i primi 12 mesi) su cui sviluppi e definisci le regole.
- **Out-of-sample (verifica):** dati **mai guardati** (i 6 mesi successivi) su cui applichi le regole *senza modificarle*.

Se i risultati sul secondo campione crollano, il sistema era adattato al rumore. Se reggono (anche un po' peggiori, è normale), è un buon segno.

:::example Un confronto realistico
In-sample (12 mesi, 120 operazioni): win rate 42%, R medio vincite +2,1R, perdite −1R → aspettativa = 0,42 × 2,1 − 0,58 × 1 = +0,30R.
Out-of-sample (6 mesi, 55 operazioni): win rate 38%, stessi R → 0,38 × 2,1 − 0,62 = +0,18R.
Il risultato peggiora, ma resta positivo: buon segno. Se fosse crollato a −0,2R, avresti scoperto l'illusione senza rischiare un euro.
:::

## Interpretare i risultati

Con il campione registrato calcola (lezioni precedenti):

- **Numero di operazioni** e periodo coperto.
- **Percentuale di vincite** e **R medio** di vincite e perdite.
- **Aspettativa** in R (costi inclusi).
- **Profit factor**.
- **Drawdown massimo** e **serie negativa massima**.

Domande da porti: l'aspettativa è positiva *dopo* i costi? Il drawdown è sopportabile per te (emotivamente e in denaro)? I risultati sono simili in periodi diversi? Il numero di operazioni è sufficiente?

## Il passo successivo: la demo

Se il backtest è promettente, passa alla **demo** per almeno 50 operazioni, registrando tutto nel diario. Perché? Perché in demo verifichi cose che il backtest non mostra: esecuzione reale, slippage, il tuo comportamento emotivo, il rispetto delle regole in tempo reale. Se i risultati in demo sono coerenti con il test, puoi passare al reale con rischio minimo.

## Monte Carlo (l'idea)

Con le tue operazioni in R puoi fare un esperimento: rimescolane l'ordine mille volte e osserva quanti drawdown diversi possono nascere dagli stessi risultati. Ti mostra il **range realistico** di ciò che potresti vivere, non solo la sequenza storica fortunata o sfortunata. Non serve farlo a mano: esistono fogli di calcolo e strumenti gratuiti che lo automatizzano.

## In sintesi

- Un backtest simula le regole sul passato: serve per sapere se c'è un edge prima di rischiare denaro.
- Metodo manuale: regole scritte prima, replay senza guardare il futuro, tutte le operazioni registrate, costi inclusi, almeno 100 casi.
- I bias (look-ahead, selezione, overfitting, costi ignorati, campione piccolo) falsano il risultato.
- Dividi i dati in in-sample e out-of-sample per verificare che il sistema non sia adattato al rumore.
- Prima del reale: demo per almeno 50 operazioni.

## Esercizio pratico

1. Prendi la strategia scritta nella lezione precedente e testala per 12 mesi di EUR/USD con il replay di TradingView, registrando ogni operazione in R.
2. Ricalcola l'aspettativa sottraendo 1 pip di costo per operazione.
3. Testa le stesse regole su altri 6 mesi mai guardati: cosa cambia?

?? Cos'è il look-ahead bias? || Usare informazioni che in quel momento non conoscevi (il futuro) | Guardare il grafico H4 | Usare troppi indicatori || 1 || Riconoscere il setup a posteriori falsa il test perché in tempo reale non sapresti l'esito.
?? A cosa serve l'out-of-sample? || A verificare le regole su dati mai guardati | A calcolare lo spread | A ridurre i lotti || 1 || Se i risultati reggono su dati nuovi, il sistema non è solo adattato al passato.
?? Quante operazioni servono almeno per un backtest utile? || 5 | 20 | Almeno 100 || 3 || Con pochi dati i risultati sono troppo instabili per trarre conclusioni.
?? Un backtest con il 90% di vincite e nessun drawdown suggerisce: || Un sistema perfetto | Quasi certamente un errore o un bias | Che puoi aumentare la leva || 2 || I sistemi reali hanno perdite: risultati troppo belli indicano un errore da cercare.`
    ),

    lesson(
      "primo-trade-in-demo-e-piano",
      "Il tuo primo trade in demo e il piano di trading completo",
      "Mettere tutto insieme: piano di trading in una pagina, checklist, percorso graduale dalla demo al reale, aspettative realistiche e prossimi passi.",
      `Eccoci all'ultima lezione. Hai visto come funziona il mercato, come si leggono grafici e indicatori, come si gestisce il rischio e la mente, come si costruisce e si verifica una strategia. Ora metti tutto insieme in **un documento** e in **un percorso graduale**: il tuo piano di trading e la strada dalla demo al conto reale. Questo è ciò che, in pratica, distingue un principiante che gioca da un trader che sta costruendo un'attività.

## Perché la demo, e come usarla bene

La demo è un conto con denaro virtuale e prezzi reali. Permette di fare errori senza pagarli, ma ha un limite: **non mette alla prova le tue emozioni**, perché non hai nulla da perdere. Per questo va usata con metodo, altrimenti diventa un videogioco:

- **Stesse regole del reale:** stessa size (calcolata dal rischio in %, come se il conto fosse vero), stessi orari, stesso diario.
- **Capitale realistico:** imposta la demo con una cifra simile a quella che userai davvero (per esempio 2.000-5.000 €, non 100.000).
- **Regole scritte e checklist** rispettate a ogni operazione.
- **Almeno 50-100 operazioni** prima di giudicare.

:::key Il test della demo
Se in demo non riesci a rispettare le regole, non riuscirai nemmeno con soldi veri (dove è più difficile). La demo serve soprattutto a testare **la tua disciplina**, non solo la strategia.
:::

## Il piano di trading in una pagina

Il piano è il documento che decide **tutto** ciò che riguarda le tue operazioni, prima che arrivi lo stress. Ecco uno schema completo da adattare:

### 1. Obiettivi e limiti personali
- Perché faccio trading e cosa mi aspetto in un anno (obiettivo realistico e di apprendimento, non di guadagno).
- Capitale iniziale e quanto posso permettermi di perdere.
- Tempo che dedico (per esempio 2 ore al giorno).

### 2. Mercato e orari
- Strumenti operati (es. EUR/USD e GBP/USD) e perché.
- Finestra oraria (es. 9:00-12:00 ora italiana).
- Giorni e situazioni in cui non opero (news ad alto impatto, venerdì pomeriggio, festività).

### 3. Strategia (le quattro componenti)
- Contesto, setup, trigger, gestione: scritti in modo verificabile.

### 4. Gestione del rischio
- Rischio per operazione (es. 0,75%).
- Rischio totale massimo aperto (es. 1,5%).
- Limite di perdita giornaliero (2%), settimanale (5%) e mensile (8%).
- Numero massimo di operazioni al giorno.

### 5. Regole di comportamento
- Cosa faccio dopo 2-3 perdite di fila (pausa).
- Cosa faccio se violo una regola (annoto, pausa fino al giorno dopo).
- Non sposto lo stop più lontano; non aumento la size dopo una perdita.

### 6. Routine
- Preparazione mattutina (calendario, livelli, bias).
- Chiusura serale e compilazione del diario.
- Revisione settimanale.

## La checklist pre-operazione

Una lista di controllo che devi spuntare *prima di ogni operazione*. Esempio (adattala):

1. Sono nella mia finestra oraria e non ci sono news ad alto impatto imminenti?
2. Il contesto (timeframe alto) è coerente con la direzione dell'operazione?
3. Il setup rispetta **tutte** le condizioni scritte?
4. Lo stop è dove l'idea è invalidata (non dove mi fa comodo)?
5. Il rapporto rischio/rendimento è almeno quello minimo del piano (es. 1:1,5)?
6. Ho calcolato la size dallo stop con il rischio stabilito?
7. Il rischio totale aperto (correlazioni comprese) è entro il limite?
8. Sono in buono stato mentale (non arrabbiato, stanco, euforico)?
9. Ho scattato lo screenshot e compilato il diario?

Se una risposta è "no", **non si entra**.

## Il percorso graduale

Non c'è fretta: chi arriva prima al conto reale non è più bravo. Un percorso sensato:

| Fase | Cosa fai | Quando passi alla successiva |
|---|---|---|
| 1. Studio | Completi il corso, fai gli esercizi | Conosci i concetti e hai scritto il piano |
| 2. Backtest | Testi la strategia su almeno 100 casi | Aspettativa positiva dopo i costi |
| 3. Demo | Almeno 50-100 operazioni seguendo il piano | Regole rispettate ≥ 90%, risultati coerenti col test |
| 4. Reale, size minima | Rischio molto basso (0,25-0,5%) per 1-3 mesi | Comportamento e risultati stabili |
| 5. Crescita graduale | Aumenti il rischio solo se le metriche restano buone | Sempre, con limiti chiari |

:::warning Quanto capitale usare
Usa solo denaro che puoi permetterti di perdere senza conseguenze sulla tua vita. Non prendere prestiti, non usare i risparmi di emergenza, non "tentare di raddoppiare lo stipendio". Il tuo obiettivo iniziale non è guadagnare: è **imparare a non perdere**.
:::

## Aspetti pratici e legali (in breve)

- **Fisco:** i guadagni da trading sono in genere soggetti a tassazione, con regole che dipendono dal paese e dal tipo di strumento (in Italia, per esempio, le plusvalenze su strumenti finanziari sono tassate e vanno dichiarate). Informati con un commercialista.
- **Sicurezza:** password forti, autenticazione a due fattori, mai condividere le credenziali, diffidare di "gestori" che promettono rendimenti.
- **Fornitori di segnali e corsi a pagamento:** verifica che dichiarino risultati reali, verificati da terzi e con i drawdown. Diffida di garanzie e di pressioni.

## Cosa aspettarsi davvero

La strada tipica non è una linea retta. Di solito passa da: entusiasmo iniziale, prime perdite, momento di crisi, riorganizzazione (e qui il diario e le regole fanno la differenza), lento miglioramento. Molti smettono nella fase di crisi. Chi continua con metodo, ridimensionando il rischio e imparando dai dati, ha molte più probabilità di diventare costante. Non ti garantisce nulla nessun corso, nemmeno questo: ti dà gli strumenti. **Il lavoro resta tuo.**

## Come continuare a crescere

- Rifai i backtest con nuove coppie e periodi.
- Partecipa alla nostra [community](page:community): condividi il tuo piano e ricevi feedback.
- Usa gli [strumenti gratuiti](page:strumenti) per calcolare size e rischio.
- Segui le [analisi di mercato](page:analisi) per allenare la lettura del contesto.
- Quando padroneggi queste basi, passa al [corso avanzato su struttura di mercato, ICT, SMC e trading algoritmico](course:ict).

## In sintesi

- Usa la demo con le stesse regole del reale: serve a testare la disciplina.
- Il piano di trading in una pagina decide obiettivi, mercato, strategia, rischio, comportamento e routine.
- La checklist pre-operazione evita gli ingressi impulsivi: un "no" vuol dire non entrare.
- Il percorso è graduale: studio, backtest, demo, reale a size minima, crescita.
- Usa solo capitale che puoi permetterti di perdere e informati su fisco e sicurezza.

## Esercizio finale

1. Scrivi il tuo piano di trading in una pagina con le sei sezioni.
2. Prepara la tua checklist di 8-10 domande.
3. Apri la prima operazione in demo seguendola e registra tutto nel diario, poi rifletti: cosa hai imparato?

?? Perché la demo va usata con le stesse regole del conto reale? || Per divertirsi | Per testare anche la propria disciplina e i risultati in modo significativo | Perché i broker lo pretendono || 2 || Solo con size, orari e regole realistici i risultati e i comportamenti in demo hanno un significato.
?? Cosa succede se una risposta della checklist è "no"? || Si entra comunque con size ridotta | Non si entra | Si sposta lo stop || 2 || La checklist serve proprio a impedire gli ingressi che violano il piano.
?? Quanto capitale conviene usare nel conto reale? || Tutti i risparmi | Solo denaro che puoi permetterti di perdere | Un prestito || 2 || Il rischio di perdere il capitale c'è sempre: non deve mettere a rischio la tua vita.
?? Quando ha senso passare dalla demo al reale? || Dopo la prima vincita | Dopo 50-100 operazioni seguendo il piano, con risultati coerenti col test | Subito || 2 || Serve un campione documentato di disciplina e risultati prima di rischiare denaro vero.`
    ),
  ],
};
