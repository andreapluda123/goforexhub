import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Modulo 1 — Il rischio in numeri",
  summary: "Quanto rischiare, come calcolare la size, che cosa sono drawdown e serie di perdite, come funzionano leva e margine, dove mettere lo stop e come uscire con metodo.",
  lessons: [
    lesson(
      "il-rischio-per-trade-e-la-size",
      "Il rischio per trade e la size: la formula che decide quanto a lungo sopravvivi",
      "Come passare dalla percentuale di rischio ai lotti, con stop diversi, spread compreso, lotto minimo e conti piccoli.",
      `Nel corso per principianti hai incontrato la regola dell'1%. Qui la usiamo davvero: la trasformiamo in una procedura che puoi ripetere ad ogni operazione, senza pensarci, anche quando sei teso. Il punto di partenza è un'idea semplice che molti confondono: **il rischio non è il lotto che apri, è la perdita che subisci se lo stop viene colpito.** Due operazioni con lo stesso lotto possono avere rischi molto diversi; due operazioni con lotti diversi possono avere lo stesso rischio.

## Il rischio in denaro

Il rischio per operazione si decide **prima**, in percentuale del capitale, e si traduce in denaro:

**Rischio in denaro = capitale × percentuale di rischio**

| Capitale | 0,5% | 1% | 2% | 5% |
|---|---|---|---|---|
| 1.000 | 5 | 10 | 20 | 50 |
| 5.000 | 25 | 50 | 100 | 250 |
| 10.000 | 50 | 100 | 200 | 500 |
| 25.000 | 125 | 250 | 500 | 1.250 |

Gli importi sono nella valuta del conto. Con 10.000 e rischio 1% sei disposto a perdere 100 su questo trade, né uno di più, se tutto va come previsto.

## Dal rischio ai lotti

Il lotto è l'ultima cosa che si calcola, non la prima:

**Lotti = rischio in denaro ÷ (stop in pip × valore di un pip per lotto)**

:::example EUR/USD, conto in dollari
Capitale 10.000 $, rischio 1% = 100 $. Sull'EUR/USD un pip vale circa 10 $ per lotto standard. Se lo stop è a 25 pip: lotti = 100 ÷ (25 × 10) = **0,40 lotti**. Verifica: 25 pip × 10 $ × 0,40 = 100 $.
Con stop a 50 pip: 100 ÷ (50 × 10) = **0,20 lotti**. Con stop a 12,5 pip: **0,80 lotti**. Il rischio è sempre 100 $; cambia solo la dimensione.
:::

Nota la logica: **lo stop lo decide il grafico** (la lezione sulla struttura ti dice dove l'idea è sbagliata), **il rischio lo decidi tu**, e il lotto è la conseguenza. Se per tenere lo stop dove deve stare servirebbe un lotto troppo grande, non stringi lo stop: riduci il lotto oppure salti il trade.

## Perché proprio l'1%

Non c'è un numero magico, ma c'è un criterio: quante perdite di fila ti servono per fare davvero male al conto? Quante perdite consecutive portano il capitale sotto l'80% del valore iniziale, cioè a una perdita del 20%:

| Rischio per trade | Perdite di fila per scendere sotto l'80% |
|---|---|
| 1% | 23 |
| 2% | 12 |
| 5% | 5 |
| 10% | 3 |

Con il 5% bastano cinque stop consecutivi, un evento tutt'altro che raro (lo vedremo nella lezione sulle serie di perdite). Con l'1% hai spazio per sbagliare, imparare e restare in gioco. Per un principiante lo 0,5% è spesso ancora più sensato: il costo dell'errore è minimo mentre costruisci il metodo.

## Percentuale sul capitale attuale

Ricalcola il rischio in denaro sul capitale **di oggi**, non su quello iniziale. Dopo una serie negativa il capitale scende, quindi anche il rischio in denaro scende: le perdite successive sono più piccole e il conto rallenta la discesa. Dopo una serie positiva avviene il contrario. È una proprietà utile: la dimensione si adegua da sola a come stai andando.

## Lo spread fa parte del rischio

Lo stop che vedi sul grafico non è il costo reale dell'operazione. Se compri, entri all'ask ma lo stop scatta sul prezzo bid: lo spread lo paghi comunque. Con stop corti la differenza conta: uno stop di 10 pip con 1,5 pip di spread vale in realtà 11,5 pip di rischio effettivo. Per essere precisi, includi lo spread (e un margine per lo slippage) nel calcolo dello stop prima di determinare i lotti.

## Lotto minimo e conti piccoli

I broker consentono lotti a gradini (spesso 0,01). Se il tuo calcolo dà 0,0167 lotti, devi **arrotondare per difetto** a 0,01, non per eccesso: arrotondare in su significa rischiare più di quanto hai deciso. Il problema nasce con conti molto piccoli e stop larghi: con 500 $ e rischio 1% (5 $) e uno stop di 30 pip servirebbero 0,017 lotti; il minimo 0,01 comporta un rischio di 3 $, va bene. Ma con stop di 80 pip il minimo di 0,01 lotti rischierebbe 8 $, cioè l'1,6%: in quel caso o rinunci al trade o accetti consapevolmente un rischio maggiore, scrivendolo nel diario. Non fingere che sia ancora l'1%.

## Gli errori più comuni

- **Calcolare i lotti "a occhio"** o usare sempre lo stesso lotto, qualunque sia lo stop.
- **Stringere lo stop per far tornare i conti**, in un punto dove il prezzo lo toccherà quasi sicuramente.
- **Aumentare il rischio dopo una perdita** per recuperare, o dopo una serie di vincite perché "sei in forma".
- **Dimenticare la valuta del conto:** se il conto è in euro, il valore del pip dipende dal cambio. Usa un calcolatore e controlla la specifica del contratto del tuo broker.

## In sintesi

- Il rischio si decide in percentuale, si traduce in denaro, e solo alla fine in lotti.
- Lotti = rischio in denaro ÷ (stop in pip × valore del pip).
- Lo stop lo detta il grafico; se è largo, riduci il lotto.
- Ricalcola sul capitale attuale; includi spread e arrotonda sempre per difetto.

## Esercizio pratico

1. Scegli un capitale (anche demo) e una percentuale di rischio e scrivi i due numeri in cima al diario.
2. Con il [calcolatore di lotti](tool:position-size) calcola la size per tre operazioni su EUR/USD con stop di 15, 30 e 60 pip: il rischio in denaro deve restare identico.
3. Ripeti il calcolo includendo uno spread di 1,2 pip: di quanto cambia il lotto?
4. Controlla sulla piattaforma il lotto minimo e il passo del tuo conto: a quale stop massimo riesci a rispettare il tuo rischio?

?? Qual è l'ordine corretto del calcolo? || Scelgo il lotto, poi lo stop, poi il rischio | Scelgo il rischio, leggo lo stop dal grafico, calcolo il lotto | Scelgo lo stop più stretto possibile || 2 || Il rischio si decide prima, lo stop lo detta il grafico e il lotto è la conseguenza.
?? Capitale 10.000, rischio 1%, stop 20 pip su EUR/USD (10 per pip per lotto): quanti lotti? || 0,20 | 0,50 | 1,00 || 2 || 100 ÷ (20 × 10) = 0,50 lotti: 20 pip × 10 × 0,50 = 100.
?? Il calcolo dà 0,017 lotti. Cosa fai? || Arrotondo a 0,02 | Arrotondo per difetto a 0,01 | Apro 0,10 || 2 || Per difetto: arrotondare in su significa rischiare più di quanto hai deciso.
?? Perché conviene ricalcolare sul capitale attuale? || Per pagare meno spread | Perché dopo le perdite il rischio in denaro scende e il conto rallenta la discesa | Per aumentare il lotto dopo ogni perdita || 2 || La dimensione si adegua al capitale: le perdite diventano più piccole quando va male.`
    ),

    lesson(
      "drawdown-e-matematica-del-recupero",
      "Drawdown e matematica del recupero: perché perdere il 50% è molto peggio di quanto sembra",
      "Cos'è il drawdown, perché recuperare costa sempre di più di quanto si è perso, come leggere una curva del capitale e quali soglie darsi.",
      `Il **drawdown** è la distanza tra il massimo raggiunto dal tuo capitale e il valore attuale, espressa in percentuale. Se il conto ha toccato 10.000 e ora è a 8.500, sei in drawdown del 15%. È la misura più onesta del dolore di un sistema: il profitto finale non dice quanto hai sofferto per ottenerlo, il drawdown sì.

## L'asimmetria del recupero

Qui sta la parte controintuitiva. Perdere il 50% e poi guadagnare il 50% **non ti riporta in pari**: da 100 scendi a 50, e +50% di 50 fa 75. Per tornare a 100 devi guadagnare il 100%. In formula: per recuperare una perdita di L% serve un guadagno di L ÷ (100 − L).

| Perdita | Guadagno necessario per tornare in pari |
|---|---|
| 10% | 11,1% |
| 20% | 25% |
| 30% | 42,9% |
| 40% | 66,7% |
| 50% | 100% |
| 60% | 150% |
| 70% | 233% |
| 80% | 400% |
| 90% | 900% |

Fino al 20% il recupero è ragionevole. Oltre il 40-50% diventa un'impresa: devi fare in pochi mesi ciò che ti è costato molto tempo e, soprattutto, dovrai farlo con un conto più piccolo e con la testa meno lucida. Per questo la prima regola della gestione del rischio non è guadagnare: è **non finire in un buco da cui non si esce**.

## Una curva del capitale, trade per trade

Immagina dodici operazioni con rischio 1% su un conto da 10.000. I risultati in multipli del rischio (R): +2, −1, −1, +2, −1, −1, −1, +3, −1, −1, +2, −1. Le vincite sono 4 su 12, cioè un terzo, eppure la somma è +9R −8R = **+1R**.

| Trade | Risultato (R) | Capitale | Drawdown dal massimo |
|---|---|---|---|
| 1 | +2 | 10.200 | 0% |
| 2 | −1 | 10.098 | −1,0% |
| 3 | −1 | 9.997 | −2,0% |
| 4 | +2 | 10.197 | 0% |
| 5 | −1 | 10.095 | −1,0% |
| 6 | −1 | 9.994 | −2,0% |
| 7 | −1 | 9.894 | −3,0% |
| 8 | +3 | 10.191 | −0,1% |
| 9 | −1 | 10.089 | −1,1% |
| 10 | −1 | 9.988 | −2,1% |
| 11 | +2 | 10.188 | −0,1% |
| 12 | −1 | 10.086 | −1,1% |

Il drawdown massimo è del 3%. Con un rischio del 5% a trade, la stessa identica sequenza avrebbe prodotto un drawdown massimo di circa il 15%: i numeri sono gli stessi, cambia solo la dimensione. Il rischio per trade è la manopola che regola quanto dolore sei disposto a vivere.

## Tipi di drawdown

- **Massimo (max drawdown):** il peggiore della storia del conto o del sistema. È il numero da conoscere prima di cominciare.
- **Corrente:** quanto sei sotto il massimo adesso.
- **Durata:** quanto tempo passi sotto il massimo. Un drawdown lungo è spesso più logorante di uno profondo.

Quando guardi un backtest o una statistica di un trader, chiedi sempre il drawdown massimo e quanto è durato. Un sistema che promette alti rendimenti senza mostrare il drawdown nasconde metà del quadro.

## Il drawdown è atteso, non è un fallimento

Anche un sistema con vantaggio statistico positivo attraversa periodi negativi, a volte lunghi. Se la tua strategia ha storicamente avuto un drawdown massimo del 10% con rischio 1%, è normale incontrarne uno simile dal vivo e, prima o poi, anche uno peggiore di quello storico. La domanda giusta non è "come lo evito?" ma "il mio piano lo regge, sia in denaro sia emotivamente?".

## Soglie operative da scrivere nel piano

Una soglia scritta prima vale più di mille buoni propositi nel mezzo della tempesta. Un esempio di scala, da adattare:

- **−5% dal massimo:** riduci il rischio per trade alla metà fino a tornare sotto il −3%.
- **−10%:** sospendi le operazioni per qualche giorno e fai una revisione completa del diario.
- **−15/−20%:** pausa lunga e ritorno in demo o con rischio minimo, finché non capisci se il problema è il sistema o il tuo comportamento.

Non sono numeri da copiare: sono un modo di decidere **oggi**, da lucido, cosa farai **domani** quando sarai in difficoltà.

## In sintesi

- Il drawdown è la distanza dal massimo del capitale: misura quanto si soffre davvero.
- Il recupero è asimmetrico: −50% richiede +100%.
- A parità di sequenza di risultati, un rischio per trade più alto produce un drawdown molto più profondo.
- Scrivi in anticipo le soglie che ti fanno ridurre il rischio o fermarti.

## Esercizio pratico

1. Prendi gli ultimi 20 risultati del tuo diario (o inventali) e calcola la curva del capitale con rischio 1%, poi con rischio 3%: confronta i due drawdown massimi.
2. Calcola quanto serve per recuperare perdite del 15%, 35% e 55%.
3. Scrivi la tua scala di soglie (−5%, −10%, −20%) con l'azione concreta per ciascuna.

?? Quanto serve per tornare in pari dopo una perdita del 50%? || +50% | +100% | +75% || 2 || Da 100 a 50: per tornare a 100 devi raddoppiare.
?? Cosa misura il drawdown massimo? || Il guadagno massimo | La peggiore distanza tra un massimo del capitale e il minimo successivo | Lo spread massimo || 2 || È la misura del dolore storico di un sistema.
?? Una strategia ha un drawdown massimo storico del 10% con rischio 1%. Con rischio 3% sulla stessa sequenza, cosa aspetti? || Lo stesso 10% | Un drawdown molto più profondo | Un drawdown minore || 2 || La dimensione del rischio scala il drawdown: tre volte il rischio, un drawdown di circa tre volte (anche più, per l'effetto composto).
?? Perché scrivere le soglie in anticipo? || Per decidere da lucidi cosa fare quando sarai sotto stress | Per impressionare gli altri | Non serve, si decide sul momento || 1 || Sotto stress si decide peggio: la regola scritta decide al posto tuo.`
    ),

    lesson(
      "serie-di-perdite-e-rischio-di-rovina",
      "Serie di perdite e rischio di rovina: quante ne devi aspettare",
      "Probabilità reali di avere cinque, otto, dieci perdite di fila, e come il rischio per trade cambia la probabilità di un disastro.",
      `Quasi tutti sottovalutano le serie di perdite. Dopo tre stop consecutivi pensiamo "qualcosa non va". Dopo cinque siamo convinti che il sistema sia rotto. Eppure la matematica dice che le serie negative sono **normali**: non sono un segnale di errore, sono una proprietà del caso. Conoscere i numeri ti permette di restare lucido quando arrivano.

## Quanto è probabile una serie di perdite

Se ogni operazione è indipendente e ha probabilità di successo p, la probabilità che le prossime k siano tutte perdite è (1 − p) elevato a k. Ma ciò che conta davvero è un'altra domanda: **su un certo numero di operazioni, quanto è probabile incontrare almeno una volta una serie di k perdite di fila?** Su 100 operazioni:

| Percentuale di vincite | ≥5 perdite di fila | ≥8 | ≥10 |
|---|---|---|---|
| 40% | 98% | 49% | 21% |
| 50% | 81% | 17% | 4,4% |
| 60% | 46% | 3,6% | 0,6% |

Leggili con calma. Anche un trader con il 60% di vincite ha quasi una probabilità su due di vedere cinque stop di fila nei prossimi 100 trade. Con il 40% di vincite (un valore normalissimo per sistemi con rapporto rischio/rendimento alto) una serie di otto perdite capita circa una volta su due ogni 100 operazioni, e una di dieci una volta su cinque. (I valori derivano da un calcolo esatto, sotto l'ipotesi di operazioni indipendenti: nella realtà i mercati hanno periodi favorevoli e sfavorevoli al tuo metodo, quindi le serie possono essere più lunghe.)

## Cosa fa una serie di perdite al conto

Una serie di perdite consecutive non erode il capitale in modo lineare perché ogni perdita è una percentuale del capitale residuo:

| Rischio per trade | Dopo 5 perdite | Dopo 10 | Dopo 20 |
|---|---|---|---|
| 1% | −4,9% | −9,6% | −18,2% |
| 2% | −9,6% | −18,3% | −33,2% |
| 5% | −22,6% | −40,1% | −64,2% |
| 10% | −41,0% | −65,1% | −87,8% |

Con rischio 1%, dieci perdite di fila costano meno del 10%: è un brutto periodo, ma il conto resta in piedi. Con rischio 5% le stesse dieci perdite ti tolgono il 40% e per recuperare servirà quasi il +67%. Il lotto è la leva più potente che hai sul tuo destino.

## Il rischio di rovina

Il **rischio di rovina** è la probabilità di perdere una parte così grande del capitale da non poter più giocare. Dipende da tre cose: il rischio per trade, il vantaggio statistico del sistema (win rate e rapporto rischio/rendimento) e il numero di operazioni.

Una simulazione didattica. Sistema con 45% di vincite, rapporto rischio/rendimento 1:2 (quindi aspettativa di +0,35R a trade, una bella ipotesi). Simuliamo 20.000 percorsi da 500 operazioni e contiamo quanti toccano un drawdown del 50% in qualunque momento:

| Rischio per trade | Percorsi che toccano −50% |
|---|---|
| 1% | quasi zero |
| 2% | quasi zero |
| 5% | circa 1,5% |
| 10% | circa 16% |

Anche con un sistema **buono**, un rischio del 10% per trade manda oltre un percorso su sei a metà del capitale. E se il sistema non ha vantaggio? Con 40% di vincite e rapporto 1:1 (aspettativa −0,2R) la simulazione dà circa il 95% di percorsi che toccano il −50% già con rischio 1%: **nessuna gestione del rischio trasforma un sistema perdente in uno vincente.** Può solo allungare i tempi.

I numeri precisi dipendono dalle ipotesi (sono una simulazione, non una previsione); il messaggio è robusto: il rischio per trade è ciò che separa un sistema con vantaggio che sopravvive da uno che si autodistrugge.

## Cosa fare quando la serie arriva

1. **Controlla di aver rispettato le regole.** Se sì, le perdite sono il costo dell'attività. Se no, il problema è l'esecuzione, non il sistema.
2. **Non cambiare il sistema a metà serie.** Con pochi dati non puoi dire se il sistema funziona o no.
3. **Applica le soglie scritte** (lezione sul drawdown): riduci il rischio o fermati.
4. **Registra lo stato d'animo.** Dopo cinque perdite il rischio maggiore non è di mercato, è emotivo: la tentazione di recuperare.

## Quando è il sistema a non funzionare

La differenza si vede con i numeri: se il drawdown corrente supera ampiamente il massimo che avevi osservato in backtest e in demo (per esempio una volta e mezza o il doppio), o se le statistiche delle ultime 50-100 operazioni sono lontanissime dall'atteso, allora ha senso rimettere in discussione il sistema. Una serie corta non basta per condannarlo.

## In sintesi

- Le serie di perdite sono normali: anche con il 60% di vincite cinque stop di fila su 100 trade capitano quasi una volta su due.
- Una serie colpisce il conto in proporzione al rischio per trade: 10 perdite sono −9,6% con rischio 1% e −40% con rischio 5%.
- Il rischio di rovina cresce rapidamente con il rischio per trade, anche per sistemi con vantaggio.
- Nessuna gestione del rischio salva un sistema senza vantaggio.

## Esercizio pratico

1. Con un foglio di calcolo simula 200 operazioni con probabilità di vincita 45% e R:R 1:2 (funzione casuale): annota la serie di perdite più lunga. Ripeti cinque volte.
2. Calcola l'effetto di 8 perdite di fila con rischio 1%, 2% e 3%.
3. Scrivi cosa farai al terzo, al quinto e all'ottavo stop consecutivo.

?? Con 60% di vincite, quanto è probabile vedere almeno 5 perdite di fila in 100 trade? || Meno dell'1% | Circa il 46% | Circa il 99% || 2 || Anche con una buona percentuale, le serie di cinque perdite capitano spesso.
?? 10 perdite di fila con rischio 5% per trade costano circa? || 10% | 40% | 50% || 2 || 0,95 elevato a 10 è circa 0,60: −40% del capitale.
?? Un sistema senza vantaggio statistico può essere salvato dalla gestione del rischio? || Sì, con lo stop giusto | No, può solo allungare i tempi | Sì, con rischio alto || 2 || Con aspettativa negativa il capitale scende comunque; il rischio basso rallenta la discesa.
?? Dopo 4 stop consecutivi il tuo primo passo è? || Raddoppiare il lotto | Verificare di aver rispettato le regole e applicare le soglie scritte | Cambiare strategia || 2 || Una serie breve non dimostra nulla: prima controlli l'esecuzione e applichi i limiti.`
    ),

    lesson(
      "leva-margine-ed-esposizione-totale",
      "Leva, margine ed esposizione totale: il rischio che non vedi",
      "Come funzionano margine e livello di margine, perché la leva non è il rischio, e come sommare il rischio di posizioni correlate.",
      `La leva è il tema più frainteso del trading retail. Molti pensano che "leva alta" significhi "rischio alto", altri che sia il motivo per cui si perde. In realtà la leva determina **quanto margine blocca il broker**, non quanto puoi perdere sul singolo trade: quello lo decide il rischio che hai impostato con stop e lotto. Il pericolo vero della leva è un altro: ti permette di aprire posizioni molto più grandi del tuo capitale, ed è lì che nascono i disastri.

## Margine e leva

Quando apri una posizione, il broker blocca una parte del capitale come **margine** (una garanzia). Il margine richiesto dipende dal valore della posizione (nozionale) e dalla leva:

**Margine = nozionale ÷ leva**

:::example 0,40 lotti di EUR/USD a 1,10
Il nozionale è 0,40 × 100.000 × 1,10 = 44.000 $. Con leva 1:30 il margine è 1.467 $; con leva 1:100 è 440 $; con leva 1:500 è 88 $. In tutti e tre i casi, se lo stop è a 25 pip la perdita massima prevista è la stessa: 100 $. Cambia solo quanto capitale è "bloccato".
:::

La leva più alta libera margine, quindi ti permette di fare più cose insieme (anche sbagliare di più). Per i clienti retail in Europa i broker regolamentati applicano limiti di leva (per esempio 1:30 sulle principali coppie di valute) proprio per ridurre i danni; dove la leva è molto più alta, di solito il cliente è registrato presso un'entità fuori da quelle tutele.

## Il livello di margine e lo stop out

Il broker controlla continuamente il **livello di margine**:

**Livello di margine = equity ÷ margine usato × 100**

L'equity è il capitale più le perdite o i guadagni delle posizioni aperte. Quando il livello scende sotto una soglia (margin call) il broker ti avvisa; sotto una soglia ancora più bassa (stop out) comincia a chiudere le posizioni, partendo di solito dalla più in perdita, anche se non volevi. Le soglie dipendono dal broker (cerca nelle condizioni del tuo conto: sono diverse tra loro).

Se rispetti il rischio per trade e non carichi troppe posizioni, non ti avvicinerai mai a questi livelli. Se li vedi, è quasi sempre perché hai aperto troppo, troppo vicino o troppo correlato.

## L'esposizione totale

Il rischio per trade dell'1% vale per **un** trade. Ma se hai tre trade aperti contemporaneamente, ciascuno con rischio 1%, hai in gioco il 3% del capitale. E se i tre trade sono correlati, il rischio reale può essere vicino a quello di un unico grosso trade.

:::warning Posizioni correlate
Comprare EUR/USD, GBP/USD e AUD/USD insieme significa, in sostanza, **vendere dollaro tre volte**. Se il dollaro si rafforza, tutte e tre le posizioni perderanno quasi insieme. Tre operazioni da 1% possono comportarsi come un'operazione da 3%.
:::

Due regole pratiche:

- **Rischio aperto totale:** fissa un tetto alla somma dei rischi delle posizioni aperte (per esempio 3% per un conto prudente) e non superarlo mai.
- **Una sola idea per valuta:** se hai già un'esposizione forte su una valuta (per esempio lunga sul dollaro), non aggiungerne altre sulla stessa idea, a meno di dividere il rischio tra le due.

## Posizioni che salgono di dimensione

Un'altra trappola è aumentare il lotto mentre un trade è in profitto, o mediare (aggiungere) su uno in perdita. Aggiungere a una posizione vincente può avere senso se il rischio totale resta entro i limiti e lo stop si sposta in modo da proteggere. Aggiungere a una perdente significa aumentare la scommessa su un'idea che il mercato sta respingendo: è tra le cause più comuni di conti bruciati.

## La leva come stile di vita

Una regola semplice: **la leva effettiva** (nozionale totale ÷ capitale) dovrebbe restare bassa. Se con 10.000 $ hai posizioni aperte per 200.000 $ di nozionale, la tua leva effettiva è 20: basta un movimento del 5% contro di te per distruggere il conto, anche se la leva massima del broker è molto più alta. Calcolare la leva effettiva ti dice quanto sei esposto davvero.

## In sintesi

- Il margine è una garanzia: nozionale ÷ leva. La leva non cambia la perdita massima del trade, cambia il margine bloccato.
- Il pericolo della leva è aprire posizioni troppo grandi o troppe insieme.
- Il livello di margine decide se il broker ti chiude le posizioni: con una gestione corretta non lo vedrai mai.
- Somma i rischi delle posizioni aperte, tenendo conto delle correlazioni, e fissa un tetto.

## Esercizio pratico

1. Calcola il margine richiesto per 0,50 lotti di EUR/USD a 1,08 con leva 1:30 e 1:200.
2. Elenca le coppie che hai in portafoglio e per ciascuna quale valuta stai comprando e quale stai vendendo: ci sono sovrapposizioni?
3. Scrivi il tetto di rischio aperto totale del tuo piano.

?? La leva più alta aumenta la perdita massima del singolo trade? || Sì, sempre | No, la perdita massima è decisa da stop e lotto | Dipende dal giorno || 2 || La leva cambia il margine bloccato, non la perdita se lo stop è rispettato.
?? Tre acquisti su EUR/USD, GBP/USD e AUD/USD sono? || Tre idee indipendenti | In sostanza una sola idea (short dollaro) ripetuta tre volte | Una copertura || 2 || Sono fortemente correlate: il rischio reale è vicino a quello di una posizione grande.
?? Cos'è lo stop out? || Uno stop messo da te | La chiusura automatica delle posizioni da parte del broker quando il livello di margine è troppo basso | Un tipo di ordine || 2 || È la protezione del broker, e di solito arriva dopo un'esposizione eccessiva.
?? Quale pratica è più pericolosa? || Spostare lo stop a pareggio | Mediare una posizione in perdita | Rispettare il rischio per trade || 2 || Aumentare la scommessa su un'idea sbagliata è uno dei modi più rapidi per bruciare un conto.`
    ),

    lesson(
      "stop-loss-gap-e-slippage",
      "Stop loss, gap e slippage: quando la perdita è più grande di quella prevista",
      "Dove mettere lo stop, perché non spostarlo, e che cosa succede quando il prezzo salta: slippage, gap del weekend, notizie.",
      `Lo stop loss è la tua assicurazione: il punto in cui riconosci che l'idea era sbagliata. Ma non è una garanzia assoluta. Capire come funziona davvero ti evita sorprese, e ti dice quanto margine di sicurezza lasciare nei calcoli.

## Dove mettere lo stop

Uno stop ha senso se è collocato dove, **se il prezzo arriva lì, la tua idea è invalidata**. Non dove ti fa comodo per tenere il lotto grande, e non a una distanza arbitraria ("20 pip per tutti").

- **Sopra/sotto una struttura:** per un acquisto, sotto il minimo che ha originato il movimento; per una vendita, sopra il massimo.
- **Con un margine di rumore:** il prezzo spesso sfiora un livello prima di rispettarlo. Metti lo stop un po' oltre, non esattamente sul livello.
- **Proporzionato alla volatilità:** su un grafico molto agitato uno stop di 10 pip sarà colpito dal solo rumore. L'ATR (average true range) ti dà un'idea del movimento tipico; stop sotto un'ATR sono quasi sempre troppo corti.

Se lo stop, messo nel punto giusto, richiede un lotto troppo piccolo per essere interessante, il trade non vale la pena: non è un motivo per stringere lo stop.

## Mai spostare lo stop più lontano

Allargare lo stop quando il prezzo si avvicina ("gli do più spazio") è l'errore che trasforma una perdita piccola in una grande. Lo stop si può spostare **solo a favore**: per proteggere profitto o per portarlo a pareggio quando il trade ha fatto il suo percorso. Mai nella direzione che aumenta il rischio. Se vuoi più spazio, avresti dovuto metterlo prima e ridurre il lotto.

## Stop mentale: non lo è

Uno stop "nella testa" non esiste quando serve: al momento critico troverai mille ragioni per aspettare ancora un po'. Lo stop è un **ordine** inviato al broker insieme all'entrata. Fa eccezione solo il caso in cui un piano scritto preveda una gestione diversa e tu la segua alla lettera.

## Slippage: quando il prezzo eseguito è peggiore

Lo stop loss è, di norma, un ordine che diventa un ordine a mercato quando il prezzo viene toccato. Se in quel momento il mercato si muove velocemente o la liquidità è scarsa, l'esecuzione avviene a un prezzo **peggiore** di quello dello stop. La differenza è lo **slippage**.

:::example Slippage di 3 pip
Hai 0,40 lotti di EUR/USD con stop a 25 pip (rischio previsto: 100 $). Il prezzo viene preso a 28 pip dall'entrata per lo slippage: la perdita è 28 pip × 4 $ = 112 $, cioè il 12% in più del previsto.
:::

Lo slippage è normale, soprattutto durante le notizie e alle aperture dei mercati. Non puoi eliminarlo, ma puoi **tenerne conto**: lascia un margine di sicurezza nei calcoli (rischio un po' inferiore al limite) ed evita di avere posizioni con stop stretti nei minuti delle notizie ad alto impatto.

## Gap: quando il prezzo salta

Il **gap** è un salto del prezzo tra una chiusura e l'apertura successiva: tipicamente nel weekend, ma anche dopo notizie inattese. Se il mercato riapre molto oltre il tuo stop, l'ordine viene eseguito alla prima quotazione disponibile, non al livello previsto.

:::example Gap del weekend
Hai 0,40 lotti con stop a 25 pip. Il lunedì il mercato riapre 60 pip contro di te: lo stop viene eseguito lì. La perdita è 60 × 4 = 240 $, il 2,4% invece dell'1%.
:::

Per ridurre il rischio di gap: chiudi o riduci le posizioni prima del weekend se non vuoi correrlo, non tenere posizioni grosse in vista di eventi imprevedibili, e ricorda che alcuni broker offrono stop garantiti, di solito a pagamento o con restrizioni: verifica se il tuo li prevede e a quali condizioni.

## Il rischio effettivo è un intervallo

Imposta il rischio come se fosse un numero preciso, ma sapendo che la perdita reale sarà in un intervallo: di solito poco sopra il valore previsto (spread e slippage), raramente molto sopra (gap). Per questo un rischio per trade dell'1% è prudente e uno del 10% è fuori controllo: un singolo evento può farti perdere il doppio o il triplo del previsto.

## In sintesi

- Lo stop va dove l'idea è invalidata, con un margine per il rumore, non dove fa comodo al lotto.
- Mai spostare lo stop più lontano; solo a favore.
- Lo stop è un ordine inviato al broker, non una promessa a te stesso.
- Slippage e gap possono far perdere più del previsto: lascia un margine di sicurezza e non tenere posizioni troppo grandi in condizioni di rischio.

## Esercizio pratico

1. Scegli tre grafici e per un'ipotetica operazione indica dove metteresti lo stop e perché (quale condizione invalida l'idea).
2. Calcola cosa accade al rischio con slippage di 2 e di 5 pip su uno stop di 20 pip.
3. Rivedi il tuo diario: quante volte hai spostato lo stop? In quale direzione?

?? Dove va lo stop? || A una distanza fissa uguale per tutti | Dove, se il prezzo arriva, l'idea è invalidata | Dove fa comodo per avere un lotto grande || 2 || Lo stop lo detta il grafico, non il portafoglio.
?? Puoi allargare lo stop quando il prezzo si avvicina? || Sì, per dargli spazio | No: lo stop si sposta solo a favore | Solo se sei sicuro || 2 || Allargarlo aumenta il rischio e trasforma perdite piccole in grandi.
?? Cos'è lo slippage? || Lo spread | La differenza tra il prezzo previsto e quello di esecuzione | Il costo di swap || 2 || Succede soprattutto con mercato veloce o poca liquidità.
?? Cosa può far perdere più del previsto nel weekend? || Lo spread | Un gap alla riapertura | La leva || 2 || Il mercato può riaprire oltre il tuo stop e l'ordine viene eseguito al primo prezzo disponibile.`
    ),

    lesson(
      "uscite-parziali-e-multipli-di-r",
      "Uscite, parziali e multipli di R: come misurare un trade senza ingannarti",
      "Cos'è un multiplo di R, come funzionano chiusure parziali e break even, e perché un sistema si giudica dall'aspettativa e non dal singolo trade.",
      `Nel corso per principianti hai visto il rapporto rischio/rendimento. Qui lo approfondiamo con lo strumento che usano i professionisti: il **multiplo di R**. È il modo più semplice e più onesto di misurare ogni operazione, indipendentemente dal capitale e dallo strumento.

## Cos'è R

**1R è la perdita che subisci se lo stop viene colpito.** Se rischi 100 $ per trade, 1R = 100 $. Ogni risultato si misura in R:

- stop colpito: **−1R**
- chiuso a +200 $ con rischio 100 $: **+2R**
- chiuso a pareggio: **0R**
- chiuso con perdita di 50 $: **−0,5R**

Il vantaggio è la comparabilità: un trade da +2R su un conto da 1.000 e uno su un conto da 100.000 sono lo stesso risultato. E la gestione diventa un problema di numeri semplici: la somma delle R ti dice come sta andando il sistema, a prescindere dalla dimensione.

## L'aspettativa in R

L'aspettativa è la media dei risultati in R per trade:

**Aspettativa = (probabilità di vincita × R medio delle vincite) − (probabilità di perdita × R medio delle perdite)**

Con 40% di vincite a +2R e 60% di perdite a −1R: 0,4 × 2 − 0,6 × 1 = **+0,2R** per trade. Su 100 trade, in media +20R. Con il 50% di vincite a +1R: 0,5 − 0,5 = 0: nessun vantaggio (e i costi lo rendono negativo). La percentuale di vincite da sola non dice niente: conta in combinazione con il rapporto tra vincite e perdite.

## Take profit unico o chiusure parziali?

Se hai un solo target, ogni trade o vince il target o perde lo stop (o va a pareggio). Con le **chiusure parziali** chiudi una parte della posizione a un primo target e lasci il resto correre verso un secondo. La combinazione più comune: chiudi il 50% a +1R, sposti lo stop a pareggio (break even) e lasci l'altra metà verso un target più lontano.

:::example Tre modi di gestire lo stesso sistema (numeri didattici inventati)
Su 100 operazioni lo stesso setup arriva a +1R nel 55% dei casi e a +3R nel 20%.
**Solo target a +1R:** 55 vincite da +1R, 45 perdite da −1R → +10R in tutto, +0,10R per trade.
**Solo target a +3R:** 20 vincite da +3R, 80 perdite da −1R → −20R in tutto, −0,20R per trade.
**Parziale:** il 45% perde (−1R ciascuna = −45R); il 55% arriva a +1R: su metà posizione incassi +0,5R (+27,5R in tutto); di questi 55, venti arrivano a +3R sulla seconda metà (+1,5R ciascuno = +30R) e 35 tornano al pareggio (0R). Totale: −45 + 27,5 + 30 = **+12,5R**, cioè +0,125R per trade.
:::

I numeri sono inventati per spiegare il meccanismo: nella realtà vanno stimati sui tuoi dati. L'idea è che la scelta tra target unico e parziali cambia la **forma** dei risultati (più vincite piccole, meno serie negative lunghe) e va valutata con l'aspettativa, non con il "mi sembra meglio". Le parziali non migliorano per magia un sistema: redistribuiscono il risultato e di solito riducono la variabilità, cosa utile psicologicamente.

## Il break even: protegge o soffoca?

Spostare lo stop a pareggio dopo un primo movimento a favore ti toglie la possibilità di perdere su quel trade. Ma ha un costo: il prezzo spesso ritraccia verso l'entrata prima di ripartire, e un break even troppo presto ti farà uscire a zero proprio prima del movimento che attendevi. Non esiste una regola universale: l'importante è deciderla **prima**, scriverla e misurare nel diario se, per il tuo sistema, il break even migliora o peggiora l'aspettativa.

## Uscire per ragioni emotive

Chiudere un trade in profitto "perché c'è già qualcosa" o tenerlo in perdita "perché poi torna" sono decisioni emotive, non di sistema. Una buona uscita è una di queste tre:

1. **Il target previsto** è stato raggiunto.
2. **Lo stop** è stato colpito.
3. **Una condizione di invalidazione scritta** nel piano si è verificata (per esempio la struttura che ti aveva fatto entrare si è rotta).

Tutto il resto è rumore emotivo. Se spesso chiudi prima del target o sposti il target, registrali nel diario con il motivo: scoprirai quanto ti costano.

## Il campione conta

Un'aspettativa calcolata su 10 operazioni non dice niente: l'errore statistico è enorme. Servono decine e meglio centinaia di operazioni con regole fisse per dire se un sistema funziona. Un singolo trade, vincente o perdente, non dimostra nulla né del sistema né di te.

## In sintesi

- 1R è il rischio iniziale: ogni risultato si misura in multipli di R, indipendentemente dal capitale.
- L'aspettativa in R è la media dei risultati: è il numero che conta, non la percentuale di vincite.
- Le chiusure parziali e il break even cambiano la forma dei risultati: decidili prima e misurali.
- Esci per target, stop o invalidazione scritta, non per emozione.

## Esercizio pratico

1. Prendi i tuoi ultimi 30 trade (anche demo), esprimi ciascuno in R e calcola l'aspettativa.
2. Scrivi per iscritto la tua regola di uscita: target, parziali, quando sposti lo stop.
3. Per i prossimi 20 trade annota ogni volta se hai rispettato la regola e quanto sarebbe stato il risultato seguendola alla lettera.

?? Cosa significa +2R? || Guadagno di 2 pip | Guadagno pari a due volte il rischio iniziale | Guadagno del 2% || 2 || R è il rischio iniziale: +2R vale il doppio di ciò che rischiavi.
?? 40% di vincite a +2R e 60% di perdite a −1R: aspettativa? || −0,2R | 0R | +0,2R || 3 || 0,4 × 2 − 0,6 × 1 = +0,2R per trade.
?? Le chiusure parziali migliorano sempre un sistema? || Sì, sempre | No: cambiano la forma dei risultati e vanno misurate con l'aspettativa | No, sono sempre dannose || 2 || Redistribuiscono il risultato e spesso riducono la variabilità, ma non è garantito che migliorino l'aspettativa.
?? Quale uscita è emotiva? || Il target previsto | Chiudere in profitto perché c'è già qualcosa | Lo stop colpito || 2 || Le uscite devono nascere da target, stop o invalidazione scritta.`
    ),
  ],
};
