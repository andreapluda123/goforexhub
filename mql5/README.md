# GoForexHub SMC XAUUSD — Expert Advisor MQL5

Porting 1:1 in MQL5 delle regole del generatore SMC del sito
([src/lib/smc/engine.ts](../src/lib/smc/engine.ts)): stessa struttura di mercato
(BOS/CHoCH), stessa liquidità (PDH/PDL, range asiatico), stesso sweep, stesse
aree FVG/order block/OTE, stesso premium/discount e stesso piano di trade 1:2.
Nessuna intelligenza artificiale: ogni numero segue una regola scritta, esattamente
come sul sito. Legge i prezzi H1 direttamente dal tuo broker in MetaTrader 5 (non
chiama il sito), così funziona anche se il sito è offline e non consuma i 2 usi
gratuiti dell'account.

## ⚠️ Avviso di rischio

Questo EA **apre posizioni reali con soldi veri** se collegato a un conto live e
con "Trading automatico" attivo. Il trading su oro e CFD comporta un rischio
elevato di perdita. Nessun risultato passato garantisce risultati futuri.

- **Testa sempre prima su un conto demo per un periodo prolungato.**
- Verifica che il tuo broker permetta l'Expert Advisor / il trading algoritmico.
- In MetaTrader 5 assicurati che il pulsante "AutoTrading" sia attivo e che, nelle
  opzioni dell'EA, "Consenti il trading algoritmico" sia spuntato.
- Non lasciarlo operare su un conto live senza aver capito ogni riga di questo
  file e senza aver verificato il comportamento in demo.

## Installazione

1. Copia `GoForexHub_SMC_XAUUSD_EA.mq5` nella cartella `MQL5/Experts` del tuo
   terminale MetaTrader 5 (menu File → Apri cartella dati → `MQL5/Experts`).
2. Apri il file in MetaEditor e compila con **F7**. Se il compilatore segnala un
   errore, incollamelo e lo correggo.
3. Apri un grafico **XAUUSD, timeframe H1** (l'EA si rifiuta di partire su un
   altro timeframe).
4. Trascina l'EA sul grafico, attiva "Consenti trading algoritmico" nella
   finestra dei parametri, e assicurati che "AutoTrading" sia acceso nella
   toolbar del terminale.
5. Guarda la scheda "Esperti"/"Diario" per i log: l'EA stampa ogni analisi
   (struttura, zona, piano) anche quando decide di non fare nulla.

## Parametri

### Fedeltà al motore del sito (di norma non toccarli)

| Parametro | Cosa fa |
|---|---|
| `InpServerGmtOffsetHours` | Ore tra l'orario del server del tuo broker e l'UTC. **Importante**: il sito calcola massimo di ieri, minimo di ieri e range asiatico in UTC. Se questo valore è sbagliato, quei livelli si spostano. Chiedi al broker il suo offset (es. GMT+2 in inverno, GMT+3 in estate per molti broker europei) e aggiornalo ai cambi di ora legale. |
| `InpAtrPeriod` | Periodo dell'ATR — media semplice del True Range, non Wilder/RMA. Uguale al sito (14). |
| `InpSwingBars` | `n` per la struttura esterna (swing su 5 barre, come il sito). |
| `InpInnerSwingBars` | `n` per la struttura interna, usata solo per la zona OTE di riserva (2, come il sito). |
| `InpLookbackCandles` | Candele H1 chiuse analizzate (300, come `cs = all.slice(-300)` sul sito). |
| `InpMinAtrDollars` | Se l'ATR scende sotto questa soglia (2$) l'EA non genera segnali, esattamente come il sito segnala "mercato chiuso/anomalo". |

### Esecuzione — scelte aggiunte per un EA che opera da solo

Il sito produce un piano quando **tu** premi un pulsante; non tiene uno stato tra
una richiesta e l'altra e non decide una size in denaro. Per farne un EA che apre
davvero gli ordini ho dovuto aggiungere queste regole, che **non fanno parte del
sito** — sono la parte "esecuzione", separata dalla parte "analisi" (quella è
identica al sito):

