import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Modulo 2 — Leggere il mercato",
  summary: "Grafici a candele, trend, supporti e resistenze, pattern, indicatori, analisi fondamentale, correlazioni e sessioni. Gli strumenti per capire cosa sta facendo il prezzo e perché.",
  lessons: [
    lesson(
      "leggere-i-grafici-e-le-candele",
      "Leggere i grafici: candele, timeframe e come tenerli puliti",
      "Come si costruisce una candela giapponese, cosa ti dice davvero, come scegliere il timeframe e come impostare un grafico leggibile.",
      `Il grafico è il tuo strumento di lavoro quotidiano. Se non sai leggerlo, ogni concetto successivo (trend, supporti, pattern, indicatori) diventa un disegno senza senso. In questa lezione impari l'alfabeto: come è fatta una candela, cosa racconta, come cambiare prospettiva con i timeframe e come impostare un grafico **pulito**, che è la prima differenza tra un trader ordinato e uno confuso.

## Tre modi di mostrare il prezzo

- **Grafico a linea:** collega le chiusure. Pulito, ma perde molte informazioni.
- **Grafico a barre (OHLC):** per ogni periodo mostra apertura, massimo, minimo e chiusura.
- **Grafico a candele giapponesi:** stesse informazioni delle barre, ma più leggibili a colpo d'occhio. È lo standard di quasi tutti i trader, e quello che useremo.

## Anatomia di una candela

Ogni candela riassume ciò che è successo al prezzo in un intervallo di tempo (un minuto, un'ora, un giorno...). Ha quattro dati, chiamati **OHLC**:

- **Open:** il prezzo di apertura
- **High:** il massimo raggiunto
- **Low:** il minimo raggiunto
- **Close:** il prezzo di chiusura

Il **corpo** è la parte larga: va dall'apertura alla chiusura. Le **ombre** (o steli) sono le linee sottili che arrivano ai massimi e ai minimi. Il colore indica la direzione:

| Tipo | Corpo | Significato |
|---|---|---|
| Candela rialzista | Chiude sopra l'apertura (di solito verde o bianca) | Nel periodo hanno prevalso i compratori |
| Candela ribassista | Chiude sotto l'apertura (di solito rossa o nera) | Nel periodo hanno prevalso i venditori |

## Cosa ti dice davvero una candela

Le candele non sono "figurine" da collezionare: sono la storia di una battaglia tra compratori e venditori. Impara a leggerla:

- **Corpo lungo:** una parte ha dominato con decisione. Una candela rialzista a corpo lungo e senza ombre dice "i compratori hanno controllato tutto il periodo".
- **Corpo corto:** indecisione, equilibrio.
- **Ombra lunga superiore:** il prezzo è salito ma è stato respinto: i venditori sono intervenuti. Può indicare rifiuto di prezzi alti.
- **Ombra lunga inferiore:** il prezzo è sceso ma è stato respinto: i compratori sono intervenuti.
- **Ombre lunghe da entrambe le parti:** grande volatilità e indecisione.

:::example Leggiamo una candela
Una candela oraria di EUR/USD apre a 1,1000, scende fino a 1,0960, poi risale e chiude a 1,1030, con massimo a 1,1035. Corpo rialzista di 30 pip, ombra inferiore lunga (40 pip) e ombra superiore minima. Il racconto: i venditori hanno provato a spingere giù, sono stati assorbiti, e i compratori hanno preso il controllo chiudendo quasi sul massimo. Una candela così, in un'area di supporto, è più interessante di una a corpo minuscolo.
:::

## Il timeframe: la tua lente di ingrandimento

Il **timeframe** è la durata di ogni candela. Ogni timeframe racconta una scala diversa della stessa storia:

| Timeframe | Uso tipico |
|---|---|
| M1, M5, M15 | Operatività molto rapida (scalping). Tanto rumore, molti costi |
| M30, H1, H4 | Intraday e swing brevi. Buon equilibrio per iniziare |
| D1 (giornaliero) | Contesto, trend principale, livelli chiave |
| W1, MN | Visione di lungo periodo |

Un errore tipico è restare incollati a un timeframe basso. Sul minuto ogni oscillazione sembra un evento, ma spesso è **rumore**: movimenti casuali di poco conto. Un trend chiaro sul giornaliero può sembrare un caos sul minuto, e viceversa. Per questo si usa l'approccio *top-down*: prima il timeframe alto per capire il contesto, poi quello basso per scegliere l'ingresso.

:::key Regola pratica
Scegli **due o tre timeframe** che ti servono e usali sempre: per esempio D1 per il contesto, H1 per l'area, M15 per l'ingresso. Cambiare timeframe alla ricerca del segnale che ti piace è un modo per farti dire dal grafico quello che vuoi sentire.
:::

## Il volume nel forex

Nelle azioni il volume è il numero di titoli scambiati. Nel forex, essendo un mercato decentralizzato, non esiste un volume ufficiale. Le piattaforme mostrano il **tick volume**: il numero di variazioni di prezzo nel periodo. È un'approssimazione, utile per capire quando c'è attività, non per valutazioni precise.

## Come impostare un grafico pulito

Un grafico pieno di indicatori, linee, frecce e colori è illeggibile. Segui questi principi:

1. **Sfondo neutro e colori sobri** (verde/rosso o azzurro/rosso), senza griglie invadenti.
2. **Pochi elementi:** candele, qualche livello, al massimo due o tre indicatori.
3. **Cronologia sufficiente:** guarda abbastanza indietro per vedere i livelli importanti.
4. **Un template salvato:** una volta impostato, riutilizzalo su ogni coppia per essere coerente.
5. **Niente notifiche e finestre inutili** mentre ti concentri sull'analisi.

## Prova tu, su un grafico reale

Qui sotto c'è un grafico vero e interattivo di EUR/USD a 1 ora. Scorri indietro trascinando, ingrandisci con la rotella e leggi le candele una per una: dov'è un corpo lungo? Dove vedi ombre di rifiuto? Puoi cambiare timeframe dal menu in alto e cambiare coppia cliccando sul simbolo.

@@chart FX:EURUSD | 60 | | EUR/USD a 1 ora, dati reali. Cerca una candela con corpo lungo e una con ombra lunga, e prova a raccontare cosa è successo.

## Errori comuni

- Farsi ipnotizzare dal movimento dell'ultima candela dei timeframe bassi.
- Confondere il colore con la garanzia della direzione futura: una candela rialzista non prevede la successiva.
- Analizzare un grafico "a posteriori" pensando "era ovvio". A destra del grafico c'è sempre il futuro, che non vedi.
- Riempire il grafico di indicatori per sentirsi più sicuri.

## In sintesi

- Una candela riassume apertura, massimo, minimo e chiusura di un periodo.
- Corpo e ombre raccontano il rapporto di forza tra compratori e venditori.
- Il timeframe cambia la scala: usa il top-down (alto per il contesto, basso per l'ingresso).
- Nel forex il volume mostrato è il tick volume, indicativo.
- Tieni il grafico pulito: pochi elementi, coerenti.

## Esercizio pratico

1. Apri EUR/USD su H1 e scorri le ultime 20 candele: per ciascuna scrivi in una parola cosa ha "detto" (dominio dei compratori, rifiuto, indecisione...).
2. Passa a D1 e ripeti su 20 candele giornaliere. Cosa cambia nel racconto?
3. Imposta un template pulito e salvalo.

?? Cosa indica un'ombra inferiore molto lunga? || Il prezzo è sceso ma è stato respinto dai compratori | Il prezzo non si è mosso | Che il broker ha chiuso la piattaforma || 1 || L'ombra lunga sotto mostra un tentativo di ribasso rifiutato: i compratori sono intervenuti.
?? Cosa significa OHLC? || Open, High, Low, Close | Order, Hold, Leverage, Close | Only High Low Chart || 1 || Sono i quattro dati di ogni candela: apertura, massimo, minimo, chiusura.
?? Qual è l'approccio top-down? || Guardare prima il timeframe alto per il contesto e poi quello basso per l'ingresso | Guardare solo il minuto | Usare più indicatori possibili || 1 || Si parte dal quadro generale per non perdere di vista la direzione principale.
?? Nel forex il volume che vedi è: || Il volume ufficiale di borsa | Il tick volume, un'approssimazione | Sempre zero || 2 || Non esiste un volume centralizzato: le piattaforme contano le variazioni di prezzo.`
    ),

    lesson(
      "analisi-tecnica-di-base",
      "Trend, supporti e resistenze: la struttura del prezzo",
      "Come riconoscere un trend, tracciare zone di supporto e resistenza, usare trendline e canali e distinguere una vera rottura da una falsa.",
      `L'analisi tecnica studia il prezzo per capire cosa potrebbe fare dopo. Nessun metodo predice il futuro, ma la **struttura del prezzo** (trend, supporti, resistenze) ti dà un contesto oggettivo per decidere *se* operare e *dove* mettere stop e target. Questa è la lezione più importante del modulo: il resto la userà tutto.

## Il trend: la direzione prevalente

Il prezzo non si muove in linea retta: sale e scende a ondate. Guardando i punti di svolta, chiamati **swing**, si capisce la direzione:

- **Trend rialzista:** una sequenza di **massimi più alti (HH)** e **minimi più alti (HL)**. Ogni ritracciamento si ferma più in alto del precedente.
- **Trend ribassista:** **massimi più bassi (LH)** e **minimi più bassi (LL)**.
- **Laterale (range):** il prezzo oscilla tra un massimo e un minimo senza fare estremi nuovi in modo duraturo.

:::key Il principio più antico e utile
"Il trend è tuo amico": operare nella direzione del trend prevalente tende ad avere una probabilità migliore che operare contro. Non è una legge, ma è un buon punto di partenza per non nuotare controcorrente.
:::

### Come riconoscere il cambio di trend

Un trend rialzista è in discussione quando il prezzo **rompe l'ultimo minimo più alto** (cioè fa un minimo più basso del precedente). Non significa che diventi ribassista, ma che ha perso la sua caratteristica principale: potrebbe iniziare un range o un ribaltamento. La regola: finché la sequenza HH-HL regge, il trend è in salute.

## Supporti e resistenze

Un **supporto** è un'area dove il prezzo, scendendo, si è fermato e ha rimbalzato. Una **resistenza** è un'area dove il prezzo, salendo, è stato respinto. Perché funzionano? Perché molti operatori ricordano quei livelli: chi ha comprato al minimo, chi ha venduto al massimo, chi ha piazzato ordini. Il prezzo "torna" dove c'è stata attività.

### Sono zone, non linee

Il principiante traccia una riga sottilissima e si stupisce quando il prezzo la supera di qualche pip. In realtà supporti e resistenze sono **aree**: fasce di prezzo. Ecco come disegnarle bene:

1. Sul timeframe alto individua i punti dove il prezzo ha girato più volte.
2. Traccia un rettangolo che comprenda gli estremi (ombre incluse) di quei punti.
3. Più volte l'area è stata rispettata, più è "importante" (ma anche più a rischio di rottura).

### Il cambio di ruolo (role reversal)

Quando un supporto viene rotto con decisione, di solito diventa **resistenza**, e viceversa. Il prezzo scende sotto un supporto, poi risale, lo ritesta da sotto e viene respinto: il vecchio pavimento è diventato soffitto. È uno dei comportamenti più affidabili e usati.

## Trendline e canali

- **Trendline rialzista:** una linea che unisce almeno due minimi crescenti. Fa da supporto dinamico.
- **Trendline ribassista:** unisce due massimi decrescenti. Fa da resistenza dinamica.
- **Canale:** due linee parallele che racchiudono l'andamento; il prezzo rimbalza tra la superiore e l'inferiore.

Regole di buon senso: servono almeno **tre punti di contatto** perché la linea sia significativa; non forzare i punti per farla combaciare; ricorda che una trendline rotta è un'informazione, non un segnale automatico di inversione.

## Rotture vere e false

Una **rottura** (*breakout*) avviene quando il prezzo esce da un'area di supporto o resistenza. Ma molte rotture sono **false**: il prezzo esce, richiama gli ingressi dei ritardatari e poi rientra. Come distinguerle?

- **Chiusura oltre il livello:** una candela che *chiude* oltre l'area vale più di una semplice ombra.
- **Forza della candela:** corpo grande e chiusura vicino all'estremo = rottura convinta.
- **Retest:** dopo la rottura il prezzo torna a testare il livello dall'altra parte (ora con ruolo invertito). Se regge, la rottura è più solida.
- **Contesto:** una rottura a favore del trend maggiore è più credibile di una contro.

:::warning La trappola del breakout
Entrare al primo tocco del livello, "per non perdere il movimento", è uno dei modi più comuni per finire in una falsa rottura. Aspettare la chiusura e, se possibile, il retest, riduce i falsi segnali (al costo di entrare un po' più tardi e con più stop). È il classico compromesso tra sicurezza e prezzo d'ingresso.
:::

## Mettiamo insieme: un esempio ragionato

:::example Setup su trend con rimbalzo su supporto
Sul giornaliero EUR/USD è in trend rialzista (HH e HL). Il prezzo ritraccia su un'area di supporto a 1,0900-1,0920, che aveva già fermato la discesa due volte. Sull'H1 compare una candela con lunga ombra inferiore e chiusura alta, dentro quell'area. L'idea: comprare al rimbalzo, stop sotto 1,0890 (sotto l'area, con margine), target al precedente massimo a 1,1050. Rischio 30 pip, obiettivo 130 pip: rapporto circa 1:4. Se il prezzo chiude sotto 1,0890 l'idea è invalidata e lo stop la protegge.
:::

Nota come tutto quello che serve a decidere (contesto, area, conferma, stop, target) viene dalla struttura, senza indicatori.

## Disegna tu supporti e resistenze

Ecco EUR/USD sul timeframe giornaliero. Usa gli strumenti di disegno a sinistra (rettangolo o linea orizzontale) per marcare le due aree più evidenti di supporto e resistenza, poi segna gli swing e dichiara il trend. Non si salva, quindi fai uno screenshot se vuoi conservarlo.

@@chart FX:EURUSD | D | | EUR/USD giornaliero, dati reali. Individua gli ultimi 6 swing e almeno una rottura falsa e una vera.

## Cosa non fa l'analisi tecnica

Non garantisce nulla. Ogni livello può cedere, ogni trend finire. Serve a costruire **scenari con un rischio definito**: se X accade, entro; se Y accade, esco. La vera forza sta nell'unire struttura e gestione del rischio.

## In sintesi

- Il trend si legge dagli swing: HH/HL rialzista, LH/LL ribassista, altrimenti range.
- Supporti e resistenze sono aree dove il prezzo ha già reagito; si disegnano come zone.
- Un supporto rotto diventa spesso resistenza (e viceversa).
- Trendline e canali danno supporti/resistenze dinamici, con almeno tre contatti.
- Per le rotture conta la chiusura, la forza della candela e il retest.

## Esercizio pratico

1. Su un grafico giornaliero di EUR/USD e uno di GBP/USD segna gli ultimi 6 swing e indica se il trend è rialzista, ribassista o laterale.
2. Traccia le due zone di supporto/resistenza più importanti come rettangoli.
3. Trova una rottura falsa del passato e una vera: cosa le distingueva?

?? Un trend rialzista è formato da: || Massimi e minimi più bassi | Massimi e minimi più alti | Solo massimi uguali || 2 || HH e HL: ogni massimo e ogni minimo sono più alti del precedente.
?? Cosa accade tipicamente a un supporto rotto? || Sparisce | Diventa resistenza | Raddoppia di forza sempre || 2 || Il cambio di ruolo è un comportamento frequente: il vecchio pavimento diventa soffitto.
?? Come si disegnano meglio supporti e resistenze? || Come una linea sottilissima | Come zone di prezzo | Solo con le medie mobili || 2 || Sono aree: le ombre e le oscillazioni rendono impreciso il livello esatto.
?? Cosa rende più credibile una rottura? || Una semplice ombra oltre il livello | Chiusura oltre il livello, candela forte e retest | Che il prezzo sia vicino al weekend || 2 || Chiusura, forza e retest riducono la probabilità di una falsa rottura.`
    ),

    lesson(
      "pattern-di-candele-e-di-prezzo",
      "Pattern di candele e di prezzo: cosa valgono davvero",
      "Pin bar, engulfing, doji, inside bar, doppi massimi/minimi, testa e spalle, triangoli e bandiere: come riconoscerli e, soprattutto, come usarli con onestà.",
      `I pattern sono le "parole" ricorrenti del grafico: configurazioni di candele o di prezzo che ricorrono e che i trader hanno imparato a riconoscere. Sono utili, ma vanno maneggiati con onestà: **un pattern da solo non è un segnale**. Diventa interessante quando compare *nel posto giusto* e nel contesto giusto. Vediamo i più importanti e, soprattutto, come usarli senza illusioni.

## Il principio: contesto prima del pattern

Se disegni un pin bar in mezzo al nulla, è solo una candela con un'ombra lunga. Se compare **su un supporto importante, in un trend rialzista, dopo un ritracciamento**, cambia significato. Ricordati questa formula:

**Pattern + livello + trend/contesto = un'idea; il pattern da solo = rumore.**

## Pattern di candele

### Pin bar (hammer / shooting star)

Candela con **corpo piccolo** e **ombra lunga** (almeno due o tre volte il corpo) da un lato. Il *hammer* (martello) ha l'ombra sotto: il prezzo è sceso e ha rifiutato i minimi. La *shooting star* (stella cadente) ha l'ombra sopra: il prezzo è salito e ha rifiutato i massimi. Racconta un rifiuto di prezzo.

### Engulfing (inglobante)

Una candela il cui **corpo ingloba interamente quello della precedente**, di colore opposto. L'engulfing rialzista (dopo una discesa) dice che i compratori hanno preso il controllo con forza; quello ribassista il contrario. È più significativo su un livello importante.

### Doji

Apertura e chiusura quasi uguali: corpo minuscolo. Significa **indecisione**. Dopo un forte movimento può segnalare una pausa; da solo non dice la direzione.

### Inside bar

Una candela interamente contenuta nel range della precedente: **compressione**. Spesso precede un'espansione; si può operare la rottura del massimo o del minimo della candela madre.

| Pattern | Cosa racconta | Dove ha senso |
|---|---|---|
| Pin bar | Rifiuto di un prezzo | Su supporti/resistenze |
| Engulfing | Cambio di forza | Dopo un ritracciamento, su un livello |
| Doji | Indecisione | Dopo un movimento esteso |
| Inside bar | Compressione, energia che si accumula | Prima di rotture |

## Pattern di prezzo (figure)

### Doppio massimo / doppio minimo

Il prezzo tocca due volte lo stesso livello e viene respinto: forma una "M" (doppio massimo) o una "W" (doppio minimo). La figura si conferma quando il prezzo rompe la "linea del collo" (il minimo intermedio della M o il massimo intermedio della W). Il target teorico è pari all'altezza della figura proiettata dalla rottura.

### Testa e spalle

Tre massimi, con quello centrale (la testa) più alto dei due laterali (le spalle). Si conferma alla rottura della linea del collo, che unisce i due minimi. Segnala un possibile esaurimento di un rialzo. Esiste anche la versione **rovesciata**, che segnala un possibile minimo.

### Triangoli

- **Simmetrico:** massimi decrescenti e minimi crescenti, il prezzo si comprime. Di solito prosegue nella direzione del trend precedente, ma può rompere anche in senso opposto.
- **Ascendente:** massimi uguali (resistenza orizzontale) e minimi crescenti. Tendenza a rompere al rialzo.
- **Discendente:** minimi uguali e massimi decrescenti. Tendenza a rompere al ribasso.

### Bandiere e flag

Dopo un forte movimento (l'asta) il prezzo consolida in un piccolo canale inclinato controtendenza (la bandiera), poi riparte nella direzione dell'asta. È un pattern di **continuazione**.

## Quanto sono affidabili

La verità onesta: **nessun pattern funziona sempre**, e le percentuali di riuscita che circolano online sono spesso gonfiate dalla selezione (si ricordano i casi belli, si dimenticano gli altri). Alcuni studi accademici sull'analisi tecnica danno risultati contrastanti. Per questo:

- Non entrare *solo* perché "c'è il pattern".
- Chiedi sempre: c'è un livello importante? c'è coerenza col trend? posso mettere uno stop breve e sensato?
- Testa il pattern su tanti casi storici (lo vedremo nel modulo 4) prima di fidarti.

:::warning Pareidolia da grafico
L'occhio umano vede figure ovunque, come nelle nuvole. A posteriori qualsiasi grafico si riempie di "testa e spalle" e "bandiere". Regola: definisci i criteri **prima** (quante candele, che proporzioni, dove) e applicali in modo meccanico.
:::

## Un esempio completo con numeri

:::example Engulfing rialzista su supporto, in trend rialzista
GBP/USD sul giornaliero è in trend rialzista. Il prezzo ritraccia fino a 1,2600, un supporto già rispettato due volte. Sull'H4 compare un engulfing rialzista che chiude a 1,2640 e ingloba la candela ribassista precedente.
Ingresso a mercato dopo la chiusura: 1,2640. Stop sotto il minimo dell'engulfing e sotto il supporto: 1,2575 (65 pip di stop). Target: il massimo precedente a 1,2830 (190 pip). Rapporto rischio/rendimento circa 1:2,9.
Con un conto da 5.000 € e rischio 1% (50 €): lotti = 50 ÷ (65 × 10) ≈ 0,07 lotti. Se il pattern fallisce, perdi circa 50 € (l'1%); se funziona, guadagni circa 145 €. Nota che *il valore sta nel rapporto*, non nella "magia" del pattern: anche con il 40% di operazioni vincenti avresti un risultato positivo.
:::

## Cerca i pattern su un grafico vero

Guarda GBP/USD su H4: scorri indietro e cerca pin bar ed engulfing. Per ciascuno controlla le tre domande della lezione: c'è un livello importante? è coerente col trend? avrei potuto mettere uno stop breve? Segna quanti hanno funzionato davvero.

@@chart FX:GBPUSD | 240 | | GBP/USD a 4 ore, dati reali. Non fidarti del primo esempio bello: conta tutti i casi.

## Come studiarli bene

1. Scegli **due o tre pattern** e ignora gli altri. Meglio conoscerne pochi a fondo.
2. Raccogli almeno 30 esempi storici per ciascuno e segna quanti hanno funzionato.
3. Registra dove comparivano (livello, trend, timeframe) per capire in quali condizioni funzionano meglio.
4. Solo dopo prova in demo.

## In sintesi

- Un pattern è un'informazione, non un segnale: conta il contesto (livello, trend).
- Pin bar, engulfing, doji e inside bar descrivono rifiuto, forza, indecisione, compressione.
- Doppi massimi/minimi, testa e spalle, triangoli e bandiere sono figure di inversione o continuazione.
- Nessun pattern è affidabile sempre: definisci le regole prima e testale.
- Il valore sta nel rapporto rischio/rendimento e nello stop corto.

## Esercizio pratico

1. Trova sul grafico H4 di EUR/USD 10 pin bar e 10 engulfing. Per ciascuno annota se era su un livello e cosa è successo dopo.
2. Calcola in quanti casi il prezzo è andato almeno pari allo stop nella direzione attesa prima di toccarlo.
3. Scrivi le tue regole scritte per riconoscere un pin bar valido (proporzioni, posizione).

?? Un pin bar ha senso soprattutto quando: || Compare in mezzo a un range senza livelli | Compare su un livello importante nel contesto giusto | Compare sempre di venerdì || 2 || Il pattern ha valore quando c'è un livello e un contesto che lo sostengono.
?? Cosa indica in genere un doji? || Forte direzione | Indecisione | Rottura confermata || 2 || Il corpo minuscolo mostra equilibrio: non dice la direzione, segnala una pausa.
?? La "linea del collo" serve per: || Confermare figure come doppio massimo o testa e spalle | Calcolare lo spread | Aprire ordini a mercato sempre || 1 || La rottura della linea del collo conferma la figura.
?? Perché conviene testare i pattern su molti casi? || Perché la memoria seleziona i casi belli e nasconde i fallimenti | Perché i broker lo richiedono | Perché non serve || 1 || Solo un campione ampio, registrato con regole fisse, mostra se il pattern ha davvero un vantaggio.`
    ),

    lesson(
      "indicatori-tecnici",
      "Indicatori tecnici: medie mobili, RSI, MACD, Bollinger e ATR",
      "Come funzionano gli indicatori più usati, cosa misurano, i loro limiti e come combinarli senza duplicare le informazioni.",
      `Gli indicatori sono formule matematiche applicate al prezzo. Non aggiungono informazioni nuove: **rielaborano** ciò che il prezzo ha già fatto per farti vedere trend, momentum o volatilità in modo più leggibile. Sono strumenti utili se sai cosa misurano; sono pericolosi se li usi come semafori magici ("RSI sotto 30 = compra!"). In questa lezione impari i principali e, soprattutto, quando *non* fidarti.

## Regola d'oro: indicatori in ritardo

Quasi tutti gli indicatori sono **in ritardo** (*lagging*): si calcolano dal prezzo passato, quindi confermano ciò che è già successo. Non prevedono il futuro. Possono aiutarti a decidere, ma non sostituiscono la lettura della struttura (trend, supporti, resistenze) che hai visto nelle lezioni precedenti.

Si dividono in tre famiglie, e **ne basta uno per famiglia**:

- **Trend:** ti dicono la direzione (medie mobili).
- **Momentum:** misurano la forza del movimento (RSI, MACD, stocastico).
- **Volatilità:** misurano l'ampiezza dei movimenti (ATR, bande di Bollinger).

Usare tre indicatori della stessa famiglia significa vedere la stessa cosa tre volte.

## Medie mobili (MA)

La **media mobile** è il prezzo medio degli ultimi *n* periodi: liscia le oscillazioni e mostra la direzione.

- **SMA (semplice):** media aritmetica. Più lenta.
- **EMA (esponenziale):** dà più peso ai prezzi recenti. Più reattiva.

Le periodicità più usate: **20, 50, 100, 200**. La media a 200 periodi è considerata il confine "lungo periodo".

Come si usano:

1. **Filtro di trend:** prezzo sopra la media a 50/200 = contesto rialzista; sotto = ribassista.
2. **Supporto/resistenza dinamici:** nei trend il prezzo spesso ritraccia verso la media (per esempio la EMA a 20 o 50) e ne riparte.
3. **Incroci (crossover):** quando la media veloce supera quella lenta (per esempio EMA 20 sopra EMA 50) si parla di incrocio rialzista. Funziona nei trend, ma nei range genera molti falsi segnali.

## RSI (Relative Strength Index)

L'RSI oscilla tra **0 e 100** e misura la velocità e l'ampiezza dei rialzi rispetto ai ribassi recenti (di solito su 14 periodi). Convenzione classica:

- **Sopra 70:** ipercomprato (il prezzo è salito molto in fretta).
- **Sotto 30:** ipervenduto (è sceso molto in fretta).

Il grande errore è leggerli come "vendi sopra 70, compra sotto 30". In un **trend forte** l'RSI può restare sopra 70 per giorni mentre il prezzo continua a salire. Ipercomprato non significa "sta per scendere": significa "sta salendo con forza".

Usi più sensati:

- **Nei range:** i livelli 70/30 possono segnalare esaurimenti reali.
- **Nei trend:** l'area 40-50 in un rialzo (o 50-60 in un ribasso) funziona spesso da zona di ritracciamento dove cercare ingressi a favore del trend.
- **Divergenze:** se il prezzo fa un nuovo massimo ma l'RSI no, il momentum si sta indebolendo. È un avviso, non un segnale.

## MACD

Il **MACD** confronta due medie mobili esponenziali (di solito 12 e 26 periodi) e mostra: la linea MACD (la differenza tra le due), la linea del segnale (una media del MACD, di solito a 9 periodi) e l'istogramma (la differenza tra le due linee).

- Linea MACD sopra lo zero: momentum rialzista; sotto: ribassista.
- Incrocio MACD/segnale: indica un cambio di momentum, con gli stessi limiti degli altri incroci.
- Come l'RSI, è utile per le **divergenze**.

## Bande di Bollinger

Sono una media mobile (di solito a 20 periodi) con due bande a **2 deviazioni standard** sopra e sotto. Si allargano con la volatilità, si restringono nei momenti di calma.

- **Restringimento (squeeze):** calma prima della tempesta; spesso precede un'espansione, senza indicare la direzione.
- **Prezzo alla banda superiore:** nei range può segnalare un estremo; in un trend forte il prezzo può "camminare" lungo la banda.

## ATR (Average True Range)

L'**ATR** misura la **volatilità media** delle candele (di solito su 14 periodi), in pip. Non dice la direzione: dice *quanto si muove il prezzo*. È probabilmente l'indicatore più utile per la gestione del rischio:

- **Distanza dello stop:** uno stop pari a 1,5-2 volte l'ATR evita di essere colpito dal normale rumore.
- **Confronto tra strumenti:** GBP/JPY ha un ATR ben più alto di EUR/USD, quindi richiede stop più larghi e dimensioni più piccole.
- **Filtro:** se l'ATR è molto basso, il mercato è fermo e forse non vale la pena operare.

:::example Stop calcolato con l'ATR
EUR/USD su H1 ha un ATR(14) di 12 pip. Vuoi uno stop di 1,5 × ATR = 18 pip. Conto da 4.000 €, rischio 1% (40 €): lotti = 40 ÷ (18 × 10) ≈ 0,22. Se domani l'ATR sale a 24 pip, con lo stesso rischio lo stop passa a 36 pip e i lotti scendono a circa 0,11: la volatilità decide la dimensione, il rischio in denaro resta lo stesso.
:::

## Come combinare gli indicatori

Un esempio di combinazione **ordinata**, una per famiglia:

1. **Trend:** EMA a 50 (o 200). Prezzo sopra = cerco solo acquisti.
2. **Momentum:** RSI a 14. Aspetto che scenda verso 40-50 in un ritracciamento e risalga.
3. **Volatilità:** ATR per stop e target.

Il tutto insieme a **livelli di supporto/resistenza** letti sul grafico. Nota l'ordine: prima la struttura, poi gli indicatori come conferma.

:::warning Il problema dell'over-ottimizzazione
Cambiare i parametri (RSI a 9, a 11, a 14...) finché il backtest torna bene è un classico modo di illudersi: il sistema si adatta al passato e fallisce sul futuro. Usa valori standard e pochi parametri.
:::

## Vedi gli indicatori all'opera

Il grafico qui sotto ha già una media mobile esponenziale, l'RSI e l'ATR. Puoi modificarne i parametri con l'icona a forma di ingranaggio sull'indicatore (per esempio EMA a 50 e RSI a 14). Osserva: nei trend il prezzo ritraccia verso la media? Dov'è l'RSI quando il prezzo riparte? Quanto vale l'ATR nelle ore più tranquille?

@@chart FX:EURUSD | 60 | STD;EMA,STD;RSI,STD;Average_True_Range | EUR/USD a 1 ora con EMA, RSI e ATR. Imposta EMA 50 e RSI 14 dalle impostazioni.

## Quali indicatori evitare (all'inizio)

- Quelli che non capisci: se non sai come è calcolato e cosa misura, non lo usare.
- Indicatori "miracolosi" venduti a pagamento con percentuali di vincita sospette.
- Sovrapposizioni: tre oscillatori insieme dicono la stessa cosa.

## In sintesi

- Gli indicatori elaborano il prezzo passato: sono in ritardo e non prevedono.
- Ne basta uno per famiglia: trend (medie mobili), momentum (RSI/MACD), volatilità (ATR/Bollinger).
- RSI ipercomprato/ipervenduto non significa "inversione" nei trend forti.
- L'ATR è prezioso per scegliere la distanza dello stop e per confrontare gli strumenti.
- Prima la struttura del prezzo, poi gli indicatori come conferma.

## Esercizio pratico

1. Metti su EUR/USD H1 una EMA a 50 e l'RSI a 14. Per una settimana annota quante volte il prezzo ha ritracciato sulla EMA e cosa è successo.
2. Calcola l'ATR di tre coppie e confronta stop e size per lo stesso rischio.
3. Cerca una divergenza RSI e verifica cosa ha fatto il prezzo dopo.

?? Quale famiglia misura l'ampiezza dei movimenti? || Indicatori di trend | Indicatori di volatilità | Nessuna || 2 || ATR e bande di Bollinger misurano quanto si muove il prezzo, non la direzione.
?? RSI sopra 70 in un trend molto forte significa: || Che il prezzo scenderà sicuramente | Che il movimento è forte e può proseguire | Che il broker è chiuso || 2 || In un trend forte l'RSI può rimanere a lungo ipercomprato: non è un segnale di vendita automatico.
?? A cosa serve soprattutto l'ATR? || A prevedere la direzione | A stimare la volatilità e scegliere la distanza dello stop | A calcolare lo spread || 2 || L'ATR dice quanto si muove mediamente il prezzo: è utile per dimensionare stop e posizione.
?? Usare tre oscillatori insieme: || Aumenta molto l'informazione | Spesso duplica la stessa informazione | È obbligatorio || 2 || Indicatori della stessa famiglia si basano sullo stesso dato e si ripetono.`
    ),

    lesson(
      "analisi-fondamentale-e-calendario",
      "Analisi fondamentale e calendario economico: cosa muove le valute",
      "Banche centrali, tassi, inflazione, lavoro, PIL: cosa contano davvero, come si legge il calendario e come comportarsi durante le notizie.",
      `L'analisi tecnica ti dice **cosa** sta facendo il prezzo; quella fondamentale ti aiuta a capire **perché**. Non serve una laurea in economia: bastano poche idee chiare. E devi saper usare il **calendario economico**, perché le notizie sono i momenti in cui il mercato ha i movimenti più veloci (e i rischi più alti) per un principiante.

## Al centro di tutto: le banche centrali e i tassi

Ogni grande valuta ha una banca centrale che ne governa la politica monetaria: la **Fed** (dollaro), la **BCE** (euro), la **Bank of England** (sterlina), la **Bank of Japan** (yen), la **RBA** (dollaro australiano), la **SNB** (franco svizzero) e altre. Il loro strumento principale è il **tasso di interesse**.

Il meccanismo, semplificato:

- **Tassi in aumento:** attirano capitali (rendimenti più alti) → la valuta tende a rafforzarsi.
- **Tassi in calo:** rendono la valuta meno remunerativa → tende a indebolirsi.

Quello che conta davvero, però, sono le **aspettative**, non solo le decisioni. I mercati anticipano: se tutti si aspettano un rialzo dei tassi e la banca lo fa, il prezzo può non muoversi affatto (era già *scontato*, "priced in"). Si muove quando c'è **sorpresa**: un rialzo più grande del previsto, o un tono più aggressivo del solito nel comunicato.

:::key Concetto chiave: contano le sorprese
Il prezzo reagisce alla differenza tra il dato reale e ciò che il mercato si aspettava, non al dato in sé. Un'inflazione al 3% può far salire la valuta se ci si aspettava 2,8%, e farla scendere se ci si aspettava 3,3%.
:::

### Il differenziale di tassi e il carry trade

Se un paese ha tassi alti e un altro bassi, molti investitori prendono in prestito nella valuta a tasso basso (per esempio lo yen) per investire in quella a tasso alto: è il **carry trade**. Il flusso di capitali sostiene la valuta ad alto rendimento, finché il clima è tranquillo. Quando arriva la paura, questi trade si chiudono di colpo e possono causare movimenti bruschi (tipicamente lo yen si rafforza).

## I dati economici che contano

| Dato | Cosa misura | Perché muove il prezzo |
|---|---|---|
| Inflazione (CPI, PCE) | Aumento dei prezzi | Guida le decisioni sui tassi |
| Occupazione (Non-Farm Payrolls USA, disoccupazione) | Salute del mercato del lavoro | Un lavoro forte sostiene l'economia e i tassi |
| PIL | Crescita economica | Indica lo stato dell'economia |
| PMI | Fiducia delle imprese (indice sopra 50 = espansione) | Anticipa il ciclo economico |
| Vendite al dettaglio | Consumi | Segnala la domanda interna |
| Decisioni e verbali delle banche centrali | Politica monetaria | Aspettative sui tassi |

Tra tutti, in una settimana normale contano più di ogni altro: **decisioni sui tassi, inflazione e mercato del lavoro USA**.

## Come si legge il calendario economico

Il calendario (lo trovi nella sezione [Calendario](page:calendario) del sito) elenca gli eventi con: **orario**, **valuta** coinvolta, **impatto** atteso (basso, medio, alto), e tre numeri:

- **Previsione (forecast):** il valore atteso dagli analisti.
- **Precedente (previous):** il dato del periodo prima (può essere rivisto).
- **Effettivo (actual):** il valore appena pubblicato.

:::example Un NFP letto passo passo
Il dato sull'occupazione USA: previsione +180.000 posti, precedente +150.000. Escono +250.000: molto sopra la previsione. Il mercato interpreta "economia forte, la Fed non taglierà presto": il dollaro tende a salire, l'oro (che non rende interessi) a scendere. Se fossero usciti +90.000, si vedrebbe l'opposto. E se uscissero +185.000 (vicino alla previsione) probabilmente il prezzo si muoverebbe poco.
:::

Nota che gli orari nel sito sono mostrati nel fuso orario della lingua scelta (ora italiana per l'italiano, UTC per l'inglese): controlla sempre l'etichetta.

## Come si comporta il prezzo durante le notizie

Durante un annuncio ad alto impatto succedono spesso cose che sorprendono i principianti:

- **Lo spread si allarga** notevolmente per pochi secondi.
- **Il prezzo scatta** in una direzione e poi spesso **inverte** (*whipsaw*), perché al primo istante reagiscono algoritmi e ordini pendenti, poi il mercato "digerisce" il significato.
- **Lo slippage** può farti eseguire lo stop a un prezzo peggiore.
- **Gli stop possono essere "raccolti"** da movimenti brevi e violenti.

## Come comportarsi (da principiante)

1. **Consulta il calendario ogni mattina** e segna gli eventi ad alto impatto della valuta che operi.
2. **Non tenere aperte posizioni rischiose** in vista di un annuncio, oppure riduci la size.
3. **Non piazzare ordini pendenti "a cavallo"** della notizia sperando in una direzione.
4. **Aspetta 15-30 minuti** dopo l'annuncio: quando il primo movimento si è calmato, la struttura torna leggibile.
5. **Guarda il contesto:** il dato conferma o contraddice il trend in corso?

:::warning "Comprare la notizia" non è un piano
Molti principianti provano a indovinare la direzione prima dell'annuncio, o a rincorrere il primo scatto. È, di fatto, una scommessa a testa o croce con spread altissimo. Se non hai una strategia testata sulle news, il miglior trade è spesso non farlo.
:::

## Sentiment: risk-on e risk-off

I mercati passano da fasi di **appetito per il rischio** (*risk-on*: si comprano azioni e valute "rischiose" come AUD e NZD) a fasi di **avversione** (*risk-off*: si cercano rifugi come dollaro, yen, franco svizzero e oro). Capire in quale fase ci troviamo dà un'ottima bussola: per esempio in risk-off un rialzo di AUD/JPY è meno probabile.

## Unire fondamentale e tecnica

Un approccio sensato per un principiante: usare il **fondamentale come contesto** (chi è più forte tra le due valute? ci sono eventi in arrivo?) e la **tecnica per il timing** (livelli, ingresso, stop). Per esempio: BCE più restrittiva della Fed → contesto favorevole all'euro; cerco acquisti su EUR/USD sui ritracciamenti verso supporti, evitando le ore prima di eventi chiave.

## In sintesi

- Le banche centrali e i tassi di interesse sono il motore principale delle valute.
- Conta la sorpresa rispetto alle aspettative, non il dato in sé.
- Nel calendario guarda previsione, precedente ed effettivo, oltre all'impatto.
- Durante le notizie spread, slippage e inversioni fulminee aumentano: molto rischio, poco vantaggio per il principiante.
- Fondamentale per il contesto, tecnica per il timing.

## Esercizio pratico

1. Ogni mattina per una settimana segna nel diario gli eventi ad alto impatto di USD ed EUR.
2. Dopo l'annuncio più importante scrivi: previsione, effettivo, reazione del prezzo nei primi 5 minuti e dopo 1 ora.
3. Spiega in tre righe perché il prezzo si è mosso in quel modo.

?? Cosa muove il prezzo in occasione di un dato economico? || Il numero in sé, sempre | La differenza tra dato reale e aspettative | L'orario di pubblicazione || 2 || Il mercato prezza le aspettative: la sorpresa genera il movimento.
?? Un rialzo dei tassi già atteso dal mercato: || Fa sempre salire la valuta molto | Può non muovere il prezzo perché già scontato | È impossibile || 2 || Se tutti se lo aspettano, è già nel prezzo: contano le sorprese.
?? Cosa succede spesso allo spread durante le news ad alto impatto? || Si azzera | Si allarga | Non cambia mai || 2 || La liquidità cala e i fornitori allargano i margini per pochi secondi.
?? In risk-off, quali valute tendono a essere cercate? || AUD e NZD | Dollaro, yen e franco svizzero | Solo valute esotiche || 2 || Sono le classiche valute rifugio nei momenti di paura.`
    ),

    lesson(
      "correlazioni-e-sessioni-di-mercato",
      "Sessioni e correlazioni: quando operare e cosa evitare di duplicare",
      "Gli orari in cui il forex si muove davvero, le coppie migliori per ciascuna sessione e come le correlazioni possono raddoppiare il tuo rischio senza che te ne accorga.",
      `Due concetti che i principianti trascurano e che, invece, fanno un'enorme differenza: **quando** operare (le sessioni) e **cosa** operare insieme (le correlazioni). Il primo ti aiuta a scegliere i momenti con più movimento e costi più bassi. Il secondo ti evita di raddoppiare il rischio senza accorgertene, aprendo tre operazioni che, in realtà, sono la stessa.

## Le quattro sessioni

Il mercato "passa il testimone" attraverso i centri finanziari del mondo. Gli orari sono indicativi (in ora italiana) e cambiano un po' con l'ora legale:

| Sessione | Orario (ora italiana, indicativo) | Caratteristiche |
|---|---|---|
| Sydney | 23:00 – 08:00 | Poco volume, spread più alti, movimenti contenuti |
| Tokyo (Asia) | 01:00 – 10:00 | Volatilità media; coppie con JPY, AUD, NZD più attive |
| Londra | 09:00 – 18:00 | La sessione più importante: il grosso dei volumi, spesso il primo movimento direzionale della giornata |
| New York | 14:00 – 23:00 | Alta volatilità, uscita dei dati USA, forte attività su coppie con USD |

### Le sovrapposizioni

I momenti migliori sono le **sovrapposizioni**, quando due sessioni sono aperte insieme:

- **Londra + New York (circa 14:00-18:00 ora italiana):** il periodo con più volume e liquidità: spread bassi, movimenti ampi. È il momento preferito di molti trader.
- **Tokyo + Londra (circa 09:00-10:00):** breve, ma spesso con movimenti interessanti.

:::key Regola pratica
Se sei agli inizi, concentra l'operatività **in una finestra sola** (per esempio tra le 9 e le 12, o tra le 14 e le 17). Diventi più bravo a leggere il comportamento del mercato in quell'orario e riduci le ore davanti allo schermo, che è anche una protezione dallo stress e dall'overtrading.
:::

## Le coppie migliori per sessione

| Sessione | Coppie tipicamente più adatte |
|---|---|
| Asia | USD/JPY, AUD/USD, NZD/USD, AUD/JPY |
| Londra | EUR/USD, GBP/USD, EUR/GBP, USD/CHF |
| New York | EUR/USD, GBP/USD, USD/CAD, USD/JPY |

Non è una regola rigida: serve a scegliere le coppie che in quell'orario hanno **più movimento e spread più bassi**. Operare EUR/GBP alle tre di notte, per esempio, significa aspettare un movimento che arriverà probabilmente solo al mattino.

## I momenti da evitare

- **Chiusura del venerdì e apertura del lunedì:** spread ampi e "gap".
- **Le ore di rollover (verso le 23:00 italiane):** spread anomali per pochi minuti.
- **Festività** delle grandi piazze (Natale, Capodanno, festività USA o UK): poca liquidità.
- **Subito prima e dopo annunci ad alto impatto,** come visto nella lezione precedente.

## Le correlazioni

La **correlazione** misura quanto due strumenti si muovono in modo simile. Va da **+1** (si muovono sempre nella stessa direzione) a **-1** (sempre in direzione opposta); vicino a 0 non c'è relazione.

Esempi classici:

- **EUR/USD e GBP/USD:** correlazione positiva alta. Spesso salgono e scendono insieme, perché entrambe sono "contro il dollaro".
- **EUR/USD e USD/CHF:** correlazione negativa alta. Quando l'euro sale contro il dollaro, il dollaro tende a scendere contro il franco.
- **AUD/USD e NZD/USD:** correlazione positiva alta (economie e materie prime simili).
- **USD/CAD e prezzo del petrolio:** il Canada è un grande esportatore; un petrolio in rialzo tende a rafforzare il CAD, quindi a far scendere USD/CAD.
- **Oro (XAU/USD) e dollaro:** relazione spesso inversa: dollaro forte, oro debole.

### Perché ti riguarda: il rischio raddoppiato

:::example Il tranello delle posizioni "diverse"
Compri EUR/USD, compri GBP/USD e compri AUD/USD, ognuna rischiando l'1%. Ti sembra di diversificare su tre operazioni. In realtà tutte e tre sono, in larga parte, **la stessa scommessa: dollaro debole**. Se il dollaro si rafforza di colpo, potresti perdere il 3% del conto in un colpo solo, non l'1%.
:::

Come proteggerti:

1. **Prima di aprire una seconda operazione**, chiediti: "è la stessa idea della prima, su un altro simbolo?"
2. **Conta il rischio totale** correlato: se due operazioni sono molto correlate, considerale come una sola e dimezza il rischio di ciascuna.
3. **Cerca vere diversificazioni**: operazioni su valute non legate alla stessa idea (per esempio una sul dollaro, un'altra sul yen contro l'euro).
4. **Ricorda che le correlazioni cambiano** nel tempo e in momenti di stress tendono a salire (tutto si muove insieme).

:::warning Attenzione ai cross
Nei cross come EUR/JPY o GBP/JPY sei esposto a due valute. Se contemporaneamente sei long EUR/USD e long USD/JPY, in parte stai ripetendo la stessa idea o annullando un lato con l'altro. Disegna su carta le valute che compri e quelle che vendi: ti aiuta a vedere l'esposizione netta.
:::

## Il dollaro come "collante": il DXY

Il **Dollar Index (DXY)** misura il dollaro contro un paniere di valute (soprattutto euro, yen, sterlina). È un buon indicatore del sentiment sul dollaro: se il DXY sale con forza, quasi tutte le coppie con USD come valuta quotata (EUR/USD, GBP/USD, AUD/USD) tendono a scendere. Guardarlo ti dà la "temperatura" del dollaro prima di decidere.

## Confronta due coppie correlate

Apri due grafici uno accanto all'altro: EUR/USD e USD/CHF. Nello stesso intervallo di tempo, quando una sale l'altra tende a scendere. Poi prova a cambiare il simbolo sul primo grafico in GBP/USD e osserva come si muove insieme a EUR/USD.

@@chart FX:EURUSD | 60 | | EUR/USD a 1 ora.

@@chart FX:USDCHF | 60 | | USD/CHF a 1 ora, correlata in senso opposto a EUR/USD.

## Un piccolo protocollo operativo

Prima di operare ogni giorno, in cinque minuti:

1. Che sessione è e quale coppia scelgo?
2. Ci sono annunci importanti nelle prossime ore?
3. Come sta il dollaro (DXY) e il sentiment generale (risk-on o risk-off)?
4. Ho già posizioni aperte correlate?
5. Il rischio totale, sommando le correlate, è entro il mio limite?

## In sintesi

- Le sessioni principali sono Sydney, Tokyo, Londra e New York; la sovrapposizione Londra-New York è il momento più liquido.
- Scegli una finestra oraria e coppie adatte a quell'orario.
- La correlazione va da +1 a -1: EUR/USD e GBP/USD si muovono spesso insieme, EUR/USD e USD/CHF in senso opposto.
- Posizioni correlate raddoppiano il rischio: considerale come una sola.
- Il DXY dà la temperatura del dollaro; le correlazioni cambiano nel tempo.

## Esercizio pratico

1. Per una settimana annota a che ora, nella tua finestra, EUR/USD si muove di più e con che spread.
2. Confronta i grafici di EUR/USD, GBP/USD e USD/CHF su H1 per un giorno: quante volte si sono mossi nello stesso modo (o opposto)?
3. Costruisci una tabella delle tue coppie preferite con le valute che comprano e vendono: individua le sovrapposizioni.

?? Quando c'è di solito più liquidità nel forex? || Durante la sovrapposizione Londra-New York | Alle 3 di notte | Nel weekend || 1 || Con due grandi sessioni aperte il volume è massimo e lo spread minimo.
?? EUR/USD e GBP/USD sono in genere: || Fortemente correlate in modo positivo | Fortemente correlate in modo negativo | Completamente indipendenti || 1 || Entrambe sono "contro il dollaro", quindi spesso si muovono nella stessa direzione.
?? Perché tre operazioni correlate raddoppiano il rischio? || Perché sono la stessa idea su simboli diversi | Perché costano di più | Perché i broker le vietano || 1 || Se l'idea sbaglia, tutte e tre perdono insieme.
?? Cosa misura il DXY? || Il dollaro contro un paniere di valute | L'oro | La volatilità dell'euro || 1 || È un indice della forza del dollaro rispetto a un paniere di valute principali.`
    ),
  ],
};
