import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Modulo 2 — Operare l'oro con metodo",
  summary: "Volatilità e ATR, spread, slippage e gap, gli errori tipici, lo scalping e un piano di trading per l'oro.",
  lessons: [
    lesson(
      "volatilita-e-atr-sull-oro",
      "Volatilità e ATR sull'oro: dimensionare stop e bersagli sul movimento reale",
      "Cos'è l'ATR, come usarlo per scegliere uno stop sensato, come cambia il lotto e quanto sono realistici i tuoi bersagli.",
      `L'oro si muove molto, ma non sempre allo stesso modo: ci sono giorni tranquilli e giorni in cui il prezzo percorre decine di dollari. Se i tuoi stop e i tuoi bersagli non tengono conto di questa realtà, avrai stop colpiti dal solo rumore o bersagli che non verranno mai raggiunti. Lo strumento più semplice per misurare la volatilità è l'**ATR**.

## Cos'è l'ATR

L'**ATR (Average True Range)** è la media del "range vero" delle ultime N candele (di solito 14). Il range vero di una candela è la distanza massima tra massimo, minimo e chiusura precedente, in modo da includere anche i gap. In pratica: **quanto si muove, in media, il prezzo per candela**, sul timeframe che stai guardando.

- ATR(14) su H1 = 6 $: in media una candela oraria si muove di circa 6 $.
- ATR(14) su D1 = 30 $: in media una giornata ha un range di circa 30 $.

I numeri sono didattici: lo leggi sul tuo grafico e cambia nel tempo. Alcuni periodi (notizie, tensioni) lo fanno raddoppiare. L'ATR **descrive il presente e il passato recente, non prevede il futuro**: ma la volatilità tende a raggrupparsi (periodi agitati seguono periodi agitati), quindi è una guida ragionevole.

## Scegliere lo stop con l'ATR

Uno stop più corto dell'ATR del tuo timeframe sarà colpito molto spesso dal solo rumore. Una regola di partenza, da testare:

| Tipo di operazione | Timeframe di lettura | Stop di partenza |
|---|---|---|
| Intraday | H1 | 1-2 volte l'ATR di H1 (e comunque oltre la struttura) |
| Swing breve | H4 / D1 | 1 volta l'ATR di D1 circa |

:::example Con ATR(14) di H1 = 6 $ e ATR(14) di D1 = 30 $
**Intraday:** stop a 1,5 × 6 = **9 $**. Con rischio 100 $: lotti = 100 ÷ (9 × 100) = 0,111 → **0,11 lotti** (rischio reale 99 $).
**Swing:** stop a 30 $. Con rischio 100 $: lotti = 100 ÷ (30 × 100) = 0,033 → **0,03 lotti** (rischio reale 90 $).
Stesso rischio in denaro, lotti molto diversi: più lo stop è largo, meno puoi aprire.
:::

Lo stop deve comunque stare **dove l'idea è invalidata** (oltre una struttura): l'ATR serve a verificare che non sia troppo vicino al rumore, non a decidere da solo.

## I bersagli: sono realistici?

Un bersaglio va confrontato con la volatilità del periodo. Se su H1 con ATR di 6 $ punti a un bersaglio a 60 $, stai chiedendo al prezzo di fare **dieci ATR** in una direzione: possibile, ma non è lo scenario di tutti i giorni. Una sana prova: **quante volte, negli ultimi 50 giorni, il prezzo ha percorso quella distanza in una direzione senza ritracciare oltre il tuo stop?** Se la risposta è "raramente", il bersaglio è ambizioso.

## Il rapporto con il rischio

Una conseguenza importante: se per metterti fuori dal rumore serve uno stop di 9 $ e il bersaglio realistico è a 12 $, il rapporto è 1,3 e ti serve una percentuale di vincite alta per averci aspettativa positiva (ne parliamo nel corso sul rischio). Non forzare un rapporto 1:3 con bersagli irrealistici solo perché "così torna": il mercato non lo sa.

## Adattare il rischio quando la volatilità sale

Quando l'ATR raddoppia (giorno di notizie, tensioni), a rischio costante il lotto dimezza (lo stop si allarga). È ciò che deve succedere: **il rischio in denaro resta lo stesso, cambia la dimensione**. Se invece mantieni il lotto, rischi il doppio senza accorgertene. Controlla l'ATR ogni giorno, prima di calcolare le dimensioni.

## Volatilità e stato emotivo

Quando l'oro si muove a scatti, è più facile prendere decisioni impulsive. Dimensioni piccole e regole chiare aiutano: una posizione che fa oscillare il conto del 3% in un'ora è troppo grande per il tuo sistema nervoso, e quasi sempre per il tuo piano.

## In sintesi

- L'ATR misura quanto si muove in media il prezzo per candela: è la bussola della volatilità.
- Uno stop sotto l'ATR del tuo timeframe viene colpito dal rumore.
- A rischio costante, più volatilità significa stop più largo e lotti più piccoli.
- Confronta i bersagli con l'ATR: se richiedono molti ATR, sono ambiziosi.

## Esercizio pratico

1. Leggi l'ATR(14) di H1 e D1 oggi sull'oro: quale stop proporzionato viene fuori e quale lotto con il tuo rischio?
2. Prendi un bersaglio dei tuoi ultimi trade e misura quanti ATR di distanza era.
3. Annota per una settimana l'ATR giornaliero: come cambia nei giorni di notizie?

?? Cosa misura l'ATR? || Il volume | Quanto si muove in media il prezzo per candela | Lo spread || 2 || È la media del range vero delle ultime N candele.
?? ATR di H1 = 6 $, stop a 1,5 ATR, rischio 100 $: lotti? || 0,11 | 0,50 | 1,00 || 1 || Stop 9 $: 100 ÷ (9 × 100) = 0,111 → 0,11 per difetto.
?? Se l'ATR raddoppia e vuoi lo stesso rischio, cosa fai con il lotto? || Lo raddoppio | Lo dimezzo | Lo lascio uguale || 2 || Lo stop si allarga: a rischio costante il lotto scende.
?? Un bersaglio a 10 ATR è? || Facilissimo | Ambizioso: richiede un movimento ampio in una direzione | Sempre raggiunto || 2 || Va verificato sullo storico.`
    ),

    lesson(
      "spread-slippage-e-gap-sull-oro",
      "Spread, slippage e gap sull'oro: i costi che non vedi sul grafico",
      "Quanto pesano davvero i costi di esecuzione sull'oro in relazione al rischio, e come proteggerti da gap e picchi di spread.",
      `Sul grafico ogni trade sembra pulito: entrata, stop, bersaglio. Nella realtà ogni operazione paga dei **costi** che nessuna candela ti mostra. Sull'oro pesano più che sulle valute principali, e se non li misuri puoi avere un sistema "positivo sul grafico" e negativo sul conto.

## Lo spread

Lo spread è la differenza tra prezzo di acquisto e di vendita. Quando apri una posizione parti già in perdita di quella cifra. Sull'oro lo spread è espresso in dollari (per esempio 0,40 $) e varia: si allarga alle aperture di sessione, durante le notizie e attorno alla chiusura giornaliera del broker.

:::example Quanto costa lo spread (numeri didattici)
Spread di 0,40 $ su 0,10 lotti (10 once): costo = 0,40 × 10 = **4 $** per operazione.
Con stop a 10 $ (rischio 100 $): lo spread pesa il **4% del rischio**, cioè 0,04R.
Con stop a 3 $ (rischio 100 $, lotti = 0,33, cioè 33 once): lo spread costa 0,40 × 33 = 13 $, cioè **0,13R**: tre volte tanto, in proporzione.
:::

Più lo stop è corto, più lo spread pesa. Per questo gli stop molto stretti sull'oro sono un terreno ostile.

## Lo slippage

Quando il mercato corre, l'esecuzione avviene a un prezzo peggiore di quello richiesto. Sull'oro, durante notizie o aperture, può essere di un dollaro o più.

:::example Slippage di 1,50 $ sullo stop
Stop a 10 $ con 0,10 lotti: slippage di 1,50 $ = 15 $ in più, cioè **0,15R**: il rischio reale è 1,15R invece di 1R.
Stop a 3 $ con 0,33 lotti: lo stesso slippage di 1,50 $ costa 50 $, cioè **0,5R**: la perdita è del 50% maggiore del previsto.
:::

Se si somma il tutto (spread + slippage) con stop corti, il costo può arrivare a mangiare una frazione enorme del vantaggio statistico che pensavi di avere. Per questo ogni backtest e ogni diario deve includere i costi.

## Gap: il salto

Sull'oro i gap avvengono soprattutto nel passaggio del weekend (il mercato chiude il venerdì sera e riapre la domenica sera) e dopo eventi imprevisti. Se il prezzo riapre oltre il tuo stop, l'ordine viene eseguito alla prima quotazione disponibile.

:::example Gap del weekend
Posizione di 0,10 lotti con stop a 10 $ (rischio 100 $). Lunedì il mercato riapre 30 $ contro di te: perdita = 30 × 10 = **300 $**, cioè 3R invece di 1R.
:::

## Come proteggerti

1. **Lascia un margine** nel rischio: se vuoi perdere al massimo l'1%, pianifica con lo 0,8% per tenere conto di spread e slippage.
2. **Evita stop strettissimi:** i costi pesano troppo.
3. **Preferisci ordini limit** quando non hai fretta: l'entrata è al prezzo voluto e lo spread lo paghi comunque, ma non paghi slippage in ingresso.
4. **Fuori dalle ore difficili:** niente nuove posizioni nei minuti delle notizie o appena prima della chiusura giornaliera del broker, quando lo spread si allarga.
5. **Weekend:** decidi in anticipo se tenere posizioni o chiuderle il venerdì. Per i trade che vuoi tenere, riduci il lotto in modo da accettare un possibile gap.
6. **Controlla lo spread** prima di ogni ingresso e non entrare se è più del doppio del normale.

## Misurare i costi reali

Nel diario aggiungi due colonne: **prezzo previsto** e **prezzo eseguito** di ingresso e di uscita. La differenza, in R, è il tuo costo reale per trade. Dopo 50 operazioni sai quanto ti costano spread e slippage, e puoi decidere se il tuo stile (stop corti, orari difficili) è sostenibile.

## In sintesi

- Sull'oro spread e slippage pesano molto, soprattutto con stop corti.
- Un gap può far perdere più volte il rischio previsto: decidi come gestire il weekend.
- Pianifica con un margine, preferisci ordini limit e non operare nelle ore difficili.
- Misura i costi reali nel diario: prezzo previsto contro prezzo eseguito.

## Esercizio pratico

1. Calcola il costo dello spread in R per il tuo lotto abituale con stop di 3 $, 6 $ e 12 $.
2. Per una settimana segna lo spread di XAUUSD alle ore in cui operi.
3. Scrivi la tua regola per il weekend: chiudi, riduci o tieni?

?? Più lo stop è corto, lo spread pesa...? || Meno | Di più, in proporzione al rischio | Uguale || 2 || Lo stesso costo in dollari è una frazione maggiore di un rischio piccolo.
?? Stop a 10 $, 0,10 lotti, gap di 30 $ contro di te: la perdita è? || 100 $ | 300 $ | 30 $ || 2 || 30 $ × 10 once = 300 $, cioè 3R.
?? Come puoi ridurre lo slippage in ingresso? || Con più lotto | Preferendo ordini limit | Operando durante le notizie || 2 || L'ordine limit entra al prezzo voluto (o non entra).
?? Cosa conviene misurare nel diario? || Solo il risultato lordo | Prezzo previsto e prezzo eseguito, per sapere i costi reali | Il colore della candela || 2 || Così scopri quanto costano spread e slippage al tuo stile.`
    ),

    lesson(
      "gli-errori-tipici-sull-oro",
      "Gli errori tipici sull'oro: leva, stop stretti, martingala e il mito del bene rifugio",
      "I comportamenti che bruciano più conti sull'oro, spiegati con i numeri, e come evitarli.",
      `Quasi tutti i conti che si bruciano sull'oro si bruciano per gli stessi pochi motivi. Conoscerli non ti rende immune, ma ti permette di riconoscerli quando stanno per capitare, e di non sentirti "diverso dagli altri".

## 1. Pensare che l'oro sia un investimento sicuro

L'oro ha la fama di bene rifugio: nel lungo periodo ha conservato valore. Ma **il CFD sull'oro con leva è uno degli strumenti più volatili che esistano** e, anche come metallo, l'oro può calare molto per anni: tra il 2011 e il 2015 perse circa il 45% dal massimo. Rifugio non significa assenza di rischio, e una posizione con leva non è un investimento: è una scommessa a breve termine con stop.

## 2. Leva e lotti troppo grandi

Il lotto è l'errore numero uno. Con 5.000 $ di capitale, 1 lotto (valore nominale di circa 400.000 $) significa che un movimento di 50 $ (circa l'1,3% del prezzo) vale 5.000 $: l'intero conto. Un lotto "piccolo" sull'oro è molto più grande di quanto sembri. Calcola sempre dallo stop (lezione 1).

## 3. Stop troppo stretti

Su un mercato con ATR di 6 $ all'ora, uno stop di 2 $ viene colpito dal rumore. Costi (spread e slippage) peggiorano il tutto (lezione 6). Chi mette stop troppo stretti ha la sensazione di "rischiare poco" ma perde tante volte, e il costo accumulato è enorme.

## 4. La martingala: raddoppiare dopo la perdita

"Se perdo raddoppio, e la prima vincita copre tutto." È la trappola più antica. Guarda i numeri: partendo da 1 unità e raddoppiando a ogni perdita, dopo cinque perdite hai messo in gioco 1+2+4+8+16 = 31 unità, e il sesto tentativo ne richiede 32 per rientrare di una sola unità. Il conto finisce molto prima della vincita "dovuta" (che, come hai visto nel corso sul rischio, non è dovuta affatto: l'errore dello scommettitore).

## 5. Mediare una posizione perdente

Aggiungere lotti a una posizione che va male è la versione lenta della martingala. Se la tua idea era sbagliata, ingrandirla non la rende giusta. Lo stop esiste per questo.

## 6. Operare durante le notizie senza un piano

Spread che esplodono, slippage, doppi movimenti: se non hai una regola scritta, stai scommettendo. La scelta più semplice è non essere esposto (lezione 4).

## 7. Ignorare le correlazioni

Comprare oro e contemporaneamente vendere dollaro su altre coppie (o viceversa) può raddoppiare l'esposizione sulla stessa idea. Somma il rischio e tieni un tetto totale.

## 8. Operare dopo una perdita per recuperare

Il revenge trading sull'oro è particolarmente costoso, perché i movimenti sono ampi e veloci. Regola di pausa e limite giornaliero (corso sul rischio, modulo 2).

## 9. Seguire ogni segnale, a ogni ora

Prendere tutto, di giorno e di notte, senza poter seguire il trade: è un modo per accumulare esposizione non gestita. Scegli le tue ore.

## 10. Non misurare

Senza diario non sai se il sistema è positivo o se stai solo avendo fortuna o sfortuna. La maggior parte dei trader che "non capisce perché perde" non ha mai calcolato la propria aspettativa.

## La checklist dell'errore

Prima di aprire un trade chiediti, in ordine:

1. Il lotto viene dallo stop, o dall'istinto?
2. Lo stop è oltre l'ATR e oltre la struttura?
3. Il rischio aperto totale è dentro il tetto?
4. Spread, notizie e orario sono a posto?
5. Sono lucido o sto reagendo?

Se una risposta è "no", non è un trade da fare oggi.

## In sintesi

- L'oro come rifugio di lungo periodo non rende sicuro un CFD con leva.
- Gli errori ricorrenti sono lotto eccessivo, stop stretti, martingala, mediazione e operare le notizie senza un piano.
- La martingala fa esplodere il rischio: cinque raddoppi bruciano 31 unità per rientrare di una.
- Una checklist in cinque domande ti ferma prima dell'errore.

## Esercizio pratico

1. Rileggi i tuoi ultimi trade sull'oro e segna quali degli errori in elenco hai commesso almeno una volta.
2. Calcola cosa vale un movimento di 50 $ sul tuo lotto abituale, in percentuale del tuo conto.
3. Scrivi la tua checklist dell'errore in cinque domande.

?? Perché la martingala è pericolosa? || Perché richiede troppo tempo | Perché il rischio cresce esponenzialmente e il conto finisce prima della vincita "dovuta" | Perché è vietata || 2 || Dopo cinque raddoppi hai in gioco 31 unità per recuperarne una.
?? L'oro come bene rifugio rende sicuro un CFD con leva? || Sì | No: la leva e la volatilità rendono lo strumento rischioso | Solo con lo stop || 2 || Un rifugio di lungo periodo non elimina la volatilità di breve.
?? Mediare una posizione perdente significa? || Chiuderla | Aggiungere lotti a una posizione che va male, ingrandendo l'errore | Mettere lo stop a pareggio || 2 || Se l'idea era sbagliata, ingrandirla non la rende giusta.
?? Qual è l'errore numero uno? || Il lotto troppo grande rispetto allo stop | Operare la mattina | Usare l'ATR || 1 || Sull'oro un lotto "piccolo" è molto più grande di quanto sembri.`
    ),

    lesson(
      "scalping-sull-oro",
      "Scalping sull'oro: cosa serve davvero e perché è più difficile di quanto sembra",
      "Cos'è lo scalping, come i costi cambiano la matematica, la percentuale di vincite necessaria e le regole minime per chi vuole provarci.",
      `Lo **scalping** è l'operatività a brevissimo termine: posizioni che durano da pochi secondi a pochi minuti, con stop e bersagli di pochi dollari sull'oro. Attrae perché promette guadagni rapidi e molte occasioni. È anche uno dei modi più rapidi per scoprire quanto pesano i costi, e uno dei più faticosi dal punto di vista mentale. Questa lezione non è per scoraggiarti: è per farti decidere con i numeri.

## La matematica dei costi

Nello scalping stop e bersagli sono piccoli, ma i costi (spread e slippage) restano più o meno uguali in dollari. Il risultato è che pesano molto di più in proporzione. Supponiamo un costo medio di 0,50 $ per operazione (spread più un po' di slippage):

| Stop | Bersaglio | Percentuale di vincite necessaria per il pareggio (costi inclusi) |
|---|---|---|
| 2 $ | 2 $ | 62,5% |
| 3 $ | 4,5 $ | 46,7% |
| 10 $ | 10 $ | 52,5% |
| 10 $ | 15 $ | 42% |

*(Calcolo: p × (bersaglio − costo) = (1 − p) × (stop + costo).)*

Con uno stop di 2 $ e un bersaglio di 2 $, per non perdere devi vincere quasi due operazioni su tre, **prima ancora** di guadagnare qualcosa. Con stop e bersagli più ampi i costi pesano molto meno. Non è un caso che gli scalper professionisti abbiano costi molto bassi (accesso diretto al mercato, commissioni minime) e un'esecuzione ottimale: condizioni che un conto retail difficilmente ha.

## Cosa serve

- **Spread basso e stabile:** operare solo quando lo spread è normale.
- **Esecuzione veloce e affidabile:** connessione stabile, piattaforma reattiva, niente rifiuti.
- **Presenza totale:** non si fa scalping "tra una cosa e l'altra".
- **Regole sì/no molto precise** e un diario dettagliato con prezzo previsto ed eseguito.
- **Limiti rigidi:** numero massimo di operazioni, perdita massima giornaliera, pausa dopo uno stop.

## I rischi psicologici

Lo scalping produce molte decisioni in poco tempo: fatica mentale, errori da stanchezza, tentazione di aumentare il lotto per "far valere" il tempo. Il feedback rapido (vincite e perdite ogni pochi minuti) alimenta euforia e rabbia, cioè i due stati in cui si decide peggio. Inoltre, molte operazioni significano molto più spread pagato: **più operi, più i costi mangiano il risultato**.

## Esiste una prova che funzioni?

Non esiste una prova generale che lo scalping sull'oro, con un conto retail, sia redditizio in modo sistematico. Alcuni trader riescono; per la maggior parte i costi e la fatica sono troppo elevati. Se vuoi provarlo, **provalo in demo prima**, con costi realistici, e misura dopo almeno 100 operazioni la tua aspettativa al netto dei costi.

## Regole minime se decidi di provare

1. **Rischio per trade ridotto** (per esempio lo 0,25-0,5%) finché non hai dati.
2. **Massimo di operazioni al giorno,** per esempio 5-10, e due stop consecutivi = fine sessione.
3. **Solo in ore con buona liquidità,** mai nei minuti delle notizie e delle aperture.
4. **Stop e bersagli inseriti subito;** nessuna posizione senza stop.
5. **Costi nel diario:** prezzo previsto, prezzo eseguito, spread al momento.
6. **Revisione dopo 100 operazioni:** se l'aspettativa netta non è positiva, cambia tipo di operatività (timeframe più alto, stop più ampi).

## Un'alternativa sensata: alzare il timeframe

Spostarsi su M15 o H1, con stop di 6-10 $ e bersagli più ampi, riduce il peso dei costi, il numero di decisioni e la fatica, e lascia più tempo per pensare. Molti trader scoprono che la parte di sistema che funzionava nello scalping funziona meglio così.

## In sintesi

- Nello scalping i costi pesano molto di più in proporzione: con stop e bersaglio di 2 $, serve il 62,5% di vincite solo per pareggiare.
- Richiede spread basso, esecuzione affidabile, presenza totale e regole rigide.
- Non c'è prova che sia sistematicamente redditizio per i conti retail: prova in demo e misura al netto dei costi.
- Alzare il timeframe riduce costi, decisioni e stress.

## Esercizio pratico

1. Calcola la percentuale di vincite di pareggio per il tuo stop e il tuo bersaglio abituali con un costo di 0,50 $.
2. In demo, registra 30 operazioni di scalping con prezzo previsto ed eseguito: quanto pesano i costi in R?
3. Scrivi le tue regole minime e la soglia (aspettativa netta) sotto la quale smetti.

?? Stop 2 $, bersaglio 2 $, costo 0,50 $: quale percentuale di vincite serve per il pareggio? || 50% | 62,5% | 40% || 2 || p × 1,5 = (1 − p) × 2,5, da cui p = 62,5%.
?? Perché lo scalping è più sensibile ai costi? || Perché il broker lo sa | Perché stop e bersagli sono piccoli e i costi in dollari restano simili | Perché non ha costi || 2 || Lo stesso costo pesa molto di più su un rischio piccolo.
?? Cosa conviene fare prima di scalpare con denaro vero? || Niente | Provare in demo con costi realistici e misurare l'aspettativa su 100 operazioni | Aumentare il lotto || 2 || Servono dati netti dei costi.
?? Un'alternativa che riduce costi e stress? || Più lotto | Spostarsi su un timeframe più alto con stop più ampi | Più operazioni || 2 || Meno decisioni e meno peso dei costi.`
    ),

    lesson(
      "il-tuo-piano-per-l-oro",
      "Il tuo piano per l'oro: mettere tutto insieme su una pagina",
      "Una scheda di piano di trading specifica per l'oro (ore, setup, rischio, limiti, notizie, gestione) e come usarla insieme ai segnali delle sale.",
      `Hai visto cos'è XAUUSD, cosa lo muove, quando si muove, come reagisce alle notizie, quanto pesano i costi e quali errori evitare. Ora si mette tutto in una pagina: il tuo **piano per l'oro**. Un piano scritto non garantisce risultati: garantisce che, quando sei sotto stress, decida il piano e non l'impulso.

## La scheda del piano

Copia questa struttura e compilala con i tuoi numeri:

**1. Perché opero l'oro** (una riga onesta: per imparare, per diversificare, per...).

**2. Orari**
- Finestra di operatività: dalle __ alle __ (ora italiana).
- Fuori finestra: nessuna posizione a mercato che non posso seguire.
- Primi 15-30 minuti di ogni apertura: solo osservazione.

**3. Rischio**
- Rischio per trade: __ % (calcolato dallo stop, sul capitale attuale).
- Tetto di rischio aperto totale: __ %.
- Perdita massima giornaliera: __ %; settimanale: __ %.
- Dopo uno stop: pausa di __ minuti; dopo due: sessione chiusa.

**4. Volatilità e stop**
- Leggo l'ATR di H1 e D1 ogni mattina.
- Stop: oltre la struttura e non sotto 1 ATR del mio timeframe.
- Lotto = rischio ÷ (stop in dollari × 100), per difetto.

**5. Notizie**
- Calendario controllato ogni mattina.
- Fascia vietata: __ minuti prima e dopo gli eventi ad alto impatto.
- Posizioni aperte prima di un evento: __ (riduco / chiudo / lascio con stop a pareggio).

**6. Costi**
- Non entro se lo spread supera __ $ (circa il doppio del normale).
- Registro prezzo previsto ed eseguito.

**7. Gestione del trade**
- Uscite: bersagli e parziali come da regola scritta; break even solo come da regola.
- Mai spostare lo stop più lontano; mai mediare.

**8. Weekend**
- Chiudo / riduco / tengo con lotto ridotto per gestire un gap.

**9. Cosa non faccio mai**
- Operare per recuperare; aumentare il lotto dopo una vincita; entrare senza stop; operare stanco.

**10. Revisione**
- Diario compilato ogni giorno; revisione settimanale con una sola cosa da migliorare; mensile con aspettativa per setup.

## Come usarlo con i segnali delle sale

Le sale sull'oro offrono segnali con approcci diversi (uno basato su struttura e liquidità, l'altro su livelli di prezzo). Il piano ti serve in due modi:

1. **Filtro:** un segnale entra nella tua operatività solo se rispetta il piano (ora, rischio, spread, notizie, ritardo).
2. **Coerenza:** scegli la sala di riferimento (o entrambe, con regole chiare per i conflitti) e seguila per un periodo di prova, con la stessa gestione, prima di giudicare.

Il segnale è un'idea; il piano è ciò che trasforma l'idea in un'operazione sostenibile per te.

## Come provare il piano

1. **Una settimana in demo,** applicandolo senza eccezioni.
2. **Poi con rischio minimo** (0,25-0,5%) per almeno un mese.
3. **Revisione:** quante volte hai rispettato il piano? Qual è l'aspettativa in R, costi inclusi? Qual è stato il drawdown?
4. **Solo dopo,** se numeri e comportamento sono buoni, valuta di aumentare il rischio gradualmente.

## Il piano cambia, ma con metodo

Si modifica il piano a freddo, con dati (decine di operazioni, un diario che mostra un problema ricorrente), non nel mezzo di una serie negativa e non dopo un singolo trade. Segna la data e il motivo di ogni modifica.

## In sintesi

- Un piano scritto decide al posto dell'impulso quando sei sotto stress.
- La scheda copre orari, rischio, volatilità, notizie, costi, gestione, weekend, divieti e revisione.
- Con i segnali delle sale il piano è un filtro e una garanzia di coerenza.
- Si prova in demo, poi a rischio minimo, e si cambia solo con dati.

## Esercizio pratico

1. Compila la scheda in ogni sua parte con i tuoi numeri e stampala.
2. Per una settimana in demo applicala senza eccezioni, segnando ogni violazione.
3. Fissa la data della tua prima revisione mensile.

?? A cosa serve un piano scritto? || A impressionare gli altri | A far decidere il piano, e non l'impulso, quando sei sotto stress | A non fare il diario || 2 || È la difesa contro le decisioni emotive.
?? Come si usa il piano con un segnale delle sale? || Si ignora | Come filtro: il segnale entra solo se rispetta ora, rischio, spread, notizie e ritardo | Si raddoppia il lotto || 2 || Il segnale è un'idea, il piano la rende un'operazione sostenibile.
?? Quando si modifica il piano? || Dopo ogni trade | A freddo, con dati su molte operazioni | Durante una serie negativa || 2 || Cambiare nel mezzo dello stress è reazione, non metodo.
?? Qual è l'ordine giusto di prova? || Conto reale subito | Demo, poi rischio minimo per almeno un mese, poi aumento graduale se i numeri lo giustificano | Solo demo per sempre || 2 || Si aumenta il rischio solo con numeri e comportamento solidi.`
    ),
  ],
};
