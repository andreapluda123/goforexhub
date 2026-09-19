import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Modulo 1 — Capire il mercato",
  summary: "Cos'è davvero il forex, chi lo muove, come si leggono le quotazioni, quanto costa operare e come funzionano pip, lotti, leva e ordini. Le fondamenta senza le quali tutto il resto non regge.",
  lessons: [
    lesson(
      "come-funziona-il-forex",
      "Come funziona davvero il mercato forex",
      "Cos'è il forex, chi lo compone, perché le valute si muovono e cosa stai davvero facendo quando \"compri\" una coppia.",
      `Prima di aprire un grafico, di sentire parlare di "strategie vincenti" o di guardare qualche trader su YouTube con l'auto sportiva, fermiamoci un momento e chiariamoci su una cosa semplice: **cos'è il forex e come funziona davvero**. Chi salta questo passaggio finisce quasi sempre per fare trading come si gioca alla slot machine: cliccando a caso e sperando. Noi faremo il contrario. Questa prima lezione è lunga apposta: ti dà la mappa mentale su cui appoggeremo tutto il resto del corso.

## Cos'è il forex (e cosa non è)

Forex è l'abbreviazione di *foreign exchange*, cioè **mercato dei cambi**: il posto in cui si scambiano le valute di tutto il mondo. Ogni volta che vai in vacanza fuori dall'area euro e cambi degli euro in sterline, hai fatto un'operazione di cambio. Il forex è la stessa cosa, ma su scala gigantesca: banche, aziende, governi, fondi di investimento e milioni di persone comuni che comprano e vendono valute ogni secondo.

Per darti un'idea delle dimensioni: secondo le indagini periodiche della Banca dei Regolamenti Internazionali (BIS), ogni giorno si scambiano **migliaia di miliardi di dollari** in valute. È di gran lunga il mercato più grande e liquido del pianeta, molto più della Borsa di New York o di Milano. "Liquido" significa che in ogni momento c'è qualcuno pronto a comprare o vendere, e che puoi entrare e uscire in pochi istanti senza spostare il prezzo in modo apprezzabile (almeno sulle coppie principali).

Cosa **non** è il forex: non è un modo veloce per fare soldi, non è un casinò (ma può diventarlo se lo tratti come tale) e non è un mercato "truccato contro di te" come qualcuno racconta dopo aver perso. È un mercato reale, con regole precise, in cui **vince chi gestisce bene il rischio e ha pazienza**, e perde chi improvvisa. Ti servirà tutto il corso per capire cosa significa in pratica.

## Un mercato senza una sede: l'OTC

La Borsa Italiana ha una sede e un orario. Il forex no. È un mercato **OTC** (*over the counter*, "fuori dal banco"): non esiste un'unica piazza dove tutti si incontrano, ma una rete di banche e intermediari collegati elettronicamente che si scambiano valute direttamente tra loro.

Questo ha due conseguenze pratiche che noterai subito:

- **Il prezzo può variare leggermente da broker a broker.** Non esiste "il" prezzo ufficiale unico come per un'azione: ogni intermediario mostra il prezzo che ricava dai suoi fornitori di liquidità. Le differenze sono minime sulle coppie principali, ma esistono.
- **Il mercato è aperto quasi sempre.** Segue il sole: quando a Tokyo è sera, a Londra è mattina, e quando Londra chiude, New York è nel pieno. Si sta fermi solo nel fine settimana.

## Chi muove il prezzo

Immagina il mercato come una piramide. Alla base ci siamo noi, i trader "retail" (privati). Salendo:

1. **Trader retail (noi).** Rappresentiamo una piccola frazione dei volumi. Il nostro compito non è muovere il mercato, ma *leggerlo* e cavalcarlo.
2. **Aziende.** Un'azienda italiana che vende macchinari negli Stati Uniti riceve dollari e deve convertirli in euro. Non speculano: coprono un'esigenza reale.
3. **Fondi di investimento e hedge fund.** Muovono grandi capitali cercando rendimento. Sono spesso i responsabili dei trend più forti.
4. **Banche commerciali e di investimento.** Sono il cuore del cosiddetto mercato interbancario: fanno da intermediari per tutti e negoziano enormi volumi per conto proprio e dei clienti.
5. **Banche centrali.** Sono le vere "regine" del mercato. Fissano i tassi di interesse e, in alcuni casi, intervengono direttamente comprando o vendendo la propria valuta. Una loro frase in una conferenza stampa può muovere il prezzo di centinaia di pip in pochi minuti.

:::key Il punto da tenere a mente
Tu non batterai le banche sul loro terreno (velocità, dimensioni, informazioni). Ma non serve: devi solo imparare a riconoscere *cosa sta facendo il mercato* e a muoverti con un piano e un rischio controllato. È una gara di disciplina, non di forza.
:::

## Perché una valuta sale o scende

Il prezzo di una valuta rispetto a un'altra è, alla fine, una questione di **domanda e offerta**: se molte persone vogliono comprare dollari, il dollaro si rafforza. Ma perché vogliono comprarlo? I motivi principali sono cinque:

- **Tassi di interesse.** È il fattore più importante. Se la banca centrale americana alza i tassi, tenere dollari diventa più remunerativo: i capitali affluiscono verso gli Stati Uniti e il dollaro tende a rafforzarsi. Se li abbassa, accade il contrario.
- **Inflazione.** Una valuta che perde potere d'acquisto velocemente tende a svalutarsi. Ma attenzione: un'inflazione alta spinge spesso la banca centrale ad alzare i tassi, e questo può *sostenere* la valuta. Vedrai che nel forex le relazioni sono sempre a più livelli.
- **Crescita economica e occupazione.** Un'economia forte attira investimenti; una in difficoltà li respinge.
- **Flussi commerciali e di capitale.** Chi esporta molto riceve valuta straniera che converte; chi investe all'estero fa il contrario.
- **Sentiment e rischio geopolitico.** Nei momenti di paura gli investitori scappano verso le cosiddette "valute rifugio" (dollaro, franco svizzero, yen). Nei momenti di fiducia preferiscono valute più rischiose ma più remunerative (dollaro australiano, neozelandese).

:::example Un esempio concreto
Immagina che la banca centrale europea (BCE) annunci che, a sorpresa, taglierà i tassi più del previsto. Gli investitori, che prima ricevevano un certo rendimento tenendo euro, ora ne ricevono meno. Alcuni vendono euro per comprare altre valute con rendimenti più alti. Risultato tipico: **l'euro si indebolisce**, e la coppia EUR/USD scende. Non serve indovinare tutto: basta capire il meccanismo per non sentirti spaesato davanti a un movimento improvviso.
:::

## Cosa compri davvero quando "compri" EUR/USD

Qui c'è un punto che quasi nessuno spiega ai principianti. Quando apri una posizione sul tuo broker su EUR/USD **non stai comprando fisicamente degli euro** e non ti arriveranno mai sul conto in banconote. Nella maggior parte dei casi stai operando con un **CFD** (*Contract for Difference*, contratto per differenza): un accordo con il broker in cui guadagni o perdi la differenza tra il prezzo di apertura e quello di chiusura, moltiplicata per la dimensione della posizione.

Vantaggi: puoi partire con poco capitale grazie alla leva, puoi guadagnare sia se il prezzo sale (*long*) sia se scende (*short*), e non devi gestire nulla di fisico. Svantaggi: la leva amplifica anche le perdite e sei esposto al **rischio del broker** (per questo, come vedremo, è fondamentale sceglierne uno regolamentato).

- **Posizione long (acquisto):** scommetti che la valuta base si rafforzi. Compri EUR/USD a 1,1000 e chiudi a 1,1050: hai guadagnato 50 pip.
- **Posizione short (vendita):** scommetti che la valuta base si indebolisca. Vendi EUR/USD a 1,1000 e chiudi a 1,0950: hai guadagnato 50 pip.

La possibilità di operare "al ribasso" con la stessa facilità dell'acquisto è una delle grandi differenze rispetto al risparmio tradizionale.

## Gli orari: quando si muove davvero

Il mercato è aperto da domenica sera a venerdì sera, ma **non è sempre ugualmente vivo**. Le quattro grandi sessioni sono Sydney, Tokyo, Londra e New York. I momenti con più volume (e quindi più movimento e spread più bassi) sono quelli in cui si sovrappongono Londra e New York, in pratica il primo pomeriggio in Italia. Dedicheremo una lezione intera alle sessioni, ma per ora ricorda che *operare a caso a qualsiasi ora è uno dei modi più rapidi per pagare spread inutili e prendere movimenti senza senso*.

## La verità scomoda sui numeri

Qualcuno ti dirà che nel forex "si guadagnano migliaia di euro al giorno". Qualcun altro che "il 95% perde". La realtà è che **la grande maggioranza dei trader retail perde denaro**: i broker europei sono obbligati per legge a dichiararlo nelle proprie pagine, e la percentuale di conti in perdita si aggira in genere intorno al 70-80%.

Non ti raccontiamo questo per scoraggiarti, ma perché è l'informazione più importante di tutto il corso. La stragrande maggioranza perde per tre motivi ben precisi, tutti evitabili: rischia troppo per operazione, opera senza un piano scritto, si lascia guidare dalle emozioni. Nei prossimi moduli ti daremo gli strumenti per non finire in quella maggioranza. Ma parti sapendolo.

:::warning Regola d'oro dell'inizio
Non operare con soldi che ti servono per vivere, per l'affitto o per le bollette. Il capitale che usi deve essere denaro che puoi permetterti di perdere senza che la tua vita cambi. Parti in demo, poi con una cifra piccola. Il ritorno più alto, all'inizio, è imparare.
:::

## In sintesi

- Il forex è il mercato dei cambi: decentralizzato (OTC), enorme, liquido, aperto 24 ore su 24 da lunedì a venerdì.
- Il prezzo di una valuta dipende soprattutto da tassi di interesse, inflazione, crescita, flussi di capitale e sentiment.
- Come privato quasi sempre operi in CFD: non possiedi le valute, scommetti sulla differenza di prezzo, sia al rialzo sia al ribasso.
- La maggior parte dei trader retail perde: non per sfortuna, ma per rischio eccessivo, assenza di piano ed emotività.
- Il tuo obiettivo iniziale non è guadagnare: è imparare e proteggere il capitale.

## Esercizio pratico

1. Apri un grafico di EUR/USD (su TradingView o sulla piattaforma demo del tuo broker) e individua a che ora il prezzo si muove di più durante la giornata.
2. Apri il [calendario economico](page:calendario) del sito nella sezione Calendario e scegli un annuncio ad alto impatto di questa settimana. Dopo l'evento guarda il grafico e scrivi in due righe cosa è successo al prezzo.
3. Scrivi con parole tue, senza copiare, perché una valuta può rafforzarsi. Se riesci a spiegarlo a un amico, hai capito.

?? Come operi, nella maggior parte dei casi, sul forex da privato? || Compri fisicamente le valute e le ricevi sul conto | Operi con CFD, guadagnando o perdendo la differenza di prezzo | Compri azioni di una banca centrale || 2 || Il trader retail opera quasi sempre con CFD: non c'è consegna fisica della valuta, si scommette sulla variazione di prezzo, al rialzo o al ribasso.
?? Quale fattore muove in genere di più una valuta? || Il colore del grafico | I tassi di interesse decisi dalla banca centrale | Il numero di trader retail connessi || 2 || I tassi di interesse determinano il rendimento di una valuta e quindi i flussi di capitale. Sono il primo fattore da guardare.
?? Cosa significa che il forex è un mercato OTC? || Che è aperto solo di notte | Che non ha un'unica sede: è una rete di banche e intermediari | Che è vietato ai privati || 2 || OTC significa "fuori dal banco": le contrattazioni avvengono in una rete elettronica e non in una borsa centralizzata.
?? Qual è il vero obiettivo di chi inizia? || Raddoppiare il conto in un mese | Imparare e proteggere il capitale | Trovare il segnale perfetto || 2 || All'inizio la priorità è imparare e sopravvivere: chi protegge il capitale ha il tempo di diventare bravo.`
    ),

    lesson(
      "coppie-di-valute-e-quotazioni",
      "Coppie di valute, bid, ask e spread: come si legge una quotazione",
      "Come funzionano le coppie, cosa sono valuta base e quotata, come nasce lo spread e quali sono tutti i costi nascosti di un'operazione.",
      `Aprendo una piattaforma di trading vedrai una lista di simboli tipo EUR/USD, GBP/JPY, AUD/CAD, con due numeri accanto. Sembra un codice segreto ma è molto più semplice di quanto pare. In questa lezione impari a leggere una quotazione senza esitazioni e a capire **quanto ti costa davvero ogni operazione**, un aspetto che i principianti sottovalutano sempre e che, a lungo andare, decide chi resta a galla.

## Perché si scambiano in coppia

Una valuta non ha un valore assoluto: ha un valore *rispetto a un'altra*. Non ha senso dire "l'euro vale 1", ma ha senso dire "un euro vale 1,10 dollari". Per questo nel forex si opera sempre su **coppie**: comprare una valuta significa contemporaneamente venderne un'altra.

Ogni coppia si scrive con due codici di tre lettere separati da una barra:

- **EUR/USD**: euro contro dollaro statunitense
- **GBP/USD**: sterlina britannica contro dollaro
- **USD/JPY**: dollaro contro yen giapponese

La prima valuta è la **valuta base**, la seconda è la **valuta quotata** (o di controvalore). La quotazione ti dice **quante unità della valuta quotata servono per comprare una unità della valuta base**.

:::example Leggiamo insieme
EUR/USD = 1,1000 significa: 1 euro costa 1,10 dollari. Se sul grafico il prezzo sale a 1,1050, l'euro *si è rafforzato* (costa di più) oppure, detto in altro modo, il dollaro si è indebolito. Se compri EUR/USD, guadagni quando sale; se vendi, guadagni quando scende.
:::

## Le famiglie di coppie

Non tutte le coppie sono uguali: differiscono per volumi, spread e comportamento.

| Categoria | Cosa sono | Esempi | Caratteristiche |
|---|---|---|---|
| Major | Tutte contro il dollaro USA, le più scambiate | EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD, NZD/USD | Spread bassi, molta liquidità, ideali per iniziare |
| Minor (cross) | Senza il dollaro, tra le altre valute importanti | EUR/GBP, EUR/JPY, GBP/JPY, AUD/JPY | Spread un po' maggiori, movimenti anche ampi |
| Exotic | Una major contro una valuta emergente | USD/TRY, USD/ZAR, USD/MXN | Spread alti, forti oscillazioni, rischio elevato |

Per un principiante la regola è semplice: **inizia con una o due major** (EUR/USD è la più studiata e con lo spread più basso) e impara a conoscerle bene invece di saltare da una coppia all'altra.

## Bid, ask e spread: dove nasce il costo

Guardando il tuo broker vedrai due prezzi per ogni coppia, per esempio **1,10000 / 1,10012**. Non sono un errore.

- **Bid (denaro):** il prezzo a cui *puoi vendere*. È il più basso dei due.
- **Ask (lettera):** il prezzo a cui *puoi comprare*. È il più alto.
- **Spread:** la differenza tra i due. Qui 0,00012, cioè 1,2 pip.

Pensa a un cambiavalute in aeroporto: ti compra gli euro a un prezzo e te li rivende a un prezzo leggermente più alto. La differenza è il suo guadagno. Il broker fa lo stesso, e lo spread è **il costo d'ingresso di ogni operazione**.

Ecco perché appena apri una posizione a mercato sei subito in leggera perdita: se compri all'ask 1,10012 ma potresti vendere solo al bid 1,10000, ti trovi sotto di 1,2 pip. Il prezzo deve muoversi di almeno quella distanza a tuo favore prima che tu vada in pareggio.

:::warning Un errore da principiante
Molti guardano solo il prezzo "in mezzo" del grafico e dimenticano lo spread. Se fai molte operazioni brevi (scalping) su una coppia con spread alto, i costi possono mangiarsi buona parte del guadagno. Prima di scegliere una strategia calcola sempre quanto pesa lo spread sul tuo obiettivo.
:::

### Perché lo spread cambia

Non è fisso (a meno che il broker non offra spread fissi). Tende ad **allargarsi** nei momenti in cui c'è poca liquidità (notte, chiusura settimanale, festività) o molta incertezza (annunci economici ad alto impatto). Spesso in questi frangenti lo vedrai raddoppiare o quintuplicare per pochi secondi. È una delle ragioni per cui operare in prossimità di un annuncio importante è rischioso per un principiante.

## Gli altri costi che pagherai

Oltre allo spread, un'operazione può avere altri costi:

- **Commissioni.** Alcuni conti (detti *Raw* o *ECN*) hanno spread molto bassi ma applicano una commissione fissa per lotto negoziato. Confronta sempre il costo *totale*: spread + commissione.
- **Swap (o rollover).** Se tieni una posizione aperta oltre la chiusura giornaliera (di solito le 22 ora italiana), paghi o incassi un interesse legato alla differenza di tassi tra le due valute. Può essere positivo o negativo, ed è più rilevante per operazioni che durano giorni o settimane.
- **Slippage.** È la differenza tra il prezzo a cui volevi entrare e quello a cui sei stato eseguito, tipica dei momenti molto veloci. Può essere sia a tuo sfavore sia a tuo favore, ma nelle news importanti tende a farti male.

## Come si leggono i decimali

Quasi tutte le coppie sono quotate con **quattro decimali** (1,1000), tranne quelle con lo yen, che ne usano due (150,25). Molti broker aggiungono un quinto (o terzo) decimale, detto **pipette**, che vale un decimo di pip. Dunque 1,10012 è un prezzo con pipette. Nella prossima lezione vedremo cosa sono i pip e come si trasformano in denaro.

## Tassi incrociati: come nascono i cross

Ti chiedi come si forma il prezzo di una coppia come EUR/GBP, dove non c'è il dollaro? Lo ricava incrociando due major. Se EUR/USD = 1,1000 e GBP/USD = 1,2500, allora EUR/GBP = 1,1000 / 1,2500 = 0,8800. Non devi calcolarlo a mano (lo fa la piattaforma), ma capire che ogni cross deriva da due major ti aiuta a vedere perché, per esempio, quando il dollaro si muove in modo forte anche molti cross si muovono in modo correlato.

## Guarda i cambi dal vivo

Questa tabella (di TradingView) mostra i tassi di cambio reali tra le principali valute, aggiornati in tempo reale. Leggila come una matrice: la valuta in riga contro quella in colonna. Trova EUR/USD, GBP/USD e USD/JPY e confronta con quello che hai appena imparato su base e quotata.

@@crossrates | Tassi di cambio reali tra le principali valute.

## In sintesi

- Si opera sempre in coppie: la valuta base è la prima, la quotata la seconda.
- Il prezzo indica quante unità della valuta quotata servono per una unità della base.
- Bid è il prezzo di vendita, ask quello di acquisto: la differenza è lo spread, il costo d'ingresso.
- Oltre allo spread ci sono commissioni, swap e slippage. Valuta sempre il costo totale.
- Per iniziare, concentrati su una o due major.

## Esercizio pratico

1. Sul conto demo del tuo broker confronta lo spread di EUR/USD, GBP/JPY e USD/TRY alle 9:00, alle 15:00 e alle 23:00 (ora italiana). Annota i numeri.
2. Calcola quanto costa in denaro aprire 0,10 lotti su ciascuna coppia, usando il [calcolatore del valore del pip](tool:pip-value).
3. Scrivi quale coppia sceglieresti per iniziare e perché.

?? In EUR/USD, qual è la valuta base? || USD | EUR | Nessuna delle due || 2 || La prima valuta della coppia è la base: il prezzo indica quanti dollari servono per un euro.
?? Cos'è lo spread? || La commissione fissa del broker | La differenza tra ask e bid | Il movimento in pip di un giorno || 2 || Lo spread è la differenza tra prezzo di acquisto (ask) e di vendita (bid) e rappresenta un costo implicito.
?? Quando tende ad allargarsi lo spread? || In presenza di forte liquidità | Nei momenti di poca liquidità o di annunci importanti | Solo il lunedì || 2 || Con poca liquidità o molta incertezza i fornitori di prezzi allargano i margini.
?? Quale categoria è consigliata a chi inizia? || Exotic | Major | Cross a leva alta || 2 || Le major hanno spread bassi e molta liquidità: sono le più adatte per imparare.`
    ),

    lesson(
      "pip-lotti-e-leva",
      "Pip, lotti, leva e margine: i numeri che ti salvano il conto",
      "Come si misura un movimento in pip, quanto vale in denaro, come funzionano lotti, leva e margine, con esempi e calcoli passo passo.",
      `Se c'è una lezione da non saltare è questa. Pip, lotti, leva e margine sono i **quattro numeri** che decidono quanto guadagni o perdi con ogni operazione. Chi non li capisce bene apre posizioni troppo grandi, riceve un *margin call* e ti dice che "il forex è una truffa". La verità è che non aveva capito le unità di misura. Le impariamo bene, con calcoli veri.

## Il pip: l'unità di misura del movimento

Il **pip** (*percentage in point*) è la più piccola variazione "standard" di prezzo di una coppia. Nella maggior parte dei casi è la **quarta cifra decimale**:

- EUR/USD passa da 1,1000 a 1,1001 → si è mosso di **1 pip**.
- Da 1,1000 a 1,1025 → **25 pip**.

Per le coppie con lo yen il pip è la **seconda cifra decimale**: USD/JPY da 150,00 a 150,01 è 1 pip.

Molti broker mostrano un decimale in più, il **pipette** (un decimo di pip). Quindi 1,10005 significa mezzo pip sopra 1,1000. Non farti confondere: conta sempre dalla quarta cifra (la seconda per lo yen).

:::key Perché servono i pip
Il pip permette di parlare di movimenti in modo confrontabile: "ho preso 30 pip" significa la stessa cosa a prescindere da quanto hai investito. Poi, in base alla dimensione della posizione, i pip si trasformano in denaro.
:::

## Il lotto: quanto è grande la tua posizione

Il lotto è l'unità di **dimensione** di una posizione:

| Tipo | Lotti | Unità della valuta base |
|---|---|---|
| Standard | 1,00 | 100.000 |
| Mini | 0,10 | 10.000 |
| Micro | 0,01 | 1.000 |

Più è grande il lotto, più valgono i pip. Per una coppia dove il dollaro è la valuta quotata (come EUR/USD) e con conto in dollari, vale questa regola pratica:

| Dimensione | Valore di 1 pip |
|---|---|
| 1,00 lotto | 10 $ |
| 0,10 lotti | 1 $ |
| 0,01 lotti | 0,10 $ |

:::example Un calcolo vero
Compri 0,20 lotti di EUR/USD a 1,1000 e chiudi a 1,1030 (+30 pip). Un pip a 0,20 lotti vale 2 $ (10 $ × 0,20). Guadagno: 30 × 2 = **60 $**. Se invece il prezzo scendesse a 1,0970 (−30 pip), perderesti 60 $. Il rischio è simmetrico: dipende solo da quanti pip e da quanti lotti.
:::

Per calcolare il valore del pip con qualsiasi coppia e con la valuta del tuo conto usa il [calcolatore del valore del pip](tool:pip-value): tiene conto anche del cambio.

## La leva: un moltiplicatore a doppio taglio

La **leva finanziaria** ti permette di controllare una posizione più grande del capitale che hai. Se hai leva 1:30 e depositi 1.000 €, puoi aprire posizioni fino a **30.000 €** di valore nominale.

Sembra un regalo, e infatti attira tutti. Ma la leva non crea denaro: **amplifica i risultati**, sia positivi sia negativi. Con una leva alta un movimento piccolo contro di te produce una perdita grande in rapporto al capitale.

Nell'Unione Europea, per i clienti retail, l'ESMA limita la leva: **1:30 sulle coppie major**, 1:20 su minor e oro, 1:10 sulle materie prime e 1:2 sulle criptovalute. I broker esteri possono offrire 1:500 o più: è un segnale di allarme, non un vantaggio.

:::warning La leva non è il rischio
Ti serve che questo concetto si scolpisca: **il rischio reale di un'operazione non dipende dalla leva, ma dalla dimensione della posizione e dalla distanza dello stop loss**. Con leva 1:30 puoi rischiare lo 0,5% del conto o il 30%: dipende da quanti lotti apri. La leva è solo il limite massimo che il broker ti consente.
:::

## Il margine: la garanzia bloccata

Il **margine** è la somma che il broker "congela" sul tuo conto per tenere aperta una posizione. Non è un costo: torna disponibile quando chiudi. Si calcola così:

**Margine = (lotti × 100.000 × prezzo) ÷ leva**

:::example Margine passo passo
Vuoi aprire 0,50 lotti di EUR/USD a 1,1000 con leva 1:30 su un conto in dollari.
Valore nominale: 0,50 × 100.000 × 1,1000 = 55.000 $.
Margine richiesto: 55.000 ÷ 30 = **1.833 $**.
Se il tuo conto è di 3.000 $, ti restano 1.167 $ di **margine libero** per assorbire le perdite. Non moltissimo: se il prezzo va contro di te, si riduce in fretta.
:::

Puoi controllare i numeri con il [calcolatore di margine](tool:margin).

## Margin call e stop out

Ogni broker fissa due soglie basate sul **livello di margine** (equity ÷ margine usato × 100):

- **Margin call:** un avviso (di solito al 100%): il tuo margine libero è finito, non puoi aprire nuove posizioni.
- **Stop out:** la chiusura forzata delle posizioni, di solito quando il livello scende al 50% (per i clienti retail europei l'ESMA prevede la chiusura al 50% del margine).

Ecco perché non conviene mai usare tutto il margine disponibile: una piccola oscillazione ti espellerebbe dal mercato, spesso nel punto peggiore.

## Quanto rischiare davvero: anticipazione

Hai visto come pip, lotti e leva si legano. Nella lezione sulla gestione del rischio impareremo a scegliere la dimensione della posizione **partendo da quanto sei disposto a perdere** e non da quanto la leva ti permette di aprire. Ti anticipo la formula, che userai in ogni singola operazione:

**Lotti = (capitale × rischio %) ÷ (stop loss in pip × valore del pip per lotto)**

Con 5.000 €, rischio 1% (50 €), stop di 25 pip e pip da 10 € per lotto: 50 ÷ (25 × 10) = 0,20 lotti. Prova subito col [calcolatore di lotti](tool:position-size).

## In sintesi

- Il pip è la quarta cifra decimale (la seconda per lo yen): misura il movimento.
- Il lotto misura la dimensione: 1 lotto = 100.000 unità. Il valore di un pip dipende dal lotto.
- La leva amplifica risultati e perdite: il limite è dato dal broker, il rischio reale dalla tua size.
- Il margine è la garanzia bloccata; con troppa esposizione arrivano margin call e stop out.
- La size si calcola dallo stop, non dalla leva.

## Esercizio pratico

1. Calcola il valore di 1 pip per 0,30 lotti di EUR/USD e per 0,30 lotti di USD/JPY (usa il calcolatore).
2. Calcola il margine richiesto per 1 lotto di EUR/USD con leva 1:30 e con leva 1:10. Cosa cambia? E il rischio?
3. Con un conto da 2.000 € stabilisci di rischiare l'1%: quanti lotti apri con uno stop da 20 pip?

?? Un movimento di EUR/USD da 1,1000 a 1,1040 quanti pip è? || 4 | 40 | 400 || 2 || Si conta dalla quarta cifra decimale: da 1,1000 a 1,1040 sono 40 pip.
?? Con 0,10 lotti su EUR/USD (conto in dollari) 1 pip vale circa: || 0,10 $ | 1 $ | 10 $ || 2 || 1 lotto vale circa 10 $ a pip, dunque 0,10 lotti valgono circa 1 $ a pip.
?? Da cosa dipende il rischio reale di un'operazione? || Dalla leva massima del broker | Dalla dimensione della posizione e dallo stop loss | Dall'orario || 2 || La leva è solo un limite: il rischio effettivo dipende da quanti lotti apri e da dove metti lo stop.
?? Cosa succede allo stop out? || Il broker ti regala margine | Le posizioni vengono chiuse in automatico | Il conto si raddoppia || 2 || Se il livello di margine scende sotto la soglia stabilita, il broker chiude le posizioni per limitare le perdite.`
    ),

    lesson(
      "broker-conti-e-piattaforme",
      "Broker, conti e piattaforme: come scegliere senza farsi fregare",
      "Regolamentazione, tipi di conto, costi reali, tipi di esecuzione, protezioni per il cliente e come riconoscere un broker da cui stare lontano.",
      `Il broker è il tuo **partner operativo**, ma anche il tuo principale rischio non legato al mercato: è a lui che affidi il denaro. Scegliere bene significa dormire tranquillo; scegliere male vuol dire rischiare di non rivedere i tuoi soldi. Questa lezione ti dà i criteri concreti per valutarne uno, senza slogan e senza bonus da rincorrere.

## Cosa fa un broker

Il broker ti dà accesso al mercato: ti fornisce la piattaforma, i prezzi e la possibilità di aprire e chiudere posizioni. In cambio guadagna su spread e commissioni. Esistono due modelli principali:

- **Market maker (dealing desk).** Il broker si pone come controparte delle tue operazioni: quando tu compri, è come se lui vendesse a te. Ha un conflitto di interessi potenziale (se tu perdi, lui guadagna) ma, se regolamentato, deve garantire esecuzioni corrette.
- **ECN / STP (no dealing desk).** Il broker inoltra i tuoi ordini a fornitori di liquidità esterni. Spread spesso più bassi con commissione fissa, esecuzione più trasparente.

Non esiste un modello "buono" in assoluto: conta la serietà, la regolamentazione e la qualità dell'esecuzione.

## Regolamentazione: il criterio numero uno

Un broker serio è **autorizzato e vigilato da un'autorità**. In Europa le principali sono:

- **CySEC** (Cipro): molti broker europei sono autorizzati qui e operano nell'UE con il "passaporto" europeo.
- **Consob** (Italia) e **BaFin** (Germania), **AMF** (Francia): autorità nazionali.
- **FCA** (Regno Unito) e **ASIC** (Australia): tra le più rigorose a livello mondiale.

Come verificare:

1. Sul sito del broker cerca il numero di licenza in fondo alla pagina.
2. **Controlla quel numero sul sito ufficiale dell'autorità**, non fidarti di ciò che c'è scritto sul sito del broker. Le truffe usano spesso nomi clonati di broker veri.
3. Verifica che l'entità con cui apri il conto (società e paese) sia quella regolamentata, non una società offshore collegata.

:::warning Segnali di allarme
Diffida di chi promette rendimenti garantiti, di chi ti contatta per telefono o sui social senza che tu abbia chiesto nulla, di chi offre leva 1:1000 o bonus enormi in cambio di un deposito, di chi non ti fa prelevare senza "pagare una tassa". Se qualcosa suona troppo bello, lo è.
:::

## Le protezioni che devi cercare

Un broker europeo regolamentato deve garantirti, per legge:

- **Segregazione dei fondi:** il tuo denaro è tenuto separato da quello del broker.
- **Protezione dal saldo negativo:** non puoi perdere più di quanto hai depositato.
- **Fondo di garanzia:** in molti paesi esistono schemi di compensazione (per esempio fino a 20.000 € presso il fondo cipriota per i clienti CySEC, 85.000 £ nel Regno Unito con il FSCS), utili solo in caso di insolvenza del broker.
- **Avvertenza sui rischi** con la percentuale di clienti in perdita.

## Tipi di conto

- **Demo:** denaro virtuale, prezzi reali. Indispensabile per imparare.
- **Standard:** spread un po' più larghi, nessuna commissione. Semplice per iniziare.
- **Raw / ECN:** spread molto bassi con una commissione per lotto. Conviene se fai molte operazioni.
- **Cent / micro:** permettono di operare con importi molto piccoli.

## Come valutare i costi

Non confrontare solo lo spread pubblicizzato ("da 0,0 pip!"). Calcola il costo **totale per lotto** su un'operazione tipica:

:::example Confronto reale
Conto A (standard): spread medio EUR/USD 1,2 pip, nessuna commissione. Costo per 1 lotto = 1,2 pip × 10 $ = 12 $.
Conto B (raw): spread 0,2 pip + commissione 7 $ a lotto (andata e ritorno). Costo = 0,2 × 10 + 7 = 9 $.
Il conto B costa meno... ma solo se fai molte operazioni e se lo spread reale è davvero quello dichiarato. Verifica sempre nei momenti di volatilità.
:::

Guarda anche depositi e prelievi (costi, tempi, metodi), la qualità dell'assistenza e le recensioni su fonti indipendenti (con giudizio: molte recensioni sono sponsorizzate).

## Le piattaforme

- **MetaTrader 4 / 5 (MT4, MT5):** lo standard del retail. Grafici, indicatori, automazione con gli Expert Advisor. MT5 è più moderna e completa.
- **cTrader:** interfaccia più curata, molto usata sui conti ECN.
- **TradingView:** non è un broker ma la migliore piattaforma per l'analisi grafica; molti broker consentono di operare da lì.
- **App mobile:** utili per monitorare, meno adatte a operare con precisione.

Prova la demo di almeno due broker e scegli quella in cui ti trovi meglio. Impara le basi: come cambiare timeframe, inserire un ordine, impostare stop e target, leggere lo storico.

## Prima di depositare

1. Verifica licenza e denominazione societaria sul sito dell'autorità.
2. Apri una demo e prova esecuzione e spread in orari diversi.
3. Leggi le condizioni su prelievi, inattività e commissioni.
4. Deposita una cifra minima, fai un prelievo di prova. Un broker serio ti paga senza problemi.
5. Attiva l'autenticazione a due fattori sul tuo profilo.

:::key Ricorda
Il broker è un servizio, non un amico. Non ti deve regalare nulla e non deve promettere nulla. Sceglilo come sceglieresti una banca: per affidabilità, trasparenza e costi.
:::

## Nota su questo sito

GoForexHub può contenere link di affiliazione verso broker partner: se apri un conto tramite i nostri link riceviamo una commissione, senza alcun costo aggiuntivo per te. Non ti diciamo mai che un broker sia "il migliore per tutti": valuta con i criteri sopra, che valgono per qualsiasi intermediario, anche per quelli che non sono nostri partner.

## In sintesi

- Scegli il broker prima di tutto per regolamentazione, verificata sul sito dell'autorità.
- Cerca segregazione dei fondi, protezione dal saldo negativo e trasparenza.
- Confronta il costo totale (spread + commissioni), non lo slogan.
- Parti da una demo, poi deposita poco e fai un prelievo di prova.
- Diffida di bonus, garanzie di guadagno e pressioni commerciali.

## Esercizio pratico

1. Scegli due broker, trova il numero di licenza di entrambi e verificalo sul sito dell'autorità.
2. Apri due conti demo e confronta lo spread di EUR/USD in tre orari diversi.
3. Compila una tabella con costi, protezioni, piattaforme e assistenza. Alla fine scrivi quale sceglieresti e perché.

?? Dove devi controllare la licenza di un broker? || Solo sul sito del broker | Sul sito ufficiale dell'autorità di vigilanza | Nei commenti sui social || 2 || Le società fraudolente clonano licenze e nomi: la verifica va fatta alla fonte, sul sito dell'autorità.
?? Cosa significa protezione dal saldo negativo? || Il broker copre le perdite ulteriori: non puoi perdere più di quanto depositato | Il broker ti garantisce i guadagni | Il broker chiude il conto ogni sera || 1 || È una tutela obbligatoria in UE per i clienti retail: la perdita massima è il capitale depositato.
?? Quale di questi è un segnale d'allarme? || Licenza verificabile | Promessa di rendimenti garantiti | Prelievi in tempi chiari || 2 || Nessuno può garantire rendimenti nei mercati: chi lo fa sta cercando di ingannarti.
?? Prima di depositare somme importanti, cosa conviene fare? || Prelevare subito il minimo | Depositare poco e fare un prelievo di prova | Accettare il bonus più alto || 2 || Un piccolo deposito con prelievo di prova ti mostra tempi e affidabilità del broker prima di esporti.`
    ),

    lesson(
      "tipi-di-ordine",
      "Tipi di ordine: come entrare, uscire e proteggerti",
      "Ordini a mercato, limit e stop, stop loss, take profit, trailing stop e OCO: cosa fanno, quando usarli e gli errori più comuni.",
      `Sai già cosa sono coppie, pip e lotti. Ora il passo pratico: **come si entra e si esce da una posizione**. Sulla piattaforma vedrai molte opzioni con nomi strani (buy limit, sell stop, trailing...). In realtà si riducono a poche idee. Capirle bene ti evita ordini sbagliati che, nei momenti di fretta, costano cari.

## Il punto di partenza: cosa vuoi ottenere

Ogni ordine risponde a due domande: **a che prezzo voglio entrare?** e **cosa faccio se va male / se va bene?** Da qui nascono due famiglie: gli ordini di *ingresso* e quelli di *protezione e uscita*.

## Ordini a mercato

Un ordine **a mercato** (*market order*) si esegue subito al prezzo corrente. Compri all'ask, vendi al bid. È il più semplice e rapido. Va bene quando vuoi entrare adesso e non ti importa di qualche frazione di pip.

Rischio: nei momenti molto veloci (annunci economici, aperture) il prezzo eseguito può differire da quello che vedevi. È lo **slippage**.

## Ordini pendenti

Un ordine **pendente** è un'istruzione da eseguire *quando il prezzo raggiunge un certo livello*. Sono quattro, e conviene ragionare per logica invece di impararli a memoria:

| Ordine | Quando si attiva | Logica |
|---|---|---|
| Buy limit | Il prezzo scende fino al livello | Compri a prezzo migliore (più basso) aspettando un ritracciamento |
| Sell limit | Il prezzo sale fino al livello | Vendi a prezzo migliore (più alto) aspettando un ritracciamento |
| Buy stop | Il prezzo sale rompendo il livello | Compri quando "conferma" la forza al rialzo (breakout) |
| Sell stop | Il prezzo scende rompendo il livello | Vendi quando "conferma" la debolezza (breakdown) |

:::example Come ragionare
EUR/USD è a 1,1000 e vedi una resistenza a 1,1050. Se pensi che, rompendola, il prezzo proseguirà al rialzo, piazzi un **buy stop** a 1,1052. Se invece pensi che a 1,1050 il prezzo rimbalzi verso il basso, piazzi un **sell limit** a 1,1048. Stesso livello, due idee opposte, due ordini diversi.
:::

Il vantaggio degli ordini pendenti: non devi stare davanti allo schermo, e scegli il prezzo di ingresso con calma. Lo svantaggio: il prezzo potrebbe non arrivare mai, oppure eseguirti in un momento in cui lo scenario è cambiato. Ricorda di cancellare quelli che non hanno più senso.

## Stop loss: l'ordine che ti salva la vita

Lo **stop loss (SL)** chiude la posizione automaticamente se il prezzo va contro di te fino a un livello prestabilito. È lo strumento che rende il rischio *definito e calcolabile*: sai in anticipo quanto perdi al massimo.

Regole fondamentali:

1. **Mettilo sempre**, nel momento in cui apri l'operazione. Non "dopo, se serve".
2. **Mettilo dove la tua idea è invalidata**, non dove ti fa comodo. Se compri perché il prezzo ha rimbalzato su un supporto, lo stop va sotto quel supporto (con un piccolo margine), non a caso.
3. **Non allontanarlo** quando il prezzo si avvicina. È l'errore più devastante: trasforma una perdita piccola e prevista in una grande.
4. Considera lo **spread** e la volatilità: uno stop troppo stretto viene colpito dal normale rumore.

:::warning L'errore che brucia i conti
"Non metto lo stop, tanto se scende ancora resto dentro finché torna." Molti conti sono finiti così: una perdita piccola non gestita diventa una perdita enorme, e con la leva può arrivare allo stop out. Lo stop non è un fallimento: è il costo di fare questo lavoro.
:::

## Take profit

Il **take profit (TP)** chiude la posizione al raggiungimento dell'obiettivo. Ti evita di guardare il grafico ogni secondo e di farti prendere dall'avidità (o dalla paura) al momento di uscire. Il TP nasce da un'analisi: per esempio un'area dove ci si aspetta una resistenza, o una distanza pari a 2 volte lo stop (rapporto rischio/rendimento 1:2).

## Trailing stop

Il **trailing stop** è uno stop che segue il prezzo a una distanza fissa man mano che la posizione va in profitto. Se compri a 1,1000 con trailing di 30 pip e il prezzo sale a 1,1100, lo stop sale a 1,1070; se poi il prezzo torna indietro, esci a 1,1070.

Pro: protegge i profitti e lascia correre i vincenti. Contro: un ritracciamento normale può stopparti proprio prima della ripartenza. Funziona bene nei trend forti, peggio nei mercati laterali.

## Altri strumenti utili

- **Break even:** spostare lo stop al prezzo d'ingresso quando la posizione è in profitto, eliminando il rischio. Attenzione a non farlo troppo presto: spesso il prezzo ritorna sul livello prima di ripartire.
- **Chiusura parziale:** chiudere una parte (per esempio metà) al primo target e lasciare il resto. Riduce lo stress e blocca un guadagno.
- **OCO (One Cancels the Other):** due ordini collegati: quando uno si attiva, l'altro si cancella. Utile per gestire un breakout in entrambe le direzioni.

## Un ordine, passo dopo passo

Facciamo un esempio completo di un acquisto a mercato con protezioni:

1. Il conto è di 5.000 $ e decidi di rischiare l'1%: **50 $**.
2. Compri EUR/USD a 1,1000. Vedi un supporto a 1,0980: lo stop va a 1,0975 (25 pip di stop).
3. Calcoli i lotti: 50 ÷ (25 × 10) = **0,20 lotti**.
4. Fissi il take profit a 1,1050, cioè 75 pip (rapporto 1:3).
5. Se il prezzo va a 1,1050 guadagni 150 $; se scende a 1,0975 perdi 50 $. Tutto deciso *prima*, a mente fredda.

:::key La regola dei "3 numeri"
Prima di premere il tasto devi sapere tre numeri: **dove entro, dove esco se sbaglio, dove esco se ho ragione**. Se non li hai, non stai operando: stai scommettendo.
:::

## Gli errori più comuni

- Confondere limit e stop (sbagliare direzione dell'ordine).
- Inserire stop o take profit invertiti (su un acquisto lo stop deve stare *sotto* l'ingresso).
- Dimenticare ordini pendenti aperti.
- Operare al volo senza calcolare la size.
- Spostare lo stop per "dare respiro" alla posizione.

## In sintesi

- Ordine a mercato: subito, al prezzo corrente. Pendente: al raggiungimento di un livello.
- Buy limit/sell limit entrano su ritracciamento; buy stop/sell stop entrano su rottura.
- Lo stop loss va sempre inserito, dove l'idea è invalidata, e non va allontanato.
- Il take profit e il trailing stop gestiscono l'uscita; break even e parziali riducono il rischio.
- Prima di ogni ordine: dove entro, dove esco se sbaglio, dove esco se ho ragione.

## Esercizio pratico

1. Sul conto demo apri un ordine a mercato con SL e TP, poi un buy limit e un sell stop.
2. Prova a inserire volutamente uno stop nella posizione sbagliata per vedere come reagisce la piattaforma.
3. Calcola la size di un ordine di prova con il [calcolatore di lotti](tool:position-size).

?? Vuoi comprare se il prezzo rompe al rialzo una resistenza. Quale ordine usi? || Buy limit | Buy stop | Sell stop || 2 || Il buy stop si attiva quando il prezzo sale fino al livello: è l'ordine da breakout rialzista.
?? Dove va messo lo stop loss? || Dove ti fa comodo per non perdere | Dove la tua idea è invalidata | A 5 pip sempre || 2 || Lo stop deve stare oltre il punto in cui lo scenario non è più valido, non a distanza casuale.
?? Cosa fa un trailing stop? || Sposta lo stop dietro al prezzo man mano che va in profitto | Chiude sempre a pareggio | Raddoppia la posizione || 1 || Segue il prezzo a distanza fissa per proteggere i guadagni.
?? Cos'è lo slippage? || Una commissione mensile | La differenza tra prezzo richiesto ed eseguito | Un tipo di ordine || 2 || Nei momenti veloci l'esecuzione può avvenire a un prezzo diverso da quello visto.`
    ),
  ],
};
