import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Modulo 1 — Struttura di mercato",
  summary: "Le fondamenta di tutto l'approccio SMC/ICT: come leggere il prezzo in modo oggettivo, senza indicatori, riconoscendo swing, rotture, cambi di carattere, timeframe e fasi del mercato.",
  lessons: [
    lesson(
      "struttura-di-mercato",
      "Struttura di mercato: swing, massimi e minimi letti in modo oggettivo",
      "Cosa sono gli swing high e swing low, come si marcano senza soggettività, la differenza tra struttura interna ed esterna e come si legge un trend guardando solo il prezzo.",
      `Prima di parlare di order block, liquidità o fair value gap, c'è una cosa da mettere a posto: la **lettura della struttura**. Tutti i concetti dell'approccio SMC/ICT (*Smart Money Concepts* e *Inner Circle Trader*) hanno senso solo dentro una lettura corretta di cosa sta facendo il prezzo. Se non sai dire con precisione in che fase si trova il mercato, ogni "setup" che disegni sarà un ornamento sul grafico. In questa lezione impari a marcare la struttura in modo **oggettivo e ripetibile**, che è anche il primo passo per poterla, più avanti, testare e automatizzare.

:::tip Prima di iniziare
Questo è il corso avanzato. Se non hai ancora chiari concetti come trend, supporti/resistenze, stop loss e gestione del rischio, parti dal [corso per principianti](course:beginner): qui li diamo per acquisiti.
:::

## Perché si parte dalla struttura

La struttura è la **sequenza dei punti di svolta del prezzo**. È un metodo oggettivo perché descrive ciò che il prezzo *ha fatto*, non ciò che "dovrebbe" fare. Un trader che lavora sulla struttura si pone tre domande, sempre nello stesso ordine:

1. Qual è la direzione prevalente sul timeframe che sto guardando?
2. Dove si trovano i punti che, se rotti, cambierebbero questa lettura?
3. Il prezzo si sta muovendo *con* o *contro* la struttura?

Le risposte non sono previsioni: sono il **contesto** in cui valutare qualsiasi segnale.

## Swing high e swing low: la definizione precisa

Uno **swing high** è un massimo con massimi più bassi alla sua sinistra e alla sua destra. Uno **swing low** è un minimo con minimi più alti ai due lati. In termini pratici, la candela centrale di un gruppo (di 3, 5, 7 candele...) ha il massimo più alto (o il minimo più basso) tra tutte.

Questo si chiama anche *frattale* (l'indicatore di Bill Williams ne è un caso particolare con 2 candele per lato). Il numero di candele per lato, *n*, determina la **sensibilità**:

| Candele per lato (n) | Swing rilevati | Uso tipico |
|---|---|---|
| 1-2 | Molti, anche piccoli (rumore) | Struttura interna, timeframe molto bassi |
| 3-5 | Equilibrio tra dettaglio e significato | Uso generale, un buon punto di partenza |
| 7-10 | Pochi ma importanti | Struttura esterna, timeframe alti |

Non esiste il valore "giusto": conta scegliere una regola per timeframe e **applicarla sempre nello stesso modo**. La soggettività che rende inaffidabile molta analisi nasce proprio dal cambiare criterio da un grafico all'altro.

:::warning Uno swing è noto solo dopo n candele
Uno swing high con *n* = 3 può essere riconosciuto soltanto quando sono passate 3 candele dopo il massimo. Se lo usi come segnale "in tempo reale" sulla candela del massimo, stai guardando il futuro. Lo ritroverai identico quando programmeremo la funzione in Python.
:::

## Trend rialzista, ribassista e range

Guardando gli swing si leggono tre situazioni:

- **Trend rialzista:** una sequenza di **massimi più alti (HH)** e **minimi più alti (HL)**. Ogni ritracciamento si ferma sopra il minimo precedente.
- **Trend ribassista:** **massimi più bassi (LH)** e **minimi più bassi (LL)**.
- **Range (laterale):** il prezzo oscilla tra un massimo e un minimo senza produrre estremi nuovi in modo duraturo.

Un trend è "in salute" finché la sequenza regge. Il punto che, se rotto, la invalida è, in un rialzo, **l'ultimo HL** (l'ultimo minimo che ha originato l'ultimo massimo).

## Struttura esterna e struttura interna

Il prezzo è **frattale**: la stessa struttura si ripete a ogni scala. Nel linguaggio SMC si distingue:

- **Struttura esterna (swing structure):** gli swing principali del timeframe che stai usando (per esempio quelli con *n* = 7-10). Definisce il trend "maggiore".
- **Struttura interna (internal structure):** i movimenti più piccoli *dentro* un'onda della struttura esterna (per esempio con *n* = 2-3).

Un ritracciamento nel rialzo maggiore può essere, a scala inferiore, un piccolo ribasso con i suoi massimi e minimi decrescenti. **Sapere a quale livello stai guardando** evita enormi confusioni: molti "segnali contrari" sono semplicemente struttura interna dentro un movimento più grande.

## Quali swing sono davvero importanti

Non tutti gli swing pesano allo stesso modo. Uno swing è **significativo** quando:

- ha originato una rottura di struttura (il movimento dopo lo swing ha superato lo swing precedente);
- è stato preceduto da un movimento ampio (misurabile in multipli dell'ATR);
- coincide con un'area già importante (un vecchio massimo o minimo).

Un modo semplice e oggettivo: considera come "swing maggiore" quello che, dopo essere stato formato, è stato seguito da uno spostamento di almeno **2 volte l'ATR(14)** nel timeframe considerato.

## Un esempio numerico

:::example Marchiamo una struttura
Sul grafico H4 di EUR/USD, con *n* = 5, hai questi swing in sequenza: minimo 1,0820 → massimo 1,0940 → minimo 1,0880 → massimo 1,1010 → minimo 1,0950 → (prezzo attuale 1,0990).
Massimi: 1,0940 → 1,1010 (HH). Minimi: 1,0820 → 1,0880 → 1,0950 (HL, HL). La struttura è **rialzista**. Il livello che la invalida è l'ultimo HL: **1,0950**. Finché il prezzo non chiude sotto 1,0950, la lettura non cambia. Nota quanto è concreto: non c'è "penso che", c'è un livello e una regola.
:::

Ora prova tu su un grafico reale: usa gli strumenti di disegno a sinistra per marcare gli swing con la tua regola (per esempio 5 candele per lato) e scrivi accanto a ciascuno HH, HL, LH o LL.

@@chart FX:EURUSD | 240 | | EUR/USD a 4 ore, dati reali. Marca gli ultimi 8 swing con la stessa regola e dichiara la struttura attuale e il livello che la invaliderebbe.

## Gli errori più comuni

- **Cambiare regola** di marcatura da un grafico all'altro.
- **Considerare ogni piccolo zigzag** come struttura: senza filtro, ogni grafico sembra pieno di trend e di rotture.
- **Marcare a posteriori** con il grafico completo: la lettura "era ovvio" non è replicabile in tempo reale.
- **Ignorare il timeframe superiore:** un rialzo sull'H1 dentro un ribasso sul giornaliero è spesso solo un ritracciamento.
- **Confondere ombre e corpi:** decidi se lavori sui massimi/minimi assoluti (con le ombre) o sui corpi, e resta coerente.

## Il metodo del filtro ATR: separare i swing importanti dal rumore

Il frattale con *n* candele per lato è semplice ma ha un difetto: tratta allo stesso modo uno zigzag di 5 pip e un'onda di 150 pip. Un metodo molto usato per renderlo più "intelligente" è il **filtro di ampiezza**: uno swing viene considerato solo se dista dallo swing opposto precedente **almeno *k* volte l'ATR** (per esempio *k* = 1,5 o 2). È una versione semplificata del cosiddetto *ZigZag*.

:::example Effetto del filtro
Su M15 di EUR/USD (ATR(14) = 6 pip) hai questi swing consecutivi: 1,1000 → 1,1004 → 1,0998 → 1,1015 → 1,1008 → 1,1030. Senza filtro, ognuno è uno swing (sei punti). Con filtro *k* = 2 (soglia = 12 pip): il primo movimento valido è 1,0998 → 1,1015 (17 pip); 1,1015 → 1,1008 (7 pip) viene scartato; 1,1008 → 1,1030 (22 pip) è valido. La struttura si semplifica: minimo 1,0998 → massimo 1,1030 → un solo movimento. Il grafico "si pulisce" e la lettura diventa più stabile.
:::

I vantaggi sono due: le tue regole diventano meno sensibili al rumore e **si adattano alla volatilità** (in giorni tranquilli la soglia si abbassa, in giorni vivaci si alza). Lo svantaggio: introduci un parametro in più (*k*). Come sempre, usa valori "tondi" (1,5 o 2) e non ottimizzarli.

## Swing "protetti" e swing "non protetti"

In molte descrizioni SMC si parla di *strong high / strong low* e *weak high / weak low*. Dietro i nomi c'è un'idea semplice e utile, che puoi formulare in modo oggettivo:

- In un **rialzo**, lo **swing low protetto** (*strong low*) è il minimo che ha originato l'ultimo massimo più alto: se il prezzo lo rompe in chiusura, il rialzo perde la sua struttura. È il punto di invalidazione.
- Il **massimo più recente** in un rialzo è invece un massimo "debole" nel senso che, per definizione, è il candidato a essere superato (BOS) o a segnare la fine dell'onda.

In altre parole: **il livello che protegge il trend è dalla parte opposta a quella in cui il prezzo sta andando**. Sapere qual è ti dà due cose: il punto dove piazzare uno stop coerente con la lettura e il punto in cui cambiare idea.

## La sequenza completa di un'onda

Un trend rialzista si compone di onde che possiamo nominare, per pensare in modo ordinato:

1. **Impulso** (gamba di espansione): dal minimo protetto al nuovo massimo.
2. **Ritracciamento** (correzione): dal massimo al nuovo minimo che, se regge, sarà il prossimo HL.
3. **Nuovo impulso**: supera il massimo precedente (BOS).

Quando registri gli swing, annota per ciascun ritracciamento **quanto ha ritracciato** in percentuale dell'impulso precedente (per esempio 38%, 50%, 62%). Dopo una cinquantina di casi avrai una statistica *tua* sul comportamento medio dei ritracciamenti sulla coppia e sul timeframe che operi. Questa statistica è molto più utile di qualunque numero letto su un libro.

## Come valutare la "qualità" di un trend

Non tutti i trend sono uguali. Alcuni criteri oggettivi:

- **Rapporto impulso/ritracciamento:** in un trend sano gli impulsi sono più ampi e rapidi dei ritracciamenti.
- **Numero di candele:** ritracciamenti lunghi e laboriosi con impulsi brevi indicano debolezza.
- **Rotture pulite:** i BOS avvengono con candele di corpo pieno o con *displacement* (vedi lezione successiva).
- **Persistenza:** quanti swing consecutivi HH/HL? Un trend con 3-4 swing consecutivi è più maturo (e più vicino a un possibile esaurimento) di uno appena nato.

## Tre modi di sbagliare la marcatura

1. **Marcare sull'ombra o sul corpo in modo incoerente.** Scegli e resta.
2. **Saltare uno swing perché "non piace".** Se rientra nella regola, è uno swing.
3. **Aggiungere swing a posteriori** perché il grafico "avrebbe dovuto" avere un minimo lì.

Un buon test di oggettività: fai marcare lo stesso grafico a un amico con le tue regole scritte. Se i due risultati non coincidono, le regole non sono ancora abbastanza precise.

## In sintesi

- La struttura è la sequenza degli swing: HH/HL = rialzo, LH/LL = ribasso, altrimenti range.
- Uno swing si definisce con *n* candele per lato: scegli una regola per timeframe e non cambiarla.
- Uno swing è noto solo dopo *n* candele: attenzione al look-ahead.
- La struttura è frattale: distingui struttura esterna (maggiore) e interna (minore).
- Il livello che invalida un trend è l'ultimo swing "protetto" (in un rialzo, l'ultimo HL).

## Esercizio pratico

1. Su un H4 di EUR/USD marca gli swing con *n* = 5 per gli ultimi 3 mesi. Scrivi HH/HL/LH/LL su ciascuno.
2. Dichiara la struttura attuale e il livello che la invalida. Ripeti su GBP/USD.
3. Ripeti la marcatura con *n* = 3 e con *n* = 8: cosa cambia? Quale ti dà la lettura più utile?

?? Come si definisce uno swing high con n = 3? || Il massimo più alto rispetto alle 3 candele a sinistra e alle 3 a destra | La candela più lunga | Qualsiasi massimo || 1 || È un massimo con massimi più bassi sui 3 lati sinistro e destro; si riconosce solo dopo 3 candele.
?? Un trend rialzista è definito da: || HH e HL | LH e LL | Solo massimi uguali || 1 || Massimi più alti e minimi più alti: la sequenza regge finché l'ultimo HL non viene rotto.
?? Cos'è la struttura interna? || I movimenti più piccoli dentro un'onda della struttura esterna | Il volume | Il trend giornaliero || 1 || La struttura è frattale: dentro ogni onda maggiore ci sono onde minori con i propri swing.
?? Perché usare una regola fissa per gli swing? || Per rendere la lettura oggettiva e ripetibile | Per guadagnare di più | Perché lo richiede il broker || 1 || Cambiare criterio da grafico a grafico introduce soggettività e rende impossibile testare il metodo.`
    ),

    lesson(
      "bos-e-choch",
      "Break of Structure, Change of Character e Market Structure Shift",
      "Come si definiscono BOS, CHoCH e MSS senza ambiguità, il ruolo della chiusura e dello spostamento (displacement), i falsi segnali e le regole per usarli come contesto.",
      `La lezione precedente ti ha dato gli swing. Ora vediamo cosa succede quando il prezzo **li rompe**. Le parole sono tre (BOS, CHoCH, MSS) e sui social vengono usate in modo confuso, anche in contraddizione tra loro. Qui le definiamo con precisione, così puoi scriverle come **regole verificabili**, che è l'unico modo di poterle testare.

## Break of Structure (BOS): la struttura continua

Il **BOS** è la rottura dello swing precedente **nella direzione del trend**. In un rialzo, quando il prezzo **chiude sopra l'ultimo swing high**, si ha un BOS rialzista: il trend è confermato e si forma un nuovo massimo più alto. In un ribasso, il BOS è la chiusura sotto l'ultimo swing low.

Il BOS dice: **il trend continua**. Non è un segnale di ingresso: è un'informazione sul contesto. Entrare *dopo* il BOS a mercato significa spesso comprare in cima; l'interesse operativo è nel **ritracciamento successivo**, dove il prezzo torna verso aree di valore (le vedremo nei prossimi moduli).

## Change of Character (CHoCH): il trend perde la sua caratteristica

Il **CHoCH** è la **prima rottura nella direzione opposta** al trend in corso. In un rialzo, è la chiusura **sotto l'ultimo higher low** (il minimo che aveva originato l'ultimo massimo). In un ribasso, la chiusura sopra l'ultimo lower high.

Cosa significa e cosa **non** significa:

- Significa che il trend ha perso la sua caratteristica essenziale (in un rialzo, i minimi crescenti).
- **Non** significa che il trend sia finito. Dopo un CHoCH possono venire: un range, una correzione più profonda, una ripresa del trend originale o un vero rovesciamento.
- È un **allarme**, non un ordine di ribaltare la posizione.

## Market Structure Shift (MSS): la variante ICT

Nel linguaggio ICT si parla di **MSS**, con lo stesso concetto di fondo del CHoCH: la rottura della struttura in senso contrario. Alcuni educatori distinguono i due termini (per esempio, MSS = rottura accompagnata da forte spostamento; CHoCH = rottura semplice), altri li usano come sinonimi. **Non importa quale nome usi: importa che tu definisca la regola per iscritto.** In questo corso useremo:

- **CHoCH/MSS:** chiusura oltre l'ultimo swing "protetto" in senso contrario.
- **Displacement (spostamento):** una o più candele di forza che accompagnano la rottura (per esempio corpo maggiore di 1,5 volte l'ATR). Se c'è displacement, la rottura ha più peso.

## Corpo o ombra? Chiusura o tocco?

Decidi una volta per tutte e resta coerente. Le due opzioni:

| Regola | Vantaggi | Svantaggi |
|---|---|---|
| Rottura a **chiusura** (il corpo chiude oltre il livello) | Meno falsi segnali, più oggettiva | Ingresso più tardi, stop più lontano |
| Rottura con **ombra** (basta toccare oltre) | Segnale più rapido | Molti falsi segnali, spesso sono sweep di liquidità |

Nel dubbio, per iniziare usa la **chiusura del corpo**. Vedrai nella lezione sulla liquidità perché l'ombra oltre il livello con successivo rientro è un fenomeno a sé (lo *sweep*), spesso più interessante come *segnale contrario*.

## Un esempio ragionato

:::example BOS, poi CHoCH
Su H1, EUR/USD è in rialzo con questi swing: minimo 1,0900 → massimo 1,0960 → minimo (HL) 1,0925 → massimo 1,1000.
- Il prezzo chiude a 1,1004: **BOS rialzista** (chiusura oltre 1,1000). Trend confermato.
- Ritraccia fino a 1,0960 e riparte: nuovo HL a 1,0960 (sopra 1,0925: regge).
- Poi sale a 1,1030 e crolla, chiudendo a 1,0955, cioè **sotto l'ultimo HL (1,0960)**: **CHoCH ribassista**.
Da questo punto il rialzo ha perso i minimi crescenti. Cosa succede dopo? Non lo sai: puoi ipotizzare tre scenari (range, ripresa, ribaltamento) e decidere in base a dove si trova il prezzo rispetto al timeframe superiore.
:::

## I falsi segnali e come ridurli

Molte rotture non portano a nulla. Ecco i motivi più frequenti e come difenderti:

- **Rottura contro il trend del timeframe superiore:** un CHoCH ribassista su H1 dentro un forte rialzo su D1 è spesso solo un ritracciamento. Regola: valuta sempre il timeframe maggiore.
- **Rottura senza displacement:** candele piccole e incerte oltre il livello sono deboli.
- **Rottura nei momenti di bassa liquidità** (orari asiatici, festività): possono essere artefatti.
- **Rottura in prossimità di notizie:** il movimento può invertirsi violentemente.
- **Sweep scambiato per rottura:** ombra oltre il livello e rientro subito dopo (prossima lezione).

Una statistica utile da raccogliere tu stesso: **quante volte un CHoCH porta a un vero rovesciamento** (nuovi minimi/massimi opposti) rispetto a quante volte il prezzo riprende il trend originale. Ti sorprenderà, e ti insegnerà la cautela.

## Come usare BOS e CHoCH nella pratica

1. **Filtro di direzione:** cerca acquisti solo se l'ultima rottura rilevante sul tuo timeframe è un BOS rialzista (o un CHoCH rialzista da un ribasso).
2. **Sequenza di conferme:** un CHoCH sul timeframe alto è un'informazione forte; un CHoCH su un timeframe basso è un possibile *trigger* di ingresso quando si trova in un'area d'interesse del timeframe alto.
3. **Livello di invalidazione:** ogni lettura ha un livello che la smentisce. Deve essere scritto *prima* dell'ingresso ed è dove va lo stop.

:::key Ricorda
BOS = continuazione, CHoCH/MSS = allarme di cambiamento. Nessuno dei due è un segnale di ingresso da solo. Servono un contesto, un'area e una conferma.
:::

Ora osserva un grafico reale e cerca BOS e CHoCH:

@@chart FX:GBPUSD | 60 | | GBP/USD a 1 ora. Marca 5 BOS e 5 CHoCH secondo la tua regola (chiusura oltre lo swing) e annota cosa è successo nelle 20 candele successive.

## Anatomia di un ribaltamento completo

Il passaggio da un ribasso a un rialzo (o viceversa) non avviene con una singola candela. Osservando molti casi si vede una **sequenza ricorrente**, utile da avere in mente come schema:

1. **Trend ribassista consolidato** (LH e LL).
2. **Sweep o esaurimento:** il prezzo spinge sotto un vecchio minimo (spesso con ombra) e non prosegue.
3. **CHoCH rialzista:** la chiusura sopra l'ultimo lower high. Per la prima volta, la struttura ribassista si interrompe.
4. **Ritracciamento del rialzo nascente:** il prezzo scende ma **non fa un nuovo minimo** oltre quello dello sweep: si forma un possibile HL.
5. **BOS rialzista:** il prezzo supera il massimo del ritracciamento e conferma la nuova direzione.

Osserva che il **primo segnale (CHoCH)** è il più rischioso da operare (potrebbe essere un semplice rimbalzo), mentre il **secondo (BOS dopo l'HL)** è più tardivo ma spesso più affidabile. Ogni trader sceglie un compromesso tra velocità e conferma, e la scelta va scritta e testata.

## Struttura minore e "inducement"

Prima di un movimento importante, molti trader SMC parlano di **inducement**: una rottura di struttura *minore* (interna) che "attira" ordini nella direzione sbagliata prima che il prezzo faccia il movimento vero. Al di là del nome, il fenomeno osservabile è questo: **le prime rotture interne dopo un ritracciamento sono spesso false**, perché il ritracciamento non è ancora concluso.

Una regola pratica, verificabile: non considerare valido un CHoCH sul timeframe basso se non è avvenuto **dentro un'area d'interesse del timeframe alto** e dopo che il prezzo ha "preso" (sweeppato) un livello di liquidità vicino. Nelle lezioni sulla liquidità capirai perché.

## Come scrivere BOS e CHoCH come regole

Un sistema di trading oggettivo richiede pseudocodice, non opinioni. Ecco come tradurre i concetti in condizioni verificabili (useremo lo stesso schema in Python nel modulo 5):

~~~
Dato: elenco degli swing confermati (con n candele per lato)
Trend rialzista se: ultimo swing high > penultimo swing high
                 E ultimo swing low  > penultimo swing low

BOS rialzista:   chiusura > ultimo swing high confermato
CHoCH ribassista (in un trend rialzista):
                 chiusura < ultimo swing low protetto (l'HL che ha originato l'ultimo HH)
Displacement:    corpo della candela di rottura > 1,5 x ATR(14)
~~~

Nota due dettagli: si usano solo gli swing **già confermati** (per evitare il look-ahead) e la rottura è sulla **chiusura**. Le regole sono scritte in modo che due persone diverse, applicandole, giungano alla stessa etichetta.

## Casi limite che confondono

- **Gap del lunedì:** il prezzo apre oltre il livello. Convenzione consigliata: se apre oltre lo swing, la rottura è avvenuta all'apertura; annotalo ma trattalo con cautela.
- **Rotture in più candele:** se il corpo non chiude oltre ma il prezzo "spinge" per diverse candele, la regola scritta decide (chiusura richiesta o no).
- **Rotture durante notizie:** spesso vengono annullate entro pochi minuti; ignora le rotture nella finestra della notizia.
- **Swing quasi uguali:** due massimi a 1,1000 e 1,1002. Definisci una **tolleranza** (per esempio 2 pip o 0,1 × ATR) entro cui sono considerati "uguali": vedrai che sono aree di liquidità (equal highs).

## Cosa dovresti misurare

Costruisci una tabella con almeno 30 CHoCH e annota per ciascuno:

| Voce | Cosa annotare |
|---|---|
| Timeframe e coppia | H1 EUR/USD |
| Posizione rispetto al timeframe alto | a favore / contro il trend D1 |
| Displacement | sì / no |
| Preceduto da sweep di liquidità | sì / no |
| Esito nelle 20 candele successive | rovesciamento / range / ripresa |

Dopo 30-50 casi cerca i pattern: i CHoCH "a favore del timeframe alto e preceduti da sweep" hanno un esito diverso da quelli "contro il timeframe alto senza sweep"? Questa è la differenza tra **credere** in un concetto e **verificarlo**.

## In sintesi

- BOS: rottura dello swing nella direzione del trend = continuazione.
- CHoCH/MSS: prima rottura in direzione opposta = il trend perde la sua caratteristica, non necessariamente finisce.
- Definisci per iscritto se usi chiusura o ombra; per iniziare usa la chiusura del corpo.
- Il displacement (candele di forza) dà più peso alla rottura.
- Le rotture contro il timeframe superiore, senza forza o in bassa liquidità sono le più fragili.

## Esercizio pratico

1. Su un H1 marca 10 BOS e 10 CHoCH con la regola "chiusura oltre lo swing".
2. Per ogni CHoCH annota cosa è successo nelle 20 candele successive: rovesciamento, range o ripresa.
3. Calcola la percentuale di rovesciamenti veri. Come cambia se consideri solo i CHoCH con displacement?

?? Cosa indica un BOS rialzista in un trend rialzista? || Che il trend continua | Che il trend è finito | Che devi vendere subito || 1 || È la rottura dello swing high nella direzione del trend: conferma la continuazione.
?? Un CHoCH significa necessariamente un rovesciamento del trend? || Sì, sempre | No, è un allarme: può seguire un range, una correzione o una ripresa | Solo su H1 || 2 || Il trend perde la sua caratteristica, ma l'esito è incerto e va valutato nel contesto.
?? Cos'è il displacement? || Candele di forza che accompagnano una rottura | Un tipo di ordine | Una perdita di spread || 1 || Un movimento ampio e rapido oltre il livello dà più peso alla rottura.
?? Perché è utile filtrare con il timeframe superiore? || Perché un CHoCH su un timeframe basso può essere solo un ritracciamento dentro un trend maggiore | Perché non serve | Per avere più segnali || 1 || Le rotture contro il trend del timeframe alto sono spesso fragili.`
    ),

    lesson(
      "analisi-multi-timeframe",
      "Analisi multi-timeframe: dall'alto verso il basso senza confusione",
      "Come usare timeframe diversi per direzione, area e ingresso, come gestire i conflitti tra scale e come costruire una procedura ripetibile di analisi top-down.",
      `Ogni timeframe racconta una parte diversa della stessa storia. Il giornaliero mostra dove il mercato "vuole andare", l'orario mostra dove sta lavorando, il quarto d'ora mostra il momento preciso. L'**analisi multi-timeframe** (MTF) consiste nel combinare queste scale in modo ordinato. Fatta bene, è ciò che ti evita di vendere in fondo a un movimento o di comprare contro una tendenza che sul grafico più grande era evidentissima.

## L'idea del top-down

Il principio è semplice e va rispettato in ordine: **prima il quadro generale, poi il dettaglio**.

1. **Contesto (HTF, High Time Frame):** direzione e livelli chiave.
2. **Area (MTF, Medium):** dove ti aspetti una reazione.
3. **Esecuzione (LTF, Low Time Frame):** il momento preciso di ingresso e lo stop stretto.

Una scala di esempio, a seconda dello stile:

| Stile | Contesto | Area | Esecuzione |
|---|---|---|---|
| Swing (giorni) | Settimanale / D1 | H4 | H1 |
| Intraday | D1 / H4 | H1 | M15 / M5 |
| Scalping | H4 / H1 | M15 | M5 / M1 |

## La regola del rapporto

Tra un timeframe e il successivo mantieni un rapporto di circa **4 a 1** (al massimo 6 a 1): D1 → H4/H6 → H1 → M15. Saltare da D1 a M1 produce un'enorme quantità di informazioni contraddittorie, perché sono scale troppo lontane per essere confrontate.

## Una procedura ripetibile, in cinque passi

Ecco una routine che puoi seguire ogni giorno prima di operare:

1. **HTF (D1/H4):** struttura (rialzista, ribassista, range), ultimo swing "protetto", livelli importanti (massimi e minimi di ieri/settimana).
2. **Posizione nel range:** il prezzo è in zona *premium* (cara) o *discount* (economica) rispetto all'ultimo grande movimento? (Lo approfondiremo in un modulo dedicato.)
3. **MTF (H1):** dove si trova un'area di interesse coerente con la direzione dell'HTF?
4. **LTF (M15/M5):** aspetta che il prezzo *arrivi* in quell'area e che compaia una conferma (per esempio un CHoCH sul timeframe basso).
5. **Piano:** dove entro, dove esco se sbaglio, dove esco se ho ragione. Tutto scritto prima.

## Quando i timeframe sono in conflitto

Capita di continuo: il D1 è ribassista e su M15 c'è un CHoCH rialzista. Le opzioni sono tre, e sono tutte legittime purché **decise prima**:

1. **Restare fuori:** il segnale LTF è controtendenza rispetto al contesto. È la scelta più prudente.
2. **Ridurre la size** e trattare il movimento come un ritracciamento con target vicino (per esempio fino alla prima area importante dell'HTF).
3. **Aspettare che l'LTF si riallinei** con la direzione dell'HTF, cioè operare solo nel verso del contesto.

:::warning Il trucco sporco del "cambio timeframe"
Uno degli errori più comuni: il grafico che usi non ti dà il segnale che vuoi, quindi passi a un altro timeframe finché lo trovi. In questo modo il grafico ti dice quello che vuoi sentire. Decidi prima i tuoi tre timeframe e usa solo quelli.
:::

## La struttura frattale in pratica

Una singola gamba rialzista dell'H4 contiene sul M15 decine di minisequenze di HH/HL e di ritracciamenti. Se vuoi comprare a un ritracciamento dell'H4, l'ingresso avviene quando, sul M15, **la struttura ribassista interna del ritracciamento si rompe** (un CHoCH rialzista): significa che il ritracciamento H4 potrebbe essere finito. Questo è il collegamento tra le scale.

:::example Un'analisi top-down completa
**D1:** EUR/USD in rialzo (HH e HL), ultimo HL a 1,0850; prezzo a 1,0980, sotto l'ultimo massimo 1,1040.
**H4:** ritracciamento in corso dal massimo 1,1040 verso un'area 1,0930-1,0950 (dove c'era la precedente rottura).
**H1:** il prezzo entra nell'area a 1,0945.
**M15:** compare un CHoCH rialzista (chiusura sopra l'ultimo lower high a 1,0958).
**Piano:** acquisto a 1,0960, stop sotto il minimo del ritracciamento (1,0935 − 3 pip = 1,0932, cioè 28 pip), target 1,1040 (80 pip). R:R ≈ 1:2,9.
Nota: ogni timeframe ha un ruolo. Se il D1 fosse ribassista, questo stesso segnale sull'M15 non sarebbe stato considerato.
:::

## Errori tipici

- **Troppi timeframe:** cinque grafici aperti producono cinque opinioni. Meglio tre, sempre gli stessi.
- **Guardare l'LTF senza il contesto.**
- **Sovrapporre livelli di scale diverse** fino a "riempire" il grafico: usa solo i livelli significativi dell'HTF.
- **Pretendere che le tre scale siano allineate sempre:** a volte non lo sono, e la risposta è "non operare".

## L'allineamento come punteggio

Per rendere oggettivo il "quanto sono allineati" i timeframe puoi assegnare un punteggio semplice. Per ogni timeframe della scala assegna +1 se la struttura è rialzista, −1 se ribassista, 0 se range:

| Timeframe | Struttura | Punteggio |
|---|---|---|
| D1 | Rialzista | +1 |
| H4 | Rialzista | +1 |
| H1 | Ribassista (ritracciamento) | −1 |
| M15 | Rialzista (CHoCH) | +1 |

Somma = +2 su 4. Una regola possibile: si opera solo se D1 e H4 sono allineati e l'ingresso è un CHoCH sull'LTF **nel verso** dell'HTF. Qui la condizione è soddisfatta (D1 e H4 rialzisti, l'H1 in ritracciamento è proprio la fase "area", l'M15 dà il trigger). Trasformare il giudizio in un punteggio o in una regola sì/no è ciò che ti permette poi di testarlo.

## Il nesting frattale: come si incastrano le scale

Un errore concettuale frequente è pensare che i timeframe siano indipendenti. In realtà **una candela del timeframe alto è la sintesi di molte candele del basso**: una candela H4 è formata da quattro H1, sedici M15. Questo implica che:

- Il **massimo di una candela H4 in formazione** coincide col massimo di una delle sue candele M15.
- La **chiusura** di una candela HTF è un evento importante: alla chiusura si "congela" un'informazione. Molti trader aspettano la chiusura H4 o D1 prima di dare valore a una rottura.
- I **livelli di apertura** (per esempio l'apertura giornaliera, settimanale, mensile) sono riferimenti condivisi da tutte le scale.

## Il ruolo delle sessioni nella multi-timeframe

L'M15 delle 3 di notte non ha lo stesso peso di quello delle 15:00. Quando scegli un ingresso sull'LTF verifica che avvenga in una **fascia oraria con liquidità** (vedi il modulo sui tempi). Un CHoCH M15 a Londra dentro un'area H1 ha più significato di un CHoCH M15 nella sessione asiatica dentro la stessa area, perché il primo è supportato da flussi reali.

## Notizie e timeframe

Un annuncio ad alto impatto può "riscrivere" la struttura dell'LTF in pochi secondi. Regole prudenziali:

- Non usare come trigger una rottura avvenuta **nella finestra della notizia** (±15 minuti).
- Se una notizia importante cade tra l'analisi e l'ingresso, rifai l'analisi dopo il movimento iniziale.
- Il contesto HTF resta valido, ma la **volatilità** cambia: ricalcola gli stop con l'ATR.

## Un secondo caso: il conflitto risolto in modo corretto

:::example Quando l'LTF contraddice l'HTF
D1 ribassista (ultimo LL 1,0780; prezzo a 1,0810). H1 in rialzo di correzione. Su M15 un CHoCH rialzista con displacement alle 10:30.
Un principiante compra. Un trader con regole scritte nota che (1) l'HTF è ribassista, (2) il CHoCH M15 è dentro una correzione H1 e non ha superato nessun massimo importante dell'HTF. Sceglie due opzioni prudenti: o resta fuori, o considera il rialzo un **movimento di correzione** e cerca, dopo un ritracciamento, un ingresso *short* coerente con l'HTF.
Ore dopo: il prezzo sale fino a 1,0850 (area di resistenza H4), poi si rovescia. Il trader che ha atteso vende con stop sopra 1,0855 e target sul minimo 1,0780: R:R 1:3 a favore del contesto. Non ha predetto nulla: ha applicato una regola di allineamento.
:::

## Checklist top-down (da stampare)

1. Struttura D1: ______ (rialzista/ribassista/range). Livello che la invalida: ______.
2. Struttura H4: ______. Area d'interesse: ______ – ______.
3. Posizione nel range: premium / equilibrio / discount.
4. Eventi ad alto impatto oggi: ______ (ora).
5. Sessione e orario del possibile ingresso: ______.
6. Trigger richiesto sull'LTF: ______.
7. Piano: ingresso ______, stop ______, target ______, R:R ______.

Se non riesci a compilare tutte le righe, **non c'è ancora un'operazione**.

## In sintesi

- Il top-down è un ordine: contesto (HTF), area (MTF), esecuzione (LTF).
- Mantieni un rapporto di circa 4:1 tra i timeframe e usa sempre gli stessi tre.
- In caso di conflitto: resta fuori, riduci la size o aspetta l'allineamento; decidi prima.
- Un ritracciamento sull'HTF si "chiude" quando sull'LTF si rompe la struttura interna contraria.
- Non cambiare timeframe per trovare il segnale che ti piace.

## Esercizio pratico

1. Scegli i tuoi tre timeframe e scrivi il ruolo di ciascuno.
2. Per 20 giorni consecutivi, prima dell'apertura di Londra, scrivi in tre righe: struttura D1, area H1, condizione di ingresso M15.
3. Il giorno dopo verifica la lettura: era corretta? Registra le percentuali.

?? Nel top-down, quale timeframe si guarda per primo? || Il più alto, per il contesto | Il più basso | Non importa || 1 || Si parte dal quadro generale per non perdere di vista la direzione principale.
?? Con un D1 ribassista e un CHoCH rialzista su M15, cosa è più prudente? || Comprare con leva massima | Restare fuori o ridurre la size, considerando il movimento un possibile ritracciamento | Raddoppiare la posizione || 2 || Il segnale LTF è controtendenza rispetto al contesto: va valutato con cautela.
?? Perché non conviene cambiare timeframe finché trovi il segnale? || Perché il grafico ti dice quello che vuoi sentire | Perché costa | Perché è vietato || 1 || Cercare a oltranza produce falsi segnali e bias di conferma.
?? Che rapporto conviene tra un timeframe e il successivo? || Circa 4:1 | 100:1 | 1:1 || 1 || Scale troppo vicine sono ridondanti, troppo lontane producono informazioni contraddittorie.`
    ),

    lesson(
      "trend-range-e-fasi-di-mercato",
      "Trend, range e fasi del mercato: quale setup, quando",
      "Come riconoscere espansione, ritracciamento, consolidamento e inversione, come misurare la volatilità e perché decidere di non operare è una decisione a tutti gli effetti.",
      `Il prezzo non fa sempre la stessa cosa. A volte corre in una direzione, a volte oscilla dentro un range, a volte si comprime prima di esplodere. Molti errori nascono dall'applicare **un setup da trend in un range** (o viceversa), o dall'aspettarsi la stessa volatilità in ogni momento. In questa lezione impari a riconoscere le fasi e a scegliere se e come operare.

## Il ciclo del mercato

Semplificando, il prezzo attraversa quattro fasi che si ripetono a ogni scala:

1. **Espansione:** movimento direzionale, con candele ampie e rotture della struttura.
2. **Ritracciamento:** correzione parziale del movimento precedente, spesso in ordine più basso (candele più piccole, volume/volatilità in calo).
3. **Consolidamento (range):** il prezzo oscilla in una fascia; energia in accumulo o distribuzione.
4. **Inversione o continuazione:** il range si risolve, o il ritracciamento finisce e il trend riparte (continuazione), oppure la struttura si rovescia.

Le metodologie SMC/ICT e Wyckoff in senso lato descrivono queste fasi con nomi diversi (accumulazione, distribuzione, manipolazione...). Noi ci limitiamo a ciò che è **osservabile e misurabile** sul grafico.

## Come riconoscere un range

Un range ha caratteristiche ricorrenti:

- Il prezzo rimbalza più volte tra due livelli **senza rotture nette** e con chiusure che rientrano.
- Le candele hanno ombre lunghe e corpi piccoli.
- L'ATR è **in calo** rispetto alle settimane precedenti.
- Gli indicatori di trend (come l'ADX sotto i 20) non mostrano direzione.

Il range ha tre zone utili: il **massimo** (liquidità sopra), il **minimo** (liquidità sotto) e la **metà** (equilibrio). Nel prossimo modulo vedrai perché sopra e sotto i range si concentrano gli stop dei trader.

## Come misurare la volatilità

La volatilità non è costante, e **ogni strategia funziona in un regime**. Misurala in modo oggettivo con l'ATR:

- **ATR(14) alto** rispetto alla media delle ultime 50-100 candele: fase espansiva, movimenti ampi (stop più larghi, size più piccole).
- **ATR(14) basso**: mercato "addormentato", movimenti brevi: gli stop stretti funzionano, ma i target ampi sono irrealistici.

:::example Volatilità e size
EUR/USD su H1 ha un ATR(14) medio di 10 pip nella sessione asiatica e di 18 pip a Londra. Con rischio 1% su 5.000 € (50 €) e stop pari a 1,5 × ATR: in Asia stop 15 pip → 50 ÷ (15 × 10) = 0,33 lotti. A Londra stop 27 pip → 50 ÷ (27 × 10) = 0,18 lotti. Stesso rischio in denaro, dimensioni diverse: la volatilità decide la size, non il contrario.
:::

## Quale setup in quale fase

| Fase | Cosa funziona | Cosa evitare |
|---|---|---|
| Trend (espansione) | Pullback a favore del trend, continuazione dopo BOS | Cercare inversioni a ogni ipercomprato |
| Ritracciamento | Attendere il completamento e cercare ingressi a favore del trend maggiore | Anticipare la ripresa senza segnale |
| Range | Operare i bordi con stop stretti, o aspettare la rottura | Applicare breakout a ogni tocco del bordo |
| Compressione | Attendere l'espansione, preparare scenari a entrambi i lati | Entrare "prima" della rottura senza conferma |

## Il segnale che un range sta per finire

Un range non ha un cartello di uscita, ma alcuni indizi:

- La volatilità (ATR) inizia a risalire.
- Compaiono **sweep** di liquidità sopra i massimi o sotto i minimi seguiti da rientro violento (potenziale falsa rottura, lo vedremo).
- Una candela di forza chiude nettamente fuori dal range, con displacement.
- Il retest del bordo rotto regge (il vecchio massimo diventa supporto, o viceversa).

## Quando non operare

Decidere di non fare nulla è una **operazione a tutti gli effetti**, e molto spesso la migliore. Non opererai quando:

- La struttura è confusa e non riesci a scrivere in due righe cosa sta facendo il prezzo.
- Il mercato è in un range stretto senza edge dichiarato.
- Sta per uscire una notizia importante (calendario economico).
- Sei in un orario con bassa liquidità.
- Hai già raggiunto il limite di perdita giornaliero o non sei in buono stato mentale.

:::key Il valore dell'attesa
I trader che durano fanno pochissime operazioni ma **di qualità**, e passano la maggior parte del tempo a osservare. Chi apre venti operazioni al giorno paga spread e commette errori. Se in una giornata non compare il tuo setup, la giornata "buona" è quella in cui non hai operato.
:::

Guarda il grafico e classifica tu stesso le fasi:

@@chart FX:EURUSD | 240 | STD;Average_True_Range | EUR/USD a 4 ore con ATR. Classifica gli ultimi 60 giorni in giorni di trend, range e ritracciamento e confrontali con l'ATR.

## Misurare la fase: strumenti oggettivi

Oltre all'occhio, hai strumenti per classificare la fase con regole scritte:

- **ADX (Average Directional Index):** misura la *forza* del trend, non la direzione. Convenzione: sotto 20 mercato senza trend (range), sopra 25 trend in corso. Non è perfetto (è in ritardo), ma è un filtro oggettivo.
- **Rapporto ATR corrente / ATR medio a 50 periodi:** sopra 1,3 = espansione; sotto 0,8 = compressione.
- **Efficienza del prezzo (Kaufman):** rapporto tra la distanza netta percorsa dal prezzo in *n* candele e la somma dei movimenti candela per candela. Vicino a 1 = trend pulito; vicino a 0 = oscillazione senza direzione.
- **Ampiezza del range in ATR:** se il range della sessione è meno di 1,5-2 volte l'ATR giornaliero, è compresso.

:::example Classificare un giorno con regole
Regola: giorno di **trend** se il prezzo di chiusura è nel 25% superiore (o inferiore) del range giornaliero e il range è ≥ 1 × ATR(14) D1; **range** se il range è < 0,7 × ATR e la chiusura è nel 40-60% centrale; **altro** in tutti gli altri casi. Con questo criterio puoi etichettare 100 giorni in pochi minuti e conoscere le percentuali per la tua coppia, senza opinioni.
:::

## Compressione: quando il mercato si carica

Prima di un'espansione si osserva spesso una **compressione**: le candele si accorciano, l'ATR scende, i massimi e i minimi si restringono. Pattern noti:

- **Inside day/bar:** il range di una giornata (o candela) è contenuto in quello precedente.
- **NR7 (Narrow Range 7):** la giornata con il range più stretto delle ultime sette.
- **Triangoli e wedge:** compressione di massimi e minimi.

La compressione **non indica la direzione** dell'espansione successiva: indica solo che una fase di bassa volatilità tende a essere seguita da alta volatilità (la volatilità è "a grappolo"). Operativamente: prepara **scenari a entrambi i lati** e non anticipare l'ingresso.

## Due esempi numerici di gestione per fase

:::example Nel trend: pullback
Trend rialzista H4 su EUR/USD (HH/HL). Il prezzo ritraccia del 50% dell'ultimo impulso (da 1,0900 a 1,1000, ritracciamento a 1,0950). ATR(14) H1 = 12 pip. Ingresso long a 1,0955 dopo CHoCH su M15, stop sotto 1,0940 (15 pip + margine = 18 pip), target 1,1000 e oltre (45+ pip): R:R ≥ 1:2,5. Il contesto di trend giustifica un target ampio.
:::

:::example Nel range: bordo
Range da 1,0950 a 1,1000 per due giorni (ATR H1 = 6 pip). Il prezzo tocca 1,0998 con ombra lunga e rientra. Vendita a 1,0995, stop 1,1006 (11 pip), target 1,0975 (equilibrio, 20 pip): R:R ≈ 1:1,8. Target *al centro* del range, non al bordo opposto: nei range i target ampi funzionano meno.
:::

## L'effetto calendario: settimana e mese

La volatilità ha ritmi ricorrenti che puoi misurare sui tuoi dati:

- **Lunedì:** spesso più lento; il mercato "si orienta" dopo il weekend.
- **Martedì-giovedì:** le giornate con più movimento direzionale.
- **Venerdì pomeriggio:** riduzione di posizioni, movimenti erratici, spread più larghi.
- **Inizio e fine mese, trimestre:** flussi di ribilanciamento possono creare movimenti anomali.

Non prenderle come leggi: **misurale**. Calcola l'ATR medio per giorno della settimana sulla tua coppia negli ultimi 6 mesi.

## Il rischio nascosto: adattare la strategia alla fase sbagliata

Un sistema con edge in trend perde in modo sistematico nei range (e viceversa): non è un difetto, è la sua natura. Due modi di affrontarlo:

1. **Filtro di regime:** operare solo quando il regime è favorevole (per esempio ADX > 25 per una strategia di trend).
2. **Diversificazione tra strategie** con edge complementari (una in trend, una in range) e regole chiare su quale attivare.

In entrambi i casi la classificazione del regime deve essere **oggettiva**, altrimenti diventa una scusa per cambiare strategia dopo una perdita.

## In sintesi

- Il mercato alterna espansione, ritracciamento, consolidamento e inversione/continuazione.
- Il range si riconosce da rimbalzi senza rotture nette, ombre lunghe, ATR in calo.
- La volatilità va misurata (ATR) e decide stop e size, non il contrario.
- Ogni setup ha la sua fase: pullback nei trend, bordi o attesa nei range.
- Non operare è una decisione: quando la struttura è confusa o il contesto sfavorevole, restare fuori è il trade migliore.

## Esercizio pratico

1. Classifica gli ultimi 60 giorni di EUR/USD in giorni di trend, di range e di ritracciamento.
2. Misura l'ampiezza media (in pip) di ciascun tipo di giorno e l'ATR.
3. Conta quanti setup "da manuale" (BOS + ritracciamento) ci sarebbero stati in ciascuna fase e quanti avrebbero funzionato.

?? Quale caratteristica indica di solito un range? || ATR in calo e rimbalzi tra due livelli senza rotture nette | Candele enormi | Nessuna ombra || 1 || Il consolidamento si riconosce da volatilità ridotta e assenza di estremi nuovi duraturi.
?? Con ATR alto la size in genere: || Cresce | Si riduce, perché lo stop è più largo | Non cambia mai || 2 || Per mantenere lo stesso rischio in denaro con stop più larghi servono meno lotti.
?? Cosa fare quando la struttura è confusa? || Aprire più operazioni | Restare fuori e aspettare chiarezza | Aumentare la leva || 2 || Non operare è una decisione valida; il mercato offrirà altre occasioni.
?? Cosa suggerisce che un range sta finendo? || ATR che risale e candela di forza fuori dal range con retest che regge | Un solo tocco del bordo | Il weekend || 1 || Espansione di volatilità e displacement sono indizi di risoluzione del range.`
    ),
  ],
};
