import { lesson, type CourseModule } from "../../types";

export const m3: CourseModule = {
  title: "Modulo 3 — Rischio, numeri e mente",
  summary: "La parte che decide chi sopravvive: quanto rischiare, come calcolare la size, perché rischio/rendimento e aspettativa contano più della percentuale di vincite, come gestire la testa e come tenere un diario che funziona.",
  lessons: [
    lesson(
      "gestione-del-rischio-per-principianti",
      "Gestione del rischio: la lezione più importante di tutto il corso",
      "Quanto rischiare per operazione, come calcolare la size passo passo, i limiti giornalieri e le regole che tengono vivo il conto.",
      `Se dovessi salvare una sola lezione di tutto il corso, sarebbe questa. Nessuna strategia vince sempre: **quello che decide se sopravvivi è quanto perdi quando hai torto**. Un trader mediocre con un'ottima gestione del rischio può durare anni e imparare; uno bravissimo con un rischio folle salta al primo colpo di sfortuna. Qui trasformiamo il concetto in regole scritte e in calcoli veri.

## Perché la gestione del rischio viene prima di tutto

Immagina di avere un sistema che vince il 50% delle volte, con guadagno e perdita uguali. Sembra buono. Ma se rischi il 10% del conto a operazione, bastano **cinque perdite di fila** (una cosa normalissima, statisticamente frequente) per perdere circa il 41% del capitale. Se invece rischi l'1%, con le stesse cinque perdite ne perdi il 5%. Lo stesso identico sistema: nel primo caso sei fuori gioco, nel secondo continui tranquillo.

:::key Il principio
La probabilità di una serie di perdite non dipende da quanto sei bravo: dipende dal caso. Quello che puoi controllare è **quanto ti costa ogni perdita**. Il tuo primo compito è restare in gioco abbastanza a lungo da imparare.
:::

## La regola del rischio per operazione

Decidi **prima** quanta parte del conto sei disposto a perdere in una singola operazione. I professionisti di solito rischiano tra lo **0,25% e il 2%**, molto spesso intorno all'1% o meno. Da principiante parti dallo **0,5-1%**.

Con 5.000 €:

| Rischio | Perdita massima per operazione | 5 perdite di fila | 10 perdite di fila |
|---|---|---|---|
| 0,5% | 25 € | circa −2,5% | circa −4,9% |
| 1% | 50 € | circa −4,9% | circa −9,6% |
| 2% | 100 € | circa −9,6% | circa −18,3% |
| 5% | 250 € | circa −22,6% | circa −40,1% |
| 10% | 500 € | circa −41% | circa −65% |

(Valori calcolati ricomponendo le perdite sul capitale residuo.) Guardando la tabella, capisci perché i principianti che rischiano il 5-10% "per fare in fretta" saltano dopo poche settimane.

## Come calcolare la size, passo passo

La size (i lotti) si ricava **dallo stop loss**, non dall'istinto. Ecco la procedura, sempre uguale:

1. **Decidi il rischio in denaro:** capitale × rischio %. Con 5.000 € e 1% = 50 €.
2. **Decidi lo stop in pip** in base al grafico (sotto un supporto, oltre il rumore), non alla comodità. Esempio: 25 pip.
3. **Trova il valore del pip** per lotto (per EUR/USD e conto in dollari, circa 10 $).
4. **Calcola i lotti:** rischio ÷ (stop in pip × valore del pip). 50 ÷ (25 × 10) = **0,20 lotti**.

:::example Lo stesso rischio, stop diversi
Conto 5.000 €, rischio 1% = 50 €.
- Stop di 10 pip → 50 ÷ (10 × 10) = 0,50 lotti.
- Stop di 25 pip → 50 ÷ (25 × 10) = 0,20 lotti.
- Stop di 50 pip → 50 ÷ (50 × 10) = 0,10 lotti.
Il rischio in denaro è **sempre 50 €**. Cambia la dimensione della posizione. È così che lo stop lo decide il mercato, e tu ti adatti con la size.
:::

Puoi fare tutti i calcoli con il [calcolatore di lotti](tool:position-size): inserisci capitale, rischio e stop e ti dà la size.

## Lo stop loss viene dal grafico, non dal portafoglio

Un errore diffusissimo: "Voglio rischiare poco, quindi metto lo stop a 5 pip". Se il rumore normale del mercato è di 10 pip, verrai stoppato continuamente senza motivo. Lo stop va dove **la tua idea è invalidata** (lezione sugli ordini). Se quel punto è lontano, non stringi lo stop: **riduci i lotti**. Così il rischio in denaro resta lo stesso.

Puoi aiutarti con l'ATR (lezione sugli indicatori): uno stop di 1,5-2 volte l'ATR sta fuori dal rumore ordinario.

## Il rischio totale: attenzione alle posizioni multiple

Se hai più operazioni aperte contemporaneamente, il rischio si somma. Regole di buon senso:

- **Rischio totale aperto** non oltre il 2-3% del conto (per esempio non più di due o tre operazioni da 1%).
- **Attenzione alle correlazioni:** due operazioni su EUR/USD e GBP/USD sono quasi la stessa idea (lezione precedente): trattale come una sola per il calcolo del rischio.
- **Non aggiungere** a una posizione perdente per "mediare": è il modo più classico per trasformare una perdita piccola in una disastrosa.

## Limiti giornalieri, settimanali e mensili

Oltre al rischio per singola operazione, imposta dei limiti "di sicurezza":

- **Perdita massima giornaliera:** per esempio 2-3% del conto. Raggiunta, si chiude la piattaforma per il giorno.
- **Numero massimo di operazioni al giorno:** per esempio 2 o 3, per evitare l'overtrading.
- **Perdita massima settimanale:** per esempio 5%. Raggiunta, si fa una pausa e si rivede il diario.
- **Perdita massima mensile:** per esempio 8-10%: se la raggiungi, torni in demo e capisci cosa non funziona.

Questi limiti proteggono dal tuo peggior nemico nelle giornate storte: **tu stesso**, che vuoi "rifarti".

## La perdita non è lineare: il recupero

Se perdi il 10% servono +11,1% per tornare in pari. Se perdi il 20%, +25%. Se perdi il 50%, ti serve un **+100%**. Più il buco è profondo, più è difficile uscirne. Per questo la priorità assoluta è **non fare buchi profondi**. Puoi vedere la tabella completa con il [calcolatore di drawdown](tool:drawdown).

## Cosa NON fare mai

- **Aumentare la size dopo una perdita** per recuperare (revenge trading).
- **Spostare lo stop** più lontano perché "il prezzo tornerà".
- **Operare senza stop** perché tanto "lo controllo io".
- **Usare tutto il margine** disponibile.
- **Rischiare soldi che ti servono** per vivere.

## Il tuo "regolamento del rischio"

Scrivilo su un foglio, fallo diventare una legge. Un esempio:

1. Rischio per operazione: 0,75% del conto.
2. Massimo 2 operazioni aperte, rischio totale massimo 1,5%.
3. Stop loss sempre inserito, mai spostato più lontano.
4. Perdita massima giornaliera 2%: raggiunta, stop per oggi.
5. Dopo 3 perdite di fila: pausa fino al giorno dopo.
6. Perdita massima settimanale 5%: pausa e revisione del diario.

## In sintesi

- La gestione del rischio decide se sopravvivi: una serie di perdite è inevitabile, ma il suo costo lo scegli tu.
- Rischia una piccola percentuale per operazione (0,5-1% all'inizio).
- Size = rischio in denaro ÷ (stop in pip × valore del pip). Se lo stop è largo, riduci i lotti, non lo stringi.
- Somma il rischio delle posizioni aperte e considera le correlazioni.
- Imposta limiti giornalieri/settimanali e un regolamento scritto.

## Esercizio pratico

1. Con il tuo capitale (anche demo) scrivi il tuo regolamento del rischio in sei righe.
2. Calcola con il [calcolatore di lotti](tool:position-size) la size per tre operazioni con stop di 15, 30 e 60 pip, mantenendo lo stesso rischio.
3. Simula su un foglio 10 perdite di fila con rischio 1% e con rischio 5%: guarda dove finisce il conto.

?? Con quale calcolo si determina la size? || A sensazione | Rischio in denaro ÷ (stop in pip × valore del pip) | Dal saldo del broker || 2 || La size si ricava dallo stop e dal rischio scelto, non dall'istinto.
?? Se il tuo stop deve essere più largo del previsto, cosa fai? || Lo stringi per non rischiare troppo | Riduci i lotti mantenendo lo stesso rischio in denaro | Aumenti i lotti || 2 || Lo stop lo decide il grafico; tu adatti la dimensione della posizione.
?? Dopo una perdita del 50% quanto serve per tornare in pari? || +50% | +100% | +25% || 2 || Da 100 a 50: per tornare a 100 devi raddoppiare, cioè +100%.
?? Cos'è la "mediazione" di una posizione perdente? || Aggiungere lotti alla posizione che va male, e di solito è pericolosa | Chiuderla subito | Un tipo di stop || 1 || Aumentare l'esposizione su un'idea che sta sbagliando è uno dei modi più rapidi per bruciare il conto.`
    ),

    lesson(
      "rischio-rendimento-e-aspettativa",
      "Rischio/rendimento e aspettativa: la matematica che ti dice se un sistema funziona",
      "Rapporto rischio/rendimento, percentuale di vincite, aspettativa in R, profit factor, drawdown e perché non serve avere ragione spesso.",
      `Ti dirò una cosa che sorprende quasi tutti: **puoi sbagliare più spesso di quanto hai ragione e guadagnare lo stesso**. E puoi avere ragione il 70% delle volte e perdere soldi. La differenza la fa una sola cosa: la matematica del rapporto tra quanto guadagni quando vinci e quanto perdi quando sbagli. Capirla ti libera dall'ossessione di "azzeccare tutto" e ti dà un modo obiettivo di giudicare qualsiasi strategia.

## Il rapporto rischio/rendimento (R:R)

Il **rischio/rendimento** confronta quanto puoi perdere con quanto puoi guadagnare in un'operazione. Si misura come rapporto tra la distanza del target e quella dello stop.

- Stop 30 pip, target 60 pip → R:R = **1:2** (rischio 1 per guadagnare 2).
- Stop 20 pip, target 20 pip → 1:1.
- Stop 30 pip, target 90 pip → 1:3.

Per comodità si usa la lettera **R** come unità di misura del rischio: uno stop preso = **−1R**. Un target a 2 volte lo stop = **+2R**. Con questa unità puoi confrontare operazioni di dimensioni e valute diverse.

## Il punto di pareggio: quanto devi vincere?

La percentuale minima di operazioni vincenti per non perdere è:

**Win rate di pareggio = 1 ÷ (1 + R:R)**

| Rapporto R:R | Win rate di pareggio |
|---|---|
| 1:0,5 | 66,7% |
| 1:1 | 50% |
| 1:1,5 | 40% |
| 1:2 | 33,3% |
| 1:3 | 25% |
| 1:4 | 20% |

Con un R:R di 1:2 ti basta vincere **una operazione su tre** per essere in pareggio (prima dei costi). Questo cambia tutto: se hai un sistema che punta a 2R, puoi permetterti di sbagliare il 60% delle volte e restare in positivo.

Puoi provare i numeri con il [calcolatore rischio/rendimento](tool:risk-reward).

## L'aspettativa (expectancy)

Il rapporto da solo non basta: devi combinarlo con la percentuale di vincite reale. L'**aspettativa** è il guadagno medio per operazione, in R:

**Aspettativa = (% vincite × R medio delle vincite) − (% perdite × R medio delle perdite)**

:::example Due sistemi a confronto
**Sistema A:** vince il 60% delle volte, ma guadagna in media +0,5R e perde −1R.
Aspettativa = 0,6 × 0,5 − 0,4 × 1 = 0,30 − 0,40 = **−0,10R** per operazione. Nonostante il 60% di vincite, **perde soldi**.
**Sistema B:** vince solo il 35% delle volte, ma guadagna +3R e perde −1R.
Aspettativa = 0,35 × 3 − 0,65 × 1 = 1,05 − 0,65 = **+0,40R** per operazione. Con solo il 35% di vincite **guadagna**.
Su 100 operazioni rischiando 50 € a operazione: il sistema A perde circa 500 €, il B guadagna circa 2.000 €.
:::

Un sistema è interessante se ha **aspettativa positiva** su un campione ampio e con costi inclusi. Attenzione: quel "+0,40R" è una **media**; nel breve puoi avere serie lunghe di perdite anche con un ottimo sistema.

## Perdite consecutive: quante ne puoi aspettare

Anche un sistema valido ha serie negative. La probabilità di *n* perdite di fila con una percentuale di perdite *p* è approssimativamente *pⁿ*. Con il 60% di operazioni perdenti (sistema al 40% di vincite):

| Perdite di fila | Probabilità per ogni "tentativo" |
|---|---|
| 3 | 21,6% |
| 5 | 7,8% |
| 8 | 1,7% |
| 10 | 0,6% |

Su centinaia di operazioni, una serie da 8-10 perdite è tutt'altro che rara. Per questo il rischio per operazione deve essere piccolo: con l'1% a operazione, 10 perdite di fila costano circa il 10% del conto, che è sopportabile. Con il 5% no.

## Altre misure utili

- **Profit factor:** somma dei guadagni ÷ somma delle perdite (in valore assoluto). Sopra 1 il sistema guadagna; valori tra 1,3 e 2 sono considerati buoni. Valori altissimi su pochi dati sono sospetti.
- **Drawdown massimo:** la perdita massima dal picco del capitale. Ti dice se saresti in grado di sopportare quel sistema.
- **R medio per operazione:** l'aspettativa. È il dato più importante.

## L'incertezza del campione

Se hai fatto 20 operazioni e ne hai vinte 12 (60%), non sai quanto vale davvero il tuo sistema: con pochi dati l'errore statistico è enorme. Con 100 operazioni e il 50% di vincite osservate, la percentuale "vera" potrebbe essere comodamente tra il 40% e il 60%. Regola pratica: **non trarre conclusioni prima di almeno 50-100 operazioni** registrate con regole fisse.

## Perché non serve avere ragione spesso

Molti principianti inseguono una percentuale alta di vincite perché "sentirsi nel giusto" è piacevole. Ma chiudere subito i guadagni e lasciare correre le perdite (per non "sbagliare") è il modo per costruire un sistema con R:R sfavorevole. Un buon sistema **accetta di sbagliare spesso** ma limita le perdite e lascia correre i profitti.

:::warning Il tranello dell'alta percentuale
Se vinci l'80% delle volte ma le perdite sono 5 volte i guadagni, sei in perdita: 0,8 × 1 − 0,2 × 5 = −0,2R. Le strategie che vendono "90% di vincite" molto spesso nascondono perdite rare ma enormi. Chiedi sempre: **qual è il rapporto e qual è il drawdown?**
:::

## In sintesi

- Il R:R confronta rischio e guadagno potenziale; misura tutto in R (−1R lo stop, +2R un target doppio).
- Win rate di pareggio = 1 ÷ (1 + R:R): con R:R 1:2 basta il 33%.
- L'aspettativa = %vincite × R vincita − %perdite × R perdita: se positiva, il sistema guadagna in media.
- Anche un buon sistema ha serie di perdite: dimensiona il rischio di conseguenza.
- Servono almeno 50-100 operazioni per giudicare, con costi inclusi.

## Esercizio pratico

1. Prendi le tue ultime 30 operazioni (anche demo) e segna il risultato di ciascuna in R.
2. Calcola percentuale di vincite, R medio delle vincite, R medio delle perdite e aspettativa.
3. Con il [calcolatore rischio/rendimento](tool:risk-reward) verifica quale win rate ti serve per andare in pareggio con il tuo R:R tipico.

?? Con R:R 1:2, qual è il win rate di pareggio (senza costi)? || 50% | 33,3% | 20% || 2 || 1 ÷ (1+2) = 33,3%: vincendo un'operazione su tre sei in pareggio.
?? Un sistema con 60% di vincite può perdere soldi? || No, mai | Sì, se le perdite medie superano i guadagni medi | Solo in demo || 2 || Conta l'aspettativa: se vinci poco e perdi tanto, il 60% non basta.
?? Cos'è l'aspettativa in R? || Il guadagno medio per operazione, in multipli del rischio | Il massimo guadagno mensile | Lo spread || 1 || È la media dei risultati in R: se positiva, il sistema guadagna nel lungo periodo.
?? Dopo quante operazioni ha senso giudicare un sistema? || Dopo 3 | Dopo 5 | Dopo almeno 50-100 registrate con regole fisse || 3 || Con pochi dati l'errore statistico è troppo alto per trarre conclusioni.`
    ),

    lesson(
      "psicologia-del-trading",
      "Psicologia del trading: il vero avversario sei tu",
      "Paura, avidità, FOMO, revenge trading, overtrading: perché la mente ti tradisce e come costruire abitudini e regole che la tengono a bada.",
      `Puoi avere la miglior strategia del mondo e distruggere il conto in una settimana, perché il trading mette sotto pressione esattamente le parti del cervello che ti fanno sbagliare: paura di perdere, voglia di rifarsi, eccitazione della vincita. Non è debolezza personale: è **neurobiologia**. La buona notizia è che si può imparare a gestirla, non con la forza di volontà (che si esaurisce) ma con **regole e abitudini** che decidono al posto tuo quando sei sotto stress.

## Perché il trading ci mette in difficoltà

Il cervello è fatto per sopravvivere nella savana, non per gestire probabilità e rischio finanziario. Alcune tendenze naturali giocano contro di te:

- **Avversione alla perdita:** una perdita fa più male di quanto un guadagno equivalente faccia piacere (circa il doppio, secondo la ricerca di Kahneman e Tversky). Per questo si tende a chiudere troppo presto i profitti (per "blindarli") e a tenere troppo a lungo le perdite (per non "realizzarle").
- **Eccesso di fiducia:** dopo tre vincite ci si sente invincibili e si aumenta il rischio; dopo tre perdite si perde fiducia e si rinuncia ai buoni setup.
- **Bias di conferma:** si vedono solo i segnali che confermano ciò che vogliamo.
- **Gioco d'azzardo:** l'incertezza e la ricompensa variabile attivano gli stessi circuiti delle slot machine. Ogni operazione può diventare una "dose".

## Le trappole classiche

### FOMO (Fear Of Missing Out)

La paura di perdersi il movimento: il prezzo parte e tu entri in ritardo, all'apice, con lo stop lontano. Quasi sempre entri al peggior prezzo possibile. **Rimedio:** entra solo se il setup rispetta *tutte* le regole scritte; se l'hai perso, ne arriverà un altro. Il mercato non scappa.

### Revenge trading

Subito dopo una perdita apri un'altra operazione, più grande e meno ragionata, per "rifarti". È il comportamento più distruttivo: trasforma una perdita normale in un disastro. **Rimedio:** limite di perdita giornaliero e pausa obbligatoria dopo due o tre perdite.

### Overtrading

Operare per noia, per abitudine o per sentirsi "dentro". Più operazioni non significa più guadagni: significa più costi e più errori. **Rimedio:** numero massimo di operazioni al giorno e checklist che ogni operazione deve superare.

### Spostare lo stop

Il prezzo si avvicina allo stop e lo sposti "per dargli respiro". Trasformi una perdita piccola in una grande. **Rimedio:** una volta piazzato, lo stop si muove solo a favore (protezione), mai contro.

### Chiudere presto i vincenti

Chiudi subito a +0,3R per la paura che ritorni indietro, e poi lasci correre le perdite: il tuo R:R reale diventa pessimo. **Rimedio:** target decisi prima e parziali pianificati.

### La sindrome del "sistema perfetto"

Cambiare strategia ogni volta che perde. Nessun sistema vince sempre: se lo cambi dopo 5 operazioni, non saprai mai se funzionava. **Rimedio:** un campione minimo di operazioni prima di giudicare (lezione precedente).

## Strumenti concreti (che funzionano davvero)

1. **Regole scritte in anticipo.** Piano di trading, checklist e regolamento del rischio: quando sei in preda all'emozione decidi con la testa che avevi ieri.
2. **Rischio piccolo.** Se ogni perdita vale l'1%, non ti fa male. Le emozioni sono proporzionali alla posta in gioco: riduci la posta.
3. **Il diario** (prossima lezione): scrivere ciò che provi prima e dopo ogni operazione rende visibili gli schemi.
4. **Pause programmate.** Dopo due o tre perdite di fila chiudi la piattaforma e cammina.
5. **Routine.** Orari fissi, preparazione mattutina, chiusura serale. Il trading professionale è noioso.
6. **Sonno, movimento, alimentazione.** Un cervello stanco prende decisioni impulsive.
7. **Demo cronometrata.** Gli errori in demo sono gratis: usali per capire come reagisci.

:::tip La regola dei 10 secondi
Prima di aprire un'operazione (soprattutto dopo una perdita) fermati 10 secondi e chiediti: "Sto entrando perché il setup rispetta le mie regole, o perché voglio recuperare / ho paura di perdere il movimento?" Se non sai rispondere in modo onesto, non entrare.
:::

## Accettare la perdita come costo di business

I professionisti considerano la perdita **un costo**, come l'affitto per un negozio. Non è un fallimento personale: è il prezzo per avere accesso alle vincite. Se il tuo sistema ha aspettativa positiva, le perdite sono previste e già "contate" nei calcoli. Cambiare prospettiva riduce enormemente l'ansia.

## Aspettative realistiche

- Nessuno guadagna ogni giorno.
- I rendimenti costanti e moderati battono quelli spettacolari e irregolari.
- Diffida di chi mostra conti che "raddoppiano ogni mese": o sono screenshot selezionati, o dietro c'è un rischio che presto presenta il conto.
- La strada è lunga: la maggior parte dei trader che poi diventa costante ci mette **anni**, non settimane.

## Quando fermarsi

Fermati e fai una pausa lunga (giorni o settimane) se:

- Hai violato le tue regole più di una volta in pochi giorni.
- Senti rabbia, ansia forte o euforia quando guardi il grafico.
- Stai operando per recuperare.
- La perdita ti condiziona il sonno o il lavoro.

Non è una sconfitta: è **gestione del rischio personale**.

## In sintesi

- Il cervello è programmato per le decisioni sbagliate nel trading: avversione alla perdita, eccesso di fiducia, ricerca di emozioni.
- Le trappole principali: FOMO, revenge trading, overtrading, spostare lo stop, chiudere presto i vincenti.
- Le difese sono regole scritte, rischio piccolo, diario, pause e routine, non la forza di volontà.
- Considera le perdite come un costo previsto del business.
- Fermarsi quando le emozioni prendono il comando è una competenza.

## Esercizio pratico

1. Scrivi quale trappola ti riguarda di più e la regola concreta con cui la gestirai (per esempio: "dopo 2 perdite, chiudo la piattaforma per il giorno").
2. Prepara una checklist di cinque domande da spuntare prima di ogni operazione.
3. Per una settimana, prima di ogni operazione scrivi in una riga come ti senti.

?? Cos'è il revenge trading? || Operare in gruppo | Aprire subito un'altra operazione, più grande, per recuperare una perdita | Un tipo di ordine || 2 || È una reazione emotiva che di solito trasforma una perdita normale in un disastro.
?? Quale strumento è più efficace contro le emozioni? || La forza di volontà nel momento | Regole scritte in anticipo e rischio piccolo | Aumentare la size || 2 || Le regole decidono al posto tuo quando sei sotto stress; il rischio piccolo riduce l'intensità emotiva.
?? Cosa significa "avversione alla perdita"? || Che ami perdere | Che una perdita pesa più di un guadagno equivalente | Che non si può mai perdere || 2 || È un bias noto: porta a chiudere presto i profitti e a tenere le perdite.
?? Quando è saggio fermarsi per una pausa lunga? || Mai | Quando violi le regole ripetutamente o operi per recuperare | Solo a fine anno || 2 || Fermarsi è gestione del rischio personale: evita che gli errori emotivi si accumulino.`
    ),

    lesson(
      "il-diario-di-trading",
      "Il diario di trading: lo strumento che trasforma gli errori in competenza",
      "Cosa registrare, come tenere un diario che dura nel tempo, come analizzarlo e quali statistiche calcolare ogni settimana.",
      `Se vuoi migliorare in qualsiasi attività, devi misurare cosa fai. Nel trading, quasi nessuno lo fa: si ricorda l'operazione andata bene, si dimentica quella brutta, e si finisce per pensare di essere più bravi (o più sfortunati) di quanto si è davvero. Il **diario di trading** è lo strumento più semplice e potente per uscire da questo circolo. È noioso, richiede disciplina e... è la cosa che separa chi migliora da chi ripete gli stessi errori per anni.

## A cosa serve davvero

- **Vedere i dati reali:** win rate, R medio, drawdown: non le sensazioni.
- **Scoprire i tuoi schemi:** in quali ore perdi di più, con quali setup guadagni, quando violi le regole.
- **Tenere sotto controllo le emozioni:** scrivere come ti senti prima e dopo ti rende consapevole.
- **Imparare dagli errori:** rivedendo gli screenshot capisci cosa non avevi visto.
- **Sapere se hai un vantaggio:** solo con un campione documentato puoi dire se il tuo metodo funziona.

## Cosa registrare per ogni operazione

Minimo indispensabile:

1. Data, ora e sessione.
2. Strumento e direzione (long/short).
3. **Motivo dell'ingresso** in una frase (quale setup, quali condizioni).
4. Prezzo di ingresso, stop loss, take profit.
5. Size e rischio in % del conto.
6. **Rapporto rischio/rendimento previsto.**
7. Risultato in pip, in denaro e in **R**.
8. **Screenshot** del grafico prima dell'ingresso e dopo l'uscita.
9. Rispetto del piano (sì/no) e, se no, perché.
10. **Stato d'animo** prima, durante, dopo (1-5 o una parola).

Per un'analisi più ricca puoi aggiungere: timeframe, tipo di setup, condizioni del mercato (trend/range), news in programma, eventuale errore commesso.

## Come farlo in pratica

Non serve un software costoso: un **foglio di calcolo** (Excel, Google Sheets) va benissimo. Una riga per operazione, una colonna per dato. Alcuni consigli:

- **Compilalo subito**, non a fine settimana: i dettagli si perdono.
- **Usa categorie fisse** (es. tipi di setup: "rimbalzo su supporto", "rottura", "pullback su media") per poter filtrare.
- **Salva gli screenshot** in una cartella con la data.
- **Sii onesto.** Il diario funziona solo se registra anche le operazioni brutte e le violazioni di regole.

:::example Un esempio di riga
15/09 | 10:12 | Londra | EUR/USD long | Pullback su supporto D1 + engulfing H1 | Ingresso 1,0952 | SL 1,0925 (27 pip) | TP 1,1030 (78 pip) | 0,18 lotti, rischio 0,9% | R:R previsto 1:2,9 | Risultato: −1R (stop) | Piano rispettato: sì | Emozione: calmo prima, irritato dopo | Nota: ingresso corretto, contesto D1 ok, ha ritestato lo stop per 2 pip.
:::

## Come analizzarlo: la revisione settimanale

Una volta a settimana (per esempio il sabato), dedica 30 minuti a una revisione:

1. **Statistiche:** numero di operazioni, win rate, R medio delle vincite e delle perdite, aspettativa, profit factor, drawdown della settimana.
2. **Per setup:** quale tipo di setup ha reso di più? Quale sta in perdita?
3. **Per orario/giorno:** in quali fasce fai meglio o peggio?
4. **Violazioni del piano:** quante volte e perché? Quanto è costata la mancanza di disciplina?
5. **Emozioni:** ricorrono degli schemi (per esempio errori dopo una perdita)?
6. **Un solo miglioramento** per la settimana successiva: non dieci, uno.

:::key Il potere dell'"errore più costoso"
Ogni settimana identifica l'**errore più costoso** (in R) e scrivi una regola per evitarlo. Dopo tre mesi hai eliminato dodici errori: è un miglioramento enorme, ottenuto senza cambiare strategia.
:::

## Le metriche chiave da calcolare

| Metrica | Come si calcola | Cosa ti dice |
|---|---|---|
| Win rate | Vincenti ÷ totale | Frequenza di successo |
| R medio vincite / perdite | Media dei risultati in R | Qualità della gestione |
| Aspettativa | %vinc × R vinc − %perd × R perd | Se il sistema guadagna |
| Profit factor | Somma guadagni ÷ somma perdite | Efficienza |
| Drawdown massimo | Massima perdita dal picco | Rischio reale sopportato |
| Serie negativa massima | Perdite consecutive | Tolleranza emotiva richiesta |

## Errori tipici nella tenuta del diario

- Compilarlo solo quando si vince.
- Non registrare gli stati emotivi.
- Cambiare regole a metà campione.
- Non rileggerlo mai: un diario mai riletto è solo un archivio.
- Voler misurare tutto e abbandonare dopo due settimane: meglio poche colonne mantenute che venti dimenticate.

## In sintesi

- Il diario ti mostra i dati reali dei tuoi risultati e dei tuoi schemi.
- Registra ogni operazione: motivo, livelli, size, R, screenshot, rispetto del piano ed emozioni.
- Un foglio di calcolo basta; la costanza conta più degli strumenti.
- Fai una revisione settimanale: statistiche, setup, orari, violazioni, emozioni.
- Ogni settimana elimina un errore: i miglioramenti si accumulano.

## Esercizio pratico

1. Crea oggi il tuo foglio del diario con le colonne indicate.
2. Registra le tue prossime 10 operazioni in demo, con screenshot e stato d'animo.
3. Fissa un appuntamento fisso settimanale di 30 minuti per la revisione.

?? Perché il diario è così importante? || Perché è obbligatorio per legge | Perché ti mostra i dati reali e i tuoi schemi ripetuti | Perché aumenta la leva || 2 || Solo misurando cosa fai puoi capire cosa migliorare e se il metodo funziona.
?? Quando conviene compilare il diario? || Subito dopo ogni operazione | A fine anno | Solo dopo le vincite || 1 || I dettagli (motivo, emozione) si perdono col tempo e la memoria seleziona.
?? Cosa conviene fare nella revisione settimanale? || Cambiare strategia | Individuare l'errore più costoso e scrivere una regola per evitarlo | Aumentare la size || 2 || Piccoli miglioramenti mirati e ripetuti fanno crescere la competenza.
?? Cos'è una serie negativa massima? || Il numero massimo di perdite consecutive | Il numero di operazioni al giorno | Il costo dello spread || 1 || Indica la tolleranza emotiva e di capitale che il sistema richiede.`
    ),
  ],
};
