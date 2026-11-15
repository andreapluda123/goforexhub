import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Modulo 2 — Comportamento, esercizi e piano",
  summary: "Due playbook sul comportamento (dopo una serie di perdite e dopo una grande vincita), esercizi sul grafico con soluzioni e il piano trimestrale con la revisione mensile.",
  lessons: [
    lesson(
      "playbook-dopo-una-serie-di-perdite",
      "Playbook: dopo una serie di perdite",
      "Un protocollo di ripartenza in cinque passi: fermarsi, rivedere, decidere se il problema è il sistema o l'esecuzione, ripartire con rischio ridotto e criteri chiari per tornare alla normalità.",
      `**Scenario:** hai avuto una serie di perdite (per esempio quattro o cinque stop consecutivi, oppure un drawdown che ha superato la tua prima soglia). Come hai visto nel corso sul rischio, le serie negative sono normali. Ma sono anche il momento in cui si commettono gli errori più costosi. Questo playbook non riguarda il mercato: riguarda **te**.

## Il principio

In una serie negativa ci sono due possibilità, e la cura è diversa:

| Situazione | Cosa significa | Cosa fai |
|---|---|---|
| **Perdite in regola** | Hai seguito il piano e il mercato non ha collaborato | Il sistema non è rotto: ridurre il rischio, continuare |
| **Perdite fuori regola** | Hai violato le regole (stop spostato, revenge, FOMO) | Il problema è l'esecuzione: fermarti e correggere |

Il primo passo è sapere in quale dei due casi sei, e per saperlo serve la revisione con il protocollo, non la sensazione.

## Il protocollo in cinque passi

**1. Fermati.** Per oggi hai finito. Chiudi la piattaforma. Non cercare "una sola operazione per recuperare". Se hai superato il tuo limite settimanale o mensile, la pausa è più lunga, come da regolamento.

**2. Calma fisica.** Dormi, mangia, esci, muoviti. Una decisione presa dopo una serie di perdite, di sera, a mente sovraccarica, è quasi sempre peggiore.

**3. Rivedi con il protocollo** (lezione 2) tutti i trade della serie, con il punteggio. Domande chiave:
- Quante perdite erano in regola (punteggio alto)?
- Quante fuori regola, e in quali aree (contesto, piano, esecuzione, gestione, emozioni)?
- C'è stato un cambiamento di contesto (volatilità, notizie, regime di mercato) che i miei playbook non coprono?

**4. Decidi.**
- Se **prevalgono le perdite in regola:** nessuna modifica al sistema. Per i prossimi 10 trade **dimezza il rischio** e tieni lo stesso piano. L'obiettivo è tornare a eseguire bene, non recuperare.
- Se **prevalgono le perdite fuori regola:** correggi la regola violata (scrivila meglio, aggiungi attrito, riduci le operazioni) e ripassa in demo o a rischio minimo finché non ottieni una serie di trade in regola.
- Se **il contesto è cambiato** (volatilità molto diversa dal tuo campione, un regime nuovo): sospendi i playbook che non si applicano e torna a osservare.

**5. Ripartenza graduale.** Usa criteri chiari per tornare al rischio normale, per esempio: 10 trade consecutivi con punteggio di revisione almeno 8/10, e drawdown corrente rientrato sotto la prima soglia. Scrivili prima.

## Cosa NON fare

- **Cambiare strategia a metà serie:** con pochi dati non puoi sapere se funziona o no.
- **Aumentare il rischio per recuperare:** è la strada più breve verso il baratro (lezione sul recupero).
- **Cambiare strumento o timeframe** cercando "quello che funziona".
- **Cercare consolazione** in segnali, gruppi o indicatori nuovi: spesso è evitamento.
- **Giudicarti:** una serie di perdite non è un giudizio su di te.

## Quando la pausa deve essere lunga

Una pausa di più giorni (o settimane) è saggia se:

- hai violato le regole più volte nella stessa settimana;
- ti accorgi di operare per recuperare o per rabbia;
- il trading sta influenzando sonno, umore o relazioni;
- stai operando denaro che non puoi permetterti di perdere.

Non è un fallimento: è gestione del rischio personale.

## Un messaggio da leggere ad alta voce

Scrivi su un foglio, e leggilo prima di ripartire: *"Una serie di perdite è un costo atteso del mio mestiere. Il mio compito oggi non è recuperare: è eseguire bene il piano."* Sembra banale, ma funziona come ancoraggio.

## Cosa misurare

- Quante serie hai avuto e quanto sono durate.
- Quanto tempo ci hai messo a tornare in regola.
- Se ripartire con il rischio dimezzato ha ridotto gli errori.

## In sintesi

- Dopo una serie di perdite prima si distingue tra perdite in regola e fuori regola, con la revisione.
- Cinque passi: fermarsi, calma fisica, revisione, decisione, ripartenza graduale con criteri scritti.
- Non cambiare sistema a metà serie né aumentare il rischio per recuperare.
- Una pausa lunga è gestione del rischio personale, non un fallimento.

## Esercizio pratico

1. Scrivi i tuoi criteri di ripartenza (quanti trade, quale punteggio, quale drawdown).
2. Rivedi con il protocollo gli ultimi cinque trade perdenti: quanti erano in regola?
3. Scrivi il tuo messaggio da leggere prima di ripartire.

?? Dopo una serie di perdite in regola, cosa fai? || Cambio sistema | Dimezzo il rischio per i prossimi trade e continuo con lo stesso piano | Raddoppio il lotto || 2 || Il sistema non è rotto: serve tornare a eseguire bene.
?? Dopo perdite fuori regola? || Continuo | Correggo la regola violata e riparto a rischio minimo o in demo | Aumento il rischio || 2 || Il problema è l'esecuzione.
?? Quale errore è più pericoloso dopo una serie negativa? || Fare una pausa | Aumentare il rischio per recuperare | Rivedere i trade || 2 || Aumentare il rischio è la strada più rapida verso il baratro.
?? Quando tornare al rischio normale? || Dopo un giorno | Quando i criteri scritti sono soddisfatti | Mai || 2 || Criteri chiari, stabiliti prima.`
    ),

    lesson(
      "playbook-dopo-una-grande-vincita",
      "Playbook: dopo una grande vincita",
      "L'eccesso di fiducia dopo i successi, l'effetto del denaro già guadagnato, e un protocollo per restare lucidi: rischio fisso, revisione, regole sui prelievi.",
      `**Scenario:** hai avuto una grande vincita, o una serie di vincite. Sembra il momento migliore e invece è uno dei più pericolosi. Dopo un successo la guardia si abbassa: il rischio aumenta, la checklist si accorcia, la voglia di "approfittare dello slancio" cresce. Molti conti non si bruciano dopo una serie di perdite, ma subito dopo un periodo di grandi successi.

## Perché è pericoloso

- **Eccesso di fiducia:** "ho capito il mercato". Qualche decina di operazioni non dimostrano abilità, come hai visto nelle lezioni sui bias.
- **Effetto del denaro già guadagnato** (*house money effect*): ti sembra di rischiare il denaro del mercato, non il tuo, e prendi rischi che non prenderesti con il capitale iniziale. Ma quel denaro è tuo.
- **Euforia:** uno stato emotivo in cui si decide male.
- **Regressione verso la media:** un periodo eccezionalmente buono è, per definizione, meno probabile del solito: a un picco segue più spesso un periodo normale che un altro picco.

## Il protocollo

**1. Rischio fisso.** Il rischio per trade non cambia, né dopo una vincita né dopo dieci. Scrivilo: "Il rischio resta X% finché la revisione mensile non dice altro."

**2. Stessa checklist.** Nessuna scorciatoia: ogni trade passa dalla checklist completa, come il primo.

**3. Revisione di processo.** Rivedi i trade vincenti con lo stesso rigore dei perdenti: erano in regola (punteggio alto) o sei stato fortunato? Se alcune vincite erano "errori fortunati", segnalo e correggi l'abitudine.

**4. Fortuna o abilità?** Calcola l'aspettativa in R sull'intero campione, non solo sul periodo buono. Se il periodo eccezionale sposta molto la media, probabilmente è in parte fortuna.

**5. Regola sui profitti.** Decidi in anticipo cosa fai dei guadagni, per esempio: una parte (decisa in anticipo) viene **prelevata** o messa da parte; il resto resta nel conto. Prelevare rende reale il risultato e riduce la tentazione di scommettere "tutto".

**6. Nessun "trade di festeggiamento".** Nessun trade fuori piano per celebrare, nessun aumento di lotto perché "oggi va bene".

## Un limite di giornata anche in positivo (opzionale)

Alcuni trader fissano anche un **tetto di profitto giornaliero**: raggiunta una certa quota (per esempio +3R), chiudono la sessione. È una regola discussa: protegge dall'euforia e dalle restituzioni, ma limita le giornate eccezionali. Decidi se ti serve in base ai tuoi dati: dopo i tuoi giorni migliori, cosa è successo nelle ore successive? Se le hai spesso "restituite", la regola può aiutarti.

## Cosa NON fare

- **Aumentare il lotto** per sfruttare lo slancio.
- **Saltare la revisione** perché "va tutto bene".
- **Cambiare strumento o stile** attirato da guadagni più grandi.
- **Pubblicare risultati** o raccontarli come garanzia di futuro: non lo sono.
- **Prendere decisioni di vita** (lasciare il lavoro, fare debiti) sull'onda di un buon periodo.

## Cosa misurare

- Come cambia il tuo punteggio di revisione dopo una grande vincita (cala?).
- Quante giornate positive vengono seguite da una giornata negativa fuori regola.
- Il tuo drawdown dopo i periodi di picco.

## Il confronto con il playbook delle perdite

I due playbook hanno la stessa logica: **il rischio e il processo non devono dipendere da come stai andando.** Né dopo le perdite (rischio ridotto, ma stessa disciplina) né dopo le vincite (rischio costante, stessa disciplina). Chi tratta le vincite e le perdite con la stessa calma sta già facendo ciò che separa un professionista da un giocatore.

## In sintesi

- Dopo una grande vincita aumentano fiducia ed euforia: è un momento pericoloso.
- Il protocollo: rischio fisso, stessa checklist, revisione di processo, distinguere fortuna e abilità, regola sui profitti, niente trade di festeggiamento.
- Un tetto di profitto giornaliero può aiutare ma va deciso con i propri dati.
- Rischio e processo non devono dipendere da come stai andando.

## Esercizio pratico

1. Scrivi la tua regola sui profitti (quanto prelevi o metti da parte e quando).
2. Rivedi i tuoi tre migliori giorni: erano in regola? Cosa è successo il giorno dopo?
3. Decidi se un tetto di profitto giornaliero fa per te e annota i dati su cui lo basi.

?? Cosa non cambia dopo una grande vincita? || Il rischio per trade | Il tipo di strumento | Il broker || 1 || Il rischio resta fisso finché la revisione mensile non dice altro.
?? Cos'è l'effetto del denaro già guadagnato? || Un tipo di ordine | Rischiare di più perché sembra denaro del mercato e non tuo | Una tassa || 2 || Quel denaro è tuo e va protetto come il capitale iniziale.
?? Come distingui fortuna e abilità? || Dalla sensazione | Con l'aspettativa in R sull'intero campione e la revisione dei processi | Dal numero di vincite || 2 || Un periodo eccezionale sposta la media e può essere in parte fortuna.
?? Cosa fai con i profitti secondo il protocollo? || Li reinvesto tutti nel lotto | Applichi una regola decisa in anticipo, per esempio prelevare una quota | Li ignori || 2 || Rende reale il risultato e riduce la tentazione di scommettere tutto.`
    ),

    lesson(
      "esercizi-sul-grafico-struttura-e-liquidita",
      "Esercizi sul grafico: struttura e liquidità",
      "Sei esercizi da fare sui grafici reali per allenare l'occhio: swing, struttura, range, sweep, livelli e zone, con domande di verifica per ciascuno.",
      `L'occhio si allena sui grafici veri, non leggendo. Ogni esercizio ha un grafico reale (che si aggiorna), un compito e una **domanda di verifica**. Fai gli esercizi con carta e penna (o con gli strumenti di disegno del grafico) e annota i risultati nel diario: dopo qualche settimana vedrai i tuoi errori ricorrenti. Non ci sono "soluzioni a tendina": il grafico è sempre diverso, quindi la soluzione è la tua regola applicata con coerenza.

## Esercizio 1: gli swing

Marca gli ultimi **8 swing** (massimi e minimi significativi) con una regola scritta (per esempio: un massimo con almeno tre candele inferiori da ogni lato).

@@chart OANDA:XAUUSD | 240 | | XAUUSD a 4 ore. Marca gli ultimi 8 swing con la tua regola e annota la struttura: massimi e minimi crescenti, decrescenti o misti?

*Verifica:* se un'altra persona applicasse la tua regola, marcherebbe gli stessi swing? Se no, la regola non è abbastanza precisa.

## Esercizio 2: struttura attuale e invalidazione

Dichiara in una frase la struttura attuale e il **livello preciso** che la invaliderebbe.

@@chart OANDA:XAUUSD | 60 | | XAUUSD a 1 ora. Scrivi: "La struttura è ___; si invalida se il prezzo chiude oltre ___."

*Verifica:* il livello di invalidazione è un prezzo (non "più o meno qui")? Se non lo è, non puoi mettere lo stop.

## Esercizio 3: il range e i suoi bordi

Individua un range e segna quanti tocchi ci sono sui due lati. Poi conta quante volte il prezzo è uscito dal bordo e rientrato (sweep) e quante volte ha rotto davvero.

@@chart OANDA:XAUUSD | 15 | | XAUUSD a 15 minuti. Marca un range della giornata e conta sweep con rientro e rotture vere.

*Verifica:* nel tuo campione, gli sweep rientrano più spesso o rompono più spesso? Cambia tra la mattina e il pomeriggio?

## Esercizio 4: la liquidità evidente

Segna sul grafico i massimi e i minimi "evidenti" (quelli che tutti vedono, dove sono accumulati gli stop): doppi massimi, minimi uguali, massimi/minimi di sessione.

@@chart OANDA:XAUUSD | 60 | | XAUUSD a 1 ora. Segna doppi massimi, minimi uguali e massimi/minimi della giornata precedente. Poi verifica cosa ha fatto il prezzo quando li ha raggiunti.

*Verifica:* in quanti casi il prezzo li ha superati di poco e poi è rientrato? In quanti ha proseguito?

## Esercizio 5: la zona di interesse

Dopo un movimento netto, individua la zona dalla quale è partito (l'ultima area di consolidamento prima dell'impulso) e valuta cosa ha fatto il prezzo quando è tornato a toccarla.

@@chart OANDA:XAUUSD | 60 | | XAUUSD a 1 ora. Marca 10 zone di partenza di un impulso e annota quante volte il ritorno nella zona ha prodotto una reazione.

*Verifica:* la tua definizione di "zona" è abbastanza precisa da produrre lo stesso risultato se la ripeti la settimana dopo?

## Esercizio 6: il piano completo, senza eseguirlo

Scegli un punto qualunque del grafico, come se fossi lì in tempo reale (copri il futuro), e scrivi un piano completo: scenario, ingresso, stop, bersagli, rapporto rischio/rendimento, cosa invalida. Poi **scopri il futuro** e confronta.

@@chart OANDA:XAUUSD | 15 | | XAUUSD a 15 minuti. Fai scorrere indietro il grafico, copri il lato destro, scrivi il piano, poi scoprilo e confronta.

*Verifica:* il piano era completo prima di vedere il risultato? Se l'esito è diverso, cosa è stato diverso: il piano o il caso?

## Come usare gli esercizi

- **Uno al giorno** per qualche settimana, non tutti in una volta.
- **Sempre per iscritto,** con una regola precisa.
- **Ripeti sugli stessi grafici dopo una settimana:** se cambi risposta, la regola non è stabile.
- **Annota gli errori ricorrenti** e portali nella revisione settimanale.

## In sintesi

- Gli esercizi sui grafici reali allenano l'occhio meglio della lettura.
- Ogni esercizio richiede una regola precisa e una domanda di verifica.
- Ripetere gli esercizi nel tempo mostra se le regole sono stabili.
- Gli errori ricorrenti vanno portati nella revisione settimanale.

## Esercizio pratico

1. Fai l'Esercizio 1 e l'Esercizio 2 oggi, e confronta con una persona o con te stesso tra una settimana.
2. Scegli un esercizio da ripetere ogni settimana su un grafico diverso.
3. Annota il tuo errore più ricorrente emerso dagli esercizi.

?? Perché serve una regola precisa per marcare gli swing? || Per fare prima | Perché un'altra persona deve poter ottenere lo stesso risultato | Non serve || 2 || Senza regole oggettive i risultati non sono confrontabili.
?? Cosa significa che un livello di invalidazione deve essere un prezzo? || Che deve essere un numero preciso, altrimenti non puoi mettere lo stop | Che deve essere rotondo | Che lo decide il broker || 1 || Lo stop va a un prezzo definito.
?? Cosa mostra ripetere un esercizio dopo una settimana? || Niente | Se la tua regola è stabile | Che il grafico è sbagliato || 2 || Se cambi risposta, la regola non è abbastanza precisa.
?? Che cosa verifichi nell'esercizio 6? || Il risultato del trade | Se il piano era completo prima di vedere l'esito | La velocità || 2 || Si giudica il processo, non l'esito.`
    ),

    lesson(
      "esercizi-sul-grafico-pianificare-il-trade",
      "Esercizi di calcolo: pianificare il trade con rischio, lotti ed esposizione",
      "Sei problemi numerici con soluzione completa su lotto, zona di entrata, rapporto rischio/rendimento, esposizione totale, gestione con parziali e recupero del drawdown.",
      `Questi esercizi sono numerici: servono a rendere automatico il calcolo, perché quando sei sotto pressione il calcolo deve essere un riflesso. Prova a risolverli **prima** di leggere la soluzione. Gli importi sono inventati.

## Esercizio 1: lotto sull'oro

Capitale 8.000 $, rischio 1%. Acquisto su XAUUSD con entrata 3950 e stop 3942. Primo bersaglio 3962, secondo 3974. (1 lotto = 100 once.)
a) Quanti lotti? b) Che rapporto rischio/rendimento hanno i due bersagli?

**Soluzione.** Rischio = 80 $. Stop = 8 $. Lotti = 80 ÷ (8 × 100) = **0,10**. Verifica: 8 × 100 × 0,10 = 80 $. TP1: 12 $ di guadagno su 8 di rischio = **1,5R**. TP2: 24 su 8 = **3R**.

## Esercizio 2: lotto su una coppia

Capitale 12.500 $, rischio 0,5%. Vendita su EUR/USD, entrata 1,0850, stop 1,0880, bersaglio 1,0790. (10 $ per pip per lotto.)
a) Quanti lotti? b) Rischio effettivo? c) Rapporto?

**Soluzione.** Rischio = 62,50 $. Stop = 30 pip. Lotti = 62,5 ÷ (30 × 10) = 0,208, per difetto **0,20**. Rischio effettivo = 30 × 10 × 0,20 = **60 $**. Bersaglio: 60 pip su 30 = **2R**.

## Esercizio 3: zona di entrata

Capitale 10.000 $, rischio 1%. Vendita limit su XAUUSD, zona 3990–3995, stop 4003, primo bersaglio 3980.
a) Lotti, calcolando sul caso peggiore? b) Perdita se vieni eseguito a 3995 e a 3990? c) Rapporto del primo bersaglio nei due casi?

**Soluzione.** Per una vendita il caso peggiore è l'estremo più lontano dallo stop: 3990 (13 $ dallo stop). Rischio 100 $. Lotti = 100 ÷ (13 × 100) = 0,0769, per difetto **0,07**.
Se eseguito a 3990: perdita = 13 × 100 × 0,07 = **91 $**. A 3995: 8 × 100 × 0,07 = **56 $**.
Primo bersaglio: da 3995 sono 15 $ su 8 di rischio = **1,9R**; da 3990 sono 10 $ su 13 = **0,77R**. Nella parte bassa della zona il primo bersaglio non arriva a 1R: potresti decidere di usare un solo ordine al bordo alto.

## Esercizio 4: esposizione totale

Hai due posizioni aperte con rischi dell'1% e dello 0,5% e un tetto totale del 2%. Arriva un segnale con rischio standard dell'1%.
a) Puoi aprirlo? b) Quale rischio massimo puoi assegnarli?

**Soluzione.** Rischio aperto = 1,5%. Con il tetto al 2%, restano **0,5%**. Se il segnale ha rischio standard 1%, **non puoi aprirlo come è**: o riduci il lotto per rischiare lo 0,5%, o lo salti. Se le due posizioni aperte sono sulla stessa idea (per esempio entrambe sull'oro), valuta la correlazione e non aggiungere.

## Esercizio 5: gestione con parziali

Su 100 operazioni, un setup ha questo comportamento: 50 finiscono in stop (−1R); in 50 il prezzo raggiunge +1R e a quel punto chiudi metà posizione (+0,5R) e porti lo stop a pareggio sul resto; di queste 50, 20 raggiungono +3R sulla seconda metà (+1,5R) e 30 tornano al pareggio (0).
a) Aspettativa per trade? b) Come cambia se non usi parziali e punti solo a +1R?

**Soluzione.** Con parziali: −50 + 50 × 0,5 + 20 × 1,5 = −50 + 25 + 30 = **+5R** su 100, cioè **+0,05R** per trade.
Solo target a +1R: 50 vincite da +1R e 50 perdite da −1R = **0R**.
Solo target a +3R: 20 vincite da +3R (+60R) e 80 perdite (−80R) = **−20R**, cioè −0,2R per trade.
Le parziali qui trasformano un sistema alla pari in un sistema leggermente positivo; con costi realistici (0,05R potrebbe essere assorbito da spread e slippage) il margine è sottile. Nella tua realtà vanno misurati i tuoi numeri.

## Esercizio 6: il recupero del drawdown

Il conto è sceso da 10.000 a 8.200. a) Qual è il drawdown? b) Quanto serve per tornare a 10.000? c) A rischio 1% e aspettativa +0,3R per trade, quanti trade servono in media?

**Soluzione.** a) Drawdown = 1.800 ÷ 10.000 = **18%**. b) 10.000 ÷ 8.200 = 1,2195: serve **+21,95%**. c) Ogni trade vale in media +0,3R = +0,3% del capitale (a rischio 1%); ma il capitale "di oggi" è più basso e il guadagno si compone. Con un calcolo approssimato: 21,95% ÷ 0,3% ≈ 73 trade, un po' meno per la composizione. Il punto è la scala: **decine di trade**, non pochi. E la media nasconde la varianza: anche in una fase di recupero ci sono serie negative.

## Come usarli

- Rifai ogni esercizio cambiando i numeri finché il calcolo diventa automatico.
- Ricostruisci con i tuoi numeri reali (capitale, rischio, strumenti).
- Poi passa ai tuoi trade: ricalcola i lotti degli ultimi cinque per vedere se erano in regola.

## In sintesi

- Il calcolo del lotto, della zona e dell'esposizione deve essere un riflesso.
- Con una zona di entrata si calcola sul caso peggiore; il rapporto cambia in base al punto di esecuzione.
- Il tetto di rischio totale può imporre di ridurre o saltare un trade.
- Parziali e drawdown si valutano con i numeri, non a sensazione.

## Esercizio pratico

1. Rifai gli esercizi 1-3 con i tuoi capitale e rischio.
2. Ricalcola i lotti degli ultimi cinque trade: erano in regola?
3. Scrivi il tuo tetto di rischio totale e testalo con tre scenari.

?? Capitale 8.000, rischio 1%, stop 8 $ sull'oro: lotti? || 0,10 | 0,01 | 1,00 || 1 || 80 ÷ (8 × 100) = 0,10.
?? Con una zona di entrata, su quale prezzo calcoli il lotto di una vendita? || Sull'estremo più vicino allo stop | Sull'estremo più lontano dallo stop | Sul prezzo medio sempre || 2 || È il caso in cui rischi di più.
?? Hai già il 1,5% aperto e un tetto del 2%: quanto puoi rischiare sul nuovo trade? || 1% | 0,5% | 2% || 2 || Restano 0,5%: o riduci il lotto o salti.
?? Dopo un drawdown del 18%, quanto serve per tornare in pari? || 18% | 21,95% | 36% || 2 || 10.000 ÷ 8.200 = 1,2195.`
    ),

    lesson(
      "il-piano-trimestrale-e-la-revisione-mensile",
      "Il piano trimestrale e la revisione mensile: trasformare tutto in un processo",
      "Obiettivi di processo invece di obiettivi di profitto, indicatori da seguire, un modello di revisione mensile e regole per aumentare, mantenere o ridurre il rischio.",
      `Hai metodi, playbook, esercizi, un diario. L'ultimo passo è metterli in un **processo** che si ripete: un piano per il trimestre e una revisione ogni mese. Senza questa cornice si improvvisa; con questa cornice migliori un po' alla volta e decidi con i dati.

## Obiettivi di processo, non di profitto

Un obiettivo come "guadagnare il 10% al mese" non dipende da te: dipende dal mercato. Spinge a rischiare di più e a forzare i trade. Meglio obiettivi che **controlli**:

| Obiettivo di profitto (da evitare) | Obiettivo di processo (da preferire) |
|---|---|
| Guadagnare il 10% al mese | Rispettare le regole nel 90% dei trade |
| Non perdere mai | Non superare il limite di perdita giornaliero |
| Fare più operazioni | Compilare il diario ogni giorno |
| Trovare la strategia perfetta | Rivedere ogni venerdì e migliorare una cosa |

Se il processo è buono e il sistema ha un vantaggio, il profitto è la conseguenza nel lungo periodo. Se insegui il profitto, il processo salta.

## Il piano trimestrale in una pagina

Ogni tre mesi scrivi:

1. **Capitale e rischio:** rischio per trade, tetto totale, limiti giornaliero/settimanale/mensile.
2. **Playbook del trimestre:** uno o due da applicare (non di più).
3. **Una abitudine da costruire:** per esempio "nessun trade dopo due stop", "checklist prima di ogni ingresso".
4. **Indicatori che seguo:** rispetto delle regole (%), aspettativa in R, drawdown massimo, numero di trade, punteggio medio di revisione.
5. **Soglie di decisione:** quando aumento, mantengo o riduco il rischio (vedi sotto).
6. **Date:** le tre revisioni mensili e la revisione di fine trimestre.

## Gli indicatori e cosa dicono

| Indicatore | Soglia di esempio | Lettura |
|---|---|---|
| Rispetto delle regole | ≥ 90% | Sotto il 90% il problema è l'esecuzione |
| Aspettativa in R (≥ 50 trade) | > 0 | Positiva: il sistema ha un vantaggio nel tuo campione |
| Drawdown massimo | Entro il limite del piano | Oltre: ridurre il rischio |
| Punteggio medio di revisione | ≥ 8/10 | Sotto: lavorare sull'area più debole |
| Numero di trade | Dentro il massimo | Troppi: overtrading |

Soglie da adattare; l'importante è che siano scritte prima.

## La revisione mensile: un modello

Una volta al mese, con calma (60-90 minuti), rispondi:

1. **I numeri:** trade, R totale, aspettativa, drawdown, rispetto delle regole, punteggio medio.
2. **Per playbook e setup:** quale ha prodotto cosa? Su quanti trade?
3. **Gli errori ricorrenti:** quali e quanto sono costati in R?
4. **Il confronto con il piano:** ho rispettato i limiti (giornaliero, settimanale, mensile)?
5. **Le emozioni:** in quali giorni ho operato peggio, e perché?
6. **Le decisioni:** aumento, mantengo o riduco? Scrivi il motivo.
7. **Una cosa da migliorare** il mese prossimo.

## Le regole di decisione sul rischio

Decidi **ora** come usare i numeri:

- **Aumentare il rischio** (solo un gradino, per esempio da 0,5% a 0,75%) se, per almeno due mesi: rispetto delle regole ≥ 90%, aspettativa positiva su un campione di almeno 50 trade, drawdown dentro i limiti.
- **Mantenere** se i numeri sono buoni ma il campione è ancora piccolo.
- **Ridurre** se superi il drawdown previsto, se il rispetto delle regole scende, o se stai operando male per ragioni emotive.
- **Fermarti** se violi i limiti di perdita o noti segnali di operatività impulsiva.

Il rischio per trade **non** sale perché "hai bisogno di guadagnare di più": sale solo con i dati.

## La revisione di fine trimestre

Alla fine dei tre mesi guarda l'insieme:

- Cosa ho imparato di me?
- Quale playbook tengo, quale scarto?
- Il mio capitale è coerente con i miei obiettivi? (Se il capitale è piccolo, il guadagno in denaro sarà piccolo: non è un motivo per rischiare di più.)
- Cosa cambia nel piano del prossimo trimestre?

Per gli aspetti fiscali delle tue operazioni, rivolgiti a un professionista abilitato: dipendono dal tuo Paese e dalla tua situazione.

## Come continuare

La zona premium non finisce qui. Man mano che i trader del team chiudono operazioni, aggiungeremo revisioni commentate di trade reali, con il protocollo che hai imparato. Nel frattempo, il tuo diario è la tua zona premium personale: ogni revisione che fai è una lezione scritta su misura per te.

## In sintesi

- Obiettivi di processo (rispetto delle regole, diario, revisione) invece di obiettivi di profitto.
- Piano trimestrale in una pagina: capitale e rischio, playbook, abitudine, indicatori, soglie, date.
- Revisione mensile in sette domande; rischio che sale solo con i dati.
- Il tuo diario è la tua zona premium personale.

## Esercizio pratico

1. Scrivi il tuo piano trimestrale in una pagina, con le soglie di decisione.
2. Fissa nel calendario le tre revisioni mensili e quella di fine trimestre.
3. Fai la prima revisione mensile con le sette domande.

?? Perché preferire obiettivi di processo? || Perché sono più facili da pubblicare | Perché dipendono da te, mentre il profitto dipende dal mercato | Perché non servono numeri || 2 || Controlli il processo, non il mercato.
?? Quando si aumenta il rischio? || Quando hai bisogno di guadagnare di più | Solo con i dati: regole rispettate, aspettativa positiva su un campione adeguato, drawdown nei limiti | Dopo una vincita || 2 || Il rischio sale con i dati, non con i bisogni.
?? Quanti playbook conviene tenere nel trimestre? || Tutti | Uno o due | Nessuno || 2 || Meglio pochi e ben conosciuti.
?? Qual è la tua "zona premium personale"? || Il broker | Il tuo diario, con le tue revisioni | La piattaforma || 2 || Ogni revisione è una lezione scritta su misura.`
    ),
  ],
};
