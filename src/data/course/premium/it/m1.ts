import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Modulo 1 — Metodo di revisione e playbook di contesto",
  summary: "Come studiare con questa zona, il protocollo per rivedere un trade e cinque playbook per i contesti più frequenti: trend, range, giornata di news, apertura di Londra e di New York.",
  lessons: [
    lesson(
      "come-usare-la-zona-premium",
      "Come usare la zona premium: un metodo, non una raccolta di trucchi",
      "Cosa trovi qui, come è fatto un playbook, il ritmo di studio settimanale e cosa questa zona non è.",
      `La zona premium non contiene "strategie segrete" né segnali garantiti. Contiene due cose che di solito mancano a chi opera da solo: un **metodo per rivedere le proprie operazioni** e dei **playbook**, cioè schede che dicono, per ogni scenario di mercato, cosa osservare, cosa fare, cosa evitare e cosa invalida l'idea. Servono a decidere meglio e a lasciare meno spazio all'improvvisazione.

## Cosa trovi

1. **Il protocollo di revisione:** una griglia per analizzare ogni trade (anche il tuo, anche quelli dei segnali) senza lasciarsi guidare dal risultato.
2. **I playbook:** trend giornaliero, range e falsi breakout, giornata di news, apertura di Londra, apertura di New York, e due playbook sul **comportamento** (dopo una serie di perdite, dopo una grande vincita).
3. **Esercizi sul grafico:** da fare sui grafici reali, con domande di verifica.
4. **Il piano trimestrale e la revisione mensile:** per trasformare tutto in un processo.

## Cos'è un playbook

Ogni playbook ha la stessa struttura, così impari a leggerli e puoi crearne di tuoi:

| Voce | Domanda a cui risponde |
|---|---|
| Scenario | In che contesto si applica? |
| Condizioni | Cosa deve esserci perché lo considero? |
| Piano | Dove entro, dove sbaglio, dove prendo profitto? |
| Rischio | Quanto, e cosa lo riduce? |
| Invalidazione | Cosa mi dice che lo scenario è sbagliato? |
| Errori tipici | Come si rovina questo scenario? |
| Revisione | Cosa misuro dopo? |

Un playbook non dice "compra qui". Dice: **se** succede A, B e C, **allora** il piano è questo; **se** manca una condizione, non è questo scenario.

## Ipotesi, non verità

I playbook raccolgono ipotesi operative su come il prezzo tende a comportarsi in certi contesti. **Nessuno è una garanzia.** Ciascuno va verificato sui tuoi dati con il diario: se per te non produce un'aspettativa positiva su un campione adeguato, non lo usi, per quanto sia "classico".

## Il ritmo di studio

Un ritmo sostenibile, per esempio una settimana tipo:

- **Lunedì:** rileggi un playbook e lo marchi sul grafico delle ultime 20 sedute (quante volte si è presentato?).
- **Durante la settimana:** applichi il piano e compili il diario; niente più di due playbook per volta.
- **Venerdì:** esegui la revisione dei trade della settimana con il protocollo.
- **Una volta al mese:** revisione mensile e scelta dei playbook da tenere.

Imparare un playbook alla volta, fino a riconoscerlo a colpo d'occhio, è più utile che conoscerne dieci in modo superficiale.

## Cosa non è questa zona

- **Non è un servizio di segnali:** quelli sono nelle sale.
- **Non è consulenza finanziaria:** non conosce la tua situazione.
- **Non promette risultati:** nessun metodo li promette.
- **Non è un sostituto del tuo diario:** il valore sta nel metterlo in pratica con i tuoi numeri.

## Le revisioni di operazioni reali

Man mano che i trader del team chiudono operazioni reali, potremo aggiungere qui revisioni commentate di quei trade, con il protocollo della prossima lezione: cosa è stato fatto bene, cosa no, cosa insegna. Non pubblichiamo revisioni "inventate": una revisione ha senso solo se parte da un'operazione vera, con i suoi numeri veri.

## In sintesi

- La zona premium offre un metodo di revisione e playbook per scenario, non strategie segrete né garanzie.
- Un playbook risponde: scenario, condizioni, piano, rischio, invalidazione, errori, revisione.
- Sono ipotesi da verificare sui tuoi dati.
- Impara un playbook alla volta, con un ritmo settimanale costante.

## Esercizio pratico

1. Scegli i primi due playbook da studiare e il giorno in cui farai la revisione settimanale.
2. Copia la tabella del playbook e prova a scrivere il tuo, per uno scenario che conosci bene.
3. Decidi la regola con cui scarterai un playbook che non funziona per te.

?? Cos'è un playbook? || Un segnale garantito | Una scheda che per uno scenario dice condizioni, piano, rischio e invalidazione | Un libro di trucchi || 2 || Descrive cosa osservare e cosa fare, con regole sì/no.
?? Come si giudica un playbook? || Dal sentito dire | Con i tuoi dati nel diario, su un campione adeguato | Da quanto è famoso || 2 || Le ipotesi vanno verificate: nessun playbook è una garanzia.
?? Quanti playbook conviene imparare per volta? || Tutti insieme | Uno o due, fino a riconoscerli bene | Nessuno || 2 || Pochi e ben conosciuti battono molti superficiali.
?? La zona premium è? || Un servizio di segnali | Un metodo di studio e revisione, non una garanzia | Consulenza personalizzata || 2 || I segnali sono nelle sale; qui si impara a decidere e rivedere.`
    ),

    lesson(
      "il-protocollo-di-revisione-di-un-trade",
      "Il protocollo di revisione di un trade: giudicare il processo, non il risultato",
      "Una griglia in sei passi per rivedere un trade (contesto, piano, esecuzione, gestione, emozioni, lezione) e come usarla per migliorare davvero.",
      `Dopo un trade la tentazione è guardare solo il risultato: ha vinto, quindi era buono; ha perso, quindi era sbagliato. È il modo più rapido per imparare le cose sbagliate. Un trade vincente può essere fatto male (hai violato le regole e ti è andata bene), e un trade perdente può essere fatto benissimo. La revisione serve a separare **processo** e **risultato**.

## Il principio: quattro combinazioni

| | Risultato positivo | Risultato negativo |
|---|---|---|
| **Processo corretto** | Buon trade, ripeti | Buon trade sfortunato: nessun cambiamento |
| **Processo scorretto** | Errore fortunato: pericoloso, correggi | Errore punito: correggi |

Il caso più insidioso è la casella in alto a destra: un trade perso ma corretto ti spinge a cambiare un sistema che funziona. E quella in basso a sinistra: un errore premiato rinforza un'abitudine dannosa.

## Il protocollo in sei passi

Per ogni trade rivisto, rispondi per iscritto.

**1. Contesto.** Cosa diceva il timeframe maggiore? Il trade era a favore o contro? C'erano notizie o ore difficili? Il playbook di riferimento si applicava davvero?

**2. Piano.** Entrata, stop e bersagli erano definiti **prima** dell'ingresso? Il rapporto rischio/rendimento stimato era sensato? Il lotto veniva dallo stop?

**3. Esecuzione.** Sei entrato dove previsto? Quanto ha pesato il ritardo o lo slippage (prezzo previsto contro eseguito)? Lo stop era inserito subito?

**4. Gestione.** Hai seguito la regola di uscita (bersagli, parziali, break even)? Hai spostato lo stop? In quale direzione? Hai chiuso per emozione?

**5. Emozioni.** Come stavi prima, durante e dopo? C'è stato qualche bias (FOMO, revenge, eccesso di fiducia, avversione alla perdita)?

**6. Lezione.** Una sola frase: cosa farai di diverso (o di uguale) la prossima volta? Se la risposta è "niente, era un buon trade", va benissimo.

## Dare un punteggio

Per rendere la revisione confrontabile nel tempo, assegna a ciascuna area un punteggio da 0 a 2:

| Punteggio | Significato |
|---|---|
| 2 | Perfettamente in regola |
| 1 | Piccola deviazione |
| 0 | Violazione o improvvisazione |

Somma le cinque aree (contesto, piano, esecuzione, gestione, emozioni): massimo 10. Dopo 20-30 trade rivisti vedrai un profilo: dove perdi più punti? Spesso emerge un'area ricorrente (per esempio la gestione), ed è lì che il lavoro paga di più.

:::example Scheda di revisione (compilazione puramente illustrativa, dati inventati)
Trade: SELL XAUUSD · risultato −1R · contesto 2 · piano 2 · esecuzione 2 · gestione 1 (ho spostato lo stop di 2 $ più lontano) · emozioni 1 (ansia) · punteggio 8/10.
Lezione: "Trade ben costruito e perso per ragioni di mercato. L'unica deviazione è stata lo stop spostato: la regola è non spostarlo mai più lontano."
Questo non è un trade reale: serve a mostrarti come si compila la scheda.
:::

## Cosa guardare nel gruppo di trade

Dopo un certo numero di revisioni, aggrega:

- **Punteggio medio per area:** la più bassa è la tua priorità.
- **Aspettativa per punteggio:** i trade con 9-10 hanno un'aspettativa diversa da quelli con 6 o meno? Se sì, la disciplina ha un valore misurabile.
- **Perdite in regola contro perdite fuori regola:** quanto è costata l'indisciplina in R.

## Rivedere anche i trade saltati

Per ogni segnale o setup saltato, annota perché, e cosa sarebbe successo. Il campione ti dirà se saltare ti protegge o ti costa.

## Quando rivedere

- **Subito dopo** la chiusura, con il ricordo fresco, ma a emozioni calmate (non nei cinque minuti dopo uno stop).
- **Una revisione di gruppo** il venerdì, a mercati chiusi.
- **Mai durante** una sessione di trading.

## In sintesi

- Si giudica il processo, non il risultato: un trade vincente può essere un errore fortunato.
- Il protocollo ha sei passi: contesto, piano, esecuzione, gestione, emozioni, lezione.
- Un punteggio 0-2 per area rende confrontabili le revisioni e mostra dove perdi punti.
- Rivedi anche i trade saltati, a mercati chiusi.

## Esercizio pratico

1. Prendi i tuoi ultimi cinque trade e compilali con il protocollo in sei passi e il punteggio.
2. Individua l'area con il punteggio medio più basso.
3. Scrivi una regola concreta per migliorare quell'area nella prossima settimana.

?? Un trade vincente fatto violando le regole è? || Un buon trade | Un errore fortunato, pericoloso perché rinforza l'abitudine | Un trade neutro || 2 || Il risultato positivo non rende corretto il processo.
?? Quanti passi ha il protocollo? || Tre | Sei | Dieci || 2 || Contesto, piano, esecuzione, gestione, emozioni, lezione.
?? Quando rivedi un trade? || Durante la sessione | A emozioni calmate, mai nei minuti dopo uno stop | Mai || 2 || La revisione richiede lucidità.
?? Perché rivedere anche i trade saltati? || Per colpa | Per sapere se saltare ti protegge o ti costa | Non serve || 2 || Misura il valore delle tue regole di selezione.`
    ),

    lesson(
      "playbook-trend-giornaliero",
      "Playbook: il trend giornaliero pulito",
      "Condizioni, piano, rischio, invalidazione ed errori tipici per operare un trend chiaro con ingressi sui ritracciamenti.",
      `**Scenario:** il mercato è in una tendenza ordinata, con massimi e minimi crescenti (o decrescenti) sui timeframe maggiori. È uno dei contesti più "puliti" per chi opera a favore della direzione. Come per tutti i playbook, è un'**ipotesi operativa**, non una garanzia: va verificata sui tuoi dati.

## Condizioni (devono esserci tutte)

1. **Direzione chiara su D1 e H4:** struttura di massimi e minimi crescenti (per i long) o decrescenti (per gli short) (vedi [struttura di mercato](lessonof:ict/struttura-di-mercato) e [multi-timeframe](lessonof:ict/analisi-multi-timeframe)).
2. **Il prezzo non è in una zona di estensione eccessiva:** non vicino a un livello importante dal lato opposto e non dopo un movimento già molto esteso (confrontalo con l'ATR).
3. **Un ritracciamento ordinato verso una zona di interesse** (un livello rotto che ora fa da supporto, una zona di domanda, un'area di valore).
4. **Nessun evento ad alto impatto** nei minuti successivi.

Se manca una delle quattro, non è questo scenario.

## Piano

- **Ingresso:** sul ritracciamento, in una zona definita *prima* sul grafico, con una conferma a tua scelta scritta nel regolamento (per esempio una candela di rifiuto o la rottura di una piccola struttura sul timeframe inferiore).
- **Stop:** oltre l'ultimo minimo/massimo che, se violato, nega il trend (con margine per il rumore e un'occhiata all'ATR).
- **Bersagli:** il massimo/minimo precedente come primo obiettivo; un'estensione come secondo. Verifica sullo storico che i bersagli siano realistici.
- **Gestione:** parziale al primo bersaglio e stop a pareggio come da tua regola scritta.

## Rischio

- Rischio per trade come da regolamento (non aumentarlo "perché il trend è chiaro").
- Una sola posizione per idea, attenzione alle correlazioni.
- Dopo due stop nello stesso scenario nella giornata: stop alla sessione.

## Invalidazione

- Il prezzo rompe la struttura che sostiene il trend (chiusura oltre l'ultimo minimo/massimo di riferimento).
- Compare un cambio di struttura sul timeframe maggiore.
- Arriva una notizia che cambia il contesto.

Se si verifica, **esci o non entri**: non cercare di salvare l'idea.

## Errori tipici

- **Entrare a inseguimento** a metà movimento, senza ritracciamento: il rapporto rischio/rendimento è pessimo.
- **Definire "trend" ciò che è solo un movimento** di poche candele.
- **Mettere lo stop dove fa comodo al lotto,** non dove l'idea è sbagliata.
- **Uscire troppo presto** per paura, e ripetere il vizio finché la regola scritta non lo ferma.

## Cosa misurare nel diario

- Quante volte lo scenario si è presentato in un mese e quante ne hai prese.
- Aspettativa in R dei trade presi con questo playbook.
- Quanti trade sono "a favore del timeframe maggiore" e quanti no: la differenza è di solito istruttiva.

## Domande di revisione

1. Il trend era davvero chiaro su D1 e H4, o me lo sono raccontato?
2. Ho aspettato il ritracciamento o ho inseguito?
3. Lo stop era dove l'idea sbagliava?
4. Ho seguito la regola di uscita?

## In sintesi

- Il playbook del trend richiede direzione chiara sui timeframe maggiori e un ritracciamento ordinato verso una zona di interesse.
- Lo stop sta dove la struttura del trend è negata; i bersagli devono essere realistici.
- Gli errori tipici sono inseguire, definire "trend" un movimento breve e uscire per paura.
- Misura quante volte si presenta e quale aspettativa produce con i tuoi dati.

## Esercizio pratico

1. Apri un grafico a 4 ore dell'oro e marca gli ultimi sei swing: il trend è chiaro secondo la tua regola?
2. Segna tre ritracciamenti passati e scrivi, per ciascuno, dove avresti messo ingresso, stop e primo bersaglio.
3. Calcola il rapporto rischio/rendimento di ciascuno: quanti rispettano il tuo minimo?

@@chart OANDA:XAUUSD | 240 | | XAUUSD a 4 ore. Marca gli ultimi 6 swing e dichiara la struttura; poi individua un ritracciamento e scrivi ingresso, stop e primo bersaglio con le regole del playbook.

?? Quando non si applica il playbook del trend? || Quando manca anche una sola condizione | Mai | Solo di venerdì || 1 || Le condizioni devono esserci tutte.
?? Dove va lo stop? || Dove fa comodo al lotto | Oltre il punto che, se violato, nega il trend | A distanza fissa || 2 || Lo stop sta dove l'idea sbaglia.
?? Qual è un errore tipico? || Aspettare il ritracciamento | Inseguire il prezzo a metà movimento | Rispettare il rischio || 2 || L'inseguimento peggiora il rapporto rischio/rendimento.
?? Come verifichi il playbook? || Con la fiducia | Con le statistiche del tuo diario su un campione adeguato | Non si verifica || 2 || Nessun playbook è una garanzia.`
    ),

    lesson(
      "playbook-range-e-falsi-breakout",
      "Playbook: range e falsi breakout",
      "Come riconoscere un range, come si comportano i massimi e i minimi (liquidità), il piano per il rientro e perché a volte il range si rompe davvero.",
      `**Scenario:** il prezzo oscilla tra un massimo e un minimo definiti, senza una direzione chiara. I range sono frequenti, soprattutto nelle ore morte e prima delle notizie. Il rischio è confondere un range con un trend, e viceversa. Anche questo è un'**ipotesi operativa** da verificare sui tuoi dati.

## Condizioni

1. **Almeno due tocchi** (meglio tre) sia sul massimo sia sul minimo, e nessuna chiusura chiara oltre.
2. **Un'ampiezza sensata:** abbastanza larga rispetto all'ATR perché stop e bersagli abbiano senso (un range troppo stretto è solo rumore).
3. **Nessun evento di alto impatto** imminente (i range prima di una notizia sono spesso compressione prima dell'espansione).
4. **Contesto del timeframe maggiore** neutro o compatibile con il range.

## Perché i bordi sono pericolosi (e interessanti)

Sopra il massimo di un range e sotto il minimo si accumulano ordini: stop dei trader che stanno nel range e ordini di chi vuole entrare in rottura. Quando il prezzo esce di poco e rientra, si parla di **falso breakout** o di **sweep**: il prezzo ha "preso" quella liquidità e poi è tornato dentro. (Vedi [liquidità e stop hunt](lessonof:ict/liquidita-e-stop-hunt).) È un comportamento frequente, ma non è una legge: a volte la rottura è vera e prosegue.

## Piano: il rientro dopo lo sweep

- **Setup:** il prezzo supera il massimo (o il minimo) e **chiude di nuovo dentro** il range, entro un numero definito di candele.
- **Ingresso:** dopo la chiusura di rientro (non durante lo sweep), nella direzione opposta alla rottura, oppure su un piccolo ritest del bordo.
- **Stop:** oltre l'estremo dello sweep, con un piccolo margine.
- **Bersagli:** metà del range come primo obiettivo; il bordo opposto come secondo.
- **Gestione:** parziale a metà range e stop a pareggio come da regola.

## La variante di prudenza: aspettare la chiusura

Entrare contro una rottura prima di vedere il rientro significa "indovinare". La regola più sicura è **aspettare la chiusura di una candela** dentro il range: si paga un ingresso un po' peggiore in cambio di molte meno false partenze.

## Quando il range si rompe davvero

Non tutte le rotture rientrano. Segnali che la rottura è vera:

- **chiusura netta oltre il bordo** e, soprattutto, una seconda chiusura oltre;
- **ritest** del bordo dal lato opposto che regge (il vecchio massimo diventa supporto);
- **espansione** della volatilità e della direzione coerente con il timeframe maggiore.

In quel caso non sei più nel playbook del range: il tuo piano diventa quello del trend (o semplicemente esci).

## Rischio

- Rischio per trade standard; un range con bordi troppo vicini rende lo stop troppo stretto e i costi pesanti: salta.
- Massimo due tentativi per giornata sullo stesso range.
- Mai mediare uno short sulla rottura rialzista "perché deve rientrare".

## Invalidazione

- Seconda chiusura oltre il bordo.
- Notizia che cambia il contesto.
- Il prezzo ritesta e tiene dall'altra parte.

## Errori tipici

- **Vendere al massimo del range** senza aspettare il rientro: se è una vera rottura, vai contro un trend nascente.
- **Stop troppo vicino al bordo,** dove lo sweep lo raccoglie.
- **Tenere la posizione dopo una vera rottura,** sperando che rientri.
- **Operare range troppo piccoli,** dove i costi superano il vantaggio.

## Cosa misurare

Quanti sweep seguiti da rientro e quanti da vera rottura vedi, sul tuo strumento e orario: è un dato che cambia molto tra strumenti e sessioni.

## In sintesi

- Un range ha tocchi multipli ai bordi e ampiezza sensata rispetto all'ATR.
- Il falso breakout è la presa di liquidità oltre il bordo seguita da rientro: si entra dopo la chiusura di rientro.
- Una vera rottura mostra chiusure oltre il bordo e ritest che tiene: allora esci o cambi playbook.
- Aspettare la chiusura riduce le false partenze.

## Esercizio pratico

1. Su un grafico a 15 minuti dell'oro, individua un range e marca gli sweep: quanti sono rientrati e quanti hanno rotto?
2. Scrivi per uno sweep ingresso, stop e bersagli secondo il playbook.
3. Decidi il numero di chiusure oltre il bordo che per te confermano una rottura.

@@chart OANDA:XAUUSD | 15 | | XAUUSD a 15 minuti. Individua un range della giornata, marca gli sweep dei bordi e conta quanti sono rientrati e quanti sono diventati rotture vere.

?? Cos'è un falso breakout? || Una rottura che prosegue | Il prezzo supera un bordo, raccoglie liquidità e rientra nel range | Un errore di piattaforma || 2 || Sweep seguito da chiusura di rientro.
?? Perché aspettare la chiusura di rientro? || Per perdere tempo | Per ridurre le false partenze, accettando un ingresso peggiore | Per pagare meno spread || 2 || Entrare prima è indovinare.
?? Segnale di vera rottura? || Il prezzo torna subito dentro | Seconda chiusura oltre il bordo e ritest che tiene | Spread basso || 2 || Allora il range non c'è più.
?? Quanti tentativi sullo stesso range al giorno? || Illimitati | Al massimo due | Dieci || 2 || Il limite protegge da overtrading.`
    ),

    lesson(
      "playbook-giornata-di-news",
      "Playbook: la giornata di news",
      "Piano prima, durante e dopo un evento ad alto impatto: stare fuori, ridurre, o operare il secondo movimento, con regole precise.",
      `**Scenario:** oggi c'è un evento ad alto impatto (decisione della Fed, inflazione, occupazione...). L'oro può muoversi di decine di dollari in pochi secondi, con spread molto larghi. Il playbook della giornata di news serve soprattutto a **non farsi male**: la prima decisione è cosa *non* fare.

## Prima: la preparazione

La sera prima o al mattino:

1. **Scrivi gli eventi** del giorno e l'ora esatta (ora italiana).
2. **Definisci la fascia vietata:** per esempio da 30 minuti prima a 15-30 minuti dopo l'evento, nessuna nuova posizione.
3. **Decidi cosa fai con le posizioni aperte:** chiudere, ridurre, portare lo stop a pareggio se già in profitto, o lasciare se lo stop è già a pareggio.
4. **Riduci il rischio per trade** della giornata (per esempio alla metà), perché slippage e spread alterano i calcoli.
5. **Segna i livelli** della struttura che interessa: dopo la notizia serviranno.

## Durante: niente

Nei primi minuti dopo l'uscita **non operare.** Il primo movimento è spesso un'impennata che si inverte; gli spread sono eccezionali; gli ordini vengono eseguiti peggio. Chi entra "sul primo scatto" di solito paga i costi e subisce lo stop. Guarda, e basta.

## Dopo: il secondo movimento (solo se hai un piano)

Quando lo spread torna normale e il prezzo ha mostrato una direzione, può aprirsi un contesto operabile. Una possibilità, da verificare:

- **Condizioni:** spread tornato normale; il prezzo ha compiuto un movimento netto e ha poi **ritracciato** con struttura chiara sul timeframe inferiore (per esempio M5-M15).
- **Ingresso:** sul ritracciamento, in direzione del movimento che si è affermato, con una conferma scritta nel regolamento.
- **Stop:** oltre l'estremo del ritracciamento, tenendo conto dell'ATR (che dopo la notizia è alto: lo stop sarà largo e il lotto piccolo).
- **Bersagli:** realistici rispetto al range già percorso.

Se non c'è struttura chiara, non c'è trade. Va benissimo.

## La scelta più semplice

Per chi sta imparando, il piano è: **fascia vietata, nessuna posizione aperta, rivedi il grafico a mercato calmo.** Non è una scelta "da deboli": è la scelta di chi sa che il vantaggio, in quei minuti, è ridotto e il costo di sbagliare è alto.

## Rischio

- Rischio per trade dimezzato (o meno) nei trade post-notizia.
- Un solo tentativo per evento.
- Massimo una perdita per la giornata di news prima di fermarti.

## Invalidazione

- Lo spread non torna normale.
- Il prezzo continua a fare movimenti disordinati senza struttura.
- Una seconda notizia o dichiarazione ribalta il contesto.

## Errori tipici

- **Aprire una posizione "un attimo prima"** per anticipare il dato.
- **Tenere lo stop stretto,** colpito dal solo rumore del picco.
- **Rincorrere il primo scatto.**
- **Dimenticare un altro evento** dello stesso giorno.
- **Ignorare lo spread** nel calcolo del rischio.

## Cosa misurare

Per ogni evento operato o osservato: movimento nei primi 5 minuti, nella mezz'ora successiva, spread massimo, se la direzione del primo scatto è stata mantenuta. Dopo 10-15 eventi hai un quadro reale del comportamento dell'oro sulle notizie che ti interessano.

## In sintesi

- Il primo obiettivo di una giornata di news è non farsi male: fascia vietata, gestione delle posizioni, rischio ridotto.
- Nei primi minuti dopo il dato non si opera.
- Il secondo movimento può essere operabile solo con spread normale e struttura chiara, con stop largo e lotto piccolo.
- Stare fuori è una scelta valida e la più semplice per chi impara.

## Esercizio pratico

1. Scegli un evento passato ad alto impatto e, su un grafico a 5 minuti, osserva primo scatto, ritracciamento e secondo movimento.
2. Scrivi il tuo piano per il prossimo evento: fascia vietata, posizioni aperte, rischio.
3. Decidi se opererai il secondo movimento e con quali condizioni.

@@chart OANDA:XAUUSD | 5 | | XAUUSD a 5 minuti. Scegli l'ultimo evento ad alto impatto: segna il primo scatto, il ritracciamento e il secondo movimento; annota lo spread che ricordi o vedi e se il primo scatto è stato mantenuto.

?? Cosa fai nei primi minuti dopo un dato importante? || Entro subito | Non opero: guardo | Raddoppio il lotto || 2 || Spread e slippage sono estremi e il primo scatto spesso si inverte.
?? Perché il lotto è piccolo nei trade post-notizia? || Perché il broker lo impone | Perché l'ATR è alto e lo stop largo, a parità di rischio | Per caso || 2 || A rischio costante, stop largo significa lotto piccolo.
?? Qual è un errore tipico? || Aprire una posizione un attimo prima del dato | Rispettare la fascia vietata | Dimezzare il rischio || 1 || Anticipare il dato è scommettere.
?? Quando non c'è trade dopo la notizia? || Quando non c'è struttura chiara o lo spread non è normale | Mai | Sempre || 1 || Va benissimo non operare.`
    ),

    lesson(
      "playbook-apertura-di-londra",
      "Playbook: l'apertura di Londra",
      "Come si comporta spesso il prezzo rispetto al range asiatico all'apertura di Londra, una ipotesi operativa con condizioni, piano e invalidazione.",
      `**Scenario:** nelle ore asiatiche il prezzo costruisce un piccolo range. All'apertura di Londra (intorno alle 9:00 ora italiana, con variazioni dovute all'ora legale) arrivano molti operatori e il prezzo spesso esce da quel range. In molti metodi di struttura e liquidità si osserva che il primo movimento è una **presa di liquidità** (uno sweep di un lato del range asiatico) seguita dalla direzione vera della sessione. È un'**ipotesi**: da verificare sul tuo strumento e sui tuoi dati.

## Condizioni

1. **Un range asiatico definito:** massimo e minimo segnati, con ampiezza utilizzabile (non quasi nulla).
2. **Contesto del timeframe maggiore** noto (bias di giornata, livelli chiave) (vedi [daily bias](lessonof:ict/daily-bias) e [sessioni e killzone](lessonof:ict/sessioni-e-killzone)).
3. **Nessuna notizia imminente** che stravolga le ore successive.
4. **Spread tornato normale:** non si entra nei primi minuti dopo l'apertura.

## Piano: l'ipotesi dello sweep

- **Osservazione (primi 15-30 minuti):** non operi. Guardi se il prezzo supera il massimo o il minimo asiatico.
- **Setup:** il prezzo supera un lato del range asiatico (sweep) e poi **rientra** con una rottura di struttura sul timeframe inferiore (M5/M15) nella direzione opposta.
- **Ingresso:** su un ritracciamento dopo la rottura di struttura, in una zona definita.
- **Stop:** oltre l'estremo dello sweep.
- **Bersagli:** il lato opposto del range asiatico come primo obiettivo; un livello del timeframe maggiore come secondo.

Se il prezzo rompe un lato del range asiatico e **prosegue** senza rientrare, l'ipotesi è smentita per quel giorno: niente trade (o tratti la rottura come trend, solo se il tuo regolamento lo prevede).

## Perché è un'ipotesi, non una regola

Il comportamento "sweep e inversione" è frequente in alcuni periodi e meno in altri; cambia con la volatilità, con le notizie del giorno e con lo strumento. Alcuni giorni Londra continua semplicemente la direzione asiatica. Per questo:

- misura **quante volte** l'ipotesi si verifica nel tuo campione;
- confronta l'aspettativa dei trade fatti con questo playbook con quella di tutto il resto;
- se non ha vantaggio nei tuoi dati, non lo usi.

## Rischio

- Rischio standard o ridotto nei primi tentativi.
- Un solo trade per apertura di Londra; massimo due tentativi se il primo stoppa subito.
- Non operare se lo spread è fuori dalla norma o se c'è una notizia entro un'ora.

## Invalidazione

- Il prezzo rompe il range e **chiude** oltre, senza rientrare.
- Una notizia cambia il contesto.
- Dopo lo sweep il prezzo non produce rottura di struttura.

## Errori tipici

- **Entrare nei primi minuti,** con spread largo e rumore massimo.
- **Anticipare:** vendere/comprare il massimo/minimo asiatico senza aspettare la conferma.
- **Stop sul massimo/minimo asiatico,** esattamente dove lo sweep arriva.
- **Forzare il playbook** quando il range asiatico non è definito.
- **Ignorare il contesto** del timeframe maggiore.

## Cosa misurare

Per ogni giorno: ampiezza del range asiatico, quale lato è stato sweeppato, se c'è stato rientro, quanto è durata la mossa. Un foglio con venti giorni ti dice più di qualsiasi articolo.

## In sintesi

- All'apertura di Londra il prezzo spesso esce dal range asiatico, a volte con una presa di liquidità seguita da inversione: è un'ipotesi, non una regola.
- Si osserva per 15-30 minuti, poi si opera solo dopo rottura di struttura nella direzione opposta allo sweep.
- Se il prezzo rompe il range e prosegue, non c'è trade.
- Misura la frequenza con cui l'ipotesi funziona nei tuoi dati.

## Esercizio pratico

1. Per venti giorni segna il range asiatico e cosa ha fatto Londra: sweep e rientro, rottura e continuazione, o altro?
2. Calcola la percentuale di giorni in cui l'ipotesi si è verificata.
3. Scrivi ingresso, stop e bersagli per tre giorni in cui il playbook avrebbe funzionato.

@@chart OANDA:XAUUSD | 15 | | XAUUSD a 15 minuti. Segna il range asiatico di una giornata e osserva cosa fa Londra: sweep seguito da rientro, o rottura che prosegue? Ripeti su 10 giornate.

?? Cosa fai nei primi 15-30 minuti dell'apertura? || Opero a mercato | Osservo, perché spread e rumore sono massimi | Raddoppio il lotto || 2 || La conferma arriva dopo.
?? Se il prezzo rompe il range asiatico e prosegue senza rientrare? || L'ipotesi è smentita per quel giorno: niente trade | Vendo comunque | Compro comunque || 1 || Non forzare il playbook.
?? Come si usa il playbook correttamente? || Come legge assoluta | Come ipotesi da misurare sui tuoi dati | Non si usa || 2 || Misura la frequenza e l'aspettativa.
?? Dove non va messo lo stop? || Oltre l'estremo dello sweep | Esattamente sul massimo/minimo asiatico dove lo sweep arriva | A distanza fissa || 2 || Lo sweep raccoglie quegli stop.`
    ),

    lesson(
      "playbook-apertura-di-new-york",
      "Playbook: l'apertura di New York",
      "Continuazione o inversione dopo i dati americani delle 14:30: come leggere il contesto lasciato da Londra e come decidere se operare.",
      `**Scenario:** nella prima parte del pomeriggio italiano si sovrappongono Londra e New York e, di norma, escono i dati americani (tipicamente alle 14:30 ora italiana, le 8:30 di New York). È spesso la fase più rapida della giornata. Dopo Londra, il prezzo può **continuare** la direzione già stabilita oppure **invertire**. Anche qui nessuna regola è universale: il playbook definisce un modo di decidere, da verificare sui tuoi dati.

## Condizioni per considerare l'operatività

1. **Contesto di Londra chiaro:** quale direzione ha preso la mattina? Ha formato un massimo o un minimo di sessione che il prezzo può ora raggiungere?
2. **Evento delle 14:30:** c'è un dato importante? Se sì, vale il playbook della giornata di news (fascia vietata, niente operatività nei primi minuti).
3. **Struttura leggibile** sul timeframe di operatività.
4. **Spread normale.**

## Due possibili schemi

**A) Continuazione.** Il prezzo ha una direzione ordinata dalla mattina, ritraccia in una zona e riparte. Si opera come nel playbook del trend, **dopo** il dato e con spread normale.

**B) Inversione.** Il prezzo raggiunge il massimo o il minimo della sessione di Londra, lo supera di poco (presa di liquidità) e rientra con una rottura di struttura sul timeframe inferiore. È l'ipotesi di inversione dopo la raccolta degli stop, simile a quella del range asiatico (vedi [power of 3](lessonof:ict/power-of-3)).

La distinzione non è sempre chiara in tempo reale: per questo **non si decide in anticipo** e si aspetta che il prezzo mostri la propria struttura.

## Piano

- **Prima del dato:** nessuna nuova posizione; gestisci quelle aperte come da regola.
- **Dopo il dato** (spread normale, primo scatto finito): individua se lo scenario è A o B secondo le condizioni sopra.
- **Ingresso:** su un ritracciamento in una zona definita dopo la conferma di struttura.
- **Stop:** oltre l'estremo che invalida l'idea (ampio, perché la volatilità è alta: lotto piccolo).
- **Bersagli:** il massimo/minimo di giornata o il livello del timeframe maggiore.

## Quando saltare

- Spread ancora anomalo.
- Movimento disordinato, senza struttura.
- Hai già raggiunto il tuo limite giornaliero (il pomeriggio è il momento in cui si prova a "recuperare").
- Sei stanco: la sessione americana è lunga e la stanchezza fa errori.

## Rischio

- Rischio standard o ridotto, con stop larghi e lotto piccolo.
- Un trade principale per la sessione americana; massimo due tentativi.
- Limite giornaliero rigoroso.

## Invalidazione

- Prezzo oltre l'estremo che avevi indicato come invalidazione.
- Seconda notizia o dichiarazione che cambia il tono.
- Perdita di struttura sul timeframe di operatività.

## Errori tipici

- **Operare il dato** invece di aspettare.
- **Cercare di recuperare** le perdite del mattino.
- **Presumere** che New York debba invertire Londra, o che debba continuarla.
- **Stop troppo stretto** per una fase ad alta volatilità.

## Cosa misurare

Per ogni giorno: direzione di Londra, direzione dopo i dati, se New York ha continuato o invertito, quanta volatilità c'è stata. Dopo un mese hai un quadro reale: il tuo strumento tende a continuare o a invertire? Le due cose non sono uguali per tutti gli strumenti né in tutti i periodi.

## In sintesi

- La sessione americana, spesso con i dati delle 14:30, è rapida: continuazione o inversione della direzione di Londra.
- Non si decide in anticipo: si aspetta spread normale e struttura leggibile.
- Stop larghi e lotto piccolo; un trade principale e limite giornaliero rigoroso.
- Misura se il tuo strumento tende a continuare o a invertire.

## Esercizio pratico

1. Per venti giorni segna direzione di Londra e comportamento dopo i dati delle 14:30.
2. Calcola in quanti giorni New York ha continuato e in quanti ha invertito.
3. Scrivi il tuo piano per la sessione americana: cosa fai e cosa non fai.

@@chart OANDA:XAUUSD | 15 | | XAUUSD a 15 minuti. Segna il massimo e il minimo della sessione di Londra e osserva cosa succede dopo le 14:30: continuazione o inversione? Ripeti su 10 giornate.

?? Come si decide tra continuazione e inversione? || In anticipo, a sensazione | Aspettando spread normale e struttura leggibile | Con una moneta || 2 || Il prezzo mostra la propria struttura.
?? Quando salti la sessione americana? || Se hai già raggiunto il limite giornaliero o lo spread è anomalo | Mai | Sempre || 1 || Il pomeriggio è il momento in cui si prova a recuperare.
?? Stop e lotto nella sessione americana? || Stop stretto e lotto grande | Stop largo e lotto piccolo, a rischio costante | Nessuno stop || 2 || La volatilità è alta.
?? Cosa misuri? || Nulla | Se il tuo strumento tende a continuare o a invertire dopo i dati | Il prezzo dell'oro nel 1970 || 2 || Il comportamento cambia tra strumenti e periodi.`
    ),
  ],
};
