import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Modulo 1 — Dal messaggio all'operazione",
  summary: "Come è fatto un segnale, cosa controllare prima di entrare, come calcolare il lotto e come mettere gli ordini senza improvvisare.",
  lessons: [
    lesson(
      "anatomia-di-un-segnale",
      "Anatomia di un segnale: avviso, scheda e aggiornamenti",
      "Cosa significa ogni parte di un segnale delle sale: avviso di apertura, strumento, tipo di ordine, zona di entrata, stop, take profit, rapporto dichiarato e aggiornamenti.",
      `Un segnale è un'**opinione operativa** dei trader del team: dice dove, secondo loro, ha senso entrare, dove l'idea è sbagliata e dove prendere profitto. Non è una garanzia e non è consulenza finanziaria: sei tu che decidi se eseguirlo, con quale rischio e se rispettare i tuoi limiti. Per usarlo bene devi saperlo leggere in tutte le sue parti. Gli esempi di questa lezione hanno numeri inventati a scopo didattico.

## Le tre parti di un segnale nelle sale

Nelle sale ogni operazione arriva in tre momenti, e tutto ciò che vedi è solo testo:

1. **L'avviso di apertura:** una riga breve del tipo "XAUUSD SELL NOW" (o "BUY NOW"). Ti dice che i trader stanno per entrare e in quale direzione. Non basta per operare: è un allarme per tenerti pronto.
2. **La scheda del segnale:** arriva subito dopo e contiene tutti i dati per eseguire l'operazione.
3. **Gli aggiornamenti:** durante la vita del trade ti avvisano di cosa succede (take profit preso, stop spostato, chiusura anticipata, stop colpito).

## I campi della scheda

| Campo | Cosa significa |
|---|---|
| Strumento | Cosa si negozia (XAUUSD, una coppia di valute...) |
| Direzione | BUY (si scommette sul rialzo) o SELL (sul ribasso) |
| Tipo di ordine | A mercato (subito al prezzo corrente), limit (aspetta un prezzo migliore) o stop (entra quando il prezzo rompe un livello) |
| Entrata | Un prezzo, oppure una **zona** (per esempio 3982–3986) |
| Stop loss | Il prezzo oltre il quale l'idea è sbagliata: si esce con perdita |
| Take profit | Uno o più obiettivi (TP1, TP2, TP3...) |
| Rapporto dichiarato | Il rapporto rischio/rendimento che il trader stima per l'operazione |

:::key Il rapporto è dichiarato, non verificato
Il rapporto rischio/rendimento indicato è la stima del trader: non è un risultato né una promessa. Il rapporto reale dipende dal prezzo a cui riesci a entrare, dallo spread e da come gestisci l'uscita.
:::

## Un esempio completo, passo per passo

:::example Esempio didattico (numeri inventati)
**SELL LIMIT XAUUSD** · entrata 3982–3986 · stop 3996 · TP1 3970 · TP2 3958 · TP3 3940.
Il segnale dice: aspetta che il prezzo salga nella zona 3982–3986 e a quel punto vendi; se il prezzo supera 3996 l'idea è sbagliata; i bersagli sono 3970, 3958 e 3940.
:::

Ora guarda cosa cambia a seconda di dove vieni eseguito nella zona. Il rischio è la distanza fino allo stop; i bersagli sono misurati dal prezzo di entrata:

| Eseguito a | Rischio (punti) | TP1 | TP2 | TP3 |
|---|---|---|---|---|
| 3986 (parte alta) | 10 | 16 pt = 1,6R | 28 pt = 2,8R | 46 pt = 4,6R |
| 3984 (metà) | 12 | 14 pt = 1,2R | 26 pt = 2,2R | 44 pt = 3,7R |
| 3982 (parte bassa) | 14 | 12 pt = 0,9R | 24 pt = 1,7R | 42 pt = 3,0R |

Lo stesso segnale offre rapporti molto diversi a seconda del punto di ingresso: nella parte bassa della zona il TP1 vale meno di 1R. Per questo la **zona** è un'informazione importante e per questo il lotto si calcola sul caso peggiore (lo vedrai nella lezione dedicata).

## Il tipo di ordine cambia tutto

- **Limit:** metti un ordine in attesa a un prezzo migliore di quello attuale. Può non scattare mai (se il prezzo non ci arriva). Se scatta, l'entrata è al prezzo voluto.
- **Mercato:** entri subito al prezzo corrente. È più rapido ma soffre di spread e slippage.
- **Stop (rottura):** entri quando il prezzo rompe un livello; di solito comporta entrare mentre il prezzo corre.

Un ordine limit non eseguito significa che **il trade non c'è stato**: non è una perdita e non devi inseguirlo.

## Cosa NON c'è in un segnale

- Non c'è il lotto: dipende dal tuo conto e dal tuo rischio.
- Non c'è la garanzia che il prezzo faccia ciò che si prevede: lo stop esiste proprio per questo.
- Non ci sono commenti né immagini: le sale mostrano solo ciò che serve per agire.
- Non c'è l'obbligo di eseguirlo: puoi saltarlo, ed è giusto farlo se non rispetta le tue regole.

## In sintesi

- Un segnale è un'opinione operativa in tre momenti: avviso, scheda, aggiornamenti.
- Leggi sempre strumento, direzione, tipo di ordine, zona, stop e bersagli.
- Il rapporto rischio/rendimento è dichiarato dal trader: il tuo dipende dal prezzo di esecuzione.
- Un ordine limit non scattato non è una perdita: il trade semplicemente non c'è stato.

## Esercizio pratico

1. Prendi il segnale dell'esempio e calcola il rischio e i rapporti per un'esecuzione a 3985 e a 3983.
2. Scrivi con parole tue cosa dice il segnale: dove entri, dove sbagli, dove prendi profitto.
3. Controlla sulla piattaforma del tuo broker come si presenta un ordine limit e dove si inseriscono stop e take profit.

?? Cos'è l'avviso di apertura? || Il segnale completo | Una riga breve che dice che i trader stanno per entrare e in che direzione | Un aggiornamento || 2 || Ti tiene pronto: il segnale completo arriva subito dopo.
?? Il rapporto rischio/rendimento dichiarato è? || Un risultato garantito | La stima del trader, non verificata | Calcolato dal broker || 2 || Il rapporto reale dipende dal prezzo a cui entri e dalla gestione.
?? Un ordine limit non è scattato. Cosa significa? || Hai perso | Il trade non c'è stato: non è una perdita | Devi entrare a mercato || 2 || Se il prezzo non arriva alla zona, non si entra.
?? Perché la zona di entrata è importante? || Non lo è | Perché il rapporto rischio/rendimento cambia a seconda di dove vieni eseguito | Perché cambia il broker || 2 || Lo stesso segnale offre rapporti diversi nella parte alta e nella parte bassa della zona.`
    ),

    lesson(
      "prima-di-entrare-la-checklist",
      "Prima di entrare: la checklist dei sessanta secondi",
      "Sei controlli rapidi che ti dicono se puoi eseguire il segnale rispettando il tuo piano, e quando è meglio saltarlo.",
      `Il segnale è arrivato e la notifica ti ha fatto sobbalzare. È il momento più pericoloso: l'urgenza spinge a premere il tasto senza controllare niente. La soluzione è una **checklist breve e fissa**, che ripeti ogni volta, in sessanta secondi. Non è burocrazia: è ciò che separa un'esecuzione ordinata da un impulso.

## I sei controlli

**1. Sono dentro i miei limiti?**
Hai già raggiunto la perdita massima giornaliera o il numero massimo di operazioni? Se sì, il segnale non è per te oggi. Nessun segnale vale più del tuo regolamento.

**2. Quanto rischio ho già aperto?**
Somma il rischio delle posizioni aperte. Aggiungendo questo trade, superi il tetto che ti sei dato? Attenzione alle correlazioni: più trade sull'oro, o più trade sul dollaro, sono in gran parte la stessa idea.

**3. Il prezzo è ancora dove deve essere?**
Se il segnale è un ordine limit, il prezzo è ancora sotto (per un sell) o sopra (per un buy) la zona? Se è già dentro la zona o oltre, vale la regola del ritardo (lezione 7). Se è già andato verso il primo bersaglio per una parte significativa, il setup è scaduto.

**4. Spread e notizie.**
Guarda lo spread attuale: è normale per lo strumento? Se è anomalo (per esempio il doppio del solito) o stanno per uscire notizie ad alto impatto, rischi un'esecuzione peggiore. Sul calendario economico controlla gli orari.

**5. Posso eseguire il piano completo?**
Per il piano completo servono: ordine di entrata, stop loss e take profit inseriti **subito**, e la possibilità di seguire gli aggiornamenti. Se sei in riunione, alla guida o stai per addormentarti, non puoi: salta il trade o usa solo ordini pendenti con scadenza.

**6. Qual è il lotto?**
Calcolalo con la formula (prossima lezione) o con il [calcolatore di lotti](tool:position-size). Mai "a occhio".

:::key La regola d'oro
Se anche un solo controllo fallisce, **non entri**. Perdere un segnale non costa nulla; entrare male può costare molto.
:::

## Perché sessanta secondi bastano

La prima volta ci metterai cinque minuti, e non va bene perché il segnale scade. Ma dopo dieci ripetizioni la checklist diventa automatica. Mettila su un foglio o in una nota del telefono e tienila a portata di mano. Il punto è creare un **intervallo** tra l'impulso e l'azione, e riempirlo con domande a cui rispondi sì o no.

## Quando saltare un segnale (e non sentirti in colpa)

Salta senza esitare se:

- hai raggiunto un limite del tuo regolamento;
- non puoi seguire il trade (lavoro, viaggio, sonno);
- sei in uno stato emotivo alterato (rabbia dopo uno stop, euforia dopo una vincita);
- il prezzo è già andato oltre la zona;
- lo spread è fuori dal normale;
- non capisci qualche parte del segnale.

Un trader professionista non esegue tutto: esegue ciò che rispetta le regole. Non devi "pareggiare" ciò che hai saltato: i segnali sono tanti, la tua disciplina è una.

## Sullo stato emotivo

Una domanda extra che vale oro: **come sto adesso?** Dopo una perdita pesante, o dopo una vincita che ti fa sentire invincibile, le decisioni peggiorano. Se noti urgenza, rabbia o euforia, tratta il segnale come se non fosse arrivato.

## In sintesi

- Una checklist fissa di sessanta secondi evita le esecuzioni impulsive.
- Controlla limiti, rischio aperto, prezzo, spread e notizie, possibilità di eseguire tutto e lotto.
- Se un controllo fallisce, non entri. Saltare un segnale non costa niente.
- Anche lo stato emotivo è un controllo.

## Esercizio pratico

1. Scrivi la tua checklist in sei righe adattandola al tuo piano e tienila a portata di mano.
2. Simula l'arrivo di un segnale e compilala in meno di un minuto, cronometrandoti.
3. Rileggi gli ultimi trade: in quanti avresti dovuto saltare il segnale e perché?

?? Cosa fai se un controllo della checklist fallisce? || Entro lo stesso con lotto minore | Non entro | Entro dopo cinque minuti || 2 || Saltare un segnale non costa niente.
?? Perché serve una checklist? || Per fare burocrazia | Per creare un intervallo tra impulso e azione | Per rallentare il broker || 2 || Riduce le esecuzioni impulsive.
?? Cosa significa "posso eseguire il piano completo"? || Aver letto il segnale | Poter inserire subito ordine, stop e take profit e seguire gli aggiornamenti | Avere un conto grande || 2 || Senza stop inserito non si entra.
?? Sei in stato di euforia dopo tre vincite. Cosa fai con il nuovo segnale? || Aumento il lotto | Lo tratto con cautela o lo salto, perché lo stato emotivo altera le decisioni | Entro due volte || 2 || L'euforia è un bias: aumenta il rischio senza motivo.`
    ),

    lesson(
      "calcolare-il-lotto-di-un-segnale",
      "Calcolare il lotto di un segnale: dalla zona di entrata allo stop",
      "Come determinare i lotti partendo dal caso peggiore della zona, con esempi sull'oro e sulle valute e come dividere la posizione sui take profit.",
      `Il segnale non contiene il lotto, e non può: dipende dal tuo capitale e dal rischio che hai scelto. Sai già la formula del corso sul rischio: lotti = rischio in denaro ÷ (distanza dello stop × valore del punto). Qui la applichiamo ai segnali delle sale, dove l'entrata è spesso una **zona** e i take profit sono più di uno.

## Prima regola: calcola sul caso peggiore

Se il segnale ti dà una zona di entrata, non sai in quale punto verrai eseguito. Per non rischiare più del dovuto, calcola il lotto usando l'estremo della zona **più lontano dallo stop**: è il caso in cui rischi di più.

:::example Oro (numeri didattici)
SELL LIMIT XAUUSD, entrata 3982–3986, stop 3996. Per una vendita, l'estremo più lontano dallo stop è 3982 (14 punti dallo stop); 3986 è a 10 punti.
Capitale 10.000 $, rischio 1% = 100 $. Sull'oro un lotto standard rappresenta di solito 100 once: un movimento di 1 $ vale 100 $ per lotto (verifica la specifica del contratto nella tua piattaforma).
Lotti = 100 ÷ (14 × 100) = 0,0714, da arrotondare **per difetto a 0,07 lotti**.
Se vieni eseguito a 3982 e lo stop scatta: 14 × 100 × 0,07 = 98 $. Se vieni eseguito a 3986: 10 × 100 × 0,07 = 70 $. In nessun caso superi i 100 $ previsti.
:::

## Sulle valute

Il ragionamento è identico, cambia solo il valore del pip. Su EUR/USD un pip vale circa 10 $ per lotto standard. Con rischio 100 $ e stop a 25 pip: 100 ÷ (25 × 10) = 0,40 lotti. Sulle coppie in cui la seconda valuta non è il dollaro (per esempio GBP/CHF) il valore del pip è espresso in quella valuta e va convertito nella valuta del tuo conto: usa il [calcolatore di lotti](tool:position-size) e controlla il valore del pip nelle specifiche della piattaforma.

## Lo spread e lo stop effettivo

Se hai una vendita, lo stop scatta quando il prezzo **ask** raggiunge il livello: lo spread lavora contro di te. Con stop corti, aggiungi lo spread al calcolo della distanza oppure lascia un margine nel lotto (rischiando un po' meno del limite).

## Dividere la posizione sui take profit

Un segnale con tre bersagli suggerisce di non chiudere tutto in un punto. Per replicarlo servono più ordini con lo stesso stop e take profit diversi, e quindi **lotti divisibili**:

| Lotto totale | Divisione possibile |
|---|---|
| 0,06 | 0,02 + 0,02 + 0,02 |
| 0,07 | 0,03 + 0,02 + 0,02 |
| 0,10 | 0,04 + 0,03 + 0,03 |
| 0,03 | non divisibile in tre con passo 0,01: usa due bersagli (0,02 + 0,01) o uno solo |

Con un conto piccolo spesso non puoi dividere in tre. Va bene: scegli di seguire due bersagli o uno, **ma sceglilo una volta per tutte** e applica la stessa regola a ogni segnale, altrimenti non potrai mai valutare i risultati.

## Cosa fare se il lotto minimo ti fa rischiare troppo

Se anche il lotto minimo (0,01) rischia più del tuo limite (stop largo, conto piccolo), le strade sono due: **saltare il segnale** oppure, solo se sei consapevole, accettare un rischio maggiore e **segnarlo nel diario**. Non fingere che sia ancora l'1%: la gestione del rischio ha senso solo se i numeri sono veri.

## L'errore più comune

Copiare il lotto "di qualcun altro", o usare sempre lo stesso lotto. Il lotto giusto è quello che, con lo stop di **questo** segnale, rischia la percentuale che **tu** hai deciso.

## In sintesi

- Il segnale non contiene il lotto: lo calcoli tu con il tuo rischio.
- Con una zona di entrata calcola sull'estremo più lontano dallo stop.
- Lotto = rischio in denaro ÷ (distanza dello stop × valore del punto), arrotondato per difetto.
- Per dividere sui take profit servono lotti divisibili; scegli una regola e applicala sempre.

## Esercizio pratico

1. Con il tuo capitale e il tuo rischio calcola il lotto per il segnale dell'esempio (zona 3982–3986, stop 3996).
2. Calcola come dividerlo sui tre take profit, o decidi quanti bersagli seguire con il tuo conto.
3. Calcola cosa perderesti nel caso peggiore e nel caso migliore di esecuzione.

?? Con una zona di entrata, su quale prezzo calcoli il lotto? || Sul più vicino allo stop | Sull'estremo più lontano dallo stop (caso peggiore) | Sulla media sempre || 2 || Così il rischio non supera mai il limite deciso.
?? Capitale 10.000, rischio 1%, stop a 14 punti sull'oro (100 $ per punto per lotto): lotti? || 0,07 | 0,14 | 0,70 || 1 || 100 ÷ (14 × 100) = 0,0714 → 0,07 per difetto.
?? Il lotto minimo ti fa rischiare più del tuo limite. Cosa fai? || Fingo che sia ancora l'1% | Salto il segnale, oppure accetto consapevolmente e lo segno nel diario | Tolgo lo stop || 2 || I numeri devono essere veri.
?? Perché conviene scegliere una regola per i take profit e applicarla sempre? || Per avere meno lavoro | Per poter valutare i risultati del tuo metodo | Perché lo vuole il broker || 2 || Senza una regola fissa non misuri nulla.`
    ),

    lesson(
      "entrare-limit-market-e-zone",
      "Entrare: ordini limit, a mercato e zone di entrata",
      "Come inserire correttamente l'ordine, cosa fare con una zona di entrata, come gestire slippage e scadenza degli ordini pendenti.",
      `Hai controllato, hai calcolato il lotto: ora si tratta di mettere l'ordine. È una fase tecnica in cui si fanno errori banali e costosi: si dimentica lo stop, si sbaglia la direzione, si lascia un ordine pendente attivo per giorni. Procedi sempre nello stesso ordine.

## La sequenza di inserimento

1. **Strumento e direzione:** controlla due volte che sia lo strumento giusto e la direzione giusta (buy o sell). Sembra ovvio, ma sbagliare è molto più facile di quanto pensi quando hai fretta.
2. **Tipo di ordine:** limit, mercato o stop, come indicato nel segnale.
3. **Volume:** il lotto che hai calcolato.
4. **Prezzo di entrata** (per limit e stop).
5. **Stop loss e take profit,** inseriti **subito**, nella stessa finestra dell'ordine.
6. **Scadenza** per gli ordini pendenti.
7. **Controlla l'anteprima** prima di inviare: prezzo, stop, bersaglio, volume.

Regola assoluta: **nessuna posizione senza stop.** Se per qualche motivo non puoi inserirlo, non entri.

## Ordini limit: pazienza e scadenza

Un ordine limit aspetta il prezzo. Questo è un vantaggio (entri a un prezzo migliore) e un rischio (resti con un ordine attivo mentre le condizioni cambiano). Per questo:

- **Imposta una scadenza** (per esempio la fine della sessione, o poche ore). Un ordine dimenticato può scattare giorni dopo, in un contesto che non ha più niente a che fare con il segnale.
- **Cancellalo se il setup è invalidato:** se il prezzo va verso il primo bersaglio senza averti fatto entrare, o se arriva un aggiornamento che annulla il segnale, l'ordine va rimosso.
- **Non spostarlo per "forzare" l'entrata.** Se il prezzo non scende nella zona, il trade non c'è.

## Ordini a mercato: velocità e prezzo

Entri subito, ma al prezzo corrente (con lo spread) e con possibile **slippage**. Accettabile quando il segnale è proprio a mercato (il caso di "SELL NOW") e il prezzo è ancora vicino a quello indicato. Prima di inviare confronta il prezzo attuale con la zona: se è già lontano, salti (regola del ritardo).

Su alcune piattaforme puoi impostare una **deviazione massima** (slippage consentito): se il prezzo si muove oltre, l'ordine non viene eseguito. È una protezione utile.

## La zona di entrata: tre modi di gestirla

Quando il segnale indica una zona (per esempio 3982–3986), puoi:

1. **Un solo ordine al bordo più vicino al prezzo:** semplice; entri prima, a un rapporto un po' meno favorevole.
2. **Un solo ordine al centro:** compromesso.
3. **Due ordini divisi** (metà del lotto in alto, metà in basso): se il prezzo arriva solo al bordo alto entri con metà posizione; se scende fino in fondo, con tutta.

Qualunque scelta tu faccia, **calcola il lotto sul caso peggiore** (lezione precedente) e **applica sempre lo stesso metodo**, così nel diario potrai confrontare i risultati.

## Slippage e spread nelle ore difficili

Le ore a rischio sono le aperture delle sessioni e le notizie ad alto impatto: spread più ampi, esecuzioni peggiori. Se un segnale arriva in uno di quei momenti, un ordine limit è più sicuro di uno a mercato. Se devi entrare a mercato, accetta che il prezzo reale sarà peggiore di quello indicato e ricalcola il rapporto prima di decidere.

## Dopo l'invio

- Controlla che la posizione o l'ordine compaiano con stop e take profit corretti.
- Segna nel diario prezzo, lotto, ora e il prezzo del segnale.
- Imposta la notifica per gli aggiornamenti e non lasciare il telefono muto mentre il trade è aperto.

## In sintesi

- Segui sempre la stessa sequenza: strumento, direzione, tipo, volume, prezzo, stop e take profit, scadenza, anteprima.
- Nessuna posizione senza stop.
- Gli ordini limit hanno una scadenza e vanno cancellati se il setup è invalidato.
- Per le zone scegli un metodo (un ordine o due) e usalo sempre; calcola sul caso peggiore.

## Esercizio pratico

1. Su un conto demo inserisci un ordine limit con stop, take profit e scadenza: controlla l'anteprima prima di inviare.
2. Prova a impostare la deviazione massima su un ordine a mercato, se la piattaforma lo consente.
3. Scrivi come gestirai le zone di entrata (un ordine o due) e in quali condizioni cancellerai un ordine pendente.

?? Quando si inserisce lo stop loss? || Dopo che il trade va bene | Subito, nella stessa finestra dell'ordine | Mai || 2 || Nessuna posizione senza stop.
?? Perché dare una scadenza a un ordine limit? || Perché non scatti mai | Per evitare che scatti dopo giorni in un contesto non più valido | Per pagare meno spread || 2 || Un ordine dimenticato può scattare quando il segnale non ha più senso.
?? Il prezzo è andato verso il primo bersaglio senza farti entrare. Cosa fai? || Sposto l'ordine più su | Cancello l'ordine: il trade non c'è stato | Entro a mercato || 2 || Non si insegue un setup scaduto.
?? Cosa fai nelle ore di notizie ad alto impatto? || Uso solo ordini a mercato | Preferisco ordini limit o salto, perché spread e slippage peggiorano | Raddoppio il lotto || 2 || L'esecuzione è più incerta e più costosa.`
    ),
  ],
};
