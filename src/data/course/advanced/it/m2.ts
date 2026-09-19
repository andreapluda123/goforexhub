import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Modulo 2 — Concetti SMC e ICT",
  summary: "Liquidità, order block, fair value gap, premium e discount, breaker: le definizioni operative, come si individuano in modo ripetibile, come si usano e, soprattutto, dove falliscono.",
  lessons: [
    lesson(
      "liquidita-e-stop-hunt",
      "Liquidità: buy-side, sell-side, equal highs/lows e sweep",
      "Perché il prezzo tende a raggiungere i livelli dove si accumulano gli stop, come riconoscere le aree di liquidità, la differenza tra sweep e rottura e come misurare (senza credere) se il fenomeno funziona.",
      `Se c'è un concetto che ha reso popolare l'approccio SMC/ICT è la **liquidità**. L'idea, semplificata, è che il prezzo non si muova a caso ma tenda a raggiungere i punti in cui si concentrano molti ordini, perché per eseguire posizioni grandi servono controparti. È un'ipotesi affascinante e in parte plausibile. Qui la studiamo con rigore: cosa dice, come si traduce in regole verificabili e, altrettanto importante, **come evitare di raccontarti storie**.

## Cos'è la liquidità (e perché interessa ai grandi operatori)

Per comprare o vendere una grande quantità di valuta serve qualcuno dall'altra parte. Se un fondo vuole comprare 500 milioni, non può farlo tutto in un istante senza muovere il prezzo contro di sé: deve trovare **controparti** disposte a vendere. Dove si trovano molti ordini di vendita "in attesa"? In punti prevedibili:

- **Stop loss dei compratori**, che sono ordini di *vendita* piazzati sotto i minimi recenti.
- **Stop loss dei venditori in corto**, che sono ordini di *acquisto* piazzati sopra i massimi recenti.
- **Ordini di breakout** dei trader che comprano sopra i massimi e vendono sotto i minimi.

Questi ordini sono "carburante": quando il prezzo li raggiunge, scattano a mercato e generano volume. Da qui l'ipotesi: **il prezzo è attratto dalle aree con molti ordini in attesa**. Nel linguaggio SMC queste aree si chiamano *liquidity pools*.

:::warning Un'ipotesi, non una legge
Questa spiegazione è coerente con ciò che spesso si osserva (il prezzo "va a prendere" massimi e minimi evidenti) ma **non è dimostrata come meccanismo**. Esistono spiegazioni alternative: molti trader guardano gli stessi livelli, quindi il prezzo vi reagisce; la volatilità si concentra nei punti di decisione; a posteriori qualsiasi movimento può essere raccontato come "presa di liquidità". Tieni questa cautela per tutta la lezione: **verifica sempre con i dati**.
:::

## Buy-side e sell-side

- **Buy-side liquidity (BSL):** sopra i massimi. Contiene gli stop dei venditori e gli ordini di ingresso dei compratori in breakout.
- **Sell-side liquidity (SSL):** sotto i minimi. Contiene gli stop dei compratori e gli ordini di ingresso dei venditori in breakdown.

Attenzione al nome: "buy-side" indica che sopra i massimi c'è liquidità che *compra* quando il prezzo la raggiunge (i venditori in stop comprano per uscire), non che tu debba comprare.

## Dove si accumula: gli indizi oggettivi

Non tutti i massimi e minimi sono uguali. Le aree più "cariche" sono quelle più **evidenti**, perché più trader ci piazzano gli ordini:

| Tipo di livello | Descrizione | Nota |
|---|---|---|
| **Equal highs / equal lows** | Due o più massimi (o minimi) quasi allo stesso livello | Molti stop e breakout appena oltre: liquidità concentrata |
| **Massimo/minimo del giorno precedente (PDH/PDL)** | Riferimenti condivisi da tutti | Molto usati come target e come aree di sweep |
| **Massimo/minimo della settimana/mese** | Scala più ampia | Ordini più grandi |
| **Massimi/minimi di sessione** | Range asiatico, apertura di Londra | Base dei modelli intraday |
| **Trendline molto toccate** | Chi opera i tocchi mette stop appena oltre | Liquidità "dinamica" |
| **Livelli tondi (1,1000, 1,0500)** | Numeri psicologici | Ordini pendenti e barriere di opzioni |

**Equal highs/lows in pratica:** definisci una tolleranza numerica, per esempio "due swing high a distanza inferiore a 0,1 × ATR(14)". Senza tolleranza scritta, il concetto diventa soggettivo: ogni coppia di massimi "sembra" uguale se lo vuoi.

## Lo sweep: definizione operativa

Uno **sweep** (o *stop hunt*, *liquidity grab*) avviene quando il prezzo **supera un livello di liquidità con l'ombra e poi rientra**, chiudendo dal lato opposto. Rispetto a una vera rottura, la candela (o le prime candele successive) **chiude di nuovo dentro** l'area.

Regola scritta esempio:

~~~
Sweep di un massimo L (rialzo apparente):
  1) massimo della candela > L (supera il livello)
  2) chiusura della stessa candela (o della successiva) < L (rientra)
  3) l'ombra oltre il livello >= 0,2 x ATR(14)  (esclude i tocchi banali)
~~~

Uno **sweep da solo non è un segnale di ingresso**. Diventa interessante quando è seguito da uno **spostamento di struttura nella direzione opposta** (MSS con displacement): la sequenza *sweep → MSS → ritorno in un'area* è la base del modello operativo che vedrai nel modulo 3.

## Sweep o rottura vera? Come distinguerli

Il prezzo supera un livello: sweep (rientra) o breakout (prosegue)? Non puoi saperlo in anticipo. Puoi però ridurre l'incertezza con indizi oggettivi:

- **La chiusura:** una chiusura netta oltre il livello con corpo pieno è più probabilmente una rottura; una chiusura che rientra è uno sweep.
- **Il displacement:** rottura con candele di forza e continuazione = breakout.
- **Il contesto di trend:** uno sweep contro il trend maggiore ha più probabilità di essere un semplice ritracciamento.
- **Il tempo:** i rientri rapidi (entro 1-3 candele) sono più tipici degli sweep.

:::example Sweep del massimo asiatico
Il range asiatico di EUR/USD ha massimo 1,0985 e minimo 1,0955. All'apertura di Londra, il prezzo sale a 1,0994 (9 pip oltre il massimo, ombra di 0,25 × ATR), poi chiude la candela H1 a 1,0975: **sweep del massimo asiatico**. Nella candela successiva il prezzo scende a 1,0960 con candela di corpo pieno e chiude sotto l'ultimo minimo interno (1,0970): **MSS ribassista con displacement**. Idea operativa: vendere al ritorno verso l'area del ribasso, con stop sopra 1,0996 (massimo dello sweep) e target sul minimo asiatico e oltre.
:::

## La liquidità come target ("draw on liquidity")

Un uso molto pratico: **usare le aree di liquidità come obiettivi**. Se compri dopo uno sweep del minimo, il target naturale è la liquidità *opposta* (il massimo precedente, il PDH, gli equal highs). Il motivo non è "magico": sono punti dove tende a concentrarsi attività e dove ha senso incassare. Verifica, come sempre, quanto spesso il prezzo li raggiunge.

## Come misurare se il concetto funziona

La parte che quasi nessun corso ti mostra. Ecco un esperimento semplice, ripetibile in un paio d'ore su un grafico M15 o H1:

1. Su 60 giorni di dati, marca per ogni giornata il **massimo e minimo asiatici** e il PDH/PDL.
2. Per ogni giornata annota: il prezzo ha sweeppato il livello durante Londra/New York? (sì/no)
3. In caso di sweep: dopo lo sweep, il prezzo ha raggiunto il livello *opposto* prima di tornare a superare lo sweep? (sì/no)
4. Calcola le percentuali e confrontale con un **caso di controllo**: prendi livelli casuali (per esempio un numero tondo qualunque) e ripeti lo stesso test.

Se il prezzo "reagisce" ai tuoi livelli di liquidità allo stesso modo che a livelli casuali, il concetto non aggiunge nulla. Se reagisce in modo diverso in modo consistente, hai trovato qualcosa di utile. Nella lezione sulle evidenze torneremo sul perché questo test è essenziale.

## Cosa non è liquidità

- **Ogni massimo o minimo del grafico.** Solo quelli evidenti e significativi.
- **Una garanzia di inversione.** Dopo una presa di liquidità il prezzo può proseguire.
- **Una previsione.** È un'area in cui ci si aspetta attività, non una direzione certa.

:::key Il modo giusto di pensarla
La liquidità non ti dice dove il prezzo andrà: ti dice **dove è probabile che ci sia una reazione** e quindi dove ha senso guardare con attenzione. La reazione va confermata dalla struttura (MSS) e gestita con stop e target.
:::

@@chart FX:EURUSD | 15 | | EUR/USD a 15 minuti. Individua il massimo e il minimo del range asiatico di un giorno e verifica se Londra li ha sweeppati. Ripeti su 10 giorni.

## Errori comuni

- **Marcare liquidità "a occhio"** senza tolleranza scritta.
- **Considerare sweep ogni tocco oltre il livello**, anche quello che prosegue.
- **Entrare sullo sweep** senza attendere conferma della struttura.
- **Dimenticare il contesto:** uno sweep in direzione del trend maggiore ha un significato diverso da uno contro.
- **Non registrare i fallimenti:** ricordi gli sweep "perfetti" e dimentichi quelli che proseguono.

## In sintesi

- La liquidità è l'insieme di ordini in attesa sopra i massimi (BSL) e sotto i minimi (SSL): ipotesi plausibile, non legge.
- Le aree più cariche sono equal highs/lows, PDH/PDL, massimi/minimi di sessione, trendline e numeri tondi; servono tolleranze scritte.
- Lo sweep supera il livello con l'ombra e rientra; da solo non è un segnale.
- La sequenza interessante è sweep → MSS con displacement → ingresso in un'area.
- Usa la liquidità come target e verifica con un test di controllo se il concetto funziona.

## Esercizio pratico

1. Su 60 giorni di EUR/USD M15 marca massimo/minimo asiatico e PDH/PDL e conta gli sweep durante Londra/New York.
2. Per ogni sweep verifica se il prezzo ha poi raggiunto il livello opposto.
3. Ripeti con un livello casuale (numero tondo) e confronta le percentuali.

?? Cos'è la buy-side liquidity? || Ordini in attesa sopra i massimi (stop dei venditori e breakout di compratori) | Ordini sotto i minimi | Il volume di acquisto giornaliero || 1 || Sopra i massimi ci sono stop dei venditori (ordini di acquisto) e ingressi in breakout.
?? Cosa distingue uno sweep da una rottura vera? || Nello sweep il prezzo supera il livello con l'ombra e poi rientra chiudendo dal lato opposto | Lo sweep dura una settimana | Non c'è differenza || 1 || La chiusura dentro l'area dopo l'ombra oltre il livello è la caratteristica dello sweep.
?? Uno sweep da solo è: || Un segnale di ingresso certo | Un'informazione da confermare con la struttura | Un ordine del broker || 2 || Diventa interessante seguito da MSS con displacement; da solo può proseguire.
?? Come verifichi se il concetto funziona? || Confrontando le reazioni sui livelli di liquidità con quelle su livelli casuali di controllo | Leggendo un libro | Chiedendo a un influencer || 1 || Un test di controllo mostra se i tuoi livelli aggiungono informazione reale.`
    ),

    lesson(
      "order-block",
      "Order block: definizione operativa, uso, varianti e limiti",
      "Cos'è un order block, come si individua senza soggettività eccessiva, come si usa (ingresso, stop, target), quali criteri lo rendono più credibile e perché non è un rimbalzo garantito.",
      `L'**order block** (OB) è forse il concetto più citato e più frainteso dell'approccio SMC/ICT. Sui social viene disegnato ovunque, a posteriori, con risultati sempre spettacolari. Qui lo trattiamo come un'**ipotesi da definire per iscritto e da verificare**: cosa sarebbe, come si marca in modo replicabile, come lo si userebbe e quali sono i motivi per cui spesso non funziona.

## L'idea

Nella versione più diffusa, un order block è **l'ultima candela contraria prima di un movimento impulsivo che rompe la struttura**:

- **OB rialzista (bullish):** l'ultima candela ribassista prima di un forte rialzo che supera uno swing high.
- **OB ribassista (bearish):** l'ultima candela rialzista prima di un forte ribasso che rompe uno swing low.

L'ipotesi è che in quella zona i grandi operatori abbiano accumulato molti ordini (spesso in più tranche), e che quando il prezzo *ritorna* in quell'area ci sia ancora interesse residuo, con conseguente reazione. È un'ipotesi plausibile ma, ancora una volta, **non provata**: la spiegazione alternativa è che il prezzo semplicemente reagisce a un'area dove ha già invertito, come in qualsiasi analisi supporto/resistenza.

## Come marcarlo in modo replicabile

Il problema principale dell'OB è la **soggettività**: due trader marcano zone diverse sullo stesso grafico. Per ridurla, definisci una procedura fissa:

1. **Individua lo spostamento (displacement):** un movimento con candele di forza (corpo maggiore di 1,5 × ATR, o serie di candele consecutive nella stessa direzione) che **rompe una struttura** (BOS o MSS).
2. **Risali alla candela contraria** che ha originato lo spostamento (l'ultima candela di colore opposto prima dell'impulso).
3. **Definisci la zona** in modo fisso. Le opzioni più usate:
   - dal massimo al minimo della candela (con ombre);
   - dal corpo (apertura-chiusura);
   - la metà inferiore/superiore del corpo.
4. **Registra la scelta** (per esempio "corpo + ombre") e applicala **sempre allo stesso modo**.

| Definizione | Pro | Contro |
|---|---|---|
| Candela intera (con ombre) | Zona ampia, stop più sicuro | Stop più largo, R:R peggiore |
| Solo corpo | Zona più stretta, stop corto | Più facile da "sfondare" |
| 50% del corpo (mean threshold) | Livello preciso per l'ingresso | Rischio di non essere raggiunto |

## Quando un OB è "più credibile": i criteri di qualità

Non tutti gli OB sono uguali. Criteri comunemente usati (da testare, non da credere):

- **Displacement forte:** l'impulso è netto e rapido (non un lento scivolamento).
- **Rottura di struttura:** lo spostamento produce un BOS o un MSS.
- **Lascia un fair value gap:** l'impulso ha creato un'area di inefficienza (prossima lezione).
- **Preceduto da uno sweep di liquidità:** l'OB si trova subito dopo la presa di liquidità.
- **Non ancora mitigato:** il prezzo non è ancora tornato in quella zona (un OB già toccato ha meno "carburante" nell'ipotesi).
- **In una zona coerente col contesto:** un OB rialzista in *discount* di un range maggiore (vedi lezione dedicata).
- **Coerente con il trend del timeframe alto.**

Un modo oggettivo di applicare questi criteri: costruire un **punteggio** (per esempio +1 per ciascun criterio soddisfatto) e testare se gli OB con punteggio alto si comportano meglio di quelli con punteggio basso. Se non lo fanno, i criteri non hanno valore.

## Come si userebbe: la procedura

1. **Contesto HTF:** direzione (per esempio D1/H4 rialzista) e area (un OB H1 in discount).
2. **Attendi il ritorno** del prezzo nella zona dell'OB (non anticipare).
3. **Cerca una conferma sul timeframe inferiore:** per esempio un CHoCH su M5/M15 mentre il prezzo è nell'OB. Questo evita di comprare "il primo tocco" e ridurre gli ingressi in un OB che viene sfondato.
4. **Ingresso:** a mercato dopo la conferma, oppure ordine limit sul 50% dell'OB (più aggressivo, con più mancate esecuzioni).
5. **Stop:** oltre l'estremo opposto dell'OB (sotto il minimo per un OB rialzista), con un margine per spread e volatilità.
6. **Target:** il primo swing opposto o l'area di liquidità (massimo precedente, PDH) e, per la parte restante, il target maggiore.

:::example Un OB rialzista con numeri
H1 EUR/USD, trend rialzista D1. Il prezzo scende in area discount e sweeppa un minimo a 1,0930 (ombra), poi sale con tre candele di forza fino a 1,0985, rompendo lo swing high 1,0970 (**BOS**, lasciando anche un FVG). L'ultima candela ribassista prima dell'impulso ha massimo 1,0958 e minimo 1,0938 (corpo 1,0955-1,0941): **OB rialzista** 1,0938-1,0958.
Il prezzo ritraccia, entra in zona a 1,0955 e su M5 fa un **CHoCH rialzista** a 1,0951. Entrata a 1,0952, **stop 1,0932** (sotto il minimo dell'OB e dello sweep, 20 pip), target 1,0985 (33 pip, il massimo dell'impulso) e 1,1010 (58 pip). R:R al primo target 1:1,65; al secondo 1:2,9. Con 5.000 € e rischio 0,75% (37,5 €): 37,5 ÷ (20 × 10) ≈ 0,19 lotti.
:::

## Perché spesso non funziona: i limiti onesti

- **Molteplicità di definizioni:** con almeno cinque varianti (candela intera, corpo, singola/multiple, con o senza FVG...), ogni grafico offre più "OB" tra cui scegliere. La scelta a posteriori garantisce sempre un esempio vincente.
- **Bias di selezione:** ogni grafico ha decine di potenziali OB nel passato; ricordi quelli che hanno "funzionato" e dimentichi quelli attraversati.
- **Molti OB vengono attraversati** senza reazione, specialmente quelli contro il trend maggiore.
- **Il timeframe conta:** un OB H1 in un'area di rumore su M5 è irrilevante; serve coerenza di scala.
- **Costi:** con stop stretti (10-15 pip) lo spread pesa molto.
- **Il tuo ingresso non è "il loro":** anche se l'ipotesi fosse vera, nessuno sa dove i grandi operatori entrano davvero.

## Come testarlo davvero

1. Scrivi la **tua definizione** in tre righe (procedura di marcatura, criteri di qualità, regola di ingresso).
2. Applicala **meccanicamente** a 100 casi storici, senza scegliere i migliori. Puoi usare il *replay* di TradingView.
3. Registra per ognuno: ritorno nell'area? reazione? attraversamento? R ottenuto con stop e target fissi.
4. Calcola aspettativa e drawdown (costi inclusi).
5. Confronta con un **controllo**: il risultato ottenuto entrando su "aree casuali" (per esempio un livello a metà dell'ultimo ritracciamento) con la stessa gestione.

Se l'OB non batte il controllo, non aggiunge nulla oltre a ciò che ti dà già la struttura.

@@chart FX:EURUSD | 60 | | EUR/USD a 1 ora. Marca con la tua regola 20 order block rialzisti e ribassisti e verifica quanti hanno prodotto reazione e quanti sono stati attraversati.

## In sintesi

- L'OB è l'ultima candela contraria prima di un impulso che rompe la struttura: un'ipotesi, non un fatto.
- La soggettività si riduce con una procedura fissa (displacement, candela, definizione della zona).
- Criteri di qualità: displacement, rottura di struttura, FVG, sweep prima, non mitigato, contesto HTF.
- Uso: attendi il ritorno, conferma su LTF, stop oltre l'OB, target su liquidità.
- Va testato su molti casi meccanici e confrontato con un controllo.

## Esercizio pratico

1. Scrivi la tua definizione di OB (procedura di marcatura, zona, criteri).
2. Applicala a 100 casi storici con il replay e registra l'esito in R.
3. Costruisci il controllo con livelli casuali e confronta l'aspettativa.

?? Cos'è un order block rialzista nella definizione più diffusa? || L'ultima candela ribassista prima di un forte rialzo che rompe la struttura | La candela più lunga del giorno | Un massimo del giorno precedente || 1 || È l'ultima candela contraria prima dell'impulso rialzista che rompe uno swing high.
?? Perché la soggettività è il problema principale dell'OB? || Perché esistono molte definizioni e la scelta a posteriori garantisce sempre un esempio vincente | Perché è troppo semplice | Perché costa troppo || 1 || Con più varianti, si trova sempre un OB che ha funzionato: serve una procedura fissa scritta.
?? Che cosa serve prima di entrare in un OB? || Conferma sul timeframe inferiore e stop oltre la zona | Ordine con leva massima | Nessuna conferma || 1 || Una conferma evita di comprare il primo tocco di un OB che viene attraversato.
?? Come si verifica se l'OB aggiunge valore? || Confrontandolo con un controllo su aree casuali con la stessa gestione | Guardando un solo caso | Chiedendolo ai social || 1 || Solo un confronto con un controllo mostra se c'è un vantaggio reale.`
    ),

    lesson(
      "fair-value-gap",
      "Fair Value Gap (imbalance): come nasce, come si misura, come si tratta",
      "Definizione precisa del FVG a tre candele, come filtrarli per ampiezza, riempimento parziale, consequent encroachment, inverse FVG, utilizzi e limiti con esempi numerici.",
      `Il **Fair Value Gap** (FVG), detto anche *imbalance* o *inefficiency*, è probabilmente il concetto più semplice da definire in modo **completamente oggettivo**: si basa su tre candele consecutive e su una disuguaglianza tra prezzi. Per questo è ideale per essere misurato, testato e programmato (lo faremo in Python). Vediamo come nasce, come si usa e cosa dicono davvero i dati.

## La definizione a tre candele

Prendi tre candele consecutive **C1, C2, C3**. La seconda, C2, è quella "di forza" (grande corpo). Si forma un FVG quando **tra il massimo di C1 e il minimo di C3 (o viceversa) resta uno spazio non sovrapposto**:

- **FVG rialzista (bullish):** il **massimo di C1 < minimo di C3**. La zona tra i due è il gap.
- **FVG ribassista (bearish):** il **minimo di C1 > massimo di C3**.

~~~
FVG rialzista:  C1.high < C3.low     zona = [C1.high , C3.low]
FVG ribassista: C1.low  > C3.high    zona = [C3.high , C1.low]
~~~

Il gap non è un "buco" tra due chiusure (come il gap di apertura del lunedì): è uno spazio in cui, nella candela C2, il prezzo si è mosso così velocemente da non lasciare scambi "sovrapposti" tra C1 e C3 nei loro range.

## Perché interessa (l'ipotesi)

L'ipotesi è che un movimento così rapido lasci ordini non eseguiti ("inefficienza"), e che il prezzo tenda a **tornare** a riempire almeno in parte quell'area. In pratica si osserva spesso un ritorno, ma:

- Non **sempre**: molti FVG non vengono mai raggiunti.
- Non **fino in fondo**: spesso il prezzo riempie solo una parte.
- Non **con la stessa velocità**: a volte accade dopo pochi minuti, a volte dopo settimane.

Sono proprio queste percentuali (quanti si riempiono, quanto, in quanto tempo) che rendono il FVG un ottimo terreno di sperimentazione.

## Filtrare i FVG per ampiezza

Su un grafico ci sono centinaia di micro-gap, e la maggior parte è rumore. Un filtro molto usato: considera solo i FVG la cui **ampiezza è almeno una frazione dell'ATR**, per esempio 0,3-0,5 × ATR(14). Così:

- eviti gap da 1 pip privi di significato;
- la soglia si adatta alla volatilità.

:::example Filtrare per ATR
EUR/USD M15, ATR(14) = 7 pip. Trovi tre FVG rialzisti con ampiezza 1,5 pip, 3,2 pip e 6 pip. Con soglia 0,4 × ATR = 2,8 pip, restano il secondo e il terzo. Il primo è considerato rumore.
:::

## Riempimento parziale e "consequent encroachment"

Il prezzo non riempie sempre l'intero gap. Convenzioni utili (da mettere per iscritto):

- **Riempimento parziale:** il prezzo entra nel gap senza attraversarlo tutto.
- **Riempimento al 50% (*consequent encroachment*, CE):** il prezzo raggiunge il punto medio del gap. È un livello molto usato come **punto di ingresso** o come soglia di "reazione".
- **Riempimento totale:** il prezzo chiude oltre il lato opposto: il gap è **invalidato** (nella logica ICT si può trasformare in un *inverse FVG*, vedi sotto).

Puoi misurare la statistica per la tua coppia: "in quanti casi il prezzo raggiunge almeno il 50% del FVG entro 20 candele?". È un numero che varia moltissimo tra coppie, timeframe e periodi: ecco perché non fidarti di quello letto altrove.

## Inverse FVG (IFVG)

Quando un FVG viene **attraversato in chiusura** dal lato opposto, alcuni trader lo considerano "rovesciato": un FVG rialzista rotto al ribasso diventa un'area che può fare da **resistenza** nel ritorno (e viceversa). È l'equivalente in questo linguaggio del principio di *role reversal* dei supporti e resistenze. Come sempre, è un'ipotesi da testare.

## Come si usa: tre impieghi

1. **Come area di ingresso:** dopo un impulso che rompe la struttura e lascia un FVG, si attende il ritorno nel gap a favore del movimento e si entra (con conferma o con limit sul CE).
2. **Come conferma di forza:** un FVG creato dal movimento che rompe la struttura è un indizio di displacement. Un BOS senza FVG è, in questa logica, più debole.
3. **Come target:** un FVG contrario non riempito, nella direzione del tuo trade, è un punto in cui il prezzo potrebbe essere attratto.

:::example Un FVG rialzista operato
H1 EUR/USD. C1: massimo 1,0960; C2: forte candela rialzista da 1,0958 a 1,0995 (corpo 37 pip, ATR = 12 → 3 × ATR); C3: minimo 1,0972. **FVG rialzista = 1,0960-1,0972 (12 pip)**, CE = 1,0966. Il prezzo sale a 1,1010 (BOS) e ritraccia. Entra nel gap a 1,0972, tocca il CE 1,0966 e su M5 mostra un CHoCH rialzista. Ingresso 1,0968, stop 1,0950 (sotto il minimo di C1 con margine, 18 pip), target 1,1010 (42 pip): R:R 1:2,3.
Con lo stesso stop, però, se il prezzo avesse chiuso sotto 1,0950 il FVG sarebbe risultato invalidato: lo stop ti protegge esattamente da questo scenario.
:::

## Cosa dicono i dati (e cosa no)

Nelle analisi che puoi fare tu su dati storici emergono tipicamente questi aspetti:

- Una **quota consistente ma non totale** dei FVG viene riempita almeno in parte, spesso entro poche decine di candele.
- Quella quota **dipende dal filtro di ampiezza**, dal timeframe e dal regime (nei trend forti, meno FVG si riempiono contro-trend).
- Un FVG che si riempie **non implica** che il prezzo poi riprenda la direzione dell'impulso: sono due eventi distinti.
- Molti FVG si riempiono semplicemente perché il prezzo **oscilla** e passa per lì, come farebbe per qualunque livello a caso.

Ecco perché conviene sempre confrontare con un **controllo**: quanto spesso il prezzo raggiunge un livello scelto a caso (a pari distanza) nello stesso intervallo? Se la percentuale di riempimento del FVG è simile, il gap non ha nulla di speciale.

## Errori comuni

- **Considerare FVG tutti i gap** senza filtro di ampiezza.
- **Aspettarsi un rimbalzo garantito** al primo tocco.
- **Ignorare il contesto:** un FVG contro il trend del timeframe alto ha meno peso.
- **Confondere il FVG con il gap di apertura.**
- **Non registrare i casi in cui il gap non viene mai raggiunto** (il prezzo scappa e non torna).

@@chart FX:EURUSD | 15 | | EUR/USD a 15 minuti. Con la regola C1.high < C3.low marca tutti i FVG rialzisti di un giorno (con soglia di ampiezza) e conta quanti sono stati riempiti almeno al 50% entro 20 candele.

## In sintesi

- FVG rialzista: massimo di C1 < minimo di C3; ribassista: minimo di C1 > massimo di C3.
- Filtra per ampiezza (per esempio ≥ 0,3-0,5 × ATR) per eliminare il rumore.
- Il CE (50% del gap) è un livello utile; il riempimento totale invalida il gap.
- Usalo come area di ingresso, conferma di displacement o target.
- Misura quanti FVG si riempiono e confrontali con un controllo: senza test non c'è evidenza.

## Esercizio pratico

1. Marca tutti i FVG dell'ultima settimana su M15 con soglia 0,4 × ATR.
2. Calcola in quanti casi il prezzo raggiunge almeno il 50% entro 20 candele, e in quanto tempo mediano.
3. Ripeti su tre coppie e confronta con un livello di controllo a pari distanza.

?? Quando si forma un FVG rialzista? || Quando il massimo di C1 è inferiore al minimo di C3 | Quando C2 è piccola | Quando c'è un gap di apertura || 1 || Resta uno spazio non sovrapposto tra il range di C1 e quello di C3.
?? Cos'è il consequent encroachment? || Il punto medio (50%) del FVG | Un tipo di ordine | La chiusura settimanale || 1 || È il livello a metà del gap, usato per ingresso o come soglia di reazione.
?? Perché filtrare i FVG per ATR? || Per eliminare i micro-gap che sono rumore | Per avere più segnali | Non serve || 1 || Molti gap sono minuscoli e non significativi: la soglia si adatta alla volatilità.
?? Un FVG che si riempie implica la ripresa del trend? || Sì, sempre | No: sono due eventi distinti | Solo su H1 || 2 || Il riempimento non dice cosa accade dopo: va misurato a parte.`
    ),

    lesson(
      "premium-discount-ote",
      "Premium, discount ed equilibrium: il range di riferimento e l'OTE",
      "Come si costruisce il dealing range, come dividerlo (50%, Fibonacci), cosa significano premium e discount, cos'è l'OTE e che cosa possiamo dire, onestamente, sui livelli.",
      `Dopo struttura, liquidità, order block e FVG, il quinto elemento del "vocabolario" è la **posizione del prezzo dentro un range**: è caro o economico rispetto all'ultimo grande movimento? Il concetto è molto vecchio (i Fibonacci si usano dagli anni Novanta) ma la terminologia SMC/ICT di *premium* e *discount* lo rende un filtro semplice e potente. Vediamo come costruirlo e, soprattutto, cosa dire onestamente sull'evidenza.

## Il dealing range: da dove si parte

Il **dealing range** è l'intervallo di prezzo tra due estremi significativi: per esempio l'ultimo swing low e l'ultimo swing high che hanno definito il movimento principale. La scelta degli estremi conta molto, quindi va **scritta**:

- **Rialzo:** dal minimo protetto (che ha originato l'ultimo massimo) al massimo.
- **Ribasso:** dal massimo protetto al minimo.
- **Range laterale:** dal minimo al massimo del range.

Con estremi diversi, il "50%" cambia. Regola: decidi in anticipo, per timeframe, come selezionare gli estremi (per esempio "l'ultimo swing con *n* = 7 e ampiezza ≥ 2 × ATR").

## Equilibrium, premium e discount

Dividi il range a metà:

- **Equilibrium (EQ):** il livello 50%.
- **Premium:** la metà **superiore** (sopra il 50%): il prezzo è "caro" rispetto al range.
- **Discount:** la metà **inferiore** (sotto il 50%): il prezzo è "economico".

La regola operativa che ne discende, semplice e molto diffusa:

- **Acquisti** preferibilmente in **discount**.
- **Vendite** preferibilmente in **premium**.

È una versione del vecchio principio "compra basso, vendi alto", con un livello oggettivo (il 50%) come spartiacque. Il suo valore pratico sta più nell'**evitare** gli ingressi peggiori (comprare in cima al range, vendere in fondo) che nell'individuare ingressi perfetti.

:::example Costruire un dealing range
EUR/USD H4, trend rialzista. Ultimo swing low protetto 1,0800, ultimo swing high 1,1000. Range = 200 pip, EQ = 1,0900. Il prezzo ritraccia a 1,0870: siamo in **discount** (sotto 1,0900), a 35% dall'alto (1,1000 − 1,0870 = 130 pip, cioè 65% di ritracciamento). Per un acquisto è una posizione coerente. Se invece il prezzo fosse a 1,0960 (premium, ritracciamento del 20%), un acquisto sarebbe "in cima" al range: ingresso da evitare secondo il filtro.
:::

## Optimal Trade Entry (OTE)

L'**OTE** è la zona di ritracciamento compresa tra il **62% e il 79%** del movimento (con il **70,5%** spesso indicato come livello centrale). Sono livelli di Fibonacci (0,618 e 0,79 circa; 0,705 è la media). La logica pratica: un ritracciamento profondo permette uno **stop molto corto** rispetto a un target lungo, quindi un ottimo rapporto rischio/rendimento.

Come si costruisce (rialzo):

1. Traccia il Fibonacci dal minimo protetto al massimo.
2. La zona OTE è tra 0,618 e 0,79 di ritracciamento (cioè in discount profondo).
3. Cerca un ingresso in quella zona con conferma su LTF.

| Livello | Significato |
|---|---|
| 0,5 | Equilibrium (spartiacque premium/discount) |
| 0,618 | Ritracciamento aureo, inizio OTE |
| 0,705 | Centro dell'OTE |
| 0,79 | Fine OTE |

## Che cosa sappiamo davvero sui livelli

Va detto chiaramente:

- **Non esiste evidenza solida** che i livelli 0,618, 0,705 e 0,79 abbiano un potere predittivo *superiore* a livelli vicini (per esempio 0,6 o 0,75) o casuali. Le ricerche sui ritracciamenti di Fibonacci hanno risultati contrastanti.
- Il pregio pratico dell'OTE è di fornire un **criterio di ingresso chiaro, ripetibile e con stop corto**, non di essere "magico".
- Ritracciamenti molto profondi (oltre il 79-100%) significano che la struttura sta per essere invalidata: se il prezzo va oltre il minimo protetto, l'idea è sbagliata, e lo stop lo dice.
- Il rovescio: aspettare l'OTE significa **saltare** molti movimenti che non ritracciano così tanto (il prezzo riparte prima). È un compromesso (meno ingressi, ma migliori?): va misurato.

## Misurare: il test che devi fare tu

Esperimento suggerito su almeno 100 ritracciamenti (dopo BOS) di una coppia:

1. Per ciascun impulso rialzista, registra la **profondità massima** del ritracciamento (in % dell'impulso) prima che il prezzo faccia un nuovo massimo.
2. Ricava la distribuzione: che percentuale dei ritracciamenti si ferma sotto il 38%? tra il 38 e il 50? tra il 50 e il 62? nell'OTE (62-79)? oltre il 79?
3. Calcola, per una regola di ingresso ai vari livelli (con stop sotto il minimo protetto e target al massimo), **quale offre la migliore aspettativa**.

Spesso emerge un risultato controintuitivo: gli ingressi molto profondi hanno R:R migliore ma **meno esecuzioni** (il prezzo non arriva), quelli meno profondi hanno più esecuzioni ma R:R inferiore. Trovare il compromesso ottimale sul tuo strumento è ciò che fa la differenza, e non è una regola universale.

## Premium/discount come filtro multi-timeframe

Puoi calcolare il dealing range su **timeframe diversi**: per esempio range settimanale, giornaliero, H4. Un ingresso in *discount* sia sull'H4 sia sul D1 ha (nell'ipotesi) più coerenza di uno in discount sull'H4 ma in premium sul D1. In pratica: il timeframe alto definisce il **bias**, quello medio l'area.

:::warning Non usarlo come regola assoluta
Nei trend forti il prezzo può restare a lungo in "premium" (rialzo che non ritraccia mai) e in "discount" (ribasso che non rimbalza). Un filtro rigido "compra solo in discount" ti farebbe perdere le migliori partenze dei trend. Usalo come **penalizzazione** dell'ingresso (per esempio, richiedi più conferme in premium), non come divieto assoluto, e verifica sui dati.
:::

@@chart FX:EURUSD | 240 | | EUR/USD a 4 ore. Con lo strumento "ritracciamento di Fibonacci" (a sinistra) traccia dallo swing low all'ultimo swing high e verifica dove si sono fermati gli ultimi 10 ritracciamenti.

## In sintesi

- Il dealing range va dal minimo protetto al massimo (o viceversa), scelto con una regola scritta.
- Premium sopra il 50%, discount sotto: acquisti in discount, vendite in premium, come filtro.
- L'OTE è la zona 62-79% (centro 70,5%): ingressi con stop corto e buon R:R, ma meno frequenti.
- Non c'è evidenza che quei livelli siano magici: misura la distribuzione dei ritracciamenti sui tuoi dati.
- Usalo come filtro/penalità, non come divieto assoluto.

## Esercizio pratico

1. Su 100 ritracciamenti storici misura la profondità in % e ricava la distribuzione.
2. Calcola l'aspettativa (stop sotto il minimo protetto, target al massimo) per ingressi a 38%, 50%, 62%, 70,5% e 79%.
3. Confronta premium/discount dell'H4 con quello del D1: c'è differenza di risultati?

?? Cos'è l'equilibrium? || Il 50% del dealing range | Il massimo del giorno | Il livello 100% || 1 || È il punto medio del range, spartiacque tra premium e discount.
?? Dove si cercano acquisti secondo il filtro premium/discount? || In discount | In premium | Ovunque || 1 || Il filtro privilegia acquisti sotto il 50% del range, cioè in area "economica".
?? Cos'è l'OTE? || La zona di ritracciamento tra il 62% e il 79% del movimento | Il livello 100% | Il massimo del range || 1 || È un'area profonda di ritracciamento, usata per ingressi con stop corto.
?? Cosa si può dire sui livelli OTE? || Non ci sono prove solide che siano più predittivi di livelli vicini | Sono infallibili | Sono vietati || 1 || Il loro pregio è dare un criterio chiaro e ripetibile, non un potere magico.`
    ),

    lesson(
      "breaker-e-mitigation-block",
      "Breaker block e mitigation block: varianti dell'order block",
      "Cosa sono, come nascono, come si definiscono in modo verificabile e perché conviene non moltiplicare i concetti finché i dati non lo giustificano.",
      `Quando hai capito gli order block, il passo successivo dei corsi online è quasi sempre una lista di varianti: *breaker*, *mitigation block*, *rejection block*, *propulsion block*, *vacuum block*... Sono tanti nomi per idee che si sovrappongono. Questa lezione ti presenta le due più comuni e, soprattutto, ti dà un **metodo per decidere se meritano un posto nel tuo piano**.

## Il breaker block

Un **breaker block** è un order block che **fallisce**: il prezzo lo attraversa con decisione (chiudendo oltre l'estremo opposto) e, una volta rotto, la zona cambia ruolo. Se il prezzo torna a testarla **dall'altro lato**, si comporta al contrario: un OB rialzista rotto diventa un'area di **resistenza** (breaker ribassista); un OB ribassista rotto diventa **supporto** (breaker rialzista).

È l'equivalente, in questo linguaggio, del classico principio di **role reversal**: il supporto rotto che diventa resistenza. Nulla di nuovo concettualmente, ma con una regola di marcatura più precisa.

### La sequenza tipica di un breaker

1. Un trend rialzista forma un OB rialzista (l'ultima candela ribassista prima di un impulso).
2. Il prezzo fa un nuovo massimo, poi cala e **sweeppa** un minimo (presa di liquidità).
3. Il prezzo **rompe l'OB** in chiusura e forma un **MSS ribassista**.
4. Il prezzo risale e **ritesta la zona dell'OB rotto dal basso**: quello è il breaker, candidato a fare da resistenza.
5. Ingresso short con conferma su LTF, stop sopra il breaker.

:::example Breaker ribassista con numeri
H1 EUR/USD. OB rialzista a 1,0940-1,0955 originato da un impulso a 1,1000. Il prezzo sale a 1,1015, poi crolla, sweeppa il minimo interno 1,0930, **chiude sotto l'OB a 1,0925** e forma un MSS ribassista. Ritraccia verso l'alto fino a 1,0948 (dentro l'ex OB, ora breaker), dove su M5 compare un CHoCH ribassista. Vendita a 1,0945, **stop 1,0962** (sopra l'OB, 17 pip), target il minimo precedente 1,0900 (45 pip) e la liquidità sotto 1,0870: R:R 1:2,6.
:::

## Il mitigation block

Il **mitigation block** ha una definizione più sottile e meno standardizzata: nasce da un movimento che **non riesce a creare un nuovo estremo** (per esempio, dopo un ribasso il prezzo sale ma non supera il massimo precedente, fa un lower high) e poi rompe la struttura. L'ultima candela del tentativo fallito è il mitigation block: la zona dove si concentrano posizioni in perdita che il prezzo potrebbe tornare a "mitigare" (chiudere in pareggio).

La distinzione dal breaker è **spesso soggettiva**: entrambi sono zone di ritorno dopo un cambio di struttura. Molti trader non li distinguono nella pratica.

## Un metodo per decidere se un concetto merita un posto nel tuo piano

Invece di aggiungere ogni concetto che incontri, usa una regola di **parsimonia**:

1. **Definiscilo per iscritto** in modo che due persone lo marchino uguale.
2. **Testalo su almeno 100 casi** (replay o codice).
3. **Confrontalo con la versione più semplice** che già usi (per esempio l'OB o il livello di supporto/resistenza): il nuovo concetto dà un'aspettativa migliore, dopo i costi?
4. **Tienilo solo se** il miglioramento è consistente su periodi e coppie diversi.

In pratica, per molti trader la risposta è che **struttura + liquidità + OB + FVG** bastano per costruire un sistema completo, e le varianti aggiungono complessità senza vantaggi misurabili.

:::warning L'illusione della complessità
Un sistema con dieci concetti ha decine di combinazioni; con quelle si trova sempre un esempio in cui "tutto ha funzionato". Più elementi aggiungi, più gradi di libertà hai per adattare il modello al passato (overfitting). La complessità non è competenza: la competenza è saper misurare cosa funziona.
:::

## Come integrare (eventualmente) breaker e mitigation nel tuo piano

Se decidi di testarli:

- Definisci il **breaker** come "OB (con criteri di qualità) rotto in chiusura + MSS + sweep precedente" e la zona di ingresso come "il corpo dell'OB rotto".
- Misura quante volte il prezzo **torna** nella zona e quante volte reagisce.
- Confronta con la regola più semplice "ritest del livello rotto" (role reversal) senza tutta la terminologia.

Se il breaker non batte il semplice ritest, hai una risposta chiara e puoi eliminarlo.

@@chart FX:GBPUSD | 60 | | GBP/USD a 1 ora. Cerca 10 casi in cui un supporto o un OB viene rotto e poi ritestato dall'altro lato: quante volte ha respinto il prezzo?

## Errori comuni

- Distinguere breaker e mitigation nel nome ma non nelle regole.
- Applicarli **senza sweep e MSS**: senza un cambio di struttura, non c'è "breaker".
- Ignorare il **timeframe alto**: un breaker su M5 contro un forte trend H4 è fragile.
- Moltiplicare i concetti nella speranza di trovare quello "giusto".

## In sintesi

- Il breaker è un OB fallito che, ritestato dall'altro lato, può fare da supporto/resistenza: è il role reversal con una regola di marcatura.
- Il mitigation block nasce da un tentativo fallito di nuovo estremo; la distinzione dal breaker è spesso soggettiva.
- Usa la parsimonia: aggiungi un concetto solo se, testato su 100+ casi, batte la versione più semplice.
- Struttura, liquidità, OB e FVG bastano per un sistema completo.
- La complessità aumenta il rischio di overfitting.

## Esercizio pratico

1. Definisci per iscritto breaker e mitigation block.
2. Trova 30 casi storici e registra quante volte il prezzo torna nella zona e reagisce.
3. Confrontali con il semplice ritest del livello rotto: ci sono differenze di aspettativa?

?? Cos'è un breaker block? || Un order block fallito, rotto in chiusura, che può fare da supporto o resistenza al ritorno | Una candela di conferma | Un indicatore || 1 || È un OB attraversato che cambia ruolo (role reversal) con una regola di marcatura.
?? Cosa serve per considerare valido un breaker? || Uno sweep, un MSS e la rottura dell'OB in chiusura | Nulla | Solo il colore della candela || 1 || Senza cambio di struttura, la zona rotta non ha lo stesso significato.
?? Perché conviene non moltiplicare i concetti? || Perché più elementi aumentano il rischio di overfitting | Perché è vietato | Perché costa || 1 || Con troppi gradi di libertà trovi sempre un esempio vincente nel passato.
?? Quando tenere un concetto nel piano? || Se, testato su molti casi, batte la versione più semplice in modo consistente | Se piace | Se lo usa un influencer || 1 || Il criterio è misurabile: aspettativa migliore, dopo i costi, su periodi e coppie diversi.`
    ),
  ],
};
