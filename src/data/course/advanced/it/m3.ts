import { lesson, type CourseModule } from "../../types";

export const m3: CourseModule = {
  title: "Modulo 3 — Timing e modelli operativi",
  summary: "Sessioni e killzone, il modello giornaliero Power of 3, il bias, un modello operativo completo con regole sì/no, gestione del trade e il piano scritto con checklist.",
  lessons: [
    lesson(
      "sessioni-e-killzone",
      "Sessioni e killzone: quando operare e come misurarlo",
      "Le finestre orarie in cui si concentra l'attività, come tradurle nel tuo fuso orario (con l'ora legale), come costruire il range asiatico e come verificare se un orario ha un vantaggio.",
      `Nel forex il **quando** conta quasi quanto il **cosa**. Gli stessi setup hanno risultati molto diversi alle 3 di notte e alle 15 del pomeriggio, perché cambiano liquidità, spread, volatilità e partecipanti. L'approccio ICT ha reso popolare l'idea delle **killzone**: finestre orarie in cui si cercano i setup. Vediamo cosa sono, come tradurle correttamente nel tuo fuso e, cosa più importante, come **misurare** se funzionano.

## Perché l'orario conta: liquidità e partecipanti

Il mercato passa il testimone tra i centri finanziari. La volatilità non è uniforme: si concentra all'apertura di Londra e di New York, e in particolare nell'ora attorno alla pubblicazione dei dati macroeconomici. Effetti concreti:

- **Spread più bassi** nei momenti di alta liquidità, più alti di notte e nei rollover.
- **Movimenti direzionali** più ampi e persistenti durante Londra e New York.
- **Movimenti a vuoto** in orari morti: il prezzo oscilla senza andare da nessuna parte e stoppa le posizioni.

## Le killzone (ora di New York, ET)

I valori seguenti sono **indicativi** e diffusi nella comunità ICT; non sono una legge e vanno verificati sui tuoi dati.

| Finestra | Ora ET | Cosa accade tipicamente |
|---|---|---|
| **Asia** | 20:00 – 00:00 | Fase di range: costruisce massimi e minimi che verranno "presi" dopo |
| **Londra** | 02:00 – 05:00 | Spesso il primo movimento direzionale della giornata; sweep del range asiatico |
| **New York** | 07:00 – 10:00 | Sovrapposizione con Londra, dati USA (le 8:30 ET sono l'ora di molte uscite) |
| **Chiusura di Londra** | 10:00 – 12:00 | Possibili ritracciamenti e prese di profitto |

## Tradurre negli orari italiani (e britannici) senza sbagliare

L'errore più frequente è convertire male con l'ora legale. Regole:

- New York è in **ET**: UTC−5 in inverno (EST), UTC−4 in estate (EDT).
- L'Italia (CET/CEST) è UTC+1 in inverno, UTC+2 in estate.
- Quando **Stati Uniti ed Europa sono entrambi in ora legale o entrambi in ora solare**, la differenza tra New York e l'Italia è di **6 ore**; con il Regno Unito è di **5 ore**.

| Killzone | ET | Italia (differenza 6 h) | Regno Unito (differenza 5 h) |
|---|---|---|---|
| Asia | 20:00-00:00 | 02:00-06:00 | 01:00-05:00 |
| Londra | 02:00-05:00 | 08:00-11:00 | 07:00-10:00 |
| New York | 07:00-10:00 | 13:00-16:00 | 12:00-15:00 |
| Chiusura Londra | 10:00-12:00 | 16:00-18:00 | 15:00-17:00 |

:::warning Le settimane "sfasate"
Gli Stati Uniti cambiano ora la seconda domenica di marzo e la prima di novembre; l'Europa l'ultima domenica di marzo e l'ultima di ottobre. Per circa **tre settimane in primavera e una in autunno** la differenza è di 5 ore (Italia) o 4 ore (Regno Unito). Se il tuo grafico è impostato su un fuso diverso, controlla sempre la conversione: un'ora sbagliata falsa l'intero test.
:::

Suggerimento pratico: imposta il grafico su **UTC** o su **New York** e lavora sempre con lo stesso fuso; converti solo per sapere quando siederti davanti allo schermo.

## Costruire il range asiatico

Molti modelli intraday partono dal **range asiatico**: massimo e minimo formati durante la sessione asiatica. Definiscilo per iscritto:

~~~
Range asiatico = [minimo, massimo] delle candele tra 00:00 e 06:00 UTC (parametri da fissare)
Valido se: ampiezza del range < 1,0 x ATR(14) giornaliero   (giornata "compressa")
Livelli utili: massimo asiatico (AH), minimo asiatico (AL), metà del range
~~~

Il range asiatico è utile per due motivi: definisce **livelli di liquidità evidenti** (massimo e minimo) che Londra può "prendere" e fornisce un'idea della compressione prima dell'espansione. Alcuni trader considerano più affidabili le giornate in cui il range asiatico è stretto.

## Sessione e coppia

Non tutte le coppie si muovono negli stessi orari. Regola generale: operare le coppie quando **le valute coinvolte hanno la loro sessione**.

| Coppia | Sessioni più attive |
|---|---|
| EUR/USD, GBP/USD | Londra e sovrapposizione con New York |
| USD/JPY, AUD/JPY | Asia e New York |
| AUD/USD, NZD/USD | Sydney/Asia e apertura di Londra |
| USD/CAD | New York (dati USA e petrolio) |

## Il calendario economico dentro le killzone

Molte finestre contengono annunci ad alto impatto (l'inflazione USA alle 8:30 ET, per esempio). Prima di operare consulta il [calendario economico](page:calendario): se in una killzone è attesa una notizia importante, decidi **in anticipo** se restare fuori, ridurre la size o operare solo dopo la reazione iniziale. Non aggiungere posizioni a cavallo dell'annuncio.

## Come verificare se un orario ha un vantaggio

Le killzone sono un'ipotesi. Ecco un test semplice e onesto, su 6 mesi di dati:

1. Dividi la giornata in fasce di un'ora (in UTC).
2. Per ogni fascia calcola: **ampiezza media dei movimenti** (in ATR o in pip), **spread medio** e, se hai una regola di ingresso, **aspettativa in R**.
3. Costruisci una tabella e un grafico a barre.
4. Osserva: la volatilità e il risultato della tua strategia sono davvero concentrati nelle killzone? Cambiano tra estate e inverno?

:::example Un risultato tipico
Su EUR/USD H1, 6 mesi: ATR medio per fascia (pip): 00-06 UTC = 6,1; 07-10 UTC = 11,4; 12-15 UTC = 12,8; 16-20 UTC = 8,3; 21-23 UTC = 4,9. Le due fasce di Londra e New York hanno una volatilità circa doppia rispetto alla notte. Con una strategia che ha aspettativa +0,15R nelle killzone e −0,05R fuori, hai un motivo *oggettivo* per limitarti alle finestre migliori.
:::

## Sessione unica: il vantaggio di limitarsi

Decidere di operare **una sola killzone** (per esempio 8:00-11:00 ora italiana) ha vantaggi che vanno oltre la statistica: meno ore davanti allo schermo, meno overtrading, routine più stabile e migliore controllo emotivo. Per un trader che lavora, è spesso l'unica scelta sostenibile.

@@chart FX:EURUSD | 15 | | EUR/USD a 15 minuti. Marca il range asiatico (02:00-06:00 ora italiana) di 10 giorni e annota se Londra ne ha sweeppato il massimo o il minimo.

## Errori comuni

- **Convertire male l'ora legale** e testare l'orario sbagliato.
- **Operare tutte le ore** sperando di non perdere occasioni.
- **Ignorare gli annunci** dentro la killzone.
- **Credere alle killzone senza verificarle** sui propri dati.
- **Confrontare** giorni estivi e invernali senza tener conto degli orari.

## In sintesi

- La liquidità e gli spread variano con l'orario: le sessioni di Londra e New York sono le più attive.
- Le killzone (Asia, Londra, New York, chiusura di Londra) sono indicative: convertile con cura tenendo conto dell'ora legale.
- Lavora sempre con un fuso fisso (UTC o ET) e definisci il range asiatico per iscritto.
- Verifica con i tuoi dati in quali fasce la volatilità e la tua strategia rendono di più.
- Limitarsi a una killzone migliora disciplina e controllo emotivo.

## Esercizio pratico

1. Imposta il grafico su UTC e definisci per iscritto il range asiatico.
2. Su 6 mesi calcola l'ATR medio per fascia oraria e crea la tabella.
3. Scegli una killzone e restaci per 30 giorni: quanti setup validi compaiono al giorno?

?? Con USA ed Europa entrambi in ora legale, quanto è la differenza tra New York e l'Italia? || 6 ore | 2 ore | 12 ore || 1 || Con lo stesso regime di ora legale, New York è 6 ore indietro all'Italia (5 ore rispetto al Regno Unito).
?? Perché controllare le settimane "sfasate"? || Perché per qualche settimana la differenza è di 5 ore invece di 6 | Non serve | Perché il mercato è chiuso || 1 || I cambi di ora non coincidono: un'ora sbagliata falsa i test.
?? Cos'è il range asiatico? || Massimo e minimo formati durante la sessione asiatica, spesso usati come livelli di liquidità | Un indicatore | La chiusura di New York || 1 || È la base di molti modelli intraday perché definisce massimo e minimo evidenti.
?? Come si verifica se una killzone ha un vantaggio? || Misurando volatilità e aspettativa per fascia oraria su molti mesi | Guardando un giorno | Chiedendo ai social || 1 || Solo un campione ampio mostra dove la strategia rende davvero.`
    ),

    lesson(
      "power-of-3",
      "Power of 3 (AMD): accumulazione, manipolazione, distribuzione",
      "Il modello concettuale che descrive la giornata tipica in tre fasi: come si legge sul grafico, come si traduce in regole misurabili e perché molte giornate non lo seguono.",
      `Il **Power of 3** (PO3), detto anche **AMD** (*Accumulation, Manipulation, Distribution*), è uno schema narrativo diffuso nella comunità ICT per descrivere come si sviluppa una giornata (o una candela di qualunque timeframe). È un modello **descrittivo**: propone una sequenza tipica, non una legge. Qui lo traduciamo in regole misurabili e, soprattutto, ti mostriamo come verificare *quanto spesso* si presenta davvero.

## Le tre fasi

Il modello divide la giornata in tre momenti:

1. **Accumulazione (A):** il prezzo consolida in un range stretto, in genere nella sessione asiatica. Si formano il massimo e il minimo asiatici (aree di liquidità).
2. **Manipolazione (M):** un movimento **falso** in una direzione, spesso all'apertura di Londra: il prezzo supera il massimo (o il minimo) asiatico, "prende" la liquidità e rientra. Nel linguaggio ICT questo movimento è chiamato anche **Judas swing**.
3. **Distribuzione (D):** il movimento **vero**, nella direzione opposta alla manipolazione, che porta il prezzo verso il target della giornata (il massimo/minimo opposto, il PDH/PDL).

In una **giornata rialzista**: Asia in range → manipolazione al **ribasso** (sweep del minimo asiatico) → distribuzione al **rialzo**. Nella giornata ribassista è l'opposto: manipolazione al rialzo, poi distribuzione al ribasso.

## Il Judas swing

Il nome viene dall'idea che l'apertura di Londra "tradisca" chi entra nella direzione sbagliata: il prezzo sembra partire in un verso (attirando ingressi) e poi inverte con forza. Sul grafico si riconosce così:

- Il prezzo **rompe** un lato del range asiatico nei primi minuti di Londra.
- La rottura non prosegue: una candela con ombra lunga o una chiusura che **rientra** nel range.
- Poco dopo compare un **MSS** nella direzione opposta, con displacement.

:::example Un PO3 rialzista
Asia: range di 25 pip tra 1,0960 e 1,0985 (ATR giornaliero 70 pip: compressione). Alle 08:10 ora italiana il prezzo scende a 1,0949 (sweep del minimo asiatico di 11 pip), poi rientra nel range. Alle 09:00 rompe al rialzo il massimo interno con candela di forza (MSS + displacement). Nel corso della mattina sale fino a 1,1040 (PDH), circa 90 pip dal minimo del Judas swing. Con ingresso a 1,0975, stop 1,0945 (30 pip), il movimento vale +3R.
:::

## Come tradurlo in regole misurabili

Un modello narrativo diventa utile solo quando lo definisci in modo verificabile. Ecco una possibile definizione dei tre elementi per una giornata rialzista:

~~~
A (accumulazione): range asiatico con ampiezza < 1,0 x ATR(14) D1
M (manipolazione): tra 07:00 e 10:00 UTC il prezzo fa un minimo < minimo asiatico
                   (sweep con rientro: chiusura di una candela H1/M15 >= minimo asiatico)
D (distribuzione): dopo M, il prezzo supera il massimo asiatico prima della fine di New York
Giornata PO3 rialzista se A, M, D si verificano in sequenza nello stesso giorno.
~~~

E per una ribassista, gli stessi criteri speculari. Con queste regole puoi **etichettare ogni giorno** in modo meccanico: *PO3 rialzista*, *PO3 ribassista*, *trend puro* (nessuna manipolazione), *range* (nessuna distribuzione), *altro*.

## Il limite fondamentale: molte giornate non lo seguono

Attenzione a un errore tipico: dopo aver imparato il modello lo si vede **ovunque**, perché a posteriori qualsiasi giornata contiene un massimo, un minimo e un movimento. Le giornate reali sono diverse:

- **Trend dall'apertura:** il prezzo parte in una direzione e non ritraccia mai (nessuna manipolazione).
- **Range tutto il giorno:** nessuna vera distribuzione.
- **Doppia manipolazione:** sweep di entrambi i lati senza direzione netta.
- **Giornate con notizie:** il modello viene travolto dall'annuncio.

Se il PO3 si presenta, poniamo, nel 25% delle giornate, non puoi costruire la tua operatività sull'aspettativa che avvenga *ogni giorno*. Puoi però costruire una strategia che opera solo quando il **setup parziale** (per esempio lo sweep del range asiatico) si verifica, e misurare cosa accade dopo.

## Il test da fare tu

Su almeno 100 giornate di una coppia:

1. Etichetta ciascuna con le regole sopra (PO3 rialzista / ribassista / trend puro / range / altro).
2. Calcola le percentuali.
3. Per le giornate con **sweep del range asiatico**, misura: con quale frequenza il prezzo, dopo lo sweep, ha raggiunto il lato opposto del range asiatico? E il PDH/PDL?
4. Confronta con lo stesso test su un **orario diverso** (per esempio uno "sweep" di un intervallo casuale di 6 ore) per vedere se l'effetto è specifico di Londra.

Le percentuali che ottieni sono **la tua base statistica**. Se sono deboli (per esempio 50%: come testa o croce), il modello non ti dà vantaggio; se sono robuste in periodi e coppie diverse, hai un elemento utile.

## Come si usa nel piano (senza illusioni)

- **Come filtro di contesto:** in un giorno in cui lo sweep del minimo asiatico è avvenuto e c'è un MSS rialzista, hai un motivo in più per cercare acquisti.
- **Come mappa dei target:** la distribuzione tende a puntare al massimo asiatico, al PDH o alla liquidità opposta.
- **Non come previsione:** non anticipare la manipolazione. Aspetta che accada e che la struttura confermi.

:::warning Il rischio del "sempre uguale"
Il fascino dei modelli narrativi è che sembrano spiegare tutto. Ma un modello che spiega ogni caso (anche quelli in cui non si verifica, "era una giornata diversa") non è falsificabile, quindi non è utile. Definisci in anticipo quando il modello è **valido** e quando **non lo è**, e conta i casi di entrambe le categorie.
:::

## Il PO3 su altri timeframe

Lo schema è frattale: una candela H4 o D1 può essere letta come accumulazione (range), manipolazione (ombra che sweeppa un livello) e distribuzione (corpo che chiude nella direzione opposta). Anche una settimana può seguire lo schema (accumulazione lunedì-martedì, manipolazione mercoledì, distribuzione giovedì-venerdì). Vale lo stesso principio: **misura la frequenza**, non presumerla.

@@chart FX:EURUSD | 15 | | EUR/USD a 15 minuti. Etichetta 20 giornate con le tue regole (PO3 rialzista, ribassista, trend puro, range) e calcola le percentuali.

## In sintesi

- Il PO3 descrive la giornata in tre fasi: accumulazione (range asiatico), manipolazione (sweep) e distribuzione (movimento vero).
- Il Judas swing è la falsa rottura a Londra seguita da un MSS opposto.
- Trasformalo in regole misurabili e misura con che frequenza si presenta.
- Molte giornate non lo seguono: non costruire aspettative "ogni giorno".
- Usalo come contesto e mappa dei target, non come previsione.

## Esercizio pratico

1. Definisci per iscritto A, M e D per una giornata rialzista e ribassista.
2. Etichetta 100 giornate e calcola le percentuali di ciascuna categoria.
3. Nelle giornate con sweep del range asiatico, calcola la frequenza con cui il prezzo raggiunge il lato opposto.

?? Cosa descrive la manipolazione nel PO3? || Un falso movimento che prende liquidità prima del movimento vero | Il movimento finale | Il range notturno || 1 || È lo sweep di un lato del range asiatico seguito da rientro.
?? Cos'è un Judas swing? || La falsa rottura all'apertura di Londra seguita da inversione | Un tipo di ordine | Un indicatore || 1 || Il prezzo attira ingressi nella direzione sbagliata e poi inverte con forza.
?? Perché molte giornate non seguono il PO3? || Perché esistono trend dall'apertura, range tutto il giorno e giornate con notizie | Perché il modello è sempre valido | Perché lo vieta il broker || 1 || Il modello è descrittivo: va misurata la frequenza reale.
?? Come si usa il PO3 in modo prudente? || Come contesto e mappa dei target, aspettando conferma della struttura | Anticipando sempre la manipolazione | Ignorandolo || 1 || Non è una previsione: serve a orientare, non a decidere da solo.`
    ),

    lesson(
      "daily-bias",
      "Come costruire il bias giornaliero con una procedura ripetibile",
      "Una procedura in cinque passi per decidere prima dell'apertura se cercare acquisti, vendite o restare fuori, come tradurla in punteggio e come verificarne l'accuratezza nel tempo.",
      `Il **bias** è la direzione preferenziale che ti aspetti dal prezzo nella giornata. Non è una previsione certa: è un **filtro** che ti dice di cercare solo acquisti, solo vendite oppure di restare fuori. Il suo valore sta nel togliere all'operatività l'improvvisazione: prima dell'apertura hai già deciso da che lato guardare. Qui costruiamo una procedura ripetibile e, soprattutto, un modo per **misurare quanto è accurato il tuo bias**.

## Bias non è previsione

Distinguiamo:

- **Previsione:** "oggi il prezzo salirà a 1,1050".
- **Bias:** "oggi cerco solo acquisti; se non compaiono le condizioni per un acquisto, non opero".

Il secondo è un **regolamento**, non una profezia: puoi avere ragione anche quando il prezzo va nella direzione sbagliata, se hai rispettato le regole e non hai operato. E puoi sbagliare senza danni se lo stop protegge.

## La procedura in cinque passi

Da svolgere ogni giorno, prima dell'apertura di Londra (10-15 minuti):

### Passo 1 — Struttura sul timeframe alto (D1 e H4)
Trend rialzista, ribassista o range? Qual è l'ultimo swing protetto? C'è stato un BOS recente o un CHoCH?

### Passo 2 — Posizione nel range (premium/discount)
Rispetto all'ultimo dealing range D1/H4, il prezzo è in premium o in discount? Un rialzo con prezzo in premium profondo ha meno "spazio"; in discount ne ha di più.

### Passo 3 — Liquidità vicina (target e trappole)
Dove sono i livelli evidenti sopra e sotto? PDH/PDL, massimi/minimi della settimana, equal highs/lows, massimo e minimo asiatici. Quale liquidità è più vicina? Quella verso cui il prezzo è "attratto" è il probabile target.

### Passo 4 — Aree d'interesse
Quali order block e FVG dei timeframe alti si trovano vicino al prezzo, sopra e sotto? Sono coerenti con la direzione che ipotizzi?

### Passo 5 — Calendario economico
Ci sono eventi ad alto impatto oggi? A che ora? Cambiano il piano (restare fuori prima dell'annuncio, operare dopo la reazione)?

## Trasformare i cinque passi in un punteggio

Per rendere la decisione oggettiva, assegna a ogni passo un punteggio da −1 (ribassista) a +1 (rialzista), 0 se neutro:

| Passo | Condizione | Punteggio |
|---|---|---|
| 1. Struttura D1 | Rialzista / range / ribassista | +1 / 0 / −1 |
| 1b. Struttura H4 | Rialzista / range / ribassista | +1 / 0 / −1 |
| 2. Premium/discount | Discount / EQ / premium | +1 / 0 / −1 |
| 3. Liquidità più vicina | Sopra / equidistante / sotto | +1 / 0 / −1 |
| 4. Area d'interesse | Supporto coerente sotto / nessuna / resistenza sopra | +1 / 0 / −1 |

Somma tra −5 e +5. Regola possibile: **bias rialzista se somma ≥ +3, ribassista se ≤ −3, altrimenti neutro (nessuna operazione)**. Il punteggio elimina l'interpretazione a sentimento e ti dà un dato *misurabile* nel tempo.

:::example Un bias costruito passo passo
EUR/USD, martedì. D1 rialzista (+1). H4 rialzista dopo un BOS (+1). Prezzo in discount rispetto al range settimanale (+1). Liquidità più vicina: il massimo di ieri (PDH) 25 pip sopra, il minimo di ieri 55 pip sotto (+1). Area d'interesse: un order block H4 rialzista appena sotto il prezzo (+1). Somma = +5: **bias rialzista forte**. Eventi: alle 14:30 ora italiana escono dati USA ad alto impatto: piano di operare solo nella killzone di Londra e restare fuori durante la notizia.
:::

## Elementi in più che molti trader usano

- **Aperture di riferimento:** apertura giornaliera, settimanale e mensile. Prezzo sopra le aperture = pressione rialzista; sotto = ribassista.
- **Andamento di ieri:** la chiusura di ieri è vicina al massimo o al minimo? (Giornate di trend tendono a proseguire, a volte).
- **Il sentiment intermarket:** dollaro (DXY), rendimenti, indici azionari. Ad esempio EUR/USD e DXY tendono a muoversi in direzione opposta.
- **La sessione asiatica:** ampiezza del range e posizione del prezzo.

Più elementi aggiungi, più il bias diventa complesso e **più aumenta il rischio di overfitting**. Mantieni il sistema semplice.

## Come misurare l'accuratezza del bias

Il bias è utile solo se ha un valore **misurabile**. Tieni un registro:

| Data | Bias (punteggio) | Direzione reale di fine giornata | Esito |
|---|---|---|---|
| 12/09 | Rialzista (+4) | Rialzista (chiusura sopra apertura) | Corretto |
| 13/09 | Neutro (+1) | Ribassista | — |
| 14/09 | Ribassista (−3) | Rialzista | Sbagliato |

Dopo 60-100 giorni calcola:

- **Percentuale di bias corretti** (escludendo i neutri). Un 55-60% costante è già interessante se combinato con un buon R:R; il 50% è testa o croce.
- **Frequenza dei giorni neutri.**
- **Aspettativa in R** operando solo nella direzione del bias vs. operando in entrambe.

Se operare *nella direzione del bias* non migliora l'aspettativa rispetto a operare senza filtro, il tuo bias non aggiunge valore e va rivisto.

## Errori tipici

- **Cambiare bias a metà giornata** dopo una candela contraria. Se le condizioni scritte non sono cambiate, il bias resta. Se cambia la struttura sul timeframe scelto, lo ridefinisci, ma **lo scrivi nel diario**.
- **Forzare un bias quando è neutro:** "non c'è bias" è una risposta valida.
- **Confermare il bias a posteriori:** registralo *prima* dell'apertura (uno screenshot con l'ora).
- **Ignorare le notizie.**
- **Confondere bias e obiettivo:** il bias non dice dove il prezzo arriverà, solo da che lato cercare i setup.

@@chart FX:EURUSD | 240 | | EUR/USD a 4 ore. Costruisci il bias per gli ultimi 20 giorni usando il punteggio e verifica quanti sono stati corretti.

## In sintesi

- Il bias è un filtro di direzione, non una previsione.
- Procedura in cinque passi: struttura HTF, premium/discount, liquidità vicina, aree d'interesse, calendario.
- Trasformala in un punteggio (−5/+5) con soglie scritte; sotto soglia il bias è neutro e non operi.
- Registra il bias prima dell'apertura e misura l'accuratezza su 60-100 giorni.
- Se il bias non migliora l'aspettativa, va rivisto o eliminato.

## Esercizio pratico

1. Ogni sera scrivi il bias del giorno dopo con punteggio e motivazioni.
2. La sera successiva verifica: giusto, sbagliato o neutro.
3. Dopo 30 giorni calcola percentuale di correttezza e confronta l'aspettativa operando con e senza bias.

?? Qual è la differenza tra bias e previsione? || Il bias è un filtro di direzione con regole; la previsione dice dove arriverà il prezzo | Sono la stessa cosa | Il bias è sempre corretto || 1 || Il bias orienta le operazioni e può anche essere "neutro".
?? Con un punteggio di bias tra −2 e +2 cosa si fa (soglie ±3)? || Non si opera: il bias è neutro | Si compra | Si vende || 1 || Sotto soglia non c'è vantaggio dichiarato: si resta fuori.
?? Perché registrare il bias prima dell'apertura? || Per evitare di confermarlo a posteriori | Perché è obbligatorio | Per aumentare lo spread || 1 || Solo un bias registrato prima può essere valutato onestamente.
?? Come si capisce se il bias ha valore? || Confrontando l'aspettativa operando nella direzione del bias con quella senza filtro | Guardando un giorno | Chiedendo a un amico || 1 || Se non migliora i risultati, il filtro non aggiunge valore.`
    ),

    lesson(
      "modello-sweep-mss-fvg",
      "Modello operativo: sweep, MSS con displacement e ingresso su FVG/OB",
      "Un setup completo con regole sì/no dal contesto all'uscita, con stop, target e gestione, un esempio numerico dettagliato, i casi in cui non entrare e le varianti da testare.",
      `Ora mettiamo insieme i pezzi: bias, killzone, liquidità, struttura, area d'ingresso. Il **modello sweep → MSS → FVG/OB** è un esempio completo di setup SMC/ICT. Precisiamolo subito: è un **modello didattico** per imparare a scrivere regole precise, **non una strategia dimostrata come profittevole**. Il suo scopo è darti uno scheletro che puoi testare, migliorare o scartare con i dati.

## L'idea in una frase

*Dopo che il prezzo ha preso la liquidità da un lato (sweep) e ha mostrato forza nella direzione opposta (MSS con displacement), si cerca un ingresso al ritorno in un'area di inefficienza (FVG) o in un order block, con stop oltre lo sweep e target sulla liquidità opposta.*

## Le condizioni, in ordine (per un acquisto)

**0. Filtro di contesto:** bias giornaliero rialzista (punteggio ≥ +3), killzone attiva, nessuna notizia ad alto impatto nei prossimi 30 minuti.

**1. Sweep di liquidità sell-side:** il prezzo supera con l'ombra un livello di liquidità (minimo asiatico, PDL, equal lows, minimo di sessione) e rientra (chiusura sopra il livello).

**2. MSS con displacement (timeframe di esecuzione, M5/M15):** dopo lo sweep, una candela chiude sopra l'ultimo lower high interno ("protetto" dallo sweep) con corpo maggiore di 1,5 × ATR(14). Questa è la conferma di forza.

**3. Area di ingresso:** lo spostamento lascia un **FVG** (o un order block). Si definisce l'area come:
- FVG: la zona [C1.high, C3.low] della sequenza che ha creato il MSS;
- OB: l'ultima candela ribassista prima dell'impulso.

**4. Ritracciamento:** si attende che il prezzo torni **nell'area**, idealmente in *discount* del range di riferimento (sotto il 50% del movimento sweep→MSS), con preferenza per l'OTE.

**5. Ingresso:** a mercato con una piccola conferma (per esempio una candela M1 di rifiuto), oppure ordine limit sul CE del FVG.

**6. Stop:** sotto il minimo dello sweep, più un margine (per esempio spread + 2 pip).

**7. Target:** primo target = ultimo swing high interno o equilibrium del range; target finale = liquidità buy-side opposta (PDH, massimo asiatico, equal highs).

**8. Rapporto minimo:** rischio/rendimento al primo target ≥ 1:1,5 (o come da piano). Se non è raggiungibile, non si entra.

Per una vendita: condizioni speculari.

## Scrivere ogni condizione come sì/no

La regola vale solo se è verificabile. Ecco come tradurre la formulazione "a parole" in condizione numerica:

| A parole | Regola verificabile |
|---|---|
| "Il prezzo ha preso la liquidità" | Low della candela < livello L e Close ≥ L, ombra oltre L ≥ 0,2 × ATR |
| "Spostamento di forza" | Corpo > 1,5 × ATR(14) e chiusura oltre l'ultimo swing high interno |
| "FVG valido" | C1.high < C3.low e ampiezza ≥ 0,3 × ATR |
| "Ritorno in area" | Low della candela ≤ CE del FVG entro 20 candele dal MSS |
| "In discount" | Prezzo di ingresso < 50% del range [minimo sweep, massimo impulso] |
| "Killzone attiva" | Ora UTC in 07:00-10:00 o 12:00-15:00 |

Quando ogni voce diventa sì/no, il modello è **testabile** (a mano e con codice) e **replicabile**.

## Un esempio numerico completo

:::example Acquisto su EUR/USD, killzone di Londra
**Contesto:** D1 e H4 rialzisti, bias +4, prezzo in discount rispetto al range settimanale. Nessuna notizia fino alle 14:30 ora italiana.
**Sweep:** alle 08:20 (ora italiana) il prezzo scende sotto il minimo asiatico 1,0955 fino a 1,0946 (ombra 9 pip = 1,3 × ATR M15 di 7 pip) e la candela M15 chiude a 1,0961 (sopra il livello).
**MSS + displacement:** alle 08:45 una candela M15 sale da 1,0961 a 1,0983 (corpo 22 pip = 3,1 × ATR) e chiude sopra l'ultimo lower high interno 1,0972. Nel processo lascia un **FVG rialzista** tra 1,0965 (C1.high) e 1,0974 (C3.low): CE = 1,09695.
**Ritracciamento:** il prezzo torna nel FVG alle 09:10, tocca 1,0968 (sotto il CE) e una candela M1 di rifiuto chiude a 1,0971.
**Ingresso:** 1,0971. **Stop:** 1,0946 − 2 pip = 1,0944 (27 pip). **Target 1:** 1,1012 (l'equilibrium del range e massimo interno precedente, 41 pip): R:R 1:1,5, coerente con il minimo del piano. **Target finale:** il PDH a 1,1042 (71 pip: R:R 1:2,6). Il piano prevede chiusura del 50% al target 1 con stop a pareggio sul resto.
**Sviluppo:** il prezzo raggiunge 1,1012 (metà chiusa: +1,5R), poi sale fino a 1,1035 e ritraccia; il resto chiude a 1,1028 con trailing sotto l'ultimo swing (+2,1R). Risultato composito: (1,5 + 2,1) ÷ 2 = **+1,8R**.
**Size:** con 5.000 € e rischio 0,75% (37,5 €): 37,5 ÷ (27 × 10) ≈ 0,14 lotti.
:::

Nota che il caso è "andato bene", ma il valore è nella procedura: ogni decisione era scritta prima.

## Quando NON entrare

- Il **MSS avviene senza sweep** precedente (mancano la presa di liquidità e il contesto del modello).
- Lo **sweep è avvenuto** ma il "MSS" è debole (corpo piccolo, nessun displacement).
- **Il target è troppo vicino** rispetto allo stop (R:R < minimo).
- **Meno di 30 minuti a un annuncio** ad alto impatto.
- **Hai già raggiunto** la perdita massima giornaliera o il numero massimo di operazioni.
- Il **contesto HTF è contrario** (bias neutro o opposto).
- Il **prezzo è già oltre il 62% verso il target** al momento dell'ingresso (il "treno" è partito).
- **Lo spread è anormale.**

## Varianti da testare (una alla volta)

- **Ingresso:** su CE del FVG vs. su OB vs. dopo CHoCH su M1.
- **Stop:** sotto lo sweep vs. sotto l'OB/FVG (più stretto, più stop).
- **Target:** fisso a 2R vs. su liquidità vs. parziale a 1R.
- **Filtro:** solo giorni con range asiatico stretto; solo in discount; solo a favore del bias D1.
- **Timeframe di esecuzione:** M5 vs. M15.

Per ogni variante: 100 casi in replay, aspettativa in R, drawdown, costi inclusi. Cambia **una** cosa per volta, altrimenti non capisci cosa ha migliorato o peggiorato.

## Come costruire la tabella di tracciamento

Per ogni caso (anche quelli scartati per una regola) registra: data, killzone, bias, sweep (livello e ampiezza), MSS (displacement in ATR), FVG (ampiezza), ingresso, stop, target, esito in R, note. Registra **anche** i casi in cui il modello è "quasi" valido ma non lo è: sono la parte più istruttiva.

@@chart FX:EURUSD | 15 | STD;Average_True_Range | EUR/USD a 15 minuti con ATR. Cerca 10 casi storici dell'intera sequenza sweep → MSS → FVG e calcola l'esito in R.

## In sintesi

- Il modello: sweep di liquidità → MSS con displacement → ingresso su FVG/OB in discount → stop oltre lo sweep → target su liquidità opposta.
- Ogni condizione va scritta come sì/no con valori numerici (ATR, tolleranze, orari).
- Non entrare senza sweep, senza displacement, con R:R insufficiente, vicino a notizie o contro il bias.
- Varianti da testare una alla volta su almeno 100 casi.
- È un modello didattico: la sua validità dipende dai tuoi dati e dai costi.

## Esercizio pratico

1. Scrivi le otto condizioni con soglie numeriche per la tua coppia.
2. Cerca su replay 100 casi e registra l'esito in R.
3. Calcola aspettativa e drawdown con costi (1 pip). Il modello supera lo zero?

?? Quale condizione conferma la forza dopo lo sweep? || Un MSS con displacement | Una candela doji | Il weekend || 1 || Il cambio di struttura con candele forti mostra che il movimento contrario ha vigore.
?? Dove va lo stop nel modello rialzista? || Sotto il minimo dello sweep, con margine | Sopra il massimo | A 5 pip sempre || 1 || Se il prezzo scende oltre lo sweep, l'idea è invalidata.
?? Quando non si entra? || Quando manca lo sweep, il displacement, il R:R minimo o c'è una notizia imminente | Sempre | Solo di lunedì || 1 || Le condizioni mancanti indicano un setup non valido.
?? Perché cambiare una sola variante per volta? || Per capire cosa ha migliorato o peggiorato i risultati | Perché è più veloce | Non serve || 1 || Cambiare più cose insieme impedisce di attribuire l'effetto.`
    ),

    lesson(
      "gestione-del-trade",
      "Gestione del trade: size, stop, parziali, break even e uscite",
      "Come dimensionare dalla distanza dello stop, dove piazzare stop e target, come gestire parziali e break even, i limiti giornalieri e l'effetto di ogni regola sull'aspettativa.",
      `Puoi avere un ottimo modello di ingresso e perdere soldi per una cattiva gestione. Al contrario, una gestione disciplinata trasforma un edge modesto in un risultato consistente. In questa lezione mettiamo insieme tutto ciò che accade **dopo** l'ingresso: quanto rischiare, dove stare fuori, come uscire, cosa fare quando il trade va bene o male. Ogni scelta va **scritta** e **testata**, perché cambia la statistica del tuo sistema.

## La size viene dal rischio (ripasso operativo)

Prima di tutto, la regola che non cambia:

**Lotti = (capitale × rischio %) ÷ (distanza dello stop in pip × valore del pip per lotto)**

Con rischio 0,5-1% del conto. Se lo stop è largo, si riducono i lotti; non si stringe lo stop per "rischiare meno". Puoi calcolare tutto con il [calcolatore di lotti](tool:position-size).

:::example Tre stop, un solo rischio
Conto 8.000 €, rischio 0,75% = 60 €.
- Stop 15 pip → 60 ÷ (15 × 10) = 0,40 lotti
- Stop 30 pip → 60 ÷ (30 × 10) = 0,20 lotti
- Stop 60 pip → 60 ÷ (60 × 10) = 0,10 lotti
:::

## Lo stop: dove va

Lo stop non è "il numero di pip che sono disposto a perdere", ma **il punto in cui l'idea è invalidata**. Nel modello sweep-MSS-FVG:

- **Sotto il minimo dello sweep** (per un acquisto), più margine per lo spread e la volatilità.
- **Non dentro l'area d'ingresso**: se il prezzo la attraversa in chiusura, l'ipotesi è smentita.
- **Oltre il rumore:** verifica che lo stop sia almeno ~1-1,5 × ATR(M15/M5) per non essere colpito dal normale movimento.

### Il margine

Aggiungi un margine allo stop: spread massimo tipico + 1-3 pip (o 0,2 × ATR). Lo scopo è evitare stop colpiti da uno spike di spread, non "dare respiro" a un trade sbagliato.

### Stop "mentale" e stop reale

Lo stop va **sempre inviato al broker** insieme all'ordine. Lo stop "mentale" ("lo chiudo io") è la scorciatoia verso i disastri: nei momenti di stress non lo rispetterai.

## I target

Il target si costruisce su elementi oggettivi:

- **Primo target:** l'ultimo swing interno o l'equilibrium del range.
- **Target finale:** la liquidità opposta (PDH/PDL, massimo/minimo asiatico, equal highs/lows).
- **Rapporto minimo:** se il primo target non offre almeno il R:R minimo del piano (per esempio 1:1,5), il trade non è valido oppure si deve definire il target finale come riferimento.

## Chiusure parziali

Chiudere una parte della posizione a un primo target riduce il rischio emotivo e blocca un guadagno. Ma ha un costo statistico: riduce il guadagno medio dei vincenti. Esempi di regole:

| Regola | Effetto tipico |
|---|---|
| Chiudi 50% a 1R, resto a target finale | Meno stress, win rate percepito più alto, R medio dei vincenti più basso |
| Chiudi 33% a 1R, 33% a 2R, resto a runner | Più uscite, più complessità |
| Nessuna parziale | Massima aspettativa se l'edge è concentrato nel target lungo, ma più oscillazioni |

**Non c'è la regola migliore in assoluto**: dipende dal tuo sistema e dal tuo temperamento. Testa su almeno 100 casi.

## Break even

Spostare lo stop al prezzo di ingresso (o a +1 pip) dopo che il trade è andato in profitto elimina il rischio. Pro e contro:

- **Pro:** protezione, stress ridotto.
- **Contro:** molti ritracciamenti normali riportano il prezzo all'ingresso e ti fermano *prima* del movimento vero. Riduce la percentuale di vincite e può peggiorare l'aspettativa.

Regole ragionevoli da testare: spostare a pareggio solo dopo un **BOS** nella direzione del trade (la struttura si è confermata), o dopo il primo target parziale, non "a 10 pip di profitto".

## Trailing stop e uscite dinamiche

- **Trailing su struttura:** sposta lo stop sotto ogni nuovo swing low protetto (per un acquisto). Lascia correre i profitti in un trend forte, ma restituisce parte del guadagno.
- **Trailing su ATR:** stop a *n* × ATR dal massimo raggiunto.
- **Uscita a tempo:** chiudere alla fine della killzone o a una certa ora (un *time stop*), perché l'edge del modello è concentrato in quella finestra.

## Il rischio di una giornata: i limiti

Oltre al rischio per operazione, i limiti proteggono dal peggior nemico nelle giornate storte: te stesso.

- **Perdita massima giornaliera:** 2-3% (raggiunta, si chiude la piattaforma).
- **Numero massimo di operazioni al giorno:** 2-3.
- **Perdita massima settimanale:** 5%.
- **Dopo due stop consecutivi:** pausa fino alla killzone successiva.
- **Rischio totale aperto** (correlazioni comprese): non oltre l'1,5-2%.

:::example Scenario di una giornata
Conto 10.000 €, rischio 0,75% (75 €), limite giornaliero 2% (200 €). Operazione 1: stop → −75 €. Operazione 2: parziale a 1R (+37,5 €) e resto a pareggio → +37,5 €. Totale −37,5 €. Operazione 3 (ultima permessa): stop → −75 €. Totale −112,5 €: sotto il limite; la giornata è comunque chiusa perché le operazioni massime sono 3. Nessuna revenge, nessun dramma: è una giornata normale.
:::

## Come le regole di gestione cambiano l'aspettativa

Ogni regola trasforma la distribuzione dei risultati. Un esempio con 100 operazioni su un sistema con vincite a +2R (40%) e perdite a −1R (60%):

- **Senza gestione:** aspettativa = 0,4 × 2 − 0,6 × 1 = **+0,20R**.
- **Con break even a 1R:** supponi che il 25% dei trade che sarebbero arrivati a 2R ritracci sull'ingresso dopo il break even e venga fermato a 0 (poi riparte senza di te). I vincenti scendono dal 40% al 30% e il 10% diventa "a pareggio": aspettativa = 0,3 × 2 − 0,6 × 1 = **0,00R**. Hai eliminato più stress di quello che ti aspettavi, ma anche tutta l'aspettativa.

Questo *non* significa che il break even sia sbagliato: significa che **la sua utilità va misurata**. Il numero di casi e i costi decidono.

## Errori tipici

- **Allargare lo stop** quando il prezzo si avvicina.
- **Aggiungere a una posizione perdente** (mediare).
- **Chiudere in perdita "prima" dello stop** per paura.
- **Cambiare la regola di gestione a metà campione.**
- **Non rispettare i limiti giornalieri** dopo una perdita.

## In sintesi

- Size = rischio in denaro ÷ (stop × valore del pip): lo stop lo decide il grafico, la size si adatta.
- Lo stop va oltre lo sweep/area, con margine, e sempre inviato al broker.
- Target su liquidità; primo target e rapporto minimo scritti nel piano.
- Parziali, break even e trailing cambiano la statistica: scrivili e testali.
- I limiti giornalieri e settimanali proteggono dagli errori emotivi.

## Esercizio pratico

1. Scrivi le tue regole di gestione: rischio, stop, target, parziali, break even e limiti.
2. Su 100 casi di backtest confronta due regole (per esempio con e senza break even) e calcola l'aspettativa.
3. Stampa il regolamento e tienilo davanti a te mentre operi.

?? Se lo stop deve essere più largo del previsto, cosa fai? || Riduci i lotti mantenendo lo stesso rischio | Aumenti i lotti | Elimini lo stop || 1 || La size si adatta allo stop per mantenere costante il rischio in denaro.
?? Dove va lo stop nel modello sweep-MSS? || Oltre il punto in cui l'idea è invalidata (sotto lo sweep per un acquisto) | Ovunque | A 5 pip fissi || 1 || Lo stop protegge dallo scenario in cui l'ipotesi è smentita.
?? Perché il break even va testato? || Perché può ridurre la percentuale di vincite fermando i trade prima del movimento | Perché è vietato | Non serve || 1 || Ogni regola di gestione cambia la statistica: va misurata.
?? Perché lo stop va inviato al broker? || Perché lo stop mentale non viene rispettato nei momenti di stress | Perché è gratis | Perché si vede meglio || 1 || Lo stop reale è l'unica protezione affidabile.`
    ),

    lesson(
      "piano-di-trading-e-checklist",
      "Piano di trading e checklist: trasformare tutto in un documento operativo",
      "Come scrivere un piano di trading completo per un approccio SMC/ICT, una checklist pre-operazione in dieci secondi, il diario specifico e la revisione settimanale.",
      `Hai visto struttura, liquidità, aree, timing, bias, modello e gestione. Sono tanti pezzi: senza un **documento** che li tenga insieme, li applicherai in modo incoerente. Il piano di trading è la tua "costituzione": decide tutto prima, quando sei lucido, così nei momenti di stress ti limiti a eseguire. In questa lezione lo costruiamo, con una checklist e un diario progettati per l'approccio SMC/ICT.

## Perché serve un piano scritto

- **Riduce le decisioni emotive:** quando il prezzo sale e ti sembra di perdere un movimento, sai già cosa fare.
- **Rende testabile ogni regola:** solo ciò che è scritto può essere misurato.
- **Permette di distinguere sfortuna da errori:** se hai rispettato il piano e hai perso, è varianza; se non l'hai rispettato, è un errore da correggere.
- **Ti fa sentire un professionista**, non uno che "prova".

## Struttura del piano (una pagina, sei sezioni)

### 1. Obiettivi e limiti
- Obiettivo di apprendimento e di processo (per esempio "rispettare il piano in almeno il 95% delle operazioni"), non solo di guadagno.
- Capitale, rischio massimo tollerabile, orizzonte temporale.

### 2. Strumenti e orari
- Coppie operate (per esempio EUR/USD, GBP/USD) e perché.
- Killzone scelta (fuso orario esplicito): "08:00-11:00 ora italiana".
- Giorni e situazioni in cui non si opera (notizie, venerdì pomeriggio, festività).

### 3. Analisi (la procedura di bias)
- Timeframe: D1 (contesto), H1 (area), M15/M5 (esecuzione).
- Procedura in cinque passi con punteggio e soglie.
- Livelli di riferimento (PDH/PDL, range asiatico, aperture).

### 4. Setup (il modello)
- Le condizioni sì/no del modello (con numeri).
- Quando **non** entrare.
- Varianti ammesse (nessuna: solo quelle testate).

### 5. Gestione del rischio e del trade
- Rischio per operazione, rischio totale, limiti giornalieri/settimanali/mensili.
- Regole di stop, target, parziali, break even.

### 6. Comportamento e revisione
- Cosa fai dopo due perdite di fila.
- Cosa fai se violi una regola.
- Routine di preparazione, chiusura e revisione settimanale.

## Un esempio di piano (estratto)

:::example Piano "Sweep-MSS-FVG"
**Strumenti:** EUR/USD, GBP/USD. **Finestra:** 08:00-11:00 ora italiana (Londra). **Bias:** punteggio D1/H4/premium-discount/liquidità/aree ≥ |3|.
**Setup:** sweep di AH/AL/PDH/PDL (ombra ≥ 0,2 × ATR M15) → MSS con corpo ≥ 1,5 × ATR → FVG ≥ 0,3 × ATR → ingresso nel FVG al CE (limit) con conferma M1.
**Gestione:** rischio 0,75%; stop sotto lo sweep + 2 pip; R:R minimo 1:1,5; 50% a 1R e stop a pareggio dopo BOS; target finale su liquidità opposta.
**Limiti:** 2 operazioni/giorno; −2% giornaliero; dopo 2 stop di fila, fine della sessione.
**Regola d'oro:** se manca una condizione, non entro.
:::

## La checklist pre-operazione (dieci secondi)

Una lista di controllo da spuntare **prima di ogni ordine**. Deve essere breve e binaria:

1. Sono nella mia killzone e non ci sono notizie nei prossimi 30 minuti?
2. Il bias di oggi è definito (punteggio ≥ |3|) e questo ingresso è nella sua direzione?
3. C'è stato uno **sweep** di liquidità valido (livello, ombra ≥ soglia)?
4. C'è un **MSS con displacement** sul timeframe di esecuzione?
5. Il prezzo è nell'**area** (FVG/OB) e, se possibile, in discount/premium coerente?
6. Lo stop è dove l'idea è invalidata (non dove mi fa comodo)?
7. Il R:R al primo target è ≥ minimo?
8. La size è calcolata dallo stop con il rischio stabilito?
9. Ho ancora margine di rischio giornaliero e di operazioni?
10. Sono in buono stato mentale (non arrabbiato, non euforico)?

Se una risposta è "no", **non si entra**.

## Il diario specifico per il modello

Oltre ai campi generali (data, coppia, direzione, ingresso, stop, target, esito, R, screenshot, emozioni), aggiungi:

| Campo | Perché |
|---|---|
| Punteggio del bias | Verificare l'accuratezza del filtro |
| Livello di liquidità preso e ampiezza dello sweep | Capire quali sweep funzionano |
| Displacement (in × ATR) | Vedere se la forza dell'MSS conta |
| Tipo di area (FVG/OB) e profondità di ingresso | Ottimizzare l'ingresso |
| Killzone | Vedere quale finestra rende di più |
| Rispetto del piano (sì/no) | Misurare la disciplina |

Registra **anche** i casi non operati ma validi ("setup persi") e quelli scartati per una regola: ti dicono se le regole sono troppo restrittive.

## La revisione settimanale

Una volta a settimana (30-45 minuti):

1. **Statistiche:** numero di operazioni, win rate, R medio vincite/perdite, aspettativa, drawdown.
2. **Disciplina:** percentuale di operazioni con piano rispettato. Tra due settimane con risultati diversi, una disciplina alta e un risultato negativo indica varianza; disciplina bassa indica un errore.
3. **Segmentazioni:** per killzone, coppia, punteggio bias, tipo di area, displacement.
4. **L'errore più costoso** della settimana e la regola per evitarlo.
5. **Modifiche al piano:** solo ogni 30-50 operazioni, mai dopo una singola perdita, e sempre **dopo un test**.

:::warning Non riscrivere il piano dopo una brutta settimana
La tentazione più forte dopo una serie negativa è cambiare le regole. Una serie negativa è normale in qualunque sistema. Modifica il piano solo se i dati (su un campione ampio) dicono che un elemento non funziona, non se ti "sembra" che non funzioni.
:::

## In sintesi

- Il piano scritto riduce le decisioni emotive e rende ogni regola testabile.
- Struttura: obiettivi, strumenti/orari, analisi, setup, gestione, comportamento/revisione.
- La checklist pre-operazione è breve e binaria: un "no" vuol dire non entrare.
- Il diario specifico registra bias, sweep, displacement, area, killzone e disciplina.
- Cambia il piano solo dopo un campione ampio e un test.

## Esercizio pratico

1. Scrivi il tuo piano in una pagina con le sei sezioni.
2. Prepara la checklist di 8-10 domande e stampala.
3. Per due settimane spunta la checklist prima di ogni ordine e registra nel diario anche i setup persi.

?? Perché scrivere il piano prima di operare? || Per decidere a mente fredda e rendere testabili le regole | Perché lo richiede il broker | Per fare più operazioni || 1 || Un piano scritto riduce l'improvvisazione emotiva.
?? Cosa significa "no" a una risposta della checklist? || Non si entra | Si entra con meno size | Si sposta lo stop || 1 || La checklist serve a bloccare gli ingressi che violano il piano.
?? Perché registrare anche i setup persi? || Per capire se le regole sono troppo restrittive | Per vantarsi | Non serve || 1 || Aiutano a capire se stai scartando buone occasioni per regole troppo rigide.
?? Quando è sensato modificare il piano? || Dopo un campione ampio di operazioni e un test | Dopo una singola perdita | Ogni giorno || 1 || Cambiare il piano a caldo introduce emotività e impedisce la valutazione.`
    ),
  ],
};
