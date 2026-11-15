import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Modulo 2 — Gestire e verificare",
  summary: "Take profit multipli e break even, come leggere ogni aggiornamento, cosa fare se arrivi in ritardo o ricevi più segnali, e come verificare i risultati con onestà.",
  lessons: [
    lesson(
      "take-profit-multipli-e-break-even",
      "Take profit multipli e break even: come gestire la posizione",
      "Come replicare i bersagli di un segnale, cosa significa spostare lo stop a pareggio e perché devi scegliere una regola e applicarla a tutti i trade.",
      `Un segnale con più take profit ti pone una domanda: come gestisco la posizione lungo il percorso? Non esiste una risposta unica, ma esiste un modo corretto di rispondere: **scegli una regola, scrivila, applicala sempre e misura i risultati.** Cambiare gestione a ogni trade, in base all'umore, è il modo migliore per non capire mai se il tuo metodo funziona.

## Le opzioni

Per un segnale con tre bersagli puoi:

| Opzione | Come funziona | Pro | Contro |
|---|---|---|---|
| **Un solo bersaglio** (TP1, TP2 o TP3) | Tutta la posizione chiude lì | Semplice, regole chiare | TP1 spesso vicino: guadagni poco; TP3 lontano: arriva di rado |
| **Parziali in proporzione** | Per esempio metà al TP1, il resto al TP2 o TP3 | Incassi presto e lasci correre | Servono lotti divisibili |
| **Tutti e tre con divisione** | Un terzo per bersaglio | Segui esattamente il segnale | Richiede lotti più grandi |

Nella lezione sul rischio hai visto con i numeri che le chiusure parziali **cambiano la forma dei risultati**: più vincite piccole, meno serie negative lunghe. Non migliorano per magia l'aspettativa, ma rendono più sopportabile il percorso. Scegli ciò che è sostenibile per te.

## Il break even

Spostare lo stop al prezzo di entrata (pareggio) dopo che il trade si è mosso a favore significa che, da quel momento, non puoi più perdere su quella posizione (a parte spread e slippage). Quando i trader del team comunicano "stop a pareggio", stanno facendo proprio questo.

Il break even ha un costo: il prezzo ritraccia spesso verso l'entrata prima di ripartire, e uno stop a pareggio ti fa uscire a zero proprio prima del movimento atteso. Questo è normale e fa parte del metodo: **una piccola parte dei trade tornerà a pareggio dopo essere stata in profitto**. Va messo in conto, non vissuto come un'ingiustizia.

:::key Segui gli aggiornamenti dei trader
Se il segnale prevede lo spostamento a pareggio dopo il TP1, il tuo piano è replicarlo. Non anticiparlo "per sicurezza" e non rimandarlo "per lasciar respirare": ogni deviazione cambia il rapporto rischio/rendimento che hai accettato e rende i risultati non confrontabili con quelli dichiarati.
:::

## Una regola scritta, come esempio

Un'impostazione possibile (da adattare):

1. Entra con il lotto calcolato sul caso peggiore, diviso in due ordini.
2. **Ordine A** (metà): take profit sul TP1.
3. **Ordine B** (metà): take profit sul TP2 (o TP3, a seconda di cosa vuoi misurare).
4. Quando il TP1 viene preso, sposti lo stop dell'ordine B a pareggio, come indicato dall'aggiornamento.
5. Non intervieni in altro modo, a meno di un aggiornamento dei trader.

Con un lotto piccolo (per esempio 0,02) potresti avere un solo ordine: allora scegli un solo bersaglio, e **lo scegli una volta per sempre.**

## Dove sposti lo stop: i dettagli

- Lo spostamento a pareggio è sul **prezzo di entrata**, meglio un filo oltre per coprire spread e costi (un paio di punti sull'oro, un paio di pip sulle valute).
- Ricorda che su ogni ordine separato devi spostare lo stop **di ciascuno**. Una dimenticanza è comune: controlla ogni posizione.
- Se hai diviso su tre ordini, dopo il TP1 sposta tutti gli altri a pareggio.

## Chiusure manuali: quando sì e quando no

A volte i trader comunicano una **chiusura anticipata** (per esempio, "chiudiamo qui, la situazione è cambiata"): in quel caso chiudi come indicato. Ciò che non devi fare è chiudere **di tua iniziativa** perché hai paura di perdere il profitto, o tenere aperto perché speri. Le uscite emotive sono ciò che il piano scritto serve a evitare.

## In sintesi

- Scegli una regola di gestione (un bersaglio o parziali), scrivila e applicala a ogni segnale.
- Lo stop a pareggio ti toglie il rischio di perdita sulla posizione, ma a volte ti fa uscire a zero prima del movimento atteso: fa parte del metodo.
- Segui gli aggiornamenti dei trader senza anticipare né ritardare.
- Controlla che lo stop sia stato spostato su tutte le posizioni aperte.

## Esercizio pratico

1. Scrivi la tua regola di gestione in cinque righe con il numero di ordini e dove metti i bersagli.
2. Nel prossimo mese applicala senza eccezioni a ogni segnale che prendi.
3. Alla fine confronta il risultato in R con ciò che avresti ottenuto con un solo bersaglio.

?? Perché scegliere una sola regola di gestione? || Per fare meno clic | Per poter misurare se il metodo funziona | Perché lo impone il broker || 2 || Se cambi ogni volta non capirai mai cosa produce i risultati.
?? Cosa significa spostare lo stop a pareggio? || Chiudere il trade | Portare lo stop al prezzo di entrata: non puoi più perdere su quella posizione | Raddoppiare il lotto || 2 || Da quel momento il peggio è un pareggio (a parte i costi).
?? Se hai tre ordini, dopo il TP1 cosa fai? || Lascio stare | Sposto lo stop a pareggio su tutti gli ordini rimasti | Chiudo tutto || 2 || Una dimenticanza è molto comune: controlla ogni posizione.
?? Il break even può farti uscire a zero prima di un movimento. È un errore? || Sì, non va mai usato | No, è un costo normale del metodo e va messo in conto | Sì, perché il broker lo sbaglia || 2 || Il prezzo ritraccia spesso verso l'entrata prima di ripartire.`
    ),

    lesson(
      "leggere-gli-aggiornamenti",
      "Leggere gli aggiornamenti: cosa fare a ogni messaggio",
      "Il significato di ogni tipo di aggiornamento (take profit preso, stop a pareggio, chiusura anticipata, tutti i target, stop colpito) e l'azione corretta per ciascuno.",
      `Dopo il segnale, la parte più importante comincia: **gli aggiornamenti**. Sono i messaggi che dicono cosa è successo al trade e cosa fare. Molti trader perdono denaro proprio qui: leggono distrattamente, anticipano o dimenticano. Sapere cosa significa ciascun aggiornamento e quale azione richiede ti evita errori banali.

## I tipi di aggiornamento

| Aggiornamento | Cosa è successo | Cosa fai |
|---|---|---|
| **TP preso** (TP1, TP2...) | Il prezzo ha raggiunto un bersaglio | Se hai un ordine con quel take profit, è già stato chiuso dal broker. Controlla di aver eseguito eventuali istruzioni collegate (per esempio lo stop a pareggio) |
| **Stop a pareggio** | I trader spostano lo stop al prezzo di entrata | Sposta lo stop delle posizioni rimaste al prezzo di entrata (con un piccolo margine per i costi) |
| **Chiusura anticipata** | I trader chiudono prima dei bersagli | Chiudi le posizioni rimaste. Se hai ordini pendenti non ancora scattati, cancellali |
| **Tutti i target presi** | Il segnale è concluso con successo | Verifica che tutto sia chiuso e registra il risultato |
| **Stop colpito** | Il prezzo ha raggiunto lo stop: l'idea era sbagliata | Verifica che la posizione sia chiusa (se hai inserito lo stop, lo è). Registra la perdita e **non reagire** con una nuova operazione |

## Quando arrivano gli aggiornamenti

Gli aggiornamenti arrivano anche a notte fonda o mentre lavori. Per questo i controlli sono due:

1. **Prima di entrare** devi sapere se potrai seguirli (checklist, punto 5).
2. **Gli ordini devono proteggerti anche quando non guardi:** stop e take profit inseriti subito fanno il lavoro di base anche se non vedi un aggiornamento.

La notifica è un aiuto, non l'unica difesa: il tuo stop sul broker lo è.

## Il caso dell'ordine pendente

Un errore classico: il segnale era un ordine limit, il prezzo è andato dritto al TP1 senza far scattare il tuo ordine, e arriva "TP1 preso". Se il tuo ordine è ancora pendente, **cancellalo**: quel trade per te non c'è stato, e se scattasse ora entreresti in un'operazione già conclusa, con rapporto pessimo.

## Aggiornamenti che non riesci a eseguire in tempo

Può capitare di leggere "stop a pareggio" con ritardo e trovarti con il prezzo già tornato indietro e la posizione chiusa dallo stop originale. Succede, e fa parte del gioco: non è colpa tua né dei trader, è il costo di non essere sempre davanti allo schermo. Se succede spesso, usa regole che non richiedono presenza continua (ordini con stop e bersagli inseriti subito, meno trade contemporanei, solo gli orari in cui puoi seguire).

## Come registrare gli aggiornamenti

Nel diario, per ogni segnale che hai preso, annota:

- ora e prezzo dell'entrata, confrontati con il segnale;
- ogni aggiornamento ricevuto e **se e quando lo hai eseguito**;
- risultato finale in R e rispetto del piano (sì/no).

Nel tempo scopri quanto ti costano i ritardi e se ti conviene cambiare le regole di gestione.

## Le perdite fanno parte del gioco

Gli stop colpiti vengono comunicati come qualsiasi altro aggiornamento: nelle sale non si nascondono le perdite. È una scelta voluta: un servizio che mostra solo le vincite non ti dà un'idea reale di cosa aspettarti. Metti in conto che **una parte consistente dei segnali finirà in stop**, e che è il rapporto tra vincite e perdite, non la singola operazione, a fare il risultato.

## In sintesi

- Ogni aggiornamento ha un'azione precisa: leggili con calma e rispondi sempre allo stesso modo.
- Stop e take profit sul broker ti proteggono anche quando non guardi.
- Se l'ordine pendente non è scattato e il segnale è già avanti, cancellalo.
- Dopo uno stop non reagire: registra e rispetta le tue regole.

## Esercizio pratico

1. Scrivi su un foglio la tabella degli aggiornamenti con l'azione per ciascuno nel tuo piano.
2. Per i prossimi cinque segnali registra ogni aggiornamento e quanto tempo hai impiegato a eseguirlo.
3. Chiediti: se ricevessi l'aggiornamento mentre sono al lavoro, cosa succederebbe alla mia posizione?

?? Arriva "TP1 preso" e il tuo ordine limit non è mai scattato. Cosa fai? || Lo lascio | Lo cancello: il trade per te non c'è stato | Lo sposto || 2 || Se scattasse ora entreresti in un trade già concluso, con un rapporto pessimo.
?? "Chiusura anticipata" significa? || Che il segnale è invariato | Che i trader chiudono prima dei bersagli: chiudo le posizioni rimaste | Che devo aumentare il lotto || 2 || Segui l'aggiornamento e cancella anche gli ordini pendenti non scattati.
?? Dopo uno stop colpito il tuo primo passo è? || Aprire subito un altro trade per recuperare | Registrare la perdita e rispettare le tue regole | Spostare lo stop del prossimo || 2 || Reagire d'impulso è revenge trading.
?? Perché inserire stop e take profit subito sul broker? || Per pagare meno | Perché ti proteggono anche quando non guardi gli aggiornamenti | Per far scattare le notifiche || 2 || La notifica è un aiuto, lo stop sul broker è la difesa vera.`
    ),

    lesson(
      "arrivare-in-ritardo-e-piu-segnali",
      "Arrivare in ritardo e più segnali insieme: due situazioni da gestire in anticipo",
      "Quando un segnale è scaduto per te, come decidere con una regola numerica, e come gestire più segnali o segnali opposti senza raddoppiare il rischio.",
      `Prima o poi capiterà: leggi il segnale dieci minuti dopo, o ne arrivano due nello stesso momento, o due sale ti danno indicazioni opposte sull'oro. In questi momenti l'istinto sbaglia quasi sempre. Meglio avere una regola decisa a freddo.

## Arrivare in ritardo: il segnale è ancora valido?

Il prezzo si muove, e un segnale preso in ritardo non è lo stesso segnale: il rischio (distanza dallo stop) aumenta e il bersaglio si avvicina, quindi il rapporto peggiora.

:::example Esempio didattico (numeri inventati)
Segnale: SELL a mercato su XAUUSD, entrata 3984, stop 3996 (12 punti), TP1 3970 (14 punti, rapporto 1,2R), TP3 3940 (44 punti, 3,7R).
Leggi il segnale quando il prezzo è già a 3978, sei punti dopo. Se entri ora, lo stop resta 3996: rischi **18 punti**. Il TP1 è a 8 punti (**0,4R**) e il TP3 a 38 punti (**2,1R**). Stesso segnale, stesso stop, ma il rapporto per il TP1 è passato da 1,2R a 0,4R: rischi 18 per guadagnare 8.
:::

La conclusione è chiara: **più sei in ritardo, peggiore è l'affare.** Ecco una regola numerica da fissare (adatta i numeri al tuo stile):

- Ricalcola rischio e rapporto **dal prezzo attuale**.
- Se il rapporto fino al TP1 scende sotto una soglia (per esempio 0,8R), oppure se il prezzo ha già percorso più di un quarto della distanza verso il TP1, **non entri**.
- Non cambi lo stop per far tornare i conti, e non inseguisci con un lotto maggiore.

Un segnale saltato per ritardo non è un'occasione persa: è un trade che, alle condizioni attuali, non rispetta le tue regole.

## Più segnali nello stesso momento

Due o tre segnali contemporanei possono sembrare tre occasioni; spesso sono un rischio triplo. Controlla:

- **Rischio aperto totale:** la somma dei rischi rispetta il tuo tetto? Se hai un tetto del 3% e hai già 2% aperto, il nuovo trade deve stare entro 1% oppure salta.
- **Correlazione:** due segnali sull'oro nella stessa direzione sono quasi la stessa operazione; un buy su EUR/USD e uno su GBP/USD sono entrambi "short dollaro".
- **Priorità:** se non puoi prenderli tutti, scegli quelli che meglio rispettano la tua checklist, o quelli della sala che segui di più.

## Segnali opposti

Se hai accesso a più sale sull'oro, può capitare che una dia un buy e l'altra un sell (approcci diversi, orizzonti diversi). Cosa fai?

- **Non prenderli entrambi** a meno di capire cosa stai facendo: due posizioni opposte sullo stesso strumento annullano in gran parte l'esposizione ma **pagano due volte lo spread**, e raddoppiano la complessità.
- **Scegli una sala di riferimento** per l'oro, la più adatta al tuo stile e ai tuoi tempi, e seguila in modo coerente per un periodo di prova: solo così potrai valutarne i risultati.
- Se i segnali sono genuinamente in conflitto e non hai una regola, **salta**.

## Quando sei al lavoro, di notte, in viaggio

Se un segnale a mercato arriva quando non puoi seguirlo, **non lo prendi**. Se è un ordine limit con stop e bersagli inseriti subito, puoi lasciarlo con scadenza, ma sapendo che potresti perdere un aggiornamento. Decidi in anticipo gli orari in cui operi e attiva le notifiche solo per quelli; il resto è tempo in cui non sei un trader.

## Non cercare di recuperare ciò che hai saltato

Un segnale saltato che poi va a bersaglio fa male: è la FOMO. Ricorda che hai applicato una regola: alcuni segnali saltati sarebbero andati a bersaglio, altri in stop. Se vuoi sapere se saltare ti conviene, segna nel diario anche i segnali saltati e **cosa sarebbe successo**: dopo un campione ampio sai se la regola del ritardo ti protegge o no.

## In sintesi

- Un segnale preso in ritardo ha un rapporto peggiore: ricalcola dal prezzo attuale e usa una soglia numerica.
- Più segnali sono più rischio: controlla rischio aperto totale e correlazioni.
- Segnali opposti sullo stesso strumento: scegli una sala di riferimento o salta.
- Se non puoi seguire il trade, non lo prendi.

## Esercizio pratico

1. Fissa la tua soglia di ritardo (rapporto minimo al TP1 e quota massima del percorso già fatto).
2. Scrivi il tuo tetto di rischio aperto e cosa fai se un nuovo segnale lo supererebbe.
3. Per due settimane segna nel diario anche i segnali saltati, con il motivo e come sono andati.

?? Un segnale arriva in ritardo. Cosa conta davvero? || Il fatto che i trader sono bravi | Il rapporto rischio/rendimento ricalcolato dal prezzo attuale | Lo stato d'animo || 2 || Più sei in ritardo, peggiore è l'affare.
?? Due segnali sull'oro, entrambi buy, nello stesso momento. Sono? || Due idee indipendenti | In gran parte la stessa esposizione: somma i rischi | Una copertura || 2 || La correlazione fa sì che il rischio si sommi.
?? Una sala dà buy e un'altra sell sull'oro. Cosa fai? || Li prendo entrambi | Scelgo una sala di riferimento o salto se manca una regola | Raddoppio il lotto || 2 || Posizioni opposte pagano due volte lo spread e annullano l'esposizione.
?? Come verifichi se la regola del ritardo ti conviene? || Mi fido | Registro anche i segnali saltati e cosa sarebbe successo, su un campione ampio | Non è verificabile || 2 || Solo con i dati sai se la regola ti protegge.`
    ),

    lesson(
      "verificare-i-risultati-con-onesta",
      "Verificare i risultati con onestà: i tuoi numeri contano più di quelli dichiarati",
      "Come misurare il tuo risultato reale sui segnali, includere i costi, evitare di scegliere solo i trade belli, e restare lucido sul conflitto di interessi del servizio.",
      `Dopo qualche settimana avrai una domanda in testa: **funziona?** Per rispondere onestamente non basta guardare l'ultimo mese o il trade più bello. Serve un metodo semplice e un po' di sana diffidenza, anche verso questo servizio.

## Il tuo risultato non è quello dichiarato

I segnali riportano un rapporto rischio/rendimento dichiarato dal trader. Il tuo risultato reale può essere diverso, per molte ragioni:

- **prezzo di esecuzione** diverso (zona, ritardo, slippage);
- **spread e commissioni** del tuo conto;
- **gestione:** hai seguito i bersagli e i break even, o hai improvvisato?
- **segnali saltati** o presi in ritardo;
- **lotti diversi** per via del conto piccolo.

Per questo l'unico numero che conta è **il tuo**, registrato nel diario.

## Registra tutto, non solo i trade belli

L'errore più comune è la selezione: ricordi e mostri solo i trade vincenti. Per un risultato onesto:

1. Registra **ogni segnale** ricevuto, preso o saltato.
2. Per i **presi:** prezzo di entrata, lotto, uscita, risultato in R, costi, rispetto del piano.
3. Per i **saltati:** il motivo e cosa sarebbe successo.

Dopo un campione adeguato puoi calcolare due aspettative: quella dei segnali che hai preso e quella di tutti i segnali (se li avessi seguiti secondo il piano). La differenza ti dice quanto vale la tua esecuzione.

## Un esempio di conto, con i costi

:::example Dieci segnali presi (numeri inventati)
Risultati in R: +1,2 · −1 · +2,1 · −1 · −1 · +0,5 · +3 · −1 · 0 · +1,4.
Somma: **+4,2R**, aspettativa **+0,42R** a trade, con 5 vincite su 10.
Ora i costi: se spread e slippage valgono in media 0,1R a trade, togli 1R in tutto: **+3,2R**, cioè **+0,32R** a trade. Il risultato reale è inferiore di circa un quarto rispetto al lordo.
:::

Due avvertenze: dieci trade non dimostrano niente (l'errore statistico è enorme, servono decine o centinaia di operazioni), e i costi si accumulano: più operi, più pagano spread e commissioni. Includili sempre.

## I risultati passati non garantiscono nulla

Anche un periodo ottimo non dice che il prossimo lo sarà. I mercati cambiano e i trader attraversano periodi buoni e cattivi; un servizio serio non promette risultati. I segnali sono **opinioni operative**: possono andare male e andranno male, anche in serie. La domanda giusta non è "quanto guadagnerò?" ma "posso sopportare il peggio che può accadere con il mio rischio?".

## Il conflitto di interessi, in chiaro

Il servizio è gratuito perché il broker partner riconosce al sito una commissione sul volume operato dai clienti. Questo significa che il sito ha un interesse economico nell'attività sul tuo conto. Ne segue una cosa semplice per te: **non operare di più di ciò che dice il tuo piano.** Se noti di aprire trade fuori regola solo "per tenere il conto attivo" o per non perdere un segnale, ti stai facendo male da solo. Le condizioni di accesso chiedono un'attività minima; non sono un motivo per violare il tuo regolamento: se non riesci a rispettare entrambe le cose, puoi rinunciare alle sale. Il conto resta tuo e il resto dell'accademia resta aperto.

## Quando fermarti

Fermati e rivedi tutto se:

- il tuo drawdown supera i limiti scritti nel piano;
- violi le tue regole più di una volta alla settimana;
- noti di operare per recuperare, per ansia di perdere segnali o per tenere attivo il conto;
- stai usando denaro che non puoi permetterti di perdere.

Smettere di operare per un periodo non è un fallimento: è gestione del rischio, la stessa di cui parla tutto questo corso.

## In sintesi

- L'unico risultato che conta è il tuo, registrato in R e con i costi.
- Registra tutti i segnali, presi e saltati: niente selezione dei trade belli.
- Un campione piccolo non dimostra niente; i risultati passati non garantiscono i futuri.
- Il servizio ha un conflitto di interessi dichiarato: non operare più del tuo piano.

## Esercizio pratico

1. Prepara un foglio con tutti i segnali del mese, anche quelli saltati, con motivo ed esito ipotetico.
2. Calcola l'aspettativa in R dei segnali presi, prima e dopo i costi.
3. Scrivi le tre condizioni in cui ti fermeresti e rivedresti il piano.

?? Quale numero conta davvero per te? || Quello dichiarato dai trader | Il tuo risultato reale, in R e al netto dei costi | La percentuale di vincite generale || 2 || Esecuzione, spread e gestione fanno la differenza.
?? Perché registrare anche i segnali saltati? || Per colpa | Per sapere se saltare ti ha protetto o no, senza selezionare solo i trade belli | Perché lo chiede il broker || 2 || Evita la selezione e misura il valore delle tue regole.
?? Dieci trade positivi dimostrano che il metodo funziona? || Sì | No: il campione è troppo piccolo | Sì, se sono in serie || 2 || Servono decine o centinaia di operazioni.
?? Cosa fai se ti accorgi di operare fuori piano solo per tenere il conto attivo? || Continuo | Mi fermo, rivedo il piano e ricordo che posso rinunciare alle sale | Aumento il lotto || 2 || Il piano viene prima dell'attività richiesta.`
    ),
  ],
};
