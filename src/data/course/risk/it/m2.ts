import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Modulo 2 — La mente del trader",
  summary: "I bias che ti fanno perdere denaro, revenge trading, FOMO e overtrading, le routine e i limiti che proteggono la disciplina, e un diario che misura davvero come operi.",
  lessons: [
    lesson(
      "i-bias-che-ti-costano-denaro",
      "I bias che ti costano denaro: riconoscerli prima che decidano per te",
      "Avversione alla perdita, effetto disposizione, eccesso di fiducia, bias di conferma, errore dello scommettitore: come si manifestano nel trading e come difenderti.",
      `Il mercato non ti batte con la strategia: ti batte con la tua testa. Le stesse scorciatoie mentali che ci aiutano nella vita di tutti i giorni diventano, nel trading, errori sistematici e costosi. Si chiamano **bias cognitivi** e hanno una caratteristica fastidiosa: da dentro non li vedi. Li riconosci solo dopo, guardando i risultati. Per questo la difesa non è "stare più attenti", è avere regole scritte e un diario che li renda visibili.

## L'avversione alla perdita

Le ricerche di psicologia del comportamento mostrano che una perdita pesa psicologicamente più di un guadagno equivalente: spesso si stima intorno al doppio. Perdere 100 fa più male di quanto faccia piacere guadagnare 100. Nel trading produce due comportamenti opposti ma speculari:

- **Tieni le perdite aperte** sperando che tornino, perché chiuderle significa accettare il dolore.
- **Chiudi i profitti troppo presto** per "metterli al sicuro", perché la paura di perdere ciò che hai guadagnato è più forte della voglia di lasciarlo correre.

Il risultato è un profilo di operazioni con tante piccole vincite e poche perdite enormi: statisticamente il modo più rapido per avere aspettativa negativa pur vincendo spesso. Si chiama anche **effetto disposizione** ed è documentato in molti studi sul comportamento degli investitori.

*Difesa:* stop e target decisi prima, ordini inviati al broker, e nel diario una colonna "uscito per regola / uscito per emozione".

## L'eccesso di fiducia

Dopo una serie di vincite sei convinto di aver "capito il mercato". Aumenti il rischio, salti la checklist, entri in trade a metà qualità. Il caso, che ti aveva aiutato, smette di farlo. L'eccesso di fiducia è il bias più diffuso tra i trader con qualche mese di esperienza e qualche vincita fortunata. Poche decine di operazioni non dimostrano un'abilità: sono compatibili con il caso.

*Difesa:* regola fissa sul rischio (non lo aumenti dopo le vincite), e aspettativa calcolata su un campione ampio prima di cambiare qualcosa.

## Il bias di conferma

Cerchiamo (e ricordiamo) le informazioni che confermano ciò che pensiamo già. Se sei long sull'oro, leggi le analisi rialziste, guardi gli indicatori che danno ragione a te, ignori il grafico a timeframe maggiore che dice altro. Poi, quando il trade va male, ti sorprendi.

*Difesa:* prima di entrare scrivi **due motivi per cui il trade potrebbe fallire** e cosa ti farà uscire. Se non ne trovi, non hai guardato abbastanza.

## L'errore dello scommettitore

"Ho avuto quattro perdite, ora la vincita è dovuta." No: se le operazioni sono indipendenti, la probabilità della prossima non cambia con quelle passate. Il mercato non ti deve niente. Lo stesso errore, al contrario, è la "mano calda": cinque vincite e pensi di essere in un periodo magico.

*Difesa:* ogni trade è un evento a sé; la tua checklist decide, non il punteggio recente.

## Il costo irrecuperabile

"Ho già perso 200, non posso chiudere adesso." Il denaro già perso è perso, e la decisione di restare dovrebbe dipendere solo da ciò che pensi accadrà **da ora in poi**. Chiediti: se oggi non avessi questa posizione, la aprirei alle stesse condizioni? Se la risposta è no, chiudi.

## L'effetto recenza e l'ancoraggio

Diamo troppo peso agli eventi recenti (l'ultima settimana andata male ti fa cambiare tutto) e ci aggrappiamo a un numero di riferimento ("l'avevo comprata a 1,0850, non vendo sotto"). Il mercato non sa dove sei entrato.

## Come difenderti, in pratica

1. **Regole scritte in anticipo:** il piano decide quando sei sotto stress.
2. **Ordini al broker:** stop e target inviati subito riducono lo spazio per le decisioni emotive.
3. **Checklist prima dell'ingresso,** con la domanda "perché potrei sbagliarmi?".
4. **Diario con lo stato emotivo:** annota come stai (calmo, ansioso, euforico) a ogni trade e, a fine settimana, confronta lo stato con i risultati.
5. **Rischio piccolo:** con un rischio piccolo le emozioni restano gestibili. Se le decisioni cambiano quando il rischio sale, il rischio è troppo alto.

## In sintesi

- I bias sono scorciatoie mentali che producono errori sistematici: non si vedono da dentro.
- Avversione alla perdita: tieni le perdite e chiudi presto i profitti.
- L'eccesso di fiducia nasce dalle serie di vincite; il bias di conferma ti nasconde i segnali contrari.
- La difesa è fatta di regole scritte, ordini al broker, checklist e diario.

## Esercizio pratico

1. Rileggi gli ultimi 20 trade: in quanti hai tenuto una perdita oltre lo stop o chiuso un profitto prima del target? Che numero esce?
2. Per il prossimo trade scrivi, prima di entrare, due motivi per cui potresti sbagliarti.
3. Inizia una colonna "stato emotivo" nel diario e compilala per due settimane.

?? Cosa descrive l'effetto disposizione? || Vendere i vincenti troppo presto e tenere i perdenti troppo a lungo | Operare solo in disposizione | Chiudere tutto il venerdì || 1 || È la conseguenza dell'avversione alla perdita ed è documentato negli studi sul comportamento degli investitori.
?? Dopo quattro perdite di fila, la prossima vincita è "dovuta"? || Sì, per la legge dei grandi numeri | No: se i trade sono indipendenti la probabilità non cambia | Solo con il 50% di vincite || 2 || Il mercato non ti deve niente: è l'errore dello scommettitore.
?? Quale difesa funziona contro il bias di conferma? || Leggere solo analisi che confermano la tua idea | Scrivere due motivi per cui il trade potrebbe fallire | Aumentare il lotto || 2 || Forza a cercare le informazioni contrarie.
?? Cosa significa "costo irrecuperabile"? || Il costo della commissione | Denaro già perso che non dovrebbe influire sulla decisione di restare o chiudere | Il costo del broker || 2 || La decisione si prende guardando il futuro, non ciò che hai già perso.`
    ),

    lesson(
      "revenge-trading-fomo-e-overtrading",
      "Revenge trading, FOMO e overtrading: i tre modi più rapidi per bruciare un conto",
      "Come riconoscere i tre comportamenti, cosa li innesca e quali regole concrete li fermano prima che costino caro.",
      `Se guardi come finiscono i conti dei trader alle prime armi, quasi sempre trovi uno di questi tre comportamenti, o tutti e tre insieme. Non sono mancanza di conoscenza: spesso chi li commette conosce bene la strategia. Sono comportamenti **emotivi**, e per questo servono regole **meccaniche** che non dipendano dalla forza di volontà.

## Revenge trading: "ora mi rifaccio"

Dopo una perdita (soprattutto se sentita come ingiusta) apri subito un altro trade, spesso più grande e senza setup, con un solo obiettivo: recuperare. È una reazione al dolore, non una decisione di trading. Segnali tipici:

- Apri una posizione **entro pochi minuti** da uno stop.
- Il lotto è più grande dell'abitudine "per recuperare prima".
- Entri senza guardare lo stop, o lo togli.
- Senti rabbia, urgenza, la sensazione di "dover" fare qualcosa.

Il meccanismo è perverso: la prima perdita (normale, nei limiti del rischio) diventa una serie di perdite fuori controllo, perché le decisioni prese in quello stato sono peggiori della media.

*Regole che funzionano:* dopo ogni stop, **pausa obbligatoria** (per esempio 30 minuti lontano dallo schermo); **regola delle due perdite** (dopo due stop consecutivi nella stessa sessione, finito per oggi); lotto massimo fisso, mai aumentabile durante la giornata.

## FOMO: la paura di restare fuori

Vedi il prezzo partire senza di te e salti dentro in ritardo, a un prezzo peggiore, con lo stop troppo lontano o troppo stretto, solo per non perdere il movimento. Chi compra in FOMO di solito compra vicino al massimo del movimento, e lo stop è dove il mercato andrà a prenderlo.

Una verità che aiuta: **il mercato offre opportunità tutti i giorni.** Un treno perso non è l'ultimo. Il trade che hai perso non è un'occasione sprecata: è un trade che, rispetto al tuo piano, non esisteva.

*Regole che funzionano:* se il prezzo ha già fatto più di una certa parte del movimento previsto (per esempio metà dello spazio verso il primo target), il setup è scaduto e non si entra; **entri solo con la tua checklist completa**; il segnale "in ritardo" si salta (lo vedremo nel corso sui segnali).

## Overtrading: troppi trade, di qualità troppo bassa

Operare tanto non è operare bene. L'overtrading ha due facce: troppe operazioni (annoiati, o per sentirti attivo) e rischio complessivo eccessivo. I costi (spread e commissioni) si accumulano e ogni operazione di qualità media abbassa l'aspettativa del sistema. Il trading migliore è spesso noioso: poche operazioni, tutte conformi al piano.

*Regole che funzionano:* **massimo di operazioni al giorno** (per esempio 2-3); **orari definiti** di operatività; "se non vedo un setup della mia lista, non faccio nulla". Aspettare è una posizione.

## Cosa innesca questi comportamenti

- **Stanchezza e poco sonno:** peggiorano il controllo degli impulsi.
- **Stress esterno** (lavoro, soldi, relazioni): porta nel trading ciò che non c'entra.
- **Il bisogno di guadagnare:** se il conto serve per pagare l'affitto, ogni perdita pesa il doppio e il giudizio ne risente. Operare con denaro che non puoi permetterti di perdere è la miglior ricetta per il revenge trading.
- **Un rischio troppo alto:** quando una perdita fa male davvero, reagisci. Con rischi piccoli la reazione è più morbida.
- **Troppa disponibilità:** mercati aperti ventiquattr'ore e un'app sempre in tasca rendono facilissimo agire d'impulso.

## Mettere attrito

Una strategia efficace contro l'impulso è aggiungere **attrito**: rendere l'azione sbagliata più difficile.

- Una checklist da compilare **prima** di inviare l'ordine.
- Un limite di perdita giornaliero oltre il quale chiudi la piattaforma (o la disinstalli dal telefono per quel giorno).
- Un amico, o un gruppo di studio, a cui dichiari le tue regole: sapere di dover rendere conto aiuta.
- Un timer dopo ogni stop.

## In sintesi

- Revenge trading, FOMO e overtrading sono comportamenti emotivi: servono regole meccaniche.
- Dopo uno stop: pausa; dopo due stop nella giornata: stop alla sessione.
- Se il prezzo è già partito oltre il setup, non lo insegui: ci sarà un altro treno.
- Limita il numero di trade e gli orari, e aggiungi attrito alle azioni impulsive.

## Esercizio pratico

1. Scrivi la tua regola dopo uno stop (pausa di quanto? cosa fai nel frattempo?) e la regola delle due perdite.
2. Definisci il numero massimo di trade al giorno e la fascia oraria in cui operi.
3. Nel diario, per due settimane, segna ogni trade "impulsivo" (fuori piano): quanti sono e quanto ti costano in R.

?? Cos'è il revenge trading? || Un metodo di analisi | Aprire subito un altro trade, spesso più grande, per recuperare una perdita | Una strategia di copertura || 2 || È una reazione emotiva che trasforma una perdita normale in una serie fuori controllo.
?? Una regola efficace dopo due stop consecutivi in una sessione? || Raddoppiare il lotto per recuperare | Finire la sessione per oggi | Cambiare strategia subito || 2 || La regola meccanica ferma il peggioramento delle decisioni sotto stress.
?? Il prezzo è partito senza di te: cosa fai? || Entro lo stesso, con stop più largo | Se il setup è scaduto, aspetto il prossimo | Raddoppio il lotto || 2 || Un treno perso non è l'ultimo: l'inseguimento è la FOMO.
?? Quale aiuta contro l'overtrading? || Più operazioni per compensare | Un massimo di trade al giorno e orari definiti | Più leva || 2 || Meno operazioni, più aderenti al piano, migliorano l'aspettativa.`
    ),

    lesson(
      "routine-limiti-e-regole-di-disciplina",
      "Routine, limiti e regole di disciplina: costruire il sistema attorno a te",
      "Routine prima e dopo la sessione, limiti di perdita giornalieri e settimanali, aspettative realistiche e il tuo regolamento personale.",
      `La disciplina non è una dote: è un **sistema**. Chi sembra disciplinato di solito ha eliminato le occasioni di indisciplina con routine, limiti e regole scritte. Questa lezione ti aiuta a costruire il tuo, senza affidarti alla forza di volontà, che si esaurisce proprio quando serve.

## La routine prima della sessione

Cinque-dieci minuti, sempre uguali, prima di aprire un solo grafico per operare:

1. **Come sto?** Sonno, stress, fretta. Se sei fuori fase, o riduci il rischio o salti la sessione.
2. **Calendario economico:** quali notizie ad alto impatto ci sono oggi e a che ora? Dove non operi?
3. **Contesto:** direzione sui timeframe maggiori, livelli chiave già segnati.
4. **Limiti del giorno:** rischio per trade, numero massimo di operazioni, perdita massima giornaliera.
5. **Piano:** quali setup cerchi, e quali non ti interessano oggi.

## La routine dopo la sessione

- Registra ogni operazione nel diario con screenshot, motivo di ingresso, risultato in R e stato emotivo.
- Segna se hai rispettato le regole (sì/no), indipendentemente dal risultato: un trade perdente fatto bene è un buon trade, uno vincente fatto male è un errore che ti è andata bene.
- Chiudi la piattaforma. Il trading continuo, 24 ore su 24, è il modo migliore di stancarsi.

## Limiti di perdita: giornaliero, settimanale, mensile

Un limite è un interruttore che spegne l'attività quando le cose vanno male. Scegli numeri tuoi e scrivili:

| Limite | Esempio | Cosa succede |
|---|---|---|
| Giornaliero | −2R o −2% | Finito per oggi, piattaforma chiusa |
| Settimanale | −4R o −4% | Stop fino a lunedì, revisione del diario |
| Mensile | −8% | Pausa di una settimana, ridurre il rischio al ritorno |

Il valore esatto conta meno del fatto che esista e che sia rispettato. Un limite è utile proprio perché ti ferma quando senti di non voler essere fermato.

## Aspettative realistiche

Una delle fonti principali di indisciplina è un'aspettativa irrealistica. Qualche numero per atterrare:

- I broker europei sono obbligati a dichiarare la percentuale di clienti al dettaglio che perdono denaro con i CFD: di solito è tra circa il 60% e l'80%. È la base di partenza: la maggior parte non ce la fa.
- Un rendimento del 2% al mese, mantenuto per un anno, composto, porta a circa +27%. Un 10% al mese porterebbe a più del 213% all'anno: un numero che nessun professionista promette e che si ottiene solo con un rischio che, prima o poi, distrugge il conto.
- Con un conto piccolo non si "vive di trading": 5% al mese su 1.000 sono 50 al mese. Chi cerca di accelerare con il rischio finisce in ciò che hai studiato nelle lezioni precedenti.

Il trading è un mestiere in cui la prima fase (anche anni) si impara a non perdere. Chi lo tratta come un modo veloce per arricchirsi tende a perdere. Chi lo tratta come una competenza da costruire ha qualche possibilità in più.

## La curva di apprendimento

I primi mesi sono di apprendimento a pagamento: anche in demo, ciò che conta è costruire dati (il diario) e verificare che le regole siano rispettate. Se non riesci a seguire le tue regole in demo, non lo farai con denaro vero, dove l'emotività è maggiore. Una tabella di marcia ragionevole: demo con regole fisse (50-100 operazioni), poi conto reale con rischio minimo, poi gradualmente di più solo se i numeri lo giustificano.

## Il tuo regolamento personale

Mettilo su una pagina, da rileggere ogni mattina:

1. Rischio massimo per trade: __ %
2. Rischio massimo aperto in totale: __ %
3. Operazioni massime al giorno: __
4. Perdita massima al giorno / settimana / mese: __ / __ / __
5. Setup ammessi (con regole sì/no): __
6. Orari in cui opero e orari in cui non opero: __
7. Dopo uno stop: pausa di __ minuti; dopo due: sessione chiusa
8. Cosa NON faccio mai: spostare lo stop più lontano, mediare, operare per recuperare, operare stanco

Se lo violi, scrivilo nel diario con il motivo: sarà la fonte migliore di miglioramento.

## In sintesi

- La disciplina è un sistema fatto di routine, limiti e regole scritte, non forza di volontà.
- Routine prima (come sto, notizie, contesto, limiti) e dopo (diario e rispetto delle regole).
- Limiti di perdita giornalieri, settimanali e mensili: sono interruttori.
- Aspettative realistiche: la maggior parte dei clienti retail perde; i rendimenti elevati si ottengono solo con rischi che distruggono i conti.

## Esercizio pratico

1. Scrivi il tuo regolamento personale compilando tutte le righe e stampalo.
2. Crea la routine di cinque minuti prima della sessione come lista di controllo.
3. Fissa un limite giornaliero e uno settimanale, e annotali dove li vedrai ogni giorno.

?? Perché il limite di perdita giornaliero è utile? || Perché garantisce di non perdere mai | Perché ti ferma quando senti di non voler essere fermato | Perché aumenta i profitti || 2 || Interrompe l'attività nel momento in cui le decisioni peggiorano.
?? Un 10% al mese composto per un anno equivale a circa? || +120% | +213% | +50% || 2 || 1,10 elevato a 12 è circa 3,14: più del 213% di guadagno, un obiettivo che richiede rischi enormi.
?? Come si giudica un trade fatto bene? || Dal risultato | Dal rispetto delle regole, a prescindere dall'esito | Dal numero di pip || 2 || Un trade perdente fatto bene è un buon trade.
?? Quando passare al conto reale? || Subito | Dopo aver seguito regole fisse in demo su un numero adeguato di operazioni, con rischio minimo all'inizio | Dopo una vincita || 2 || Se non riesci a seguire le regole in demo, non lo farai con denaro vero.`
    ),

    lesson(
      "il-diario-avanzato-e-la-revisione-settimanale",
      "Il diario avanzato e la revisione settimanale: trasformare i trade in dati",
      "Cosa registrare, quali metriche calcolare (aspettativa, profit factor, MAE e MFE) e come condurre una revisione settimanale che cambia davvero qualcosa.",
      `Nel corso per principianti hai iniziato un diario. Qui lo trasformiamo in uno strumento di analisi. Un diario serve a una cosa sola: trovare **quali comportamenti ti fanno guadagnare e quali ti fanno perdere**, con i numeri, non con le sensazioni. Senza dati la memoria ti inganna: ricordi i trade belli e rimuovi quelli brutti.

## Cosa registrare per ogni operazione

| Campo | Perché serve |
|---|---|
| Data, ora, strumento, direzione | Per scoprire le tue fasce e i tuoi strumenti migliori |
| Setup (nome dalla tua lista) | Per confrontare i setup tra loro |
| Rischio in denaro e in % | Per calcolare R |
| Prezzo di ingresso, stop, target | Per verificare la qualità del piano |
| Risultato in R | La misura principale |
| Regole rispettate? (sì/no) | Il dato più prezioso |
| Stato emotivo (1-5) | Per vedere come lo stato incide sui risultati |
| Screenshot e nota | Per la revisione |

Se sei costante, bastano due minuti per trade. Un foglio di calcolo va benissimo.

## Le metriche che contano

Con almeno 30-50 operazioni puoi cominciare a calcolare:

| Metrica | Come si calcola | Cosa dice |
|---|---|---|
| Percentuale di vincite | Vincite ÷ operazioni totali | Frequenza, da sola poco utile |
| R medio delle vincite / perdite | Media in R | Il rapporto reale tra vincite e perdite |
| Aspettativa | Media dei risultati in R | Quanto guadagni per trade, in R |
| Profit factor | Somma delle vincite ÷ somma delle perdite (in valore assoluto) | Sopra 1 guadagni; ma pesa i costi |
| Drawdown massimo | Peggior calo dal massimo | Il dolore del sistema |
| Serie di perdite massima | Perdite consecutive | Cosa devi saper reggere |

In un foglio di calcolo l'aspettativa è la media della colonna "R"; il profit factor è la somma dei valori positivi divisa per il valore assoluto della somma dei negativi.

## MAE e MFE: guardare dentro il trade

Due misure avanzate che ti dicono come si comporta il prezzo **durante** i tuoi trade:

- **MAE (maximum adverse excursion):** quanto è andato contro di te al massimo, prima di chiudere.
- **MFE (maximum favorable excursion):** quanto è andato a tuo favore al massimo.

Se i tuoi trade vincenti hanno quasi sempre un MAE piccolo (per esempio mai oltre 0,4R), uno stop più stretto avrebbe tagliato quelle perdite senza toccare le vincite. Se spesso hanno un MFE di 2R ma chiudi a +1R, stai lasciando sul tavolo profitto: vale la pena rivedere le uscite. Sono ipotesi da verificare su un campione ampio, non da applicare dopo cinque trade.

## Etichettare per cercare i difetti

Aggiungi etichette per poter filtrare:

- **Per setup:** quale ha l'aspettativa migliore? Quale la peggiore?
- **Per sessione/orario:** operi meglio al mattino o nel pomeriggio?
- **Per giorno:** i venerdì ti costano?
- **Per stato emotivo:** i trade con stato 1-2 (stanco, agitato) hanno aspettativa diversa?
- **Per rispetto delle regole:** la differenza tra trade "in regola" e "fuori regola" è di solito l'informazione più chiara di tutte.

Capita spesso di scoprire che il sistema è positivo ma l'indisciplina lo rende negativo. A quel punto sai che il lavoro non è sulla strategia ma su di te.

## La revisione settimanale

Una volta alla settimana, a mercati chiusi, 30-45 minuti:

1. **I numeri:** operazioni, R totale, aspettativa, drawdown, quante volte hai rispettato le regole.
2. **Il miglior trade e il peggiore:** perché? Il peggiore era fuori regola?
3. **Gli errori ricorrenti:** c'è un comportamento che si ripete (spostare lo stop, entrare in ritardo, operare dopo lo stop)?
4. **Una cosa da migliorare** la settimana prossima: una sola, concreta e misurabile.
5. **Una cosa che hai fatto bene,** da ripetere.

Una sola cosa da migliorare per volta: chi prova a cambiare dieci abitudini insieme di solito non ne cambia nessuna.

## La revisione mensile

Una volta al mese guarda i numeri su un campione più ampio: aspettativa per setup, drawdown, rispetto delle regole, andamento rispetto ai limiti. Decidi: confermare, ridurre il rischio, fermare un setup che non funziona, o aumentare gradualmente solo se i dati e il comportamento lo giustificano.

## Il campione conta

Un mese di dati sono poche decine di operazioni: troppo poche per concludere che un setup "non funziona". Diventano un'indicazione solo se la differenza è molto marcata. Cambia le regole solo con numeri sufficienti, o per errori chiaramente di esecuzione.

## In sintesi

- Il diario serve a trovare con i numeri cosa ti fa guadagnare e cosa ti fa perdere.
- Registra setup, rischio, R, rispetto delle regole, stato emotivo e screenshot.
- Calcola aspettativa, profit factor e drawdown; MAE/MFE ti mostrano come si comporta il prezzo nei tuoi trade.
- Fai una revisione settimanale con una sola cosa da migliorare; la mensile guarda campioni più ampi.

## Esercizio pratico

1. Crea il foglio con i campi della tabella e compilalo per i prossimi 20 trade.
2. Calcola aspettativa, profit factor e drawdown massimo dei tuoi primi 30 trade.
3. Fai la tua prima revisione settimanale seguendo i cinque punti e scegli UNA cosa da migliorare.

?? Qual è il dato più prezioso da registrare? || Il numero di pip | Se hai rispettato le regole (sì/no) | Il colore della candela || 2 || Separa i trade fatti bene da quelli fatti male, a prescindere dal risultato.
?? Come si calcola il profit factor? || Vincite ÷ operazioni | Somma delle vincite ÷ valore assoluto della somma delle perdite | Perdite ÷ vincite || 2 || Sopra 1 significa guadagno lordo maggiore della perdita lorda; va letto insieme ai costi e a un campione ampio.
?? Cosa misura il MAE? || Quanto è andato a tuo favore al massimo | Quanto è andato contro di te al massimo prima della chiusura | Lo spread medio || 2 || È l'escursione massima sfavorevole: aiuta a valutare gli stop.
?? Quante cose conviene migliorare per settimana? || Dieci | Una, concreta e misurabile | Nessuna || 2 || Cambiare troppe abitudini insieme di solito non ne cambia nessuna.`
    ),
  ],
};
