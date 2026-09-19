import { lesson, type CourseModule } from "../../types";

export const m4: CourseModule = {
  title: "Modulo 4 — Validare ciò che impari",
  summary: "Il modulo che distingue chi impara da chi si illude: backtest manuale ben fatto, statistiche con margini di errore, e una lezione onesta sulle prove a favore e contro ICT e SMC.",
  lessons: [
    lesson(
      "backtest-manuale",
      "Backtest manuale: come testare un setup senza ingannarti",
      "Procedura completa con replay e foglio di calcolo, dimensione del campione, i bias che falsano il test, come dividere i dati, costi, robustezza e il controllo casuale.",
      `Sui social ogni metodo sembra funzionare, perché si mostrano solo gli esempi riusciti. L'unico modo di sapere se un setup ha davvero un vantaggio è **misurarlo** su molti casi, con regole fissate in anticipo e costi inclusi. Il **backtest manuale** è il modo più accessibile: non richiede programmazione, ti fa vedere il mercato "come è" e ti insegna moltissimo. Ma è anche il più facile da falsare senza accorgertene. Questa lezione ti dà una procedura rigorosa.

## Perché il backtest manuale (e i suoi limiti)

**Vantaggi:** puoi testare concetti complessi da codificare (come un order block "a occhio"), impari a riconoscere i casi reali, non serve saper programmare.
**Limiti:** è lento (100 operazioni possono richiedere 6-10 ore), è soggetto a bias di chi lo fa, e difficilmente supera qualche centinaio di casi. Per questo in seguito lo affiancheremo a un test automatico.

## Gli strumenti

- **TradingView Bar Replay:** ti permette di tornare a una data passata e far avanzare le candele una alla volta. È il modo corretto di "nascondere il futuro". (Il piano gratuito ha limiti sulla profondità storica; per M15/M5 spesso bastano alcuni mesi.)
- **Un foglio di calcolo** (Google Sheets/Excel) per registrare ogni operazione.
- **Un fuso orario fisso** (UTC) sul grafico.

## La procedura, passo dopo passo

### 1. Scrivi tutte le regole PRIMA di guardare i dati
Contesto, setup, trigger, stop, target, gestione, rischio. Se non è scritto, non è testabile. Meglio ancora: salva il documento con la data.

### 2. Definisci il campione
- **Strumento e periodo:** per esempio EUR/USD, ultimi 12 mesi.
- **Regimi diversi:** assicurati che includa trend, range, alta e bassa volatilità.
- **Numero minimo:** almeno 100 operazioni (più sono, meglio). Con meno di 30, i risultati sono quasi inutilizzabili.

### 3. Nascondi il futuro
Usa il replay e avanza **una candela alla volta**. Non guardare mai a destra. Se il tuo setup richiede di sapere se "l'MSS avrà displacement", aspetta che la candela sia chiusa.

### 4. Registra ogni operazione che le regole generano
**Ogni.** Anche quelle brutte, anche quelle che "non ti piacciono", anche quelle che perdono subito. Se le regole dicono di entrare, entri (sul foglio).

### 5. Non cambiare le regole mentre testi
Se ti accorgi che una regola va migliorata, **annotalo** e finisci il campione con le regole originali. Poi crea una versione 2 e testala su dati **nuovi**.

### 6. Includi i costi
Per ogni operazione sottrai spread e commissioni (per esempio 1,0-1,5 pip su EUR/USD nelle killzone, di più altrove). Ricorda lo slippage: entra alla candela **successiva** alla conferma, non al prezzo "perfetto".

### 7. Calcola le statistiche (prossima lezione)
Win rate, R medio, aspettativa, profit factor, drawdown, serie negativa massima, con il **margine di errore**.

## Il foglio di registrazione

| Campo | Esempio |
|---|---|
| ID | 037 |
| Data/ora (UTC) | 2026-03-12 07:35 |
| Coppia | EURUSD |
| Direzione | Long |
| Bias (punteggio) | +4 |
| Sweep (livello, ampiezza) | AL, 9 pip |
| MSS (displacement in ATR) | 3,1 |
| Area (tipo, ampiezza) | FVG, 9 pip |
| Ingresso | 1,0971 |
| Stop | 1,0944 |
| Target | 1,1042 |
| Esito in R (costi inclusi) | +1,8 |
| Regola violata? | No |
| Note | Ritracciamento lento, chiusura parziale a 1R |

Aggiungi una colonna per ogni variabile che vorrai analizzare dopo (killzone, tipo di area, profondità di ingresso). **Registra i casi scartati** con il motivo ("nessun displacement", "R:R insufficiente"): ti mostreranno se le regole sono troppo rigide.

## I bias che falsano un backtest manuale

1. **Look-ahead:** "riconoscere" il setup perché conosci già cosa succede dopo. Il replay riduce il problema ma non lo elimina: se hai già visto quel grafico (per esempio su Twitter), sei contaminato. Scegli periodi che non hai mai analizzato.
2. **Selezione (cherry-picking):** saltare i casi "dubbi" o marcare a posteriori solo i setup belli.
3. **Deriva delle regole (rule drift):** modificare sottilmente i criteri mentre procedi, perché "ormai hai capito".
4. **Overfitting:** ritoccare i parametri finché il campione "torna". Il sistema impara il rumore.
5. **Costi ignorati o sottostimati.**
6. **Campione piccolo:** 20 operazioni "dicono" qualcosa solo a chi vuol sentirlo.
7. **Sopravvivenza / scelta della coppia:** testare 10 coppie e mostrare la migliore.
8. **Orario sbagliato:** ora legale gestita male (vedi lezione sui tempi).
9. **Ottimismo di esecuzione:** nella realtà entrerai un po' dopo, con slippage e spread variabile.

:::warning Il test più contaminato è quello che fai "dopo aver letto l'esempio"
Se hai già visto su un canale YouTube un esempio di setup su una certa data, il tuo cervello lo cercherà e lo troverà. Scegli periodi casuali (per esempio, estrai a caso 40 giorni dagli ultimi 12 mesi con un generatore di numeri) e **non guardare in anticipo** il grafico dei giorni estratti.
:::

## Dividere i dati: sviluppo e verifica

Un metodo semplice per non ingannarti:

- **Sviluppo (in-sample):** per esempio i primi 6 mesi. Qui puoi affinare le regole (con moderazione).
- **Verifica (out-of-sample):** i 6 mesi successivi, **mai guardati** durante lo sviluppo. Le regole vengono **congelate** e applicate senza modifiche.

Se i risultati crollano sul secondo periodo, il sistema era adattato al rumore. Se reggono (anche un po' peggiori, il che è normale), è un buon segno.

:::example Un confronto realistico
Sviluppo (6 mesi, 62 operazioni): win rate 44%, R medio vincite +2,0, perdite −1 → aspettativa = 0,44 × 2 − 0,56 = +0,32R.
Verifica (6 mesi, 58 operazioni, regole congelate): win rate 38%, stessi R → 0,38 × 2 − 0,62 = +0,14R.
Il risultato peggiora ma resta positivo. Con costi di 0,1R a operazione: 0,22R e 0,04R. Il secondo campione è vicino allo zero: il vantaggio, se esiste, è **piccolo** e non ancora dimostrato. Questa è un'informazione preziosa, ottenuta senza rischiare un euro.
:::

## Robustezza: piccole variazioni, grandi differenze?

Un sistema robusto non dipende da valori esatti. Verifica:

- **Sensibilità dei parametri:** cambia la soglia del displacement da 1,5 a 1,3 e a 1,7 × ATR, l'ampiezza minima del FVG da 0,3 a 0,2 e 0,4. Se il risultato cambia radicalmente, era un adattamento fragile.
- **Coppie diverse:** applica le stesse regole a GBP/USD, USD/JPY. Non deve funzionare *uguale*, ma non deve crollare in modo sospetto.
- **Periodi diversi:** trend forte vs. range.
- **Ritardo di esecuzione:** entra 1 candela dopo: cosa cambia?

## Il controllo casuale: la domanda che pochi si fanno

Il tuo setup ha un vantaggio *rispetto a cosa*? Costruisci un **caso di controllo** con la stessa gestione (stessi stop e target in ATR, stesso R:R) ma con ingressi "casuali" o più semplici:

- **Controllo 1:** ingresso a mercato a ogni apertura della killzone, nella direzione del bias.
- **Controllo 2:** ingresso sul ritracciamento al 50% di ogni impulso, senza sweep né FVG.

Se il tuo modello non batte questi controlli (aspettativa più alta in modo consistente), le componenti aggiuntive (sweep, FVG...) non aggiungono valore. È la stessa logica di un esperimento clinico con gruppo di controllo.

## Quando il campione "basta"

Non esiste un numero magico. Una regola pratica: calcola l'**errore standard** dell'aspettativa (prossima lezione). Se l'intervallo di confidenza al 95% include lo zero, **non puoi dire** che il sistema abbia un vantaggio. In pratica, per rilevare un'aspettativa di +0,2R con dispersione tipica dei trade (deviazione standard ~1,5R) servono **circa 200-300 operazioni**. Per +0,1R, circa 900-1.000. Per questo una statistica su 30 trade "belli" non vale nulla.

## Dal backtest alla demo

Se il backtest è promettente, la fase successiva è la **demo** (50-100 operazioni) con le stesse regole e lo stesso diario, per verificare esecuzione, slippage e disciplina. Solo dopo, il reale con rischio minimo.

## Errori tipici

- **Fare pochi test e trarre conclusioni.**
- **Testare finché il risultato piace.**
- **Non registrare le regole violate.**
- **Dimenticare costi e slippage.**
- **Non avere un controllo.**
- **Confondere "funziona nel test" con "funziona nel tempo".**

## In sintesi

- Il backtest manuale con replay è accessibile e istruttivo, ma è vulnerabile ai bias: regole scritte prima, campione ≥ 100, tutti i casi registrati, costi inclusi.
- Dividi i dati in sviluppo e verifica e congela le regole prima della verifica.
- Controlla la robustezza (parametri, coppie, periodi) e confronta con un controllo semplice.
- Un campione piccolo non prova nulla: servono centinaia di operazioni per aspettative piccole.
- Dopo il backtest, la demo; solo poi il reale con rischio minimo.

## Esercizio pratico

1. Scrivi le regole del modello sweep-MSS-FVG e salvale con la data.
2. Testa 100 operazioni su periodi mai visti, registrando tutto con costi di 1 pip.
3. Applica due controlli semplici e confronta l'aspettativa.

?? Perché non cambiare le regole durante il test? || Perché altrimenti non sai su quali regole hai i risultati (e adatti il sistema al campione) | Perché è vietato | Perché è più veloce || 1 || Le modifiche in corsa producono overfitting: le regole vanno congelate e ritestate su dati nuovi.
?? Cos'è un controllo casuale? || Una versione semplice/casuale con la stessa gestione, per capire se il tuo setup ha un vantaggio | Un tipo di ordine | Un indicatore || 1 || Senza confronto non sai se il setup aggiunge valore oltre a stop, target e caso.
?? Perché mantenere i casi scartati? || Per capire se le regole sono troppo restrittive | Per riempire il foglio | Non serve || 1 || Mostrano cosa stai perdendo e se le condizioni sono ben calibrate.
?? Con 30 operazioni "belle" si può dire che il sistema funziona? || No, il campione è troppo piccolo e selezionato | Sì, sempre | Solo su M1 || 1 || L'errore statistico è enorme e la selezione falsa il risultato.`
    ),

    lesson(
      "statistiche-del-trader",
      "Le statistiche che contano: R, aspettativa, errore standard, drawdown e Monte Carlo",
      "Come misurare in R, calcolare aspettativa e profit factor, stimare l'incertezza con l'errore standard, capire drawdown e serie negative e usare una simulazione Monte Carlo.",
      `Hai un campione di operazioni: e adesso? La statistica ti serve per rispondere a tre domande: **il sistema guadagna in media?** (aspettativa), **quanto siamo sicuri di questa stima?** (incertezza) e **quanto posso soffrire lungo la strada?** (drawdown). Molti trader guardano solo la percentuale di vincite, che è la misura meno informativa. Qui vediamo le statistiche giuste, con formule e numeri.

## Misurare in R

**R** è il rischio iniziale di un'operazione. Se rischi 50 €, una vincita di 100 € è **+2R** e una perdita di 50 € è **−1R**. Registrare tutto in R rende confrontabili operazioni di size e coppie diverse e separa la qualità del sistema dalla dimensione della posizione. Dall'elenco dei risultati in R si calcola tutto il resto.

## Aspettativa (expectancy)

L'**aspettativa** è il guadagno medio per operazione, in R:

**E = (W × R_vinc) − (L × R_perd)**

con W = percentuale di vincite, L = percentuale di perdite, R_vinc = R medio delle vincite, R_perd = R medio (in valore assoluto) delle perdite. Equivale semplicemente alla **media aritmetica** dei risultati in R.

:::example Un campione di 100 operazioni
42 vincite con R medio +2,1 e 58 perdite con R medio −1,0 (costi inclusi).
E = 0,42 × 2,1 − 0,58 × 1,0 = 0,882 − 0,58 = **+0,30R** per operazione.
Con rischio fisso di 50 € a operazione, il campione vale circa 100 × 0,30 × 50 = **+1.500 €** (prima di tasse e con i limiti che vedremo).
:::

## Profit factor e altre misure

- **Profit factor (PF):** somma dei guadagni ÷ somma delle perdite (in valore assoluto). Sopra 1 il sistema guadagna. Valori 1,3-2 sono buoni; valori altissimi su pochi dati sono sospetti. Nell'esempio: guadagni = 42 × 2,1 = 88,2R; perdite = 58R; PF = 1,52.
- **Rapporto payoff:** R medio vincite ÷ R medio perdite (qui 2,1).
- **Percentuale di vincite (win rate):** utile ma non da sola.
- **R medio per operazione** = aspettativa.
- **Sharpe e Sortino:** rapporti tra rendimento e volatilità dei risultati. Utili per confrontare sistemi, ma richiedono attenzione (non sono affidabili su campioni piccoli).

## L'incertezza: l'errore standard

Il campione ti dà una **stima** dell'aspettativa, non il suo valore vero. L'errore statistico dipende dalla **dispersione** dei risultati e dal numero di operazioni:

**Errore standard (SE) = σ ÷ √n**

dove σ è la deviazione standard dei risultati in R e n il numero di operazioni. L'**intervallo di confidenza al 95%** è circa **E ± 1,96 × SE**.

:::example Quanto siamo sicuri?
Continua l'esempio: E = +0,30R, n = 100. Con vincite a +2,1R e perdite a −1R, la deviazione standard è circa σ ≈ 1,6R. SE = 1,6 ÷ 10 = 0,16. Intervallo al 95%: 0,30 ± 1,96 × 0,16 = **da −0,01R a +0,61R**.
L'intervallo include lo zero: **con 100 operazioni non puoi escludere che il sistema non abbia alcun vantaggio.** Con n = 400 (stessi risultati), SE = 0,08 e l'intervallo diventa 0,30 ± 0,16 = da +0,14R a +0,46R: ora sì. La stessa media è "credibile" o meno a seconda della dimensione del campione.
:::

Per una percentuale di vincite osservata *p*, l'errore standard è √(p(1−p) ÷ n): con p = 0,50 e n = 100, SE = 5 punti; l'intervallo 95% è 40%-60%. Un win rate del 60% su 30 operazioni ha SE ≈ 9 punti: potrebbe essere benissimo un 45% reale.

### Attenzione: confronti multipli

Se provi 20 varianti del tuo sistema e tieni la migliore, la "migliore" avrà quasi certamente un'aspettativa gonfiata per pura fortuna (il problema del *data snooping*). Rimedi: dichiara **prima** cosa testerai, correggi al ribasso i risultati delle varianti "scelte" e **verifica sempre su dati nuovi** (out-of-sample).

## Drawdown e serie negative

- **Drawdown massimo (MDD):** la massima perdita dal picco del capitale (in R o in %). È la misura del dolore che dovrai sopportare.
- **Durata del drawdown:** quanto tempo (o quante operazioni) per tornare al massimo.
- **Serie negativa massima:** le perdite consecutive più lunghe.

Con una percentuale di perdite *q*, la probabilità di *k* perdite consecutive è circa *q^k* per ogni "tentativo". Con q = 0,58: 5 perdite di fila = 6,6%, 8 di fila = 1,3%, 10 di fila = 0,4%. Su 300 operazioni, una serie da 8-10 perdite è tutt'altro che rara.

| Serie di perdite | Costo con rischio 0,5% | Con rischio 1% | Con rischio 2% |
|---|---|---|---|
| 5 | −2,5% | −4,9% | −9,6% |
| 10 | −4,9% | −9,6% | −18,3% |
| 15 | −7,2% | −14,0% | −26,1% |

**Regola pratica:** scegli il rischio per operazione in modo che il drawdown *atteso* (non il migliore, il tipico) resti dentro ciò che sei disposto a sopportare — sia in denaro sia emotivamente.

## Simulazione Monte Carlo: la tua storia è una delle tante possibili

L'ordine delle tue operazioni è casuale: con gli stessi risultati (la stessa lista di R) l'ordine potrebbe essere stato diverso, con drawdown molto diversi. La simulazione **Monte Carlo** (o *bootstrap*) funziona così:

1. Prendi la lista dei tuoi *n* risultati in R.
2. **Rimescola** l'ordine (o estrai con reinserimento *n* valori) e ricostruisci la curva del capitale.
3. Ripeti 1.000-10.000 volte.
4. Guarda la **distribuzione** dei risultati: drawdown massimo, capitale finale, serie negative.

Ti dice **il range realistico** di ciò che potresti vivere: per esempio "il drawdown massimo è sotto il 12% nel 90% delle simulazioni e sopra il 20% nel 5%". La tua sequenza storica è solo un caso.

Nel modulo 5 vedrai il codice Python per farlo. Con un foglio di calcolo si può fare con la funzione casuale e una tabella di 1.000 colonne, ma Python è più comodo.

## Il rischio di rovina

Il **rischio di rovina** è la probabilità di perdere una quota inaccettabile del capitale. Dipende da aspettativa, dispersione e rischio per operazione. Per sistemi a rischio fisso, una regola qualitativa vale sempre: **il rischio di rovina cresce in modo esplosivo con il rischio per operazione**. Dimezzare il rischio riduce drasticamente la probabilità di brutte sorprese, a costo di una crescita più lenta.

## Le curve del capitale: cosa guardare

Traccia il grafico dell'equity (in R cumulato) e osserva:

- **Pendenza costante** o a scatti? Un sistema che guadagna tutto in pochi trade "fortunati" è fragile.
- **Rientro dai drawdown:** rapido o lentissimo?
- **Andamento nel tempo:** migliora, peggiora o è stabile? Un declino nell'ultimo periodo può segnalare che il regime è cambiato.
- **Concentrazione dei guadagni:** cosa succede togliendo i 3 migliori trade? Se l'aspettativa diventa negativa, il sistema dipende da pochi eventi.

## Errori tipici

- **Guardare solo il win rate.**
- **Ignorare l'errore standard:** pensare che +0,3R su 40 trade sia "dimostrato".
- **Scegliere la variante migliore tra molte** senza verifica.
- **Sottovalutare le serie negative.**
- **Non simulare il rischio** con Monte Carlo prima di aumentare la size.

## In sintesi

- Misura tutto in R; l'aspettativa è la media dei risultati.
- L'errore standard (σ ÷ √n) ti dice quanto fidarti della stima: con pochi dati l'intervallo può includere lo zero.
- Profit factor, payoff, drawdown massimo e serie negativa completano il quadro.
- Il Monte Carlo mostra il range realistico di drawdown e risultati.
- Il rischio per operazione decide drawdown e probabilità di rovina.

## Esercizio pratico

1. Calcola su 100 operazioni: win rate, R vincite/perdite, aspettativa, PF, drawdown massimo e serie negativa.
2. Calcola l'errore standard e l'intervallo di confidenza al 95% dell'aspettativa. Include lo zero?
3. Rimescola 20 volte l'ordine dei tuoi R su un foglio e annota il drawdown massimo di ogni sequenza.

?? Cosa misura l'errore standard di un'aspettativa? || L'incertezza della stima: cala con più operazioni e con meno dispersione | La velocità del broker | Il valore del pip || 1 || SE = σ/√n: più dati e meno dispersione danno una stima più affidabile.
?? Un intervallo di confidenza al 95% da −0,01R a +0,61R indica che: || Non puoi escludere che il sistema non abbia vantaggio | Il sistema è certamente vincente | Il sistema è certamente perdente || 1 || Includendo lo zero, i dati sono compatibili con nessun edge.
?? A cosa serve la simulazione Monte Carlo? || A stimare il range realistico di drawdown e risultati rimescolando le operazioni | A prevedere il prossimo trade | A calcolare lo spread || 1 || La tua sequenza storica è solo una delle possibili: il Monte Carlo ne mostra la distribuzione.
?? Perché il rischio per operazione è decisivo? || Perché determina drawdown e probabilità di rovina | Perché aumenta i profitti sempre | Non è decisivo || 1 || Rischi alti amplificano le serie negative e possono portare a perdite inaccettabili.`
    ),

    lesson(
      "evidenze-e-limiti-di-ict-smc",
      "Cosa sappiamo davvero di ICT e SMC: evidenze, limiti e come valutare le affermazioni",
      "Una lezione critica: cosa dice la ricerca sull'analisi tecnica, perché questi metodi possono sembrare efficaci, come valutare le affermazioni di un corso o di un canale e come usare i concetti con un atteggiamento scientifico.",
      `Questa è la lezione più importante del corso, ed è quella che di solito **non trovi** nei corsi ICT/SMC a pagamento. Ti ha insegnato a definire i concetti in modo preciso e a testarli. Ora ti diamo il quadro onesto: cosa si sa, cosa non si sa, perché i metodi possono sembrare efficaci anche se non lo sono e come valutare qualsiasi affermazione (compresa quella di questo corso) con occhio critico.

:::key Trasparenza
Questo corso è un'introduzione educativa indipendente. "ICT" si riferisce ai materiali di Michael Huddleston (Inner Circle Trader); il corso non è affiliato all'autore né è un suo prodotto. I concetti sono descritti con parole e organizzazione proprie. Nulla qui è consulenza finanziaria.
:::

## Che cosa dice la ricerca sull'analisi tecnica

Per quanto risulta al momento in cui scriviamo:

- **Non conosciamo studi indipendenti, sottoposti a revisione paritaria e di alta qualità** che dimostrino un vantaggio statistico dei *setup specifici* dell'approccio ICT/SMC (order block, FVG, killzone...) dopo costi e su campioni fuori dal periodo di sviluppo. Questo **non significa** che non funzionino: significa che l'evidenza pubblica solida manca.
- Per l'**analisi tecnica in generale**, la ricerca accademica dà risultati contrastanti. Una grande rassegna della letteratura (Park e Irwin, 2007) trovò che molti studi moderni riportano qualche profittabilità, ma che spesso soffrono di problemi come il *data snooping*, costi di transazione non realistici e la scarsa stabilità nel tempo dei risultati. Sul mercato dei cambi, vari studi hanno documentato profitti delle regole tecniche in periodi passati che poi si sono ridotti o sono scomparsi.
- Sul comportamento dei trader **al dettaglio**, i dati regolamentari dicono che una **larga maggioranza perde** (i broker europei devono dichiarare percentuali tipicamente tra il 70% e l'85%).

Queste evidenze non sono una condanna: sono un invito alla **cautela** e alla **verifica personale**.

## Perché questi metodi possono sembrare efficaci (anche se non lo sono)

I meccanismi psicologici e statistici in gioco sono ben noti:

1. **Flessibilità:** i concetti hanno tante definizioni. A posteriori, quasi ogni grafico contiene un order block o un FVG che "ha funzionato", se lo cerchi. È la **pareidolia dei grafici**.
2. **Bias di sopravvivenza e di selezione:** chi ha successo mostra i risultati; chi perde, tace (o smette). Gli esempi pubblici sono selezionati.
3. **Bias di conferma:** si ricordano i casi che confermano l'idea.
4. **Vecchie idee, nuovi nomi:** molti concetti (supporti e resistenze, offerta e domanda, stop hunting, ritracciamenti di Fibonacci) sono versioni di idee classiche. Funzionano spesso come *descrizione del passato*, molto meno come previsione.
5. **Profezie che si autoavverano (in parte):** se molti trader guardano gli stessi livelli, il prezzo può reagirvi *perché* li guardano. Questo può dare un vantaggio temporaneo che sparisce quando i livelli diventano troppo popolari.
6. **Varianza:** in campioni piccoli, la fortuna è indistinguibile dall'abilità. Un trader può avere una serie di 20 operazioni vincenti con un sistema senza vantaggio.
7. **Ragionamento a posteriori (hindsight bias):** dopo aver visto il movimento, la spiegazione sembra sempre ovvia.

## Cosa resta di utile

Anche senza prove dirette di un "edge", questi concetti offrono cose concrete:

- **Un vocabolario preciso** per descrivere struttura, contesto e aree.
- **Una disciplina operativa:** bias, orari, regole di ingresso e stop definiti *prima*.
- **Un modo di pensare al rischio:** stop nei punti in cui l'idea è invalidata, target su aree definite, R:R esplicito.
- **Idee formalizzabili e testabili** (ed è ciò che stiamo facendo in questo corso).
- **Struttura per il diario e per l'apprendimento:** se non altro, ti costringe a osservare e registrare.

## Come valutare le affermazioni di un corso, di un canale o di un "mentore"

Usa questa lista di controllo con qualunque fonte:

| Domanda | Segnale positivo | Segnale d'allarme |
|---|---|---|
| Le regole sono **scritte e verificabili**? | Sì, con numeri e condizioni sì/no | Vaghe ("quando il prezzo sembra forte") |
| Ci sono **statistiche complete**? | Numero di operazioni, aspettativa, drawdown, periodo | Solo esempi vincenti o screenshot |
| I risultati sono **fuori campione** e con **costi**? | Dichiarati | Non menzionati |
| Ci sono **perdite** mostrate? | Sì, con la stessa evidenza dei guadagni | Nessuna, o "colpa del mercato" |
| Il metodo è **falsificabile**? | Dice quando *non* funziona | Spiega ogni caso, anche quando fallisce |
| Il venditore ha **conflitti di interesse**? | Dichiarati | Vende corsi, segnali, broker senza dichiararlo |
| Le **promesse** sono realistiche? | Prudenti, con rischio | Rendimenti "garantiti", "% di vincita altissima" |
| Ci sono **verifiche indipendenti** dei risultati? | Conti verificati da terzi | Solo screenshot |

### Le frasi che dovrebbero farti alzare un sopracciglio

- "Il 90% di vincite."
- "Il mercato è manipolato dai grandi che vengono a prendere i tuoi stop" (senza mostrare come lo si verifica).
- "Lo dimostro con questi 10 esempi."
- "Se non funziona è perché non lo applichi bene."
- "Solo per pochi" / "posti limitati" / "sconto oggi".

## Un atteggiamento scientifico: le regole del gioco

1. **Formula ipotesi falsificabili.** Non "l'order block funziona", ma "gli OB con displacement e FVG generano un'aspettativa > 0,1R dopo costi in 200 casi fuori campione".
2. **Dichiara prima cosa testerai.** Riduce il data snooping.
3. **Cerca di smentirti.** Usa controlli e periodi diversi. Se hai trovato "un vantaggio", chiediti quale spiegazione più noiosa (caso, costi, bias) potrebbe averlo generato.
4. **Preferisci la semplicità.** Meno parametri, meno rischio di adattarti al rumore.
5. **Aggiorna le convinzioni quando i dati cambiano.** Un sistema che ha funzionato può smettere.
6. **Tieni la fiducia proporzionata all'evidenza.** "Ho un campione di 300 operazioni con aspettativa +0,15R e intervallo 0,03-0,27" è una frase onesta. "Questo metodo batte il mercato" non lo è.

## E se i miei test dicono che non funziona?

È un risultato **utile**, non un fallimento. Hai risparmiato denaro e tempo. Puoi:

- Semplificare (a volte struttura e gestione del rischio da sole hanno più valore dei concetti "avanzati").
- Cambiare ipotesi e riprovare, con dati nuovi.
- Concentrarti su ciò che è sotto il tuo controllo: costi, disciplina, dimensionamento.
- Decidere che il trading discrezionale di breve termine non fa per te. È una scelta razionale.

## Come usare tutto questo, in pratica

- **Considera ogni concetto** un'ipotesi, non una verità.
- **Testa ogni regola** sui tuoi dati, con costi realistici e campioni fuori periodo.
- **Diffida** di chi promette percentuali di vincita elevate o rendimenti garantiti.
- **Parti** da demo o da una size piccolissima: il costo dell'imparare deve restare sostenibile.
- **Tieni sempre il diario**: è l'unica prova che avrai del tuo metodo.

@@chart FX:EURUSD | 60 | | EUR/USD a 1 ora. Scegli un tuo "setup preferito", scrivilo come regola e prova a trovare 20 casi su cui *non* funziona: il vero apprendimento comincia lì.

## In sintesi

- Non risultano studi indipendenti di alta qualità sui setup ICT/SMC; sull'analisi tecnica in generale i risultati sono contrastanti e spesso si riducono con costi e nel tempo.
- I metodi sembrano efficaci per flessibilità, selezione, conferma, varianza e hindsight, non necessariamente per un vantaggio reale.
- Restano utili come vocabolario, disciplina e struttura per testare idee.
- Valuta ogni fonte con la lista di controllo: regole scritte, statistiche complete, costi, perdite, falsificabilità, conflitti di interesse.
- Sii scientifico: ipotesi falsificabili, test fuori campione, semplicità, fiducia proporzionata ai dati.

## Esercizio pratico

1. Prendi un video o un post di "trading" che segui e applica la lista di controllo: quante domande superano?
2. Scrivi una tua ipotesi in forma falsificabile e i dati con cui la smentiresti.
3. Elenca tre spiegazioni "noiose" (caso, costi, bias) che potrebbero produrre un risultato positivo nel tuo test.

?? Cosa dice, in sintesi, l'evidenza sui setup ICT/SMC? || Non risultano studi indipendenti di alta qualità che ne dimostrino il vantaggio dopo i costi | È stato dimostrato che funzionano sempre | È stato dimostrato che non funzionano mai || 1 || L'assenza di prove solide non è una prova di inefficacia, ma invita alla cautela e alla verifica.
?? Quale di questi è un segnale d'allarme in un corso? || Mostra solo esempi vincenti e promette alte percentuali di vincita | Mostra statistiche complete con perdite | Dichiara i conflitti di interesse || 1 || Selezione e promesse irrealistiche sono i classici segnali negativi.
?? Cosa significa che un'ipotesi è falsificabile? || Che si può stabilire in anticipo quali dati la smentirebbero | Che è falsa | Che è sempre vera || 1 || Un metodo che spiega tutto, anche i fallimenti, non è verificabile.
?? Cosa fai se i tuoi test dicono che il setup non ha vantaggio? || Lo consideri un risultato utile: semplifichi, cambi ipotesi o cambi approccio | Aumenti la leva | Ignori il test || 1 || Scoprirlo prima di rischiare denaro è un vantaggio.`
    ),
  ],
};