| Parametro | Cosa fa |
|---|---|
| `InpEnableLongs` / `InpEnableShorts` | Disattiva un verso se vuoi tradare solo long o solo short. |
| `InpRiskPercent` | % di equity rischiata per operazione. La size (lotti) viene calcolata dalla distanza tra ingresso e stop, non dal sito (che non maneggia soldi). |
| `InpMinLots` / `InpMaxLots` | Limiti opzionali oltre a quelli del simbolo. 0 = usa solo i limiti del broker. |
| `InpMinQuality` | Il sito mostra sempre un piano, anche di qualità "low", e lascia decidere a te. Qui puoi impostare una soglia: 0 = qualsiasi (fedele al sito), 1 = medium o high, 2 = solo high. |
| `InpMaxSpreadPoints` | Filtro opzionale: se lo spread al momento dell'analisi è più largo di questo, salta il trade. 0 = disattivato. |
| `InpSlippagePoints` | Deviazione massima in punti per gli ordini a mercato. |
| `InpMagicNumber` | Numero magico per riconoscere gli ordini di questo EA (utile se ne usi altri sullo stesso conto). |
| `InpDryRun` | `true` = calcola e stampa il piano nel log ma **non invia nessun ordine**. Utile per osservare qualche giorno prima di andare live. |

## Cosa fa in pratica, un passo alla volta

1. Ad ogni **nuova candela H1 chiusa** (non ad ogni tick), se non c'è già una
   posizione o un ordine pendente di questo EA sul simbolo:
   - controlla che il mercato dell'oro non sia chiuso (weekend);
   - scarica le ultime 300 candele H1 chiuse dal tuo broker;
   - rifà **esattamente** l'analisi del sito: struttura, PDH/PDL, range
     asiatico, sweep, zone FVG/OB/OTE, piano 1:2, punteggio di qualità;
   - se l'ATR è troppo basso, si ferma (come il sito).
2. Se il piano è di tipo **"market"** (il prezzo è già dentro la zona), apre
   subito la posizione con SL e TP del piano.
3. Se è di tipo **"limit"** (il prezzo non è ancora arrivato nella zona), piazza
   un ordine limite con SL/TP e una scadenza di 9 ore dalla candela analizzata
   (come `plan.validUntil` sul sito).
4. Un ordine limite non eseguito viene annullato **subito**, ad ogni tick, se il
   prezzo rompe il livello di invalidazione prima di riempirsi — il sito non
   gestisce questo caso (non ha stato), ma per soldi veri è necessario.
5. Un solo trade alla volta: mentre c'è una posizione o un ordine pendente
   dell'EA, non viene generata nessuna nuova analisi. Questa è la differenza più
   grande rispetto al sito, dove ogni richiesta è indipendente: senza questa
   regola l'EA riproverebbe la stessa idea (o una simile) a ogni candela,
   affollando il conto di ordini. È una scelta di gestione del rischio, non
   una regola del generatore.

## Differenze dal sito, in breve

- Il sito non fa position sizing (non sa quanto capitale hai): l'EA lo calcola da
  `InpRiskPercent`.
- Il sito non ha memoria tra due analisi: l'EA aggiunge "un trade alla volta" e
  l'annullamento dell'ordine pendente se il piano si invalida.
- Il sito lascia sempre vedere il piano, qualità compresa: l'EA aggiunge un
  filtro di qualità opzionale (`InpMinQuality`), spento di default.
- Tutto il resto — swing, struttura, sweep, zone, entry/SL/TP, punteggio — è lo
  stesso codice, tradotto riga per riga da `engine.ts` a MQL5.

## Backtest

Lo Strategy Tester di MT5 userà i dati storici del tuo broker, che possono
differire leggermente da quelli TwelveData usati dal sito (fonte diversa =
prezzi leggermente diversi = zone leggermente diverse). È normale e non è un
errore di porting: usa il backtest per farti un'idea della logica su un lungo
periodo, non per pretendere numeri identici a un'analisi già vista sul sito in
quel momento.
