import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Modulo 1 — Capire l'oro",
  summary: "Che cos'è XAUUSD e come si calcola la posizione, che cosa muove l'oro, gli orari in cui si muove e le notizie che lo spostano.",
  lessons: [
    lesson(
      "cos-e-xauusd-e-come-si-calcola",
      "Cos'è XAUUSD e come si calcola la posizione",
      "Cosa si negozia davvero, dimensione del contratto, valore di un movimento, margine e calcolo del lotto sull'oro.",
      `**XAUUSD** è il prezzo di un'oncia troy d'oro espresso in dollari americani ("XAU" è il codice dell'oro, "USD" il dollaro). Sulla maggior parte delle piattaforme per privati non compri oro fisico: negozi un **CFD**, un contratto che replica il prezzo e ti fa guadagnare o perdere la differenza tra ingresso e uscita. Lo scambi con leva, e l'oro è molto più volatile della maggior parte delle coppie di valute. Per questo la prima cosa da imparare è **quanto vale ogni movimento sul tuo conto**.

## La dimensione del contratto

Sulla maggior parte dei broker, **1 lotto standard di XAUUSD corrisponde a 100 once**. Significa che:

- se il prezzo si muove di **1 $**, la posizione di 1 lotto guadagna o perde **100 $**;
- con 0,10 lotti, un movimento di 1 $ vale 10 $;
- con 0,01 lotti, un movimento di 1 $ vale 1 $.

Verifica sempre la specifica del contratto nella tua piattaforma (campo "dimensione del contratto"): non tutti i broker sono uguali.

## Ragiona in dollari di movimento, non in "pip"

La quotazione dell'oro ha di solito due decimali (per esempio 3984,25). Il significato di "pip" o "punto" sull'oro **non è uniforme**: per alcuni broker un pip vale 0,10 $, per altri 0,01 $. Per evitare confusioni, ragiona in **dollari di movimento di prezzo**: "lo stop è a 10 $ dall'ingresso". Il resto si calcola da lì.

## Calcolare il lotto

La formula è quella che già conosci: **lotti = rischio in denaro ÷ (distanza dello stop in dollari × 100)**.

:::example Capitale 10.000 $, rischio 1% = 100 $
Stop a 10 $: lotti = 100 ÷ (10 × 100) = **0,10 lotti**.
Stop a 6 $: 100 ÷ (6 × 100) = 0,166 → **0,16 lotti** (arrotondando per difetto: rischio reale 96 $).
Stop a 25 $: 100 ÷ (25 × 100) = **0,04 lotti**.
Più lo stop è largo, più il lotto si riduce: sull'oro stop larghi sono frequenti, e quindi i lotti sono piccoli.
:::

Se il tuo conto è in euro, converti il risultato (il valore di 1 $ di movimento è in dollari): usa il [calcolatore di lotti](tool:position-size) e controlla il risultato.

## Margine: quanto capitale blocca una posizione

L'oro è un contratto "grosso". Con il prezzo a 3.984 $, il valore nominale di 1 lotto è 3.984 × 100 = **398.400 $**; con 0,10 lotti è 39.840 $.

| Leva | Margine per 0,10 lotti |
|---|---|
| 1:20 (limite tipico per clienti retail europei sull'oro) | 1.992 $ |
| 1:100 | 398 $ |

Sono numeri che mostrano l'altra faccia della leva: una posizione da 0,10 lotti è piccola per il rischio (con stop a 10 $, 100 $ di perdita), ma ha un valore nominale di quasi 40.000 $, e un movimento del 5% (circa 200 $ di prezzo) equivale a 2.000 $ di profitto o perdita. Per questo sull'oro il lotto va calcolato **dallo stop**, mai a sensazione.

## Costi: spread e swap

- **Spread:** sull'oro è più ampio che sulle principali coppie e cambia durante la giornata (si allarga alle aperture di sessione, durante le notizie e attorno alla chiusura giornaliera del broker). Controllalo prima di entrare.
- **Swap:** se tieni la posizione aperta di notte, il broker applica un costo o un accredito (spesso negativo sull'acquisto). Guardalo nelle condizioni del conto se pensi di tenere i trade più di un giorno.

## Come "si legge" il prezzo dell'oro

L'oro è quotato in dollari: quando il dollaro si rafforza, di norma l'oro (per chi compra in altre valute) costa di più e tende a scendere, e viceversa; ne parliamo nella prossima lezione. Per ora ricorda che i movimenti di XAUUSD sono spesso **ampi**: in una giornata normale il prezzo può muoversi di decine di dollari. Se uno stop da 10 $ ti sembra largo, confrontalo con l'intervallo medio dell'oro nel periodo (lo misurerai con l'ATR, nella lezione sulla volatilità).

## In sintesi

- XAUUSD è il prezzo di un'oncia d'oro in dollari; sui conti retail si negozia un CFD.
- Di solito 1 lotto = 100 once: 1 $ di movimento = 100 $ per lotto. Verifica le specifiche del tuo broker.
- Ragiona in dollari di movimento di prezzo: la definizione di "pip" sull'oro non è uniforme.
- Lotti = rischio ÷ (stop in dollari × 100); stop larghi implicano lotti piccoli.

## Esercizio pratico

1. Controlla nella tua piattaforma la dimensione del contratto e il margine richiesto per 0,10 lotti di XAUUSD.
2. Calcola il lotto per uno stop di 8 $, 15 $ e 30 $ con il tuo capitale e il tuo rischio.
3. Osserva lo spread di XAUUSD in tre momenti della giornata e annotalo.

?? Quanto vale 1 $ di movimento su 0,10 lotti di XAUUSD (100 once per lotto)? || 1 $ | 10 $ | 100 $ || 2 || 0,10 × 100 once = 10 once: 1 $ per oncia = 10 $.
?? Capitale 10.000, rischio 1%, stop a 10 $: lotti? || 0,01 | 0,10 | 1,00 || 2 || 100 ÷ (10 × 100) = 0,10 lotti.
?? Perché ragionare in dollari di movimento? || Perché il pip sull'oro non ha la stessa definizione su tutti i broker | Perché i pip non esistono | Perché è obbligatorio || 1 || Per i broker un pip può valere 0,10 $ o 0,01 $: i dollari di prezzo sono univoci.
?? Cosa succede al lotto quando lo stop si allarga? || Aumenta | Diminuisce, a parità di rischio | Resta uguale || 2 || A rischio costante, più stop significa meno lotti.`
    ),

    lesson(
      "cosa-muove-l-oro",
      "Cosa muove l'oro: i fattori da conoscere (e i loro limiti)",
      "Dollaro, tassi reali, inflazione, banche centrali, rischio geopolitico e flussi: come influenzano l'oro e perché nessun fattore funziona sempre.",
      `Capire cosa muove l'oro non ti permette di prevederlo (nessuno ci riesce con costanza), ma ti evita di essere colto di sorpresa e ti aiuta a leggere il contesto. Una premessa onesta: **le relazioni tra l'oro e i suoi fattori sono tendenze, non leggi.** Funzionano per periodi e poi smettono di funzionare, e a volte più fattori spingono in direzioni opposte.

## Il dollaro

L'oro è quotato in dollari. Quando il dollaro si rafforza, l'oro costa di più per chi usa altre valute e la domanda tende a diminuire: storicamente c'è una relazione inversa tra l'**indice del dollaro (DXY)** e l'oro. Guardare il DXY accanto all'oro è un controllo utile. Ma la relazione si rompe spesso: in periodi di forte tensione l'oro e il dollaro possono salire insieme, perché sono entrambi rifugi.

## I tassi di interesse, soprattutto quelli reali

L'oro non paga interessi né dividendi. Quando i rendimenti sono alti, tenere oro ha un **costo opportunità** maggiore: per questo l'oro tende a soffrire quando salgono i rendimenti, e a beneficiare quando scendono. Conta soprattutto il **tasso reale** (il rendimento nominale meno l'inflazione attesa): se i rendimenti reali scendono, l'oro di solito è più sostenuto. Per questo l'oro reagisce così tanto alle decisioni della Banca centrale americana (la Fed) e ai suoi comunicati.

## L'inflazione

L'oro è considerato una protezione dall'inflazione, ma il legame è meno lineare di come lo si racconta. Un dato sull'inflazione più alto delle attese può far salire l'oro (timore per il potere d'acquisto) o farlo scendere (se fa pensare che la Fed alzerà i tassi). Conta cosa il mercato si aspetta dalla **politica monetaria**, più che il dato in sé.

## Rischio geopolitico e rifugio

In periodi di paura (guerre, crisi finanziarie, incertezza politica) gli investitori cercano rifugi e l'oro spesso sale. Il movimento può essere veloce e, quando la tensione rientra, altrettanto veloce a rientrare. Operare "sulla notizia" geopolitica è difficile: arriva senza orario e gli spread si allargano.

## Le banche centrali e la domanda fisica

Le banche centrali acquistano oro per le loro riserve: è una domanda di lungo periodo che può sostenere i prezzi. Anche la domanda fisica (gioielleria, investimento in lingotti e monete) incide, in particolare in alcuni grandi mercati. Sono fattori che agiscono su **mesi e anni**, non sulle ore: per un'operazione intraday sono contesto, non segnale.

## I flussi e il posizionamento

Fondi, ETF sull'oro e posizioni dei grandi operatori nei futures influenzano i prezzi, e i dati sul posizionamento sono pubblici con ritardo. Posizioni molto affollate in una direzione rendono l'oro vulnerabile a inversioni improvvise.

## Come usare tutto questo in pratica

1. **Come contesto, non come segnale.** Prima della sessione chiediti: dollaro e rendimenti stanno salendo o scendendo? Ci sono eventi (Fed, dati) oggi?
2. **Conferma sul grafico.** Una tesi fondamentale non sostituisce il livello di ingresso, lo stop e il rischio.
3. **Aspettati che i fattori entrino in conflitto.** Dollaro in rafforzamento e tensioni geopolitiche possono tirare l'oro in direzioni opposte; in quel caso il grafico decide.
4. **Non innamorarti di una tesi.** "L'oro deve salire perché c'è inflazione" è un'opinione, e lo stop serve a ricordartelo.

## Una scheda di controllo mattutina

| Domanda | Dove guardare |
|---|---|
| Come si muove il dollaro? | Indice del dollaro, EUR/USD |
| Come si muovono i rendimenti? | Rendimenti dei titoli di stato USA |
| Ci sono eventi oggi? | Calendario economico |
| Il prezzo è vicino a un livello importante? | Grafico H4/D1 |

Non servono più di cinque minuti, e ti dicono se la giornata è "tranquilla" o ad alto rischio di movimenti improvvisi.

## In sintesi

- Dollaro, tassi reali, inflazione, rischio geopolitico, banche centrali e flussi influenzano l'oro.
- Sono tendenze che vanno e vengono, non leggi: a volte spingono in direzioni opposte.
- I fattori di fondo sono contesto; l'ingresso e lo stop si decidono sul grafico.
- Una scheda di controllo di cinque minuti prima della sessione ti evita sorprese.

## Esercizio pratico

1. Per una settimana, ogni mattina annota direzione di dollaro, rendimenti e oro: quando la relazione tiene e quando no?
2. Scrivi tre eventi del calendario che, per l'oro, sono "da non operare" e perché.
3. Prepara la tua scheda mattutina con le quattro domande.

?? Che relazione c'è di solito tra dollaro e oro? || Inversa, ma è una tendenza che si rompe spesso | Sempre diretta | Nessuna || 1 || In periodi di tensione possono salire insieme: sono entrambi rifugi.
?? Perché i tassi reali contano per l'oro? || Perché l'oro non paga interessi: con rendimenti alti tenerlo ha un costo opportunità | Perché l'oro paga dividendi | Non contano || 1 || Se i rendimenti reali scendono l'oro di solito è più sostenuto.
?? I fattori fondamentali sono segnali di ingresso? || Sì | No: sono contesto, l'ingresso e lo stop si decidono sul grafico | Solo quelli geopolitici || 2 || Le tesi fondamentali non sostituiscono livelli, stop e rischio.
?? Un dato sull'inflazione sopra le attese fa salire l'oro? || Sempre | Non necessariamente: dipende da cosa implica per la politica della Fed | Mai || 2 || Può essere letto come timore per i prezzi o come segnale di tassi più alti.`
    ),

    lesson(
      "sessioni-e-orari-dell-oro",
      "Sessioni e orari dell'oro: quando si muove e quando conviene operare",
      "Asia, Londra, New York e la sovrapposizione, come cambiano volatilità e spread, e come scegliere le tue ore senza trasformare il trading in un lavoro notturno.",
      `L'oro si negozia quasi ventiquattr'ore al giorno, cinque giorni a settimana, ma **non si muove allo stesso modo a ogni ora.** La volatilità e la liquidità cambiano con le sessioni di Asia, Londra e New York. Conoscere i ritmi della giornata ti permette di scegliere quando operare, e quando stare fermo.

## Le tre sessioni

| Sessione | Cosa tende a succedere |
|---|---|
| **Asia** (Tokyo, Sydney, ma anche Cina e India per l'oro fisico) | Di solito più tranquilla e con movimenti più contenuti, con range che spesso poi vengono rotti a Londra |
| **Londra** | Entrano molti operatori: aumentano volume e volatilità, spesso si stabilisce la direzione della giornata. Londra è un centro storico del mercato dell'oro fisico |
| **New York** | Si sovrappone a Londra nella prima parte, quando escono i dati americani; qui avvengono molti dei movimenti più ampi |

La **sovrapposizione Londra-New York** è di norma la parte più attiva della giornata: più liquidità, ma anche movimenti rapidi.

## Gli orari in Italia

Gli orari precisi dipendono dall'ora legale (che in Europa e negli Stati Uniti cambia in settimane diverse), quindi prendi questi riferimenti come indicativi e verifica sul tuo calendario:

- l'apertura di **Londra** cade intorno alle 9:00 ora italiana;
- i dati economici americani escono tipicamente alle **14:30 ora italiana** (le 8:30 di New York);
- la sovrapposizione Londra-New York è tra le circa 14:30 e le 17:30 ora italiana;
- il mercato dell'oro chiude il venerdì in serata e riapre la domenica sera; il passaggio giornaliero del broker avviene in molti casi intorno alle 23:00 ora italiana (le 17:00 di New York), quando lo spread può allargarsi.

Per il trading conta più la **logica** che l'orario esatto: i momenti più volatili sono le aperture di sessione e le notizie.

## Cosa fare con questa informazione

1. **Scegli due o tre ore al giorno** in cui sei lucido e puoi seguire il mercato: tradare l'oro "sempre" non è una strategia, è un modo di stancarsi.
2. **Fuori orario non hai posizioni a mercato** che non puoi seguire. Se hai ordini limit o stop con scadenza, ok; ma non lasciare trade aperti senza controllo.
3. **Occhio ai cambi di regime:** i movimenti di Londra possono invertire i movimenti dell'Asia; non dare per scontato che la direzione della notte continui.
4. **Spread nelle ore morte:** nelle ore a bassa liquidità lo spread aumenta, e i tuoi stop stretti si pagano di più.

## Un'osservazione utile: le "caccia agli stop"

In molti metodi (compresi quelli di struttura e liquidità di cui parla il corso avanzato) si osserva che il prezzo spesso **raccoglie la liquidità** al di sopra dei massimi o al di sotto dei minimi della sessione precedente, soprattutto vicino alle aperture, per poi riprendere un'altra direzione. È un'ipotesi di lettura, non una legge: va verificata sui tuoi dati. Ma è un buon motivo per non mettere lo stop esattamente sul massimo/minimo evidente e per non entrare nei primi minuti dopo l'apertura di una sessione.

## Costruire il tuo calendario di sessione

| Fascia | Cosa fai |
|---|---|
| Prima di Londra | Preparazione: livelli, calendario, contesto |
| Apertura di Londra (primi 15-30 minuti) | Osservi, non operi: spread e rumore |
| Mattinata | Finestra di operatività principale, se il setup c'è |
| Pausa | Niente trade, revisione del mattino |
| Pre-dati e sovrapposizione | Solo se hai un piano per le notizie (lezione successiva) |
| Sera | Chiusura, diario, nessun trade nuovo |

## In sintesi

- L'oro si muove diversamente nelle sessioni: Asia più calma, Londra e New York (e la loro sovrapposizione) più attive.
- Gli orari in Italia dipendono dall'ora legale: usali come riferimento, verificali.
- Scegli due o tre ore al giorno in cui sei lucido; non operare l'oro "sempre".
- Evita i primi minuti delle aperture e non lasciare posizioni a mercato che non puoi seguire.

## Esercizio pratico

1. Per cinque giorni annota, per ogni ora della tua giornata, quanto si è mosso l'oro (massimo meno minimo): dove sono le ore più attive?
2. Scegli le tue ore di operatività e scrivile nel regolamento.
3. Segna lo spread di XAUUSD alle 9:00, 14:30 e 23:00 e confrontalo.

?? Qual è di norma la parte più attiva della giornata sull'oro? || La sessione asiatica | La sovrapposizione Londra-New York | Il fine settimana || 2 || Più liquidità e dati americani: i movimenti sono più ampi.
?? A che ora escono tipicamente i dati americani, ora italiana? || 9:00 | 14:30 | 23:00 || 2 || Le 8:30 di New York corrispondono di norma alle 14:30 italiane.
?? Come scegli le ore di operatività? || Tutte, per non perdere occasioni | Due o tre ore in cui sei lucido e puoi seguire il mercato | Solo di notte || 2 || Operare sempre non è una strategia: è stanchezza.
?? Perché evitare di entrare nei primi minuti dopo un'apertura? || Perché il mercato è chiuso | Perché spread e rumore sono maggiori e il prezzo spesso fa movimenti di raccolta di liquidità | Perché è vietato || 2 || Il rapporto segnale/rumore è peggiore.`
    ),

    lesson(
      "le-notizie-che-spostano-l-oro",
      "Le notizie che spostano l'oro: come comportarsi",
      "I dati e gli eventi che muovono di più XAUUSD, come funziona una reazione tipica e le regole pratiche per non farsi male.",
      `Alcune notizie muovono l'oro in pochi secondi di decine di dollari. È in quei momenti che gli spread si allargano, gli stop vengono eseguiti peggio del previsto e chi non ha un piano perde molto più di quanto voleva. Conoscere il calendario e avere una regola chiara è la miglior protezione.

## Gli eventi che contano di più per l'oro

| Evento | Perché conta | Frequenza |
|---|---|---|
| **Decisione sui tassi della Fed (FOMC)** e relativa conferenza stampa | Cambia le attese sui tassi e sul dollaro | Circa otto volte l'anno |
| **Verbali della Fed (minutes)** | Rivelano la discussione interna | Dopo ogni riunione |
| **Inflazione USA (CPI) e prezzi alla produzione** | Influenzano le attese sulla politica monetaria | Mensile |
| **PCE (inflazione preferita dalla Fed)** | Come sopra | Mensile |
| **Occupazione (Non-Farm Payrolls)** | Misura la salute del lavoro, molto seguito | Primo venerdì del mese, di solito |
| **Sussidi di disoccupazione settimanali** | Indicatore rapido sul mercato del lavoro | Settimanale |
| **Interventi di membri della Fed** | Possono spostare le attese | Irregolare |
| **Eventi geopolitici** | Domanda di rifugio | Imprevedibile |

Controlla ogni mattina il calendario economico del sito: gli eventi ad alto impatto sono segnalati, nel tuo fuso orario.

## Come reagisce l'oro, tipicamente

Non c'è una reazione unica. Uno schema frequente: al momento dell'uscita il prezzo fa un **primo movimento brusco** (spesso in una direzione, poi nell'altra), con spread larghi; poi, nei minuti e nelle ore successive, il mercato "digerisce" il dato e può stabilire un movimento diverso dal primo. Il primo impulso inganna: molti trader entrano nel verso sbagliato e vengono presi nello stop.

## Le tre scelte possibili (e quella consigliata ai principianti)

1. **Stare fuori.** Niente nuove posizioni nei 15-30 minuti prima e dopo l'evento; è la scelta più semplice e di solito la migliore per chi sta imparando.
2. **Ridurre l'esposizione.** Se hai già un trade aperto, valuta di chiudere in parte, portare lo stop a pareggio se già in profitto, o ridurre il lotto.
3. **Operare la notizia.** Richiede esperienza, un piano preciso e accettare slippage e spread molto ampi. Non è per principianti, e comunque con rischio ridotto.

Se un segnale delle sale arriva vicino a una notizia di alto impatto, la tua checklist (controllo spread e notizie) deve prevalere: **saltare è una risposta valida**.

## Cosa può andare storto

- **Slippage:** uno stop a 10 $ può essere eseguito a 14 $ o più.
- **Spread:** può moltiplicarsi più volte in pochi secondi, e un ordine limit non sempre viene eseguito come ti aspetti.
- **Requote o rifiuto** di ordini su alcune piattaforme durante il picco.
- **Doppio movimento:** il prezzo tocca il tuo stop, poi torna nella direzione che avevi previsto. È un classico e non puoi eliminarlo, puoi solo evitare l'esposizione.

## Preparare la giornata

La sera prima, o al mattino, scrivi gli eventi del giorno e due cose:

- **Fascia vietata** (per esempio: nessun trade da mezz'ora prima a mezz'ora dopo).
- **Cosa fai con eventuali posizioni aperte** (lasciare, ridurre, chiudere).

Se un evento non è nel calendario (notizie improvvise), la regola è la stessa: se lo spread esplode o il prezzo accelera in modo anomalo, non entri e non rincorri.

## Dopo la notizia

Non c'è fretta di entrare subito: lascia che il mercato mostri la direzione che sceglie, e che lo spread torni normale. Spesso le migliori occasioni ben definite si presentano **dopo** il caos, con un contesto più chiaro, non durante.

## In sintesi

- FOMC, CPI, PCE, occupazione, sussidi e interventi della Fed sono gli eventi che muovono di più l'oro.
- Il primo movimento dopo l'uscita spesso inganna; spread e slippage esplodono.
- La scelta più semplice è stare fuori: niente nuove posizioni in una fascia attorno all'evento.
- Scrivi in anticipo fascia vietata e gestione delle posizioni aperte.

## Esercizio pratico

1. Guarda il calendario della settimana e segna gli eventi che per l'oro ritieni più rilevanti, con la tua fascia vietata.
2. Prendi un grafico dell'ultimo evento di alto impatto e osserva: cosa ha fatto il prezzo nei primi 5 minuti e nella mezz'ora successiva?
3. Scrivi cosa fai con una posizione già aperta quando manca mezz'ora a un evento.

?? Quale scelta è più semplice per chi sta imparando, nei minuti di una notizia ad alto impatto? || Operare con più lotto | Stare fuori | Mettere lo stop più stretto || 2 || Spread e slippage esplodono: la protezione migliore è non essere esposti.
?? Cos'è il "doppio movimento"? || Un tipo di ordine | Il prezzo tocca il tuo stop e poi va nella direzione che prevedevi | Il doppio dello spread || 2 || È un classico dei momenti di notizia e non si elimina: si evita l'esposizione.
?? Quando spesso si presentano le occasioni più chiare dopo una notizia? || Nei primi secondi | Dopo il caos, quando lo spread è normale e il contesto più chiaro | Mai || 2 || Meglio lasciare che il mercato mostri la direzione.
?? Un segnale arriva vicino a una notizia importante. Cosa fai? || Entro subito | Applico la checklist: saltare è una risposta valida | Raddoppio il lotto || 2 || Spread e notizie sono due controlli della checklist.`
    ),
  ],
};
