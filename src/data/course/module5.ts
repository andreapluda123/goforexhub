import type { CourseModule } from "./types";

export const module5: CourseModule = {
  title: "Modulo 5 — Trading algoritmico",
  summary: "Dalle regole scritte al codice Python, al backtest e all'esecuzione: come automatizzare (e verificare) un approccio senza illusioni.",
  lessons: [
    {
      slug: "introduzione-al-trading-algoritmico",
      title: "Introduzione al trading algoritmico",
      summary: "Cos'è, che tipi di strategie esistono, vantaggi, limiti e strumenti per iniziare.",
      minutes: 8,
      blocks: [
        { h: "Cos'è", p: [
          "Il trading algoritmico consiste nel definire regole precise di ingresso, uscita e gestione del rischio e farle eseguire da un programma. Il vantaggio principale non è 'guadagnare di più': è la coerenza, la possibilità di testare le regole su molti dati e l'assenza di emozioni al momento dell'esecuzione."] },
        { h: "Famiglie di strategie", ul: [
          "Trend following: si segue il movimento (medie mobili, breakout dei massimi, momentum)",
          "Mean reversion: si scommette sul ritorno verso la media dopo un eccesso",
          "Breakout di volatilità: ingressi alla rottura di un range",
          "Arbitraggio e market making: richiedono infrastrutture e costi che il trader retail non ha"] },
        { h: "Vantaggi", ul: [
          "Regole verificabili e ripetibili",
          "Test su anni di dati in pochi minuti",
          "Nessuna esitazione o revenge trading",
          "Possibilità di monitorare più strumenti insieme"] },
        { h: "Limiti", ul: [
          "Un algoritmo eseguito male fa perdite in modo perfettamente coerente",
          "Il backtest può illudere: overfitting e costi sottostimati sono il rischio principale",
          "I mercati cambiano e le regole possono smettere di funzionare",
          "Servono competenze di programmazione e manutenzione continua"] },
        { h: "Strumenti per iniziare", ul: [
          "Python con pandas e numpy per analisi e backtest",
          "MetaTrader 5, che permette anche di collegare Python o di scrivere Expert Advisor in MQL5",
          "TradingView con Pine Script per prototipi rapidi di indicatori e strategie",
          "Dati storici affidabili, con la stessa sessione e lo stesso fuso orario per tutto il test"] },
        { h: "Attenzione normativa", p: [
          "Automatizzare il proprio conto è libero. Se in futuro volessi vendere un algoritmo, offrire segnali o gestire denaro altrui, in Europa possono valere obblighi di autorizzazione: informati con un professionista prima di farlo."] },
      ],
    },
    {
      slug: "dall-idea-alle-regole",
      title: "Dall'idea alle regole: scrivere una strategia testabile",
      summary: "Come trasformare un concetto discrezionale in regole numeriche, senza ambiguità e con pochi parametri.",
      minutes: 9,
      blocks: [
        { h: "Ipotesi prima del codice", p: [
          "Parti da un'ipotesi in una frase: 'dopo lo sweep del minimo asiatico durante Londra, con MSS rialzista, il prezzo tende a raggiungere il massimo del giorno precedente'. Il codice serve a verificarla, non a trovarla per caso nei dati."] },
        { h: "I quattro pezzi di ogni strategia", ul: [
          "Ingresso: condizioni esatte e prezzo di ingresso (per esempio apertura della candela successiva al segnale)",
          "Uscita: stop e target o regola di chiusura, in pip o in multipli dell'ATR",
          "Dimensione: percentuale di rischio fissa per operazione",
          "Filtri: orari, giorni, volatilità minima, annunci da evitare"] },
        { h: "Rendere i concetti misurabili", ul: [
          "Swing: massimo con n candele più basse a sinistra e a destra (n scelto a priori)",
          "MSS: chiusura oltre l'ultimo swing contrario dopo lo sweep",
          "Candela di forza: corpo maggiore di k volte l'ATR",
          "FVG: high della candela 1 minore del low della candela 3 (e viceversa), con ampiezza minima in ATR",
          "Zona premium o discount: sopra o sotto il 50% del range dello swing maggiore"] },
        { h: "Pochi parametri", p: [
          "Ogni parametro in più è un grado di libertà con cui adattare il modello al passato. Preferisci strategie con 3-5 parametri, e scegli valori 'tondi' e sensati (n=3, ATR=14) anziché cercare quelli che massimizzano il backtest."] },
        { h: "Esercizio", ul: [
          "Riscrivi il modello sweep-MSS-FVG in un elenco di condizioni numeriche, senza parole vaghe",
          "Fai leggere l'elenco a un'altra persona: deve poter arrivare allo stesso segnale sul grafico. Se no, è ancora ambiguo"] },
      ],
    },
    {
      slug: "codificare-swing-e-fvg-in-python",
      title: "Codificare swing e fair value gap in Python",
      summary: "Due funzioni pulite con pandas per individuare swing e FVG, con attenzione al look-ahead.",
      minutes: 12,
      blocks: [
        { h: "Formato dei dati", p: [
          "Presumiamo un DataFrame pandas con indice temporale e colonne open, high, low, close, ordinato dal più vecchio al più recente. Il codice è didattico e va adattato ai tuoi dati."] },
        { h: "Swing high e swing low", p: ["Attenzione: uno swing con n candele a destra è noto solo n candele dopo. Se lo usi come segnale alla candela i, stai guardando il futuro. Per questo la funzione restituisce anche l'indice di conferma."],
          code: `import pandas as pd

def find_swings(df: pd.DataFrame, n: int = 3) -> pd.DataFrame:
    """Swing high/low con n candele per lato.
    'confirmed_at' e' la posizione in cui lo swing diventa noto (i + n)."""
    swings = []
    highs = df["high"].values
    lows = df["low"].values
    for i in range(n, len(df) - n):
        left_h, right_h = highs[i - n:i], highs[i + 1:i + n + 1]
        left_l, right_l = lows[i - n:i], lows[i + 1:i + n + 1]
        if highs[i] > left_h.max() and highs[i] > right_h.max():
            swings.append({"pos": i, "type": "high", "price": highs[i], "confirmed_at": i + n})
        if lows[i] < left_l.min() and lows[i] < right_l.min():
            swings.append({"pos": i, "type": "low", "price": lows[i], "confirmed_at": i + n})
    return pd.DataFrame(swings)` },
        { h: "Fair value gap", p: ["Il FVG si conferma alla chiusura della terza candela: non serve guardare oltre, quindi non c'è look-ahead."],
          code: `def find_fvg(df: pd.DataFrame, min_size: float = 0.0) -> pd.DataFrame:
    """Individua FVG su tre candele. min_size in unita' di prezzo."""
    gaps = []
    for i in range(2, len(df)):
        c1_high, c1_low = df["high"].iloc[i - 2], df["low"].iloc[i - 2]
        c3_high, c3_low = df["high"].iloc[i], df["low"].iloc[i]
        if c3_low - c1_high > min_size:       # FVG rialzista
            gaps.append({"pos": i, "type": "bullish", "low": c1_high, "high": c3_low})
        elif c1_low - c3_high > min_size:     # FVG ribassista
            gaps.append({"pos": i, "type": "bearish", "low": c3_high, "high": c1_low})
    return pd.DataFrame(gaps)` },
        { h: "Ampiezza minima", p: ["Un gap di un decimo di pip è rumore. Usa una soglia legata alla volatilità, per esempio una frazione dell'ATR a 14 periodi calcolato fino alla candela precedente."],
          code: `def atr(df: pd.DataFrame, period: int = 14) -> pd.Series:
    prev_close = df["close"].shift(1)
    tr = pd.concat([
        df["high"] - df["low"],
        (df["high"] - prev_close).abs(),
        (df["low"] - prev_close).abs(),
    ], axis=1).max(axis=1)
    return tr.rolling(period).mean()` },
        { h: "Come proseguire", ul: [
          "Costruisci una funzione che, ad ogni candela, usa solo gli swing con confirmed_at minore o uguale alla candela corrente",
          "Genera il segnale (per esempio ritorno nel FVG dopo lo sweep) e salvalo in una Series di +1, -1 e 0",
          "Passa il segnale al backtest della prossima lezione"] },
      ],
    },
    {
      slug: "backtest-senza-illusioni",
      title: "Backtest senza illusioni: costi, overfitting e walk-forward",
      summary: "Un backtest minimale in Python con costi, le statistiche in R e le tecniche per non ingannarsi.",
      minutes: 12,
      blocks: [
        { h: "Un backtest minimale", p: [
          "Il codice sotto entra all'apertura della candela successiva al segnale, usa stop e target fissi in pip e, se nella stessa candela vengono toccati entrambi, assume in modo prudente che sia stato colpito prima lo stop. Il costo dello spread è sottratto in R."],
          code: `import numpy as np

def backtest(df, signals, stop_pips, rr=2.0, pip=0.0001, spread_pips=0.8):
    """signals: Series con +1 (long), -1 (short), 0 (nessun segnale)."""
    results = []
    i, n = 0, len(df)
    while i < n - 1:
        s = signals.iloc[i]
        if s == 0:
            i += 1
            continue
        entry = df["open"].iloc[i + 1]
        risk = stop_pips * pip
        stop = entry - s * risk
        target = entry + s * risk * rr
        outcome, j = None, i + 1
        while j < n:
            hi, lo = df["high"].iloc[j], df["low"].iloc[j]
            hit_stop = lo <= stop if s == 1 else hi >= stop
            hit_tp = hi >= target if s == 1 else lo <= target
            if hit_stop:              # prudenza: lo stop vince in caso di dubbio
                outcome = -1.0
                break
            if hit_tp:
                outcome = rr
                break
            j += 1
        if outcome is None:
            break
        results.append(outcome - spread_pips / stop_pips)   # costo in R
        i = j + 1
    return np.array(results)` },
        { h: "Statistiche", code: `def stats(r):
    wins, losses = r[r > 0], r[r <= 0]
    equity = np.cumsum(r)
    drawdown = (np.maximum.accumulate(equity) - equity).max()
    return {
        "trades": len(r),
        "win_rate": len(wins) / len(r),
        "expectancy_R": r.mean(),
        "profit_factor": wins.sum() / abs(losses.sum()) if len(losses) else float("inf"),
        "max_drawdown_R": drawdown,
    }` },
        { h: "I nemici del backtest", ul: [
          "Look-ahead: usare in una candela informazioni che si conoscono solo dopo (come gli swing non confermati)",
          "Overfitting: provare 200 combinazioni di parametri e tenere la migliore. La migliore è quasi sempre fortuna",
          "Costi: spread, commissioni, slippage e swap. Testa con costi più alti del previsto",
          "Qualità dei dati: buchi, orari sfalsati, differenze tra broker",
          "Campione: poche operazioni non dimostrano nulla"] },
        { h: "Tecniche di controllo", ul: [
          "In-sample e out-of-sample: sviluppa su una parte dei dati, verifica sull'altra mai guardata",
          "Walk-forward: ottimizza su una finestra, testa sulla successiva, e fai scorrere le finestre nel tempo",
          "Sensibilità dei parametri: se cambiando n da 3 a 4 il risultato crolla, il modello è fragile",
          "Test su strumenti e periodi diversi, senza modificare le regole",
          "Monte Carlo sull'ordine delle operazioni per stimare i drawdown possibili"] },
        { h: "Regola d'oro", p: ["Se il risultato sembra troppo bello per essere vero, probabilmente c'è un errore nel test. Cerca il bug prima di credere al risultato."] },
      ],
    },
    {
      slug: "esecuzione-e-rischio-degli-algoritmi",
      title: "Esecuzione, monitoraggio e rischio di un algoritmo",
      summary: "Dal test al conto reale: paper trading, infrastruttura, limiti di sicurezza e cosa controllare ogni giorno.",
      minutes: 9,
      blocks: [
        { h: "Le fasi consigliate", ul: [
          "Backtest solido con costi realistici",
          "Paper trading (demo o dati in tempo reale senza denaro) per almeno alcune settimane",
          "Live con size minima, per verificare esecuzione, slippage e comportamento reale",
          "Aumento graduale della size solo se i risultati restano coerenti con il test"] },
        { h: "Come eseguire", ul: [
          "Expert Advisor in MQL5 su MetaTrader 5, che gira direttamente nella piattaforma",
          "Script Python collegato a MetaTrader 5 tramite la libreria ufficiale, o alle API del broker dove disponibili",
          "Server privato virtuale (VPS) per tenere il programma acceso senza interruzioni"] },
        { h: "Cosa può andare storto", ul: [
          "Differenze tra backtest ed esecuzione reale: spread variabili, slippage, rifiuto degli ordini",
          "Bug che aprono posizioni ripetute o troppo grandi",
          "Interruzione di connessione con posizioni aperte",
          "Cambio di regole del broker (leva, orari, simboli)"] },
        { h: "Sistemi di sicurezza indispensabili", ul: [
          "Stop loss su ogni posizione, inviato al broker insieme all'ordine",
          "Limite di perdita giornaliera e settimanale che spegne l'algoritmo",
          "Numero massimo di posizioni aperte e size massima",
          "Interruttore manuale (kill switch) facile da usare",
          "Registro (log) di ogni decisione e ordine, per capire cosa è successo"] },
        { h: "Monitoraggio", p: [
          "Confronta con regolarità le statistiche reali con quelle del backtest: percentuale di vincite, R medio, drawdown. Se si allontanano in modo significativo per un periodo lungo, ferma l'algoritmo e indaga: il mercato potrebbe essere cambiato o il test era ottimista."] },
        { h: "Conclusione del corso", p: [
          "Hai visto un intero percorso: struttura, liquidità, zone, timing, modello operativo, validazione statistica e automazione. La competenza vera non è conoscere i termini, ma saper misurare se un'idea ha un vantaggio e gestire il rischio quando non lo ha. Procedi piano, con capitale che puoi permetterti di perdere, e tieni sempre un diario dei risultati."] },
      ],
    },
  ],
};
