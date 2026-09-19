import { lesson, type CourseModule } from "../../types";

export const m5: CourseModule = {
  title: "Modulo 5 — Trading algoritmico",
  summary: "Dalle regole scritte al codice Python: rilevare swing, FVG e sweep, costruire un backtest onesto con costi e Monte Carlo, e capire come eseguire e monitorare un algoritmo senza illusioni.",
  lessons: [
    lesson(
      "introduzione-al-trading-algoritmico",
      "Introduzione al trading algoritmico: cos'è, cosa promette e cosa richiede davvero",
      "Che cos'è il trading algoritmico, le famiglie di strategie, la pipeline dal dato all'ordine, gli strumenti, dove trovare dati storici, i limiti, gli aspetti normativi e una mappa del percorso.",
      `Nei moduli precedenti hai imparato a descrivere il mercato con regole precise. Il **trading algoritmico** fa il passo successivo: **scrivere quelle regole in un programma** che le applica in modo identico, senza emozioni, su migliaia di casi. Non è un modo per "guadagnare di più senza fatica": è uno strumento per **verificare** e, se il sistema ha un vantaggio, **eseguire** con coerenza. Questa lezione ti dà la visione d'insieme, prima del codice.

## Cos'è (e cosa non è)

Il trading algoritmico consiste nel definire regole esatte di ingresso, uscita e gestione del rischio e farle eseguire da un software. Ci sono due livelli, spesso confusi:

- **Ricerca algoritmica:** usare il codice per **testare** ipotesi su dati storici (backtest). Molto accessibile, molto istruttivo.
- **Esecuzione algoritmica:** far piazzare gli ordini in automatico su un conto (demo o reale). Richiede infrastruttura, monitoraggio e sicurezza.

Il vantaggio principale **non** è "guadagnare di più": è (1) la **coerenza** (l'algoritmo non ha paura né avidità), (2) la possibilità di **testare** su anni di dati in pochi minuti e (3) il **controllo** dei costi e del rischio. Ma l'algoritmo non crea un vantaggio dal nulla: se le regole non hanno edge, perderà **in modo perfettamente coerente**.

## Le famiglie di strategie

| Famiglia | Idea | Note |
|---|---|---|
| Trend following | Seguire il movimento (medie mobili, breakout, momentum) | Molti piccoli stop, poche grandi vincite |
| Mean reversion | Scommettere sul ritorno alla media dopo un eccesso | Alta frequenza, rischio nei trend forti |
| Breakout di volatilità | Ingressi alla rottura di un range | Falsi breakout frequenti |
| Basate su struttura (SMC/ICT) | Sweep, MSS, FVG, order block codificati | Richiedono definizioni oggettive (il tema di questo modulo) |
| Arbitraggio / market making | Sfruttare inefficienze di prezzo | Richiedono infrastrutture e costi che il retail non ha |

## La pipeline: dal dato all'ordine

1. **Dati:** candele storiche pulite, con fuso orario coerente e senza buchi.
2. **Feature:** indicatori e strutture (ATR, swing, FVG, sweep, sessioni).
3. **Segnali:** regole che dicono "entra long/short".
4. **Backtest:** simulazione con costi, gestione, stop e target.
5. **Validazione:** statistiche, out-of-sample, walk-forward, Monte Carlo.
6. **Paper trading:** stessa logica, dati in tempo reale, denaro virtuale.
7. **Esecuzione live** con limiti di sicurezza e monitoraggio.

Ogni passo può introdurre errori. Ecco perché il **modulo 4 (validazione)** viene prima: senza test onesti, un algoritmo è solo un modo veloce di sbagliare.

## Strumenti per iniziare

- **Python** con **pandas** e **numpy**: lo standard per analisi e backtest. Puoi installarlo gratis e usare Jupyter o VS Code.
- **MetaTrader 5:** piattaforma retail che permette gli Expert Advisor in **MQL5** e ha una libreria Python ufficiale per leggere dati e piazzare ordini (funziona su Windows).
- **TradingView con Pine Script:** ottimo per prototipare indicatori e strategie e per visualizzare i risultati.
- **Un notebook per ricerca** (Jupyter) e **Git** per versionare il codice: le versioni contano quando cambi le regole.

## Dove trovare i dati storici

- **Dati del tuo broker** (esportazione da MT5): coerenti con ciò che eseguirai, ma spesso limitati nel tempo.
- **Fornitori gratuiti** di candele storiche del forex (per esempio archivi pubblici di dati a livello di tick o di minuto): verifica sempre fuso orario, sessioni e buchi.
- **API con piani gratuiti** per dati intraday recenti.

Qualunque sia la fonte, controlla: **fuso orario**, **gap del weekend**, **candele mancanti**, **duplicati**, **qualità dei prezzi** (i dati bid vs. ask cambiano lo spread implicito). Un errore nei dati genera risultati inutili.

## Un primo esempio: la pipeline in miniatura

Un esempio minimo con pandas, giusto per vedere il flusso (una semplice media mobile, non una strategia consigliata):

~~~python
import pandas as pd

df = pd.read_csv("eurusd_h1.csv", parse_dates=["time"]).set_index("time")
df["ema_fast"] = df["close"].ewm(span=20, adjust=False).mean()
df["ema_slow"] = df["close"].ewm(span=50, adjust=False).mean()

# Segnale: 1 se la media veloce è sopra la lenta, 0 altrimenti.
# Si usa il valore della candela PRECEDENTE (shift) per non guardare il futuro.
df["signal"] = (df["ema_fast"] > df["ema_slow"]).astype(int).shift(1)

# Rendimento della candela se si è in posizione (prima dei costi)
df["ret"] = df["close"].pct_change() * df["signal"]
print(df["ret"].sum())
~~~

Nota il dettaglio **shift(1)**: il segnale calcolato alla chiusura della candela *t* può essere usato solo dalla candela *t+1*. Dimenticarlo è l'errore più frequente e produce backtest "fantastici" e falsi.

## I limiti e i rischi

- **Un algoritmo scritto male perde in modo coerente.** Un bug che apre posizioni ripetute può distruggere un conto in pochi minuti.
- **Il backtest illude:** overfitting, look-ahead e costi sottostimati sono i rischi principali.
- **I mercati cambiano:** regole che funzionavano possono smettere.
- **Serve manutenzione:** dati, connessioni, aggiornamenti del broker.
- **Il vantaggio retail è piccolo:** non aspettarti rendimenti spettacolari.

## Aspetti normativi (in breve)

Automatizzare il **proprio** conto è libero. Se in futuro volessi **vendere** un algoritmo, offrire **segnali** a pagamento, **gestire denaro altrui** o fornire consulenza, possono valere obblighi di autorizzazione (per esempio in UE e Regno Unito): informati con un professionista **prima**. Verifica anche le condizioni del tuo broker sul trading automatico e le regole fiscali del tuo paese.

## Una mappa del percorso

1. **Impara le basi di Python e pandas** (una settimana di pratica).
2. **Codifica le feature** (ATR, swing, FVG, sweep): lezione 3 di questo modulo.
3. **Costruisci il backtest** con costi e statistiche: lezione 4.
4. **Valida** (out-of-sample, walk-forward, Monte Carlo).
5. **Paper trading** per settimane.
6. **Live con size minima** e limiti di sicurezza: lezione 5.

## In sintesi

- Il trading algoritmico serve a testare e a eseguire regole con coerenza, non a creare un vantaggio dal nulla.
- Pipeline: dati → feature → segnali → backtest → validazione → paper → live.
- Python (pandas/numpy) per la ricerca; MT5/MQL5 per l'esecuzione; TradingView/Pine per prototipi.
- Cura i dati (fuso orario, buchi) e usa sempre lo shift per evitare il look-ahead.
- I rischi principali: bug, overfitting, costi sottostimati, cambi di regime; verifica gli aspetti normativi.

## Esercizio pratico

1. Installa Python e pandas e carica un file di candele in un notebook.
2. Calcola l'ATR a 14 periodi e traccia un grafico.
3. Riproduci l'esempio della media mobile con e senza shift(1): confronta i risultati e spiega la differenza.

?? Qual è il vantaggio principale di un algoritmo? || Coerenza, capacità di test su molti dati e controllo dei costi | Garantire profitti | Eliminare ogni rischio || 1 || L'algoritmo esegue le regole allo stesso modo ogni volta, ma non crea un vantaggio che le regole non hanno.
?? Perché si usa shift(1) nei segnali? || Per usare solo informazioni già note alla candela precedente ed evitare il look-ahead | Per accelerare il codice | Per abbellire il grafico || 1 || Un segnale calcolato alla chiusura della candela t è utilizzabile dalla t+1.
?? Cosa controlli nei dati storici? || Fuso orario, buchi, duplicati e qualità dei prezzi | Solo il colore delle candele | Nulla || 1 || Un errore nei dati rende inutile l'intero backtest.
?? Quando possono servire autorizzazioni? || Se vendi algoritmi o segnali o gestisci denaro altrui | Se usi Python | Se apri un conto demo || 1 || Le attività verso terzi possono essere regolamentate: informati con un professionista.`
    ),

    lesson(
      "dall-idea-alle-regole",
      "Dall'idea alle regole: scrivere una specifica testabile",
      "Come trasformare un concetto discrezionale in una specifica formale: definizioni misurabili, pseudocodice, gestione dell'ordine degli eventi, parametri, casi limite e test unitari.",
      `Il passaggio più difficile del trading algoritmico non è programmare: è **decidere esattamente cosa vuoi programmare**. Un concetto discrezionale ("uno spostamento di forza dopo uno sweep") deve diventare una **specifica formale** senza ambiguità. In questa lezione impari a scriverla, a evitare gli errori di logica più comuni e a testarla prima ancora di fare un backtest.

## Dall'ipotesi al documento di specifica

Parti da un'**ipotesi** in una frase, poi la sviluppi in un documento con cinque sezioni:

1. **Ipotesi:** "Dopo lo sweep del minimo asiatico durante la killzone di Londra, se compare un MSS rialzista con displacement e il prezzo ritorna nel FVG creato, il prezzo tende a raggiungere il massimo asiatico prima di riprendere lo stop".
2. **Definizioni:** ogni termine come formula.
3. **Regole di ingresso, uscita, gestione, rischio.**
4. **Parametri** con valori di default e intervalli ammessi.
5. **Assunzioni di esecuzione** (costi, slippage, ordine degli eventi).

## Definizioni misurabili

Ogni concetto si traduce in condizioni numeriche sulle candele:

| Concetto | Definizione formale (esempio) |
|---|---|
| ATR | Media mobile a 14 periodi del True Range |
| Swing high (n=3) | high[i] è il massimo tra le candele i−3…i+3; noto alla candela i+3 |
| Range asiatico | min e max di low/high tra 00:00 e 06:00 UTC; noto dalle 06:00 |
| Sweep del minimo L | low < L **e** close ≥ L **e** (L − low) ≥ 0,2 × ATR |
| Displacement | abs(close − open) > 1,5 × ATR(14) |
| MSS rialzista | close > ultimo swing high confermato **e** displacement |
| FVG rialzista | low[i] − high[i−2] > 0,3 × ATR (zona [high[i−2], low[i]]) |
| Ritorno nel FVG | low ≤ CE = (zona_bassa + zona_alta) / 2 entro 20 candele dall'MSS |

## Lo pseudocodice

Prima di scrivere codice, scrivi la logica come macchina a stati. Ogni giorno ricomincia da zero:

~~~
STATO = "inattivo"
per ogni candela chiusa t del giorno:
    se STATO == "inattivo":
        se sweep_del_minimo(t) e t in killzone:
            STATO = "attesa_MSS"; memorizza minimo_sweep
    se STATO == "attesa_MSS":
        se low(t) < minimo_sweep o candele_trascorse > 12:  STATO = "inattivo"
        se MSS_rialzista(t) e esiste FVG valido nelle ultime 3 candele:
            STATO = "attesa_ritorno"; memorizza zona_FVG
    se STATO == "attesa_ritorno":
        se low(t) < minimo_sweep o candele_trascorse > 20:  STATO = "inattivo"
        se low(t) <= CE(zona_FVG) e candela_t rialzista:
            segnale LONG (ingresso all'apertura della candela t+1)
            stop = minimo_sweep - margine ; target = ingresso + RR * rischio
            STATO = "inattivo"
~~~

Vantaggi della macchina a stati: **ogni condizione è esplicita**, l'ordine degli eventi è chiaro, ed è facile scrivere test che verifichino una transizione alla volta.

## L'ordine degli eventi dentro una candela

Un problema spinoso: una candela ha un massimo e un minimo, ma **non sai quale è avvenuto prima**. Se nella stessa candela il prezzo tocca sia lo stop sia il target, cosa è successo? Regole prudenti:

- **Stop e target nella stessa candela → vince lo stop** (ipotesi pessimistica: il backtest non dovrebbe essere ottimista).
- **Ingresso e stop nella stessa candela** (la candela di ingresso tocca subito lo stop): conta come perdita.
- Se disponi di dati a risoluzione inferiore (M1 dentro una M5), puoi ricostruire l'ordine reale: più preciso ma più pesante.

## Regole "senza look-ahead": una checklist

Prima di ogni backtest, per ogni feature chiediti: **a quale candela questa informazione è davvero nota?**

- Uno **swing** con n candele per lato è noto solo n candele dopo il massimo/minimo.
- Un **FVG** è noto alla chiusura della terza candela.
- Il **range asiatico** è noto alla fine della sessione asiatica.
- Il **massimo/minimo del giorno** è noto solo a fine giornata (nel corso del giorno hai solo il massimo *finora*).
- Un **indicatore** calcolato sulla candela in formazione cambia finché la candela non chiude: usa solo candele **chiuse**.
- L'ingresso avviene **all'apertura della candela successiva** al segnale, con spread.

## Parametri: pochi, con valori di default

| Parametro | Default | Intervallo per il test di robustezza |
|---|---|---|
| n (swing) | 3 | 2-5 |
| displacement | 1,5 × ATR | 1,2-1,8 |
| ampiezza minima FVG | 0,3 × ATR | 0,2-0,5 |
| ombra minima sweep | 0,2 × ATR | 0,1-0,3 |
| max candele MSS | 12 | 8-16 |
| RR target | 2,0 | 1,5-3,0 |

Non ottimizzare cercando il valore "migliore": usa l'intervallo per **verificare la robustezza** (il risultato deve restare simile).

## Casi limite da decidere prima

- **Weekend e gap:** cosa succede se il segnale è generato il venerdì sera?
- **Cambio d'ora:** definisci tutto in UTC.
- **Dati mancanti:** una candela mancante può creare un falso FVG.
- **Segnali multipli sovrapposti:** una sola posizione alla volta? Se sì, cosa fai con un segnale che arriva a posizione aperta?
- **Stop troppo largo o troppo stretto:** filtra i trade con rischio in pip oltre un massimo (per esempio > 3 × ATR) o sotto un minimo.
- **Spread anomalo:** ignora i segnali quando lo spread supera una soglia.

## Testare la specifica: i test unitari

Prima del backtest, verifica che ogni funzione faccia ciò che dici con **piccoli casi costruiti a mano**. Esempio per l'FVG:

~~~python
import pandas as pd
from lib_structure import find_fvg

def test_fvg_rialzista():
    # C1: high 1.1000 | C2: candela forte | C3: low 1.1012  ->  FVG rialzista [1.1000, 1.1012]
    df = pd.DataFrame({
        "open":  [1.0990, 1.1002, 1.1015],
        "high":  [1.1000, 1.1030, 1.1030],
        "low":   [1.0985, 1.1001, 1.1012],
        "close": [1.0998, 1.1028, 1.1025],
    })
    fvg = find_fvg(df)
    assert bool(fvg["bull"].iloc[2]) is True
    assert abs(fvg["bull_low"].iloc[2] - 1.1000) < 1e-9
    assert abs(fvg["bull_high"].iloc[2] - 1.1012) < 1e-9

def test_nessun_fvg_se_i_range_si_sovrappongono():
    df = pd.DataFrame({
        "open":  [1.1000, 1.1005, 1.1008],
        "high":  [1.1010, 1.1020, 1.1022],
        "low":   [1.0995, 1.1000, 1.1005],
        "close": [1.1005, 1.1015, 1.1018],
    })
    assert not find_fvg(df)["bull"].iloc[2]
~~~

Anche per gli swing scrivi un test: una sequenza di massimi nota in cui sai esattamente quali indici devono essere riconosciuti, e verifica che la conferma avvenga **n candele dopo**. Questi test ti proteggono quando modifichi il codice.

## Errori di specifica tipici

- **Regole ambigue** che ciascuno interpreta a modo suo.
- **Condizioni che dipendono dal futuro** senza accorgersene.
- **Troppi parametri** o valori "ritoccati" sui dati.
- **Dimenticare i costi** o assumere esecuzioni perfette.
- **Non gestire i casi limite** (gap, dati mancanti).
- **Non versionare** la specifica: quando cambi una regola, devi poter confrontare i risultati con la versione precedente.

## In sintesi

- Scrivi un documento di specifica: ipotesi, definizioni, regole, parametri, assunzioni di esecuzione.
- Traduci ogni concetto in formule sulle candele e la logica in una macchina a stati.
- Per ogni informazione chiediti quando è davvero nota (niente look-ahead) e usa solo candele chiuse.
- Ordine degli eventi in una candela: in dubbio vince lo stop.
- Usa pochi parametri con default e testa le funzioni con casi costruiti a mano.

## Esercizio pratico

1. Scrivi la specifica completa del modello sweep-MSS-FVG in una pagina (definizioni, stati, parametri).
2. Per ogni definizione indica a quale candela l'informazione diventa nota.
3. Scrivi tre test unitari (swing, FVG, sweep) con dati costruiti a mano.

?? Perché usare una macchina a stati per lo pseudocodice? || Rende esplicite le condizioni e l'ordine degli eventi | Rende il codice più lento | Serve solo per il grafico || 1 || Ogni transizione è chiara e testabile.
?? Se nella stessa candela toccano stop e target, cosa si assume? || Che sia stato colpito prima lo stop (ipotesi prudente) | Che sia stato colpito prima il target | Che l'operazione non esista || 1 || Il backtest non deve essere ottimista sull'ordine degli eventi.
?? Quando è noto uno swing con n candele per lato? || n candele dopo il massimo/minimo | Subito | Alla fine del giorno || 1 || La conferma richiede le candele a destra: usarlo prima è look-ahead.
?? A cosa servono i test unitari? || A verificare che ogni funzione faccia ciò che dici con casi costruiti a mano | A sostituire il backtest | Non servono || 1 || Ti proteggono da errori quando modifichi il codice.`
    ),

    lesson(
      "codificare-swing-e-fvg-in-python",
      "Codificare struttura, FVG e sweep in Python (con codice completo)",
      "Il codice completo, con pandas, per ATR, swing senza look-ahead, FVG, livelli asiatici, sweep e un generatore di segnali sweep → MSS → FVG, con spiegazione di ogni scelta e come controllarlo.",
      `Ora scriviamo il codice. L'obiettivo di questa lezione non è darti una strategia "pronta", ma un **kit di funzioni pulite e verificabili** che implementano le definizioni dei moduli precedenti, con attenzione al **look-ahead**. Il codice è **didattico**: leggilo, provalo su dati tuoi e adattalo. Ti consigliamo di salvarlo in due file (lib_structure.py e lib_signals.py) e di testare ogni funzione prima di usarla.

:::warning Leggi prima di usarlo
Il codice è a scopo educativo, non è consulenza finanziaria e non è una strategia dimostrata come profittevole. Provalo prima su dati storici e su un conto demo. Ogni funzione va verificata da te, con test e dati tuoi.
:::

## Il formato dei dati

Si assume un file CSV con colonne time, open, high, low, close, ordinato dal più vecchio al più recente e con orari in **UTC**. Ricorda: le stesse candele devono provenire dalla stessa fonte per tutto il test.

## Parte 1 — Le funzioni di struttura (lib_structure.py)

~~~python
import numpy as np
import pandas as pd


def load_candles(path):
    """CSV con colonne: time, open, high, low, close (orari in UTC)."""
    df = pd.read_csv(path, parse_dates=["time"])
    df = df.set_index("time").sort_index()
    return df[["open", "high", "low", "close"]]


def atr(df, period=14):
    prev_close = df["close"].shift(1)
    tr = pd.concat(
        [df["high"] - df["low"], (df["high"] - prev_close).abs(), (df["low"] - prev_close).abs()],
        axis=1,
    ).max(axis=1)
    return tr.rolling(period).mean()


def find_swings(df, n=3):
    """Swing high/low con n candele per lato.
    Le colonne sono valorizzate alla candela di CONFERMA (i + n): nessun look-ahead."""
    window = 2 * n + 1
    is_high = df["high"] == df["high"].rolling(window, center=True).max()
    is_low = df["low"] == df["low"].rolling(window, center=True).min()
    swing_high = df["high"].where(is_high).shift(n)
    swing_low = df["low"].where(is_low).shift(n)
    return swing_high, swing_low


def find_fvg(df, min_size=0.0):
    """FVG a tre candele, noto alla chiusura della terza (C3)."""
    c1_high = df["high"].shift(2)
    c1_low = df["low"].shift(2)
    bull = (df["low"] - c1_high) > min_size
    bear = (c1_low - df["high"]) > min_size
    out = pd.DataFrame(index=df.index)
    out["bull"] = bull
    out["bull_low"] = c1_high.where(bull)
    out["bull_high"] = df["low"].where(bull)
    out["bear"] = bear
    out["bear_low"] = df["high"].where(bear)
    out["bear_high"] = c1_low.where(bear)
    return out


def asian_levels(df, start="00:00", end="06:00"):
    """Massimo/minimo asiatici del giorno, disponibili solo DOPO la fine del range."""
    rng = df.between_time(start, end, inclusive="left")
    g = rng.groupby(rng.index.date)
    ah = df.index.to_series().dt.date.map(g["high"].max())
    al = df.index.to_series().dt.date.map(g["low"].min())
    end_time = pd.Timestamp(end).time()
    known = df.index.time >= end_time
    return ah.where(known), al.where(known)


def sweep_low(df, level, atr_series, min_wick=0.2):
    """Sweep di un minimo: l'ombra supera il livello ma la chiusura rientra."""
    wick = level - df["low"]
    return (df["low"] < level) & (df["close"] >= level) & (wick >= min_wick * atr_series)


def sweep_high(df, level, atr_series, min_wick=0.2):
    wick = df["high"] - level
    return (df["high"] > level) & (df["close"] <= level) & (wick >= min_wick * atr_series)
~~~

### Cosa fa ogni funzione (e perché è scritta così)

- **atr**: media mobile del True Range. È la base di quasi tutte le soglie (displacement, ampiezza del FVG, ombra dello sweep).
- **find_swings**: usa rolling(2n+1, center=True) per trovare i massimi/minimi locali e poi shift(n) per spostare il valore alla candela di **conferma**. Nella riga di conferma trovi quindi il prezzo dello swing **noto in quel momento**: nessun look-ahead. Nota: con prezzi identici possono risultare più swing vicini (è un caso limite da gestire).
- **find_fvg**: confronta l'high di C1 (shift(2)) con il low di C3. Il gap è noto alla chiusura di C3, quindi non serve alcuno spostamento.
- **asian_levels**: calcola per ogni giorno massimo e minimo dell'intervallo asiatico e li rende disponibili **solo dopo la fine** dell'intervallo (maschera known).
- **sweep_low / sweep_high**: implementano la definizione operativa (ombra oltre il livello, chiusura dentro, ampiezza minima in ATR).

## Parte 2 — Il generatore di segnali (lib_signals.py)

~~~python
import numpy as np
import pandas as pd
from lib_structure import atr, find_swings, find_fvg, asian_levels, sweep_low


def bullish_signals(df, n=3, disp=1.5, fvg_min=0.3, max_mss_bars=12, max_return_bars=20,
                    kz_start="07:00", kz_end="10:00"):
    """Ritorna una Series con 1 = ingresso long alla candela SUCCESSIVA, 0 altrimenti.
    Sequenza: sweep del minimo asiatico -> MSS con displacement -> ritorno nel FVG."""
    a = atr(df, 14)
    sh, sl = find_swings(df, n)
    last_sh = sh.ffill()                       # ultimo swing high confermato
    ah, al = asian_levels(df)
    fvg = find_fvg(df)
    body = (df["close"] - df["open"]).abs()

    swept = sweep_low(df, al, a)
    in_kz = pd.Series(df.index.time, index=df.index)
    in_kz = (in_kz >= pd.Timestamp(kz_start).time()) & (in_kz < pd.Timestamp(kz_end).time())

    signals = pd.Series(0, index=df.index)
    stops = pd.Series(np.nan, index=df.index)
    state, sweep_low_price = "idle", None
    mss_bar, zone = None, None

    for i in range(20, len(df)):
        ts = df.index[i]
        if state == "idle":
            if swept.iloc[i] and in_kz.iloc[i]:
                state, sweep_low_price, sweep_bar = "wait_mss", df["low"].iloc[i], i
        elif state == "wait_mss":
            if i - sweep_bar > max_mss_bars or df["low"].iloc[i] < sweep_low_price:
                state = "idle"
                continue
            strong = body.iloc[i] > disp * a.iloc[i]
            broke = df["close"].iloc[i] > last_sh.iloc[i]
            if strong and broke:
                # FVG creato nelle ultime 3 candele dello spostamento
                recent = fvg["bull"].iloc[i - 2 : i + 1]
                if recent.any():
                    j = recent[recent].index[-1]
                    lo, hi = fvg.loc[j, "bull_low"], fvg.loc[j, "bull_high"]
                    if (hi - lo) >= fvg_min * a.iloc[i]:
                        state, zone, mss_bar = "wait_return", (lo, hi), i
                        continue
                state = "idle"
        elif state == "wait_return":
            if i - mss_bar > max_return_bars or df["low"].iloc[i] < sweep_low_price:
                state = "idle"
                continue
            ce = (zone[0] + zone[1]) / 2
            if df["low"].iloc[i] <= ce and df["close"].iloc[i] > df["open"].iloc[i]:
                signals.iloc[i] = 1
                stops.iloc[i] = sweep_low_price
                state = "idle"
    return signals, stops
~~~

### Come leggerlo

La funzione bullish_signals è una **macchina a stati** con tre stati:

1. **idle:** cerca uno sweep del minimo asiatico dentro la killzone.
2. **wait_mss:** dopo lo sweep aspetta, entro max_mss_bars candele, una candela di forza (body > disp × ATR) che chiude sopra l'ultimo swing high confermato e lascia un FVG di ampiezza sufficiente. Se il prezzo scende sotto il minimo dello sweep, l'idea è invalidata e si torna a idle.
3. **wait_return:** aspetta il ritorno nel FVG (tocca il CE con una candela di chiusura rialzista). Genera il segnale e memorizza lo **stop** (minimo dello sweep).

Restituisce due serie: i **segnali** (1 = ingresso alla candela successiva) e gli **stop**. Per le vendite si scrive la funzione speculare (bearish_signals), usando sweep_high, gli swing low e i FVG ribassisti.

## Come controllare che il codice sia giusto

1. **Test unitari** (lezione precedente) per ogni funzione.
2. **Controllo visivo:** prendi 5 segnali generati e verificali a mano su TradingView. Corrispondono alla tua definizione?
3. **Test "spostamento del futuro":** taglia il dataset a una certa data e rigenera i segnali. Quelli **prima** di quella data devono essere identici a quelli generati sull'intero dataset. Se cambiano, c'è look-ahead.

~~~python
sig_full, _ = bullish_signals(df)
sig_cut, _ = bullish_signals(df.loc[:"2025-06-30"])
before = sig_full.loc[:"2025-06-30"]
assert (before.values == sig_cut.values).all(), "look-ahead: i segnali cambiano col futuro"
~~~

Questo test è potentissimo: verifica direttamente che il codice non usi il futuro.

## Prestazioni e semplificazioni

- Le funzioni di struttura sono **vettoriali** (veloci); la macchina a stati è un ciclo Python: su qualche anno di dati M5 (centinaia di migliaia di candele) va bene, per volumi enormi si può ottimizzare con Numba.
- Il codice usa una sola direzione (long) per semplicità: per un sistema completo aggiungi le vendite e gestisci il caso di segnali contrari.
- Non gestisce swap, commissioni o filtri di notizie: sono estensioni da aggiungere e testare.

## Estensioni utili

- **Filtri di bias:** aggiungere un punteggio di direzione (struttura D1/H4) come condizione.
- **Filtro di notizie:** escludere i segnali vicini agli eventi del calendario.
- **Più livelli di liquidità:** PDH/PDL, equal highs/lows con tolleranza.
- **Order block come area alternativa al FVG.**
- **Registrare le feature** (ampiezza sweep, displacement in ATR) per ogni segnale, per analizzarle dopo.

## In sintesi

- Ogni feature è scritta in modo da essere nota solo quando lo sarebbe in tempo reale (shift, candele chiuse, livelli disponibili dopo la fine dell'intervallo).
- Il generatore di segnali è una macchina a stati: sweep → MSS con displacement → ritorno nel FVG.
- Verifica il codice con test unitari, controllo visivo e il test dello "spostamento del futuro".
- Parti dalle definizioni semplici e aggiungi complessità solo se i dati lo giustificano.

## Esercizio pratico

1. Salva le due librerie, carica un CSV M5 e genera i segnali su 6 mesi.
2. Verifica a mano 5 segnali su TradingView e il test dello "spostamento del futuro".
3. Aggiungi la versione ribassista dei segnali e un registro delle feature per ogni segnale.

?? Come evita il look-ahead find_swings? || Sposta il valore dello swing alla candela di conferma con shift(n) | Usa dati futuri | Non lo evita || 1 || Alla candela di conferma lo swing è già noto: nessuna informazione dal futuro.
?? Cosa fa il test dello "spostamento del futuro"? || Confronta i segnali generati su dati tagliati con quelli sull'intero dataset | Accelera il codice | Cambia il fuso orario || 1 || I segnali prima della data di taglio devono essere identici: se cambiano, il codice usa il futuro.
?? Perché il livello asiatico è disponibile solo dopo la fine del range? || Perché prima non è ancora noto in tempo reale | Perché è più bello | Perché lo richiede pandas || 1 || Usarlo prima significherebbe conoscere il massimo/minimo finale in anticipo.
?? Cosa restituisce bullish_signals? || Una serie di segnali (1) e una di stop | Solo il profitto | Un grafico || 1 || I segnali indicano l'ingresso alla candela successiva; gli stop servono al backtest.`
    ),

    lesson(
      "backtest-senza-illusioni",
      "Backtest senza illusioni: costi, statistiche, walk-forward e Monte Carlo",
      "Un motore di backtest con costi e ipotesi prudenti, le statistiche con intervalli di confidenza, il walk-forward, la simulazione Monte Carlo e le tecniche per non ingannarsi.",
      `Hai i segnali: ora bisogna **misurarli**. Un backtest ben fatto è più severo del trader medio: aggiunge costi, assume l'ipotesi più sfavorevole quando non sa e ti restituisce numeri con i **margini di errore**. In questa lezione trovi il codice completo (lib_backtest.py) e i metodi di controllo che separano un test onesto da una bella illusione.

## Il motore di backtest (lib_backtest.py)

~~~python
import numpy as np
import pandas as pd


def backtest(df, signals, stops, rr=2.0, pip=0.0001, spread_pips=1.0, buffer_pips=2.0, max_bars=48):
    """Long-only. Entra all'apertura della candela successiva al segnale.
    Se nella stessa candela sono toccati sia stop sia target, vince lo stop (ipotesi prudente).
    Ritorna un DataFrame con un'operazione per riga e l'esito in R, costi inclusi."""
    rows = []
    idx = df.index
    i = 0
    n = len(df)
    while i < n - 1:
        if signals.iloc[i] != 1:
            i += 1
            continue
        entry = df["open"].iloc[i + 1] + spread_pips * pip      # compri all'ask
        stop = stops.iloc[i] - buffer_pips * pip
        risk = entry - stop
        if risk <= 0:
            i += 1
            continue
        target = entry + rr * risk
        outcome, exit_bar = None, None
        for j in range(i + 1, min(i + 1 + max_bars, n)):
            hit_stop = df["low"].iloc[j] <= stop
            hit_tp = df["high"].iloc[j] >= target
            if hit_stop:                     # prudenza: lo stop vince in caso di dubbio
                outcome, exit_bar = -1.0, j
                break
            if hit_tp:
                outcome, exit_bar = rr, j
                break
        if outcome is None:                  # uscita a tempo alla chiusura dell'ultima candela
            exit_bar = min(i + max_bars, n - 1)
            outcome = (df["close"].iloc[exit_bar] - entry) / risk
        rows.append({"time": idx[i + 1], "r": outcome, "risk_pips": risk / pip})
        i = exit_bar + 1                     # una sola posizione alla volta
    return pd.DataFrame(rows, columns=["time", "r", "risk_pips"])


def stats(r):
    r = np.asarray(r, dtype=float)
    if len(r) == 0:
        return {}
    wins, losses = r[r > 0], r[r <= 0]
    equity = np.cumsum(r)
    peak = np.maximum.accumulate(equity)
    max_dd = (peak - equity).max()
    sd = r.std(ddof=1) if len(r) > 1 else float("nan")
    se = sd / np.sqrt(len(r)) if len(r) > 1 else float("nan")
    streak = cur = 0
    for x in r:
        cur = cur + 1 if x <= 0 else 0
        streak = max(streak, cur)
    return {
        "trades": len(r),
        "win_rate": len(wins) / len(r),
        "avg_win_R": wins.mean() if len(wins) else 0.0,
        "avg_loss_R": losses.mean() if len(losses) else 0.0,
        "expectancy_R": r.mean(),
        "ci95_R": (r.mean() - 1.96 * se, r.mean() + 1.96 * se),
        "profit_factor": wins.sum() / abs(losses.sum()) if losses.sum() != 0 else float("inf"),
        "max_drawdown_R": max_dd,
        "max_losing_streak": streak,
    }


def monte_carlo(r, n_sims=5000, seed=42):
    """Rimescola l'ordine dei risultati in R e misura il drawdown massimo di ogni sequenza."""
    rng = np.random.default_rng(seed)
    r = np.asarray(r, dtype=float)
    dds = np.empty(n_sims)
    finals = np.empty(n_sims)
    for k in range(n_sims):
        seq = rng.permutation(r)
        eq = np.cumsum(seq)
        dds[k] = (np.maximum.accumulate(eq) - eq).max()
        finals[k] = eq[-1]
    return {
        "dd_median": np.median(dds),
        "dd_p90": np.percentile(dds, 90),
        "dd_p95": np.percentile(dds, 95),
        "final_p5": np.percentile(finals, 5),
        "final_median": np.median(finals),
    }


def walk_forward(df, run, train_bars, test_bars):
    """Scorre finestre consecutive: 'run(df_finestra)' deve ritornare i risultati in R della finestra."""
    out = []
    start = 0
    while start + train_bars + test_bars <= len(df):
        test = df.iloc[start + train_bars : start + train_bars + test_bars]
        out.append(np.asarray(run(test), dtype=float))
        start += test_bars
    return out
~~~

### Scelte di progetto (e perché)

- **Ingresso all'apertura della candela successiva** al segnale, pagando lo **spread** (compri all'ask).
- **Stop = minimo dello sweep meno un margine**, il rischio è la distanza ingresso-stop; il **target** è rr volte il rischio.
- **Stop e target nella stessa candela → vince lo stop**: ipotesi prudente.
- **Uscita a tempo** (max_bars): se dopo un numero massimo di candele non è successo nulla, si chiude alla chiusura.
- **Una posizione alla volta**: evita sovrapposizioni e rischi combinati non voluti.
- **Risultati in R, costi inclusi**: il costo dello spread è già dentro l'ingresso.

### Un'esecuzione tipica

Con df di candele M5 e i segnali della lezione precedente:

~~~python
from lib_signals import bullish_signals
from lib_backtest import backtest, stats, monte_carlo

sig, stops = bullish_signals(df)
trades = backtest(df, sig, stops, rr=2.0, spread_pips=1.0, buffer_pips=2.0)
s = stats(trades["r"])
print(s["trades"], s["win_rate"], s["expectancy_R"], s["ci95_R"], s["max_drawdown_R"])
print(monte_carlo(trades["r"], n_sims=5000))
~~~

Il risultato è un dizionario con numero di operazioni, win rate, aspettativa, **intervallo di confidenza al 95%**, drawdown massimo e serie negativa massima. Se l'intervallo include lo zero, **non hai evidenza di un vantaggio**.

## Leggere le statistiche

La funzione stats calcola ciò che hai visto nel modulo 4: win rate, R medio di vincite e perdite, **aspettativa**, **intervallo di confidenza** (E ± 1,96 × SE), **profit factor**, drawdown massimo e serie di perdite consecutive. Cosa guardare per prima cosa:

1. **Numero di operazioni:** se sono meno di 100, tutto il resto è poco affidabile.
2. **Aspettativa e intervallo:** l'intervallo esclude lo zero?
3. **Drawdown massimo** e **Monte Carlo (p95)**: il rischio reale è sopportabile?
4. **Sensibilità ai costi:** ricalcola con spread doppio: l'aspettativa resta positiva?

## I nemici del backtest

| Nemico | Cosa succede | Rimedio |
|---|---|---|
| **Look-ahead** | Il segnale usa informazioni future | Test dello "spostamento del futuro", shift, candele chiuse |
| **Overfitting** | Provi 200 combinazioni e tieni la migliore | Pochi parametri, out-of-sample, walk-forward |
| **Costi sottostimati** | Spread, commissioni, slippage ignorati | Testa con costi doppi; ingresso alla candela successiva |
| **Qualità dei dati** | Buchi, orari sfalsati, duplicati | Controlli sui dati; stessa fonte per tutto |
| **Campione piccolo** | Poche operazioni | Serve un campione ampio; guarda l'intervallo |
| **Sopravvivenza** | Testi solo la coppia/periodo che funziona | Più coppie e periodi |
| **Ottimismo nell'esecuzione** | Assumi fill perfetti | Stop prudente, slippage, ritardo |

## Out-of-sample e walk-forward

**Out-of-sample semplice:** sviluppi le regole sul primo 60% dei dati e le verifichi, **senza modifiche**, sul restante 40%.

**Walk-forward:** scorri finestre consecutive nel tempo: usi una finestra per "allenare" (definire i parametri) e la successiva per testare, poi fai avanzare tutto. Simula come useresti davvero il sistema: sempre con dati che non ha mai visto.

La funzione walk_forward restituisce i risultati in R di ciascuna finestra di test. Poi li concateni e calcoli le statistiche complessive:

~~~python
from lib_backtest import walk_forward
import numpy as np

def run(df_window):
    sig, stops = bullish_signals(df_window)
    return backtest(df_window, sig, stops)["r"]

# 3 mesi di M5 = circa 25.000 candele; test su 1 mese alla volta
results = walk_forward(df, run, train_bars=3 * 22 * 288, test_bars=1 * 22 * 288)
all_r = np.concatenate(results)
print(stats(all_r))
~~~

Se le regole sono fisse (senza ottimizzazione), il walk-forward mostra semplicemente **la stabilità nel tempo**: il sistema guadagna in modo simile in ogni finestra o dipende da un solo periodo fortunato?

## Sensibilità dei parametri

Cambia un parametro alla volta in un piccolo intervallo (per esempio displacement 1,2 / 1,5 / 1,8; RR 1,5 / 2,0 / 3,0) e confronta l'aspettativa:

~~~python
import itertools
for disp, rr in itertools.product([1.2, 1.5, 1.8], [1.5, 2.0, 3.0]):
    sig, stops = bullish_signals(df, disp=disp)
    tr = backtest(df, sig, stops, rr=rr)
    if len(tr) > 0:
        print(disp, rr, len(tr), round(stats(tr["r"])["expectancy_R"], 3))
~~~

Cosa cercare: **un altopiano**, cioè valori vicini con risultati simili. Se solo una combinazione "brilla" e le vicine crollano, è un adattamento al rumore (un "picco isolato").

## Il caso di controllo (in codice)

Confronta il tuo modello con un controllo semplice, stessa gestione: per esempio segnali **casuali** nella killzone con la stessa frequenza:

~~~python
import numpy as np
import pandas as pd
from lib_structure import atr

rng = np.random.default_rng(0)

def random_signals(df, n_signals, atr_mult=1.5):
    a = atr(df, 14)
    idx = rng.choice(len(df) - 50, size=n_signals, replace=False)
    sig = pd.Series(0, index=df.index)
    stops = pd.Series(np.nan, index=df.index)
    for i in idx:
        sig.iloc[i] = 1
        stops.iloc[i] = df["close"].iloc[i] - atr_mult * a.iloc[i]
    return sig, stops
~~~

Ripeti l'estrazione casuale molte volte (per esempio 200) e ottieni la **distribuzione dell'aspettativa "per caso"**. Il tuo modello ha un vantaggio se la sua aspettativa sta chiaramente oltre quella distribuzione (per esempio sopra il 95° percentile).

## Monte Carlo: cosa dice

La funzione monte_carlo rimescola l'ordine dei risultati e ti restituisce: drawdown mediano, drawdown al 90° e 95° percentile e il capitale finale al 5° percentile e mediano. Interpretazione:

- **dd_p95** è il drawdown che *supererai solo nel 5% dei casi*: usalo per scegliere il rischio per operazione.
- **final_p5** è il risultato "sfortunato ma plausibile" a fine campione.

:::example Da Monte Carlo alla size
Il sistema ha aspettativa +0,20R e dd_p95 = 14R su 200 operazioni. Se rischi l'1% a operazione, il drawdown al 95° percentile è circa 14% del conto. Se questo è oltre la tua soglia (per esempio 10%), riduci il rischio allo 0,7%: il drawdown atteso scende a circa 10%.
:::

## Cosa NON fa questo codice

- Non gestisce **swap**, **commissioni per lotto** e **slippage variabile**.
- Non ottimizza la size (è in R).
- Non considera **notizie** e **gap** in modo speciale.
- È **long-only** e a una posizione alla volta.

Sono limiti voluti per tenere il codice leggibile. Prima di fidarti di un risultato, estendi il motore (per esempio con spread variabile per ora) e ripeti i test.

## In sintesi

- Un backtest onesto include costi, ipotesi prudenti (stop prima del target) e ingresso alla candela successiva.
- Le statistiche vanno lette con l'intervallo di confidenza: se include lo zero, non c'è evidenza.
- Valida con out-of-sample, walk-forward, sensibilità dei parametri (cerca un altopiano) e un controllo casuale.
- Il Monte Carlo ti dà il drawdown realistico da usare per scegliere il rischio.
- Ricorda i limiti del modello e amplialo prima di fidarti.

## Esercizio pratico

1. Esegui il backtest sul tuo dataset e calcola le statistiche con l'intervallo di confidenza.
2. Ricalcola con spread doppio e con ingresso ritardato di una candela: cosa cambia?
3. Esegui la griglia di sensibilità e il controllo casuale (200 estrazioni). Il tuo modello supera il 95° percentile del caso?

?? Perché in caso di dubbio vince lo stop nel backtest? || Per essere prudenti e non gonfiare i risultati | Perché è più veloce | Perché lo dice il broker || 1 || Non sapendo l'ordine degli eventi in una candela, si assume il caso sfavorevole.
?? Cosa cerchi nella sensibilità dei parametri? || Un altopiano di risultati simili tra valori vicini | Un solo picco isolato | Il valore che massimizza il profitto || 1 || Un picco isolato indica adattamento al rumore.
?? A cosa serve dd_p95 del Monte Carlo? || A scegliere il rischio per operazione in base al drawdown realistico | A predire il prossimo trade | A calcolare lo spread || 1 || È il drawdown superato solo nel 5% delle simulazioni.
?? Come si usa il caso di controllo casuale? || Per vedere se l'aspettativa del modello supera quella ottenibile "per caso" | Per aumentare i segnali | Non serve || 1 || Se il modello non batte il caso, non c'è evidenza di un vantaggio.`
    ),

    lesson(
      "esecuzione-e-rischio-degli-algoritmi",
      "Esecuzione, monitoraggio e rischio di un algoritmo",
      "Dal test al conto reale: paper trading, architettura, esecuzione con MetaTrader 5, i sistemi di sicurezza indispensabili, il monitoraggio della deriva e cosa fare quando le cose vanno storte.",
      `Un backtest positivo **non** è un via libera. Tra il test e il conto reale ci sono ostacoli che il test non vede: spread variabili, slippage, rifiuto degli ordini, bug, interruzioni di connessione, cambi di regola del broker. Questa lezione ti guida in un passaggio **graduale e prudente**, con i sistemi di sicurezza che devono esistere **prima** di far girare un algoritmo con denaro.

:::warning Sicurezza prima di tutto
Un bug in un programma di esecuzione può aprire posizioni ripetute o troppo grandi e distruggere un conto in pochi minuti. Non far mai girare codice non testato su un conto reale. Il codice di questa lezione è uno **schema didattico** da usare solo su **conto demo** finché non lo hai testato a fondo.
:::

## Le fasi consigliate

1. **Backtest solido** con costi realistici e validazione (moduli precedenti).
2. **Paper trading** (dati in tempo reale, ordini simulati o su conto demo) per **almeno qualche settimana** e un numero minimo di operazioni.
3. **Live con size minima** (rischio 0,1-0,25%) per 1-3 mesi, per verificare esecuzione, slippage e comportamento reale.
4. **Aumento graduale** solo se i risultati restano coerenti con il test e i limiti di sicurezza funzionano.

## Cosa cambia tra test e reale

| Aspetto | Nel backtest | Nel reale |
|---|---|---|
| Prezzo di ingresso | Apertura della candela successiva | Prezzo disponibile con slippage e ritardo |
| Spread | Fisso o medio | Variabile: si allarga nelle news e di notte |
| Rifiuto ordini | Mai | Possibile (requote, mercato chiuso, margine) |
| Interruzioni | Nessuna | Connessione, server del broker, aggiornamenti |
| Orari | Dati puliti | Cambio ora, festività, chiusure anomale |
| Comportamento | Regole fisse | Tentazione di intervenire a mano |

## L'architettura di un sistema di esecuzione

Un sistema semplice ma robusto ha questi blocchi:

1. **Ingestione dei dati:** legge le candele chiuse (dal broker o da una fonte affidabile).
2. **Motore dei segnali:** lo stesso codice usato nel backtest, applicato in tempo reale alla candela appena chiusa.
3. **Gestore del rischio (risk guard):** un modulo che **può bloccare qualsiasi ordine** (limiti giornalieri, massimo posizioni, spread anomalo, orari).
4. **Esecutore:** invia gli ordini al broker **con stop loss e take profit** già impostati.
5. **Registro (log):** scrive ogni decisione, ordine e risposta.
6. **Monitoraggio e allarmi:** notifica errori e superamento di soglie.
7. **Kill switch:** un modo semplice per spegnere tutto (anche a mano).

**Il principio chiave:** il risk guard deve essere **indipendente** dal motore dei segnali e avere l'ultima parola.

## Un esempio di risk guard

Uno schema in Python puro (senza dipendenze dal broker), da testare a fondo:

~~~python
from datetime import datetime, timezone

class RiskGuard:
    def __init__(self, max_daily_loss_r=2.0, max_trades_per_day=3, max_spread_pips=2.5,
                 max_open_positions=1, allowed_hours=(7, 10)):
        self.max_daily_loss_r = max_daily_loss_r
        self.max_trades_per_day = max_trades_per_day
        self.max_spread_pips = max_spread_pips
        self.max_open_positions = max_open_positions
        self.allowed_hours = allowed_hours
        self.reset_day()

    def reset_day(self):
        self.day = datetime.now(timezone.utc).date()
        self.daily_r = 0.0
        self.trades_today = 0
        self.killed = False

    def register_result(self, r):
        self.daily_r += r
        if self.daily_r <= -self.max_daily_loss_r:
            self.killed = True          # limite di perdita giornaliero raggiunto

    def can_trade(self, spread_pips, open_positions, now=None):
        now = now or datetime.now(timezone.utc)
        if now.date() != self.day:
            self.reset_day()
        if self.killed:
            return False, "kill switch: perdita giornaliera raggiunta"
        if self.trades_today >= self.max_trades_per_day:
            return False, "massimo operazioni giornaliere"
        if open_positions >= self.max_open_positions:
            return False, "posizioni aperte al massimo"
        if spread_pips > self.max_spread_pips:
            return False, "spread anomalo"
        if not (self.allowed_hours[0] <= now.hour < self.allowed_hours[1]):
            return False, "fuori dalla finestra oraria"
        return True, "ok"
~~~

Ogni ordine passa da can_trade: se restituisce False, **non si invia nulla** e si scrive il motivo nel log.

## Un esempio di invio ordine con MetaTrader 5 (solo schema, su demo)

MetaTrader 5 ha una libreria Python ufficiale (pacchetto MetaTrader5, su Windows). Uno schema dell'invio di un ordine **con stop e take profit**:

~~~python
import MetaTrader5 as mt5

def open_long(symbol, lots, sl, tp, magic=20260101):
    if not mt5.initialize():
        raise RuntimeError("MT5 non inizializzato")
    tick = mt5.symbol_info_tick(symbol)
    request = {
        "action": mt5.TRADE_ACTION_DEAL,
        "symbol": symbol,
        "volume": lots,
        "type": mt5.ORDER_TYPE_BUY,
        "price": tick.ask,
        "sl": sl,
        "tp": tp,
        "deviation": 10,                 # slippage massimo tollerato (in punti)
        "magic": magic,                  # identifica gli ordini del tuo algoritmo
        "comment": "algo-demo",
        "type_time": mt5.ORDER_TIME_GTC,
        "type_filling": mt5.ORDER_FILLING_IOC,
    }
    result = mt5.order_send(request)
    ok = result is not None and result.retcode == mt5.TRADE_RETCODE_DONE
    return ok, result
~~~

Punti fondamentali: **stop e take profit inviati insieme all'ordine**, un magic number per riconoscere le tue posizioni, un limite di slippage (deviation), il controllo del retcode e **mai** un ordine senza passare dal risk guard. I dettagli (modalità di riempimento, simboli, decimali) dipendono dal broker: leggi la documentazione ufficiale e prova in demo.

## I sistemi di sicurezza indispensabili

- **Stop loss su ogni posizione**, inviato al broker insieme all'ordine (non gestito "dal programma").
- **Limite di perdita giornaliero e settimanale** che spegne l'algoritmo.
- **Numero massimo di posizioni** e **size massima** (un valore "hard" nel codice: se il calcolo produce un volume enorme per un bug, viene tagliato).
- **Filtro di spread** e **filtro orario**.
- **Kill switch manuale** facile da usare (per esempio un file "STOP" che il programma controlla ogni ciclo).
- **Controllo delle posizioni aperte** all'avvio: evita di aprirne di duplicate dopo un riavvio.
- **Log completo** di ogni decisione e ordine, con data e ora UTC.
- **Nessun "martingala"** né aumenti automatici della size dopo le perdite.

## Monitoraggio: come accorgersi che qualcosa non va

Confronta con regolarità le statistiche **reali** con quelle del backtest:

- Win rate, R medio delle vincite e delle perdite, aspettativa.
- **Slippage medio** e spread effettivo pagato.
- Numero di segnali attesi vs. avvenuti.
- Drawdown reale vs. distribuzione del Monte Carlo.

Se dopo un campione significativo (per esempio 50-100 operazioni) le statistiche reali sono **molto peggiori** dell'intervallo atteso, ferma l'algoritmo e indaga: il mercato potrebbe essere cambiato, il test era ottimista o c'è un errore di esecuzione. Regola: **prima di rischiare di più, verifica che il reale confermi il test**.

## Cosa può andare storto (e come prepararti)

| Scenario | Difesa |
|---|---|
| Bug che apre posizioni multiple | Limite massimo di posizioni e size; controllo all'avvio |
| Perdita di connessione con posizioni aperte | Stop e TP già presso il broker; allarme |
| Spread anomalo o news | Filtro di spread e di notizie |
| Il broker cambia leva, simboli o orari | Controllo periodico delle condizioni |
| Il server si riavvia | Riconciliazione delle posizioni; script di ripartenza |
| Serie negativa più lunga del previsto | Limiti giornalieri/settimanali; Monte Carlo per aspettative realistiche |
| Il mercato cambia regime | Monitoraggio della deriva; spegnimento se le statistiche crollano |

Per far girare l'algoritmo senza interruzioni molti usano un **server privato virtuale (VPS)**, ma questo aggiunge costi e superficie di errore: valuta se serve davvero.

## Conclusione del corso

Hai percorso un intero cammino: struttura di mercato, liquidità, aree, timing, modello operativo, gestione, piano, validazione statistica, valutazione critica delle prove e automazione. La competenza vera non è conoscere i termini: è **saper misurare se un'idea ha un vantaggio, gestire il rischio quando non ce l'ha e restare onesti con i propri dati**. Procedi piano, con capitale che puoi permetterti di perdere, tieni sempre un diario dei risultati e ricorda che la migliore protezione è la **prudenza**.

Torna quando vuoi alla [community](page:community) per condividere i tuoi test, agli [strumenti](page:strumenti) per calcolare rischio e dimensione e alle [analisi di mercato](page:analisi) per allenare la lettura del contesto.

## In sintesi

- Dal backtest al reale: paper trading, live con size minima, crescita graduale.
- L'esecuzione richiede risk guard indipendente, stop e TP presso il broker, log e kill switch.
- Prova ogni pezzo di codice su demo e rendi impossibile aprire posizioni fuori dalle regole.
- Monitora le statistiche reali rispetto al test e fermati se si allontanano in modo significativo.
- Prevedi gli scenari di guasto e la prudenza come prima regola.

## Esercizio pratico

1. Scrivi le regole del tuo risk guard (perdita giornaliera, numero operazioni, spread massimo, orari).
2. Testa la classe RiskGuard con casi costruiti a mano (perdita massima raggiunta, spread alto, fuori orario).
3. Prepara un piano di paper trading di almeno un mese con soglie di stop dell'algoritmo se le statistiche divergono dal test.

?? Perché stop e TP vanno inviati insieme all'ordine? || Perché così la protezione esiste presso il broker anche se il programma si ferma | Perché è gratis | Perché è più bello || 1 || Se il programma si blocca, lo stop presso il broker protegge comunque la posizione.
?? Qual è il ruolo del risk guard? || Bloccare qualsiasi ordine che violi i limiti, indipendentemente dal motore dei segnali | Generare segnali | Migliorare il backtest || 1 || Deve avere l'ultima parola sugli ordini.
?? Cosa fai se le statistiche reali sono molto peggiori di quelle attese? || Fermi l'algoritmo e indaghi | Raddoppi la size | Ignori il problema || 1 || Potrebbe esserci un cambio di regime, un test ottimista o un errore di esecuzione.
?? Perché iniziare con size minima nel reale? || Per verificare esecuzione e slippage con un rischio contenuto | Per guadagnare di più | Non serve || 1 || Il reale mostra cose che il test non vede: il costo dell'errore deve restare piccolo.`
    ),
  ],
};
