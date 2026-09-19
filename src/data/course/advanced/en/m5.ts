import { lesson, type CourseModule } from "../../types";

export const m5: CourseModule = {
  title: "Module 5 — Algorithmic trading",
  summary: "From written rules to Python code: detecting swings, FVGs and sweeps, building an honest backtest with costs and Monte Carlo, and understanding how to run and monitor an algorithm without illusions.",
  lessons: [
    lesson(
      "introduzione-al-trading-algoritmico",
      "Introduction to algorithmic trading: what it is, what it promises and what it really requires",
      "What algorithmic trading is, the strategy families, the pipeline from data to order, the tools, where to find historical data, the limits, the regulatory aspects and a roadmap.",
      `In the previous modules you learned to describe the market with precise rules. **Algorithmic trading** takes the next step: **writing those rules in a program** that applies them identically, without emotion, over thousands of cases. It isn't a way to "earn more without effort": it's a tool to **verify** and, if the system has an edge, to **execute** consistently. This lesson gives you the overview, before the code.

## What it is (and what it isn't)

Algorithmic trading consists of defining exact entry, exit and risk management rules and having software execute them. There are two levels, often confused:

- **Algorithmic research:** using code to **test** hypotheses on historical data (backtesting). Very accessible, very instructive.
- **Algorithmic execution:** having orders placed automatically on an account (demo or live). It requires infrastructure, monitoring and security.

The main advantage is **not** "earning more": it's (1) **consistency** (the algorithm has neither fear nor greed), (2) the ability to **test** on years of data in minutes and (3) **control** of costs and risk. But the algorithm doesn't create an edge out of nothing: if the rules have no edge, it will lose **in a perfectly consistent way**.

## The strategy families

| Family | Idea | Notes |
|---|---|---|
| Trend following | Follow the move (moving averages, breakouts, momentum) | Many small stops, few big wins |
| Mean reversion | Bet on a return to the mean after an excess | High frequency, risk in strong trends |
| Volatility breakout | Entries on the break of a range | Frequent false breakouts |
| Structure-based (SMC/ICT) | Coded sweeps, MSS, FVG, order blocks | Require objective definitions (the theme of this module) |
| Arbitrage / market making | Exploit price inefficiencies | Require infrastructure and costs retail doesn't have |

## The pipeline: from data to order

1. **Data:** clean historical candles, with a consistent time zone and no gaps.
2. **Features:** indicators and structures (ATR, swings, FVG, sweeps, sessions).
3. **Signals:** rules that say "enter long/short".
4. **Backtest:** simulation with costs, management, stops and targets.
5. **Validation:** statistics, out-of-sample, walk-forward, Monte Carlo.
6. **Paper trading:** same logic, real-time data, virtual money.
7. **Live execution** with safety limits and monitoring.

Each step can introduce errors. That's why **module 4 (validation)** comes first: without honest tests, an algorithm is just a fast way to be wrong.

## Tools to start

- **Python** with **pandas** and **numpy**: the standard for analysis and backtesting. You can install it for free and use Jupyter or VS Code.
- **MetaTrader 5:** a retail platform that supports Expert Advisors in **MQL5** and has an official Python library to read data and place orders (works on Windows).
- **TradingView with Pine Script:** great for prototyping indicators and strategies and visualising results.
- **A research notebook** (Jupyter) and **Git** to version code: versions matter when you change the rules.

## Where to find historical data

- **Your broker's data** (export from MT5): consistent with what you'll execute, but often limited in time.
- **Free providers** of historical forex candles (for example public tick- or minute-level archives): always check time zone, sessions and gaps.
- **APIs with free plans** for recent intraday data.

Whatever the source, check: **time zone**, **weekend gaps**, **missing candles**, **duplicates**, **price quality** (bid vs. ask data change the implicit spread). An error in the data produces useless results.

## A first example: the pipeline in miniature

A minimal pandas example, just to see the flow (a simple moving average, not a recommended strategy):

~~~python
import pandas as pd

df = pd.read_csv("eurusd_h1.csv", parse_dates=["time"]).set_index("time")
df["ema_fast"] = df["close"].ewm(span=20, adjust=False).mean()
df["ema_slow"] = df["close"].ewm(span=50, adjust=False).mean()

# Signal: 1 if the fast average is above the slow one, 0 otherwise.
# The value of the PREVIOUS candle is used (shift) so as not to look into the future.
df["signal"] = (df["ema_fast"] > df["ema_slow"]).astype(int).shift(1)

# Candle return if in position (before costs)
df["ret"] = df["close"].pct_change() * df["signal"]
print(df["ret"].sum())
~~~

Note the detail **shift(1)**: a signal calculated at the close of candle *t* can only be used from candle *t+1*. Forgetting it is the most frequent error and produces "fantastic" and false backtests.

## Limits and risks

- **A badly written algorithm loses consistently.** A bug that opens repeated positions can destroy an account in minutes.
- **The backtest deceives:** overfitting, look-ahead and underestimated costs are the main risks.
- **Markets change:** rules that worked can stop working.
- **Maintenance is needed:** data, connections, broker updates.
- **The retail edge is small:** don't expect spectacular returns.

## Regulatory aspects (briefly)

Automating **your own** account is allowed. If in the future you wanted to **sell** an algorithm, offer paid **signals**, **manage other people's money** or provide advice, authorisation requirements may apply (for example in the EU and UK): get professional advice **beforehand**. Also check your broker's terms on automated trading and the tax rules of your country.

## A roadmap

1. **Learn the basics of Python and pandas** (a week of practice).
2. **Code the features** (ATR, swings, FVG, sweeps): lesson 3 of this module.
3. **Build the backtest** with costs and statistics: lesson 4.
4. **Validate** (out-of-sample, walk-forward, Monte Carlo).
5. **Paper trading** for weeks.
6. **Live with minimum size** and safety limits: lesson 5.

## In short

- Algorithmic trading serves to test and execute rules consistently, not to create an edge out of nothing.
- Pipeline: data → features → signals → backtest → validation → paper → live.
- Python (pandas/numpy) for research; MT5/MQL5 for execution; TradingView/Pine for prototypes.
- Take care of the data (time zone, gaps) and always use shift to avoid look-ahead.
- The main risks: bugs, overfitting, underestimated costs, regime changes; check the regulatory aspects.

## Practical exercise

1. Install Python and pandas and load a candle file into a notebook.
2. Calculate the 14-period ATR and plot a chart.
3. Reproduce the moving average example with and without shift(1): compare the results and explain the difference.

?? What is the main advantage of an algorithm? || Consistency, the ability to test on lots of data and control of costs | Guaranteeing profits | Eliminating all risk || 1 || The algorithm executes the rules the same way every time, but it doesn't create an edge the rules lack.
?? Why is shift(1) used in signals? || To use only information already known at the previous candle and avoid look-ahead | To speed up the code | To prettify the chart || 1 || A signal calculated at the close of candle t is usable from t+1.
?? What do you check in historical data? || Time zone, gaps, duplicates and price quality | Only candle colour | Nothing || 1 || An error in the data makes the whole backtest useless.
?? When may authorisation be needed? || If you sell algorithms or signals or manage other people's money | If you use Python | If you open a demo account || 1 || Activities toward third parties may be regulated: get professional advice.`
    ),

    lesson(
      "dall-idea-alle-regole",
      "From idea to rules: writing a testable specification",
      "How to turn a discretionary concept into a formal specification: measurable definitions, pseudocode, event ordering, parameters, edge cases and unit tests.",
      `The hardest step in algorithmic trading isn't programming: it's **deciding exactly what you want to program**. A discretionary concept ("a strong move after a sweep") must become a **formal specification** with no ambiguity. In this lesson you learn to write it, to avoid the most common logic errors and to test it even before running a backtest.

## From hypothesis to specification document

Start from a one-sentence **hypothesis**, then develop it into a document with five sections:

1. **Hypothesis:** "After the sweep of the Asian low during the London killzone, if a bullish MSS with displacement appears and price returns into the FVG created, price tends to reach the Asian high before hitting the stop".
2. **Definitions:** every term as a formula.
3. **Entry, exit, management, risk rules.**
4. **Parameters** with default values and allowed ranges.
5. **Execution assumptions** (costs, slippage, event order).

## Measurable definitions

Every concept translates into numerical conditions on candles:

| Concept | Formal definition (example) |
|---|---|
| ATR | 14-period moving average of the True Range |
| Swing high (n=3) | high[i] is the highest among candles i−3…i+3; known at candle i+3 |
| Asian range | min and max of low/high between 00:00 and 06:00 UTC; known from 06:00 |
| Sweep of the low L | low < L **and** close ≥ L **and** (L − low) ≥ 0.2 × ATR |
| Displacement | abs(close − open) > 1.5 × ATR(14) |
| Bullish MSS | close > last confirmed swing high **and** displacement |
| Bullish FVG | low[i] − high[i−2] > 0.3 × ATR (zone [high[i−2], low[i]]) |
| Return into the FVG | low ≤ CE = (lower_zone + upper_zone) / 2 within 20 candles of the MSS |

## The pseudocode

Before writing code, write the logic as a state machine. Every day starts from scratch:

~~~
STATE = "idle"
for each closed candle t of the day:
    if STATE == "idle":
        if sweep_of_low(t) and t in killzone:
            STATE = "wait_MSS"; store sweep_low
    if STATE == "wait_MSS":
        if low(t) < sweep_low or elapsed_candles > 12:  STATE = "idle"
        if bullish_MSS(t) and a valid FVG exists in the last 3 candles:
            STATE = "wait_return"; store FVG_zone
    if STATE == "wait_return":
        if low(t) < sweep_low or elapsed_candles > 20:  STATE = "idle"
        if low(t) <= CE(FVG_zone) and candle_t is bullish:
            LONG signal (entry at the open of candle t+1)
            stop = sweep_low - margin ; target = entry + RR * risk
            STATE = "idle"
~~~

Advantages of the state machine: **every condition is explicit**, the order of events is clear, and it's easy to write tests that verify one transition at a time.

## Order of events inside a candle

A thorny problem: a candle has a high and a low, but **you don't know which happened first**. If in the same candle price touches both the stop and the target, what happened? Prudent rules:

- **Stop and target in the same candle → the stop wins** (pessimistic assumption: the backtest shouldn't be optimistic).
- **Entry and stop in the same candle** (the entry candle immediately touches the stop): counts as a loss.
- If you have lower-resolution data (M1 inside an M5) you can rebuild the real order: more precise but heavier.

## "No look-ahead" rules: a checklist

Before every backtest, for each feature ask yourself: **at which candle is this information really known?**

- A **swing** with n candles per side is known only n candles after the high/low.
- An **FVG** is known at the close of the third candle.
- The **Asian range** is known at the end of the Asian session.
- The **day's high/low** is known only at the end of the day (during the day you only have the high *so far*).
- An **indicator** calculated on the forming candle changes until the candle closes: use only **closed** candles.
- Entry happens **at the open of the candle after** the signal, with spread.

## Parameters: few, with defaults

| Parameter | Default | Range for the robustness test |
|---|---|---|
| n (swing) | 3 | 2-5 |
| displacement | 1.5 × ATR | 1.2-1.8 |
| minimum FVG size | 0.3 × ATR | 0.2-0.5 |
| minimum sweep wick | 0.2 × ATR | 0.1-0.3 |
| max MSS candles | 12 | 8-16 |
| target RR | 2.0 | 1.5-3.0 |

Don't optimise looking for the "best" value: use the range to **verify robustness** (the result must stay similar).

## Edge cases to decide beforehand

- **Weekends and gaps:** what happens if the signal is generated on Friday evening?
- **Clock changes:** define everything in UTC.
- **Missing data:** a missing candle can create a false FVG.
- **Overlapping multiple signals:** one position at a time? If so, what do you do with a signal that arrives while a position is open?
- **Stop too wide or too tight:** filter out trades with risk in pips above a maximum (for example > 3 × ATR) or below a minimum.
- **Abnormal spread:** ignore signals when the spread exceeds a threshold.

## Testing the specification: unit tests

Before the backtest, verify that each function does what you say with **small hand-built cases**. Example for the FVG:

~~~python
import pandas as pd
from lib_structure import find_fvg

def test_bullish_fvg():
    # C1: high 1.1000 | C2: strong candle | C3: low 1.1012  ->  bullish FVG [1.1000, 1.1012]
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

def test_no_fvg_when_ranges_overlap():
    df = pd.DataFrame({
        "open":  [1.1000, 1.1005, 1.1008],
        "high":  [1.1010, 1.1020, 1.1022],
        "low":   [1.0995, 1.1000, 1.1005],
        "close": [1.1005, 1.1015, 1.1018],
    })
    assert not find_fvg(df)["bull"].iloc[2]
~~~

For swings too, write a test: a known sequence of highs in which you know exactly which indices must be recognised, and check that confirmation occurs **n candles later**. These tests protect you when you modify the code.

## Typical specification mistakes

- **Ambiguous rules** that everyone interprets their own way.
- **Conditions that depend on the future** without noticing.
- **Too many parameters** or values "tweaked" on the data.
- **Forgetting costs** or assuming perfect executions.
- **Not handling edge cases** (gaps, missing data).
- **Not versioning** the specification: when you change a rule, you must be able to compare results with the previous version.

## In short

- Write a specification document: hypothesis, definitions, rules, parameters, execution assumptions.
- Translate every concept into formulas on candles and the logic into a state machine.
- For every piece of information ask when it's really known (no look-ahead) and use only closed candles.
- Event order within a candle: when in doubt, the stop wins.
- Use few parameters with defaults and test the functions with hand-built cases.

## Practical exercise

1. Write the full specification of the sweep-MSS-FVG model on one page (definitions, states, parameters).
2. For each definition state at which candle the information becomes known.
3. Write three unit tests (swing, FVG, sweep) with hand-built data.

?? Why use a state machine for the pseudocode? || It makes conditions and event order explicit | It makes the code slower | It's only for the chart || 1 || Every transition is clear and testable.
?? If stop and target are touched in the same candle, what's assumed? || The stop was hit first (prudent assumption) | The target was hit first | The trade doesn't exist || 1 || The backtest mustn't be optimistic about event order.
?? When is a swing with n candles per side known? || n candles after the high/low | Immediately | At the end of the day || 1 || Confirmation requires the candles to the right: using it earlier is look-ahead.
?? What are unit tests for? || To verify each function does what you say with hand-built cases | To replace the backtest | They aren't needed || 1 || They protect you from errors when you modify the code.`
    ),

    lesson(
      "codificare-swing-e-fvg-in-python",
      "Coding structure, FVG and sweeps in Python (with complete code)",
      "The complete pandas code for ATR, look-ahead-free swings, FVG, Asian levels, sweeps and a sweep → MSS → FVG signal generator, with an explanation of each choice and how to check it.",
      `Now let's write the code. The aim of this lesson isn't to give you a "ready-made" strategy, but a **kit of clean, verifiable functions** that implement the definitions from the previous modules, with attention to **look-ahead**. The code is **educational**: read it, try it on your own data and adapt it. We advise saving it in two files (lib_structure.py and lib_signals.py) and testing each function before using it.

:::warning Read before using
The code is for educational purposes, isn't financial advice and isn't a strategy proven profitable. Try it on historical data and on a demo account first. Each function must be verified by you, with your own tests and data.
:::

## The data format

A CSV file is assumed with columns time, open, high, low, close, sorted from oldest to newest and with times in **UTC**. Remember: the same candles must come from the same source for the whole test.

## Part 1 — The structure functions (lib_structure.py)

~~~python
import numpy as np
import pandas as pd


def load_candles(path):
    """CSV with columns: time, open, high, low, close (times in UTC)."""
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
    """Swing high/low with n candles per side.
    Values are placed on the CONFIRMATION candle (i + n): no look-ahead."""
    window = 2 * n + 1
    is_high = df["high"] == df["high"].rolling(window, center=True).max()
    is_low = df["low"] == df["low"].rolling(window, center=True).min()
    swing_high = df["high"].where(is_high).shift(n)
    swing_low = df["low"].where(is_low).shift(n)
    return swing_high, swing_low


def find_fvg(df, min_size=0.0):
    """Three-candle FVG, known at the close of the third (C3)."""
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
    """Day's Asian high/low, available only AFTER the range ends."""
    rng = df.between_time(start, end, inclusive="left")
    g = rng.groupby(rng.index.date)
    ah = df.index.to_series().dt.date.map(g["high"].max())
    al = df.index.to_series().dt.date.map(g["low"].min())
    end_time = pd.Timestamp(end).time()
    known = df.index.time >= end_time
    return ah.where(known), al.where(known)


def sweep_low(df, level, atr_series, min_wick=0.2):
    """Sweep of a low: the wick exceeds the level but the close returns."""
    wick = level - df["low"]
    return (df["low"] < level) & (df["close"] >= level) & (wick >= min_wick * atr_series)


def sweep_high(df, level, atr_series, min_wick=0.2):
    wick = df["high"] - level
    return (df["high"] > level) & (df["close"] <= level) & (wick >= min_wick * atr_series)
~~~

### What each function does (and why it's written this way)

- **atr**: moving average of the True Range. It's the basis of almost all thresholds (displacement, FVG size, sweep wick).
- **find_swings**: uses rolling(2n+1, center=True) to find local highs/lows and then shift(n) to move the value to the **confirmation** candle. In the confirmation row you therefore find the swing price **known at that moment**: no look-ahead. Note: with identical prices, several nearby swings can result (an edge case to handle).
- **find_fvg**: compares the high of C1 (shift(2)) with the low of C3. The gap is known at the close of C3, so no shift is needed.
- **asian_levels**: computes for each day the high and low of the Asian interval and makes them available **only after the end** of the interval (the known mask).
- **sweep_low / sweep_high**: implement the operational definition (wick beyond the level, close inside, minimum size in ATR).

## Part 2 — The signal generator (lib_signals.py)

~~~python
import numpy as np
import pandas as pd
from lib_structure import atr, find_swings, find_fvg, asian_levels, sweep_low


def bullish_signals(df, n=3, disp=1.5, fvg_min=0.3, max_mss_bars=12, max_return_bars=20,
                    kz_start="07:00", kz_end="10:00"):
    """Returns a Series with 1 = long entry at the NEXT candle, 0 otherwise.
    Sequence: sweep of the Asian low -> MSS with displacement -> return into the FVG."""
    a = atr(df, 14)
    sh, sl = find_swings(df, n)
    last_sh = sh.ffill()                       # last confirmed swing high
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
                # FVG created in the last 3 candles of the displacement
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

### How to read it

The bullish_signals function is a **state machine** with three states:

1. **idle:** looks for a sweep of the Asian low inside the killzone.
2. **wait_mss:** after the sweep it waits, within max_mss_bars candles, for a strong candle (body > disp × ATR) that closes above the last confirmed swing high and leaves an FVG of sufficient size. If price falls below the sweep's low, the idea is invalidated and it returns to idle.
3. **wait_return:** waits for the return into the FVG (touches the CE with a bullish-closing candle). It generates the signal and stores the **stop** (the sweep's low).

It returns two series: the **signals** (1 = entry at the next candle) and the **stops**. For sells write the mirror function (bearish_signals), using sweep_high, swing lows and bearish FVGs.

## How to check the code is right

1. **Unit tests** (previous lesson) for each function.
2. **Visual check:** take 5 generated signals and verify them by hand on TradingView. Do they match your definition?
3. **"Shift the future" test:** cut the dataset at a certain date and regenerate the signals. Those **before** that date must be identical to those generated on the whole dataset. If they change, there's look-ahead.

~~~python
sig_full, _ = bullish_signals(df)
sig_cut, _ = bullish_signals(df.loc[:"2025-06-30"])
before = sig_full.loc[:"2025-06-30"]
assert (before.values == sig_cut.values).all(), "look-ahead: signals change with the future"
~~~

This test is very powerful: it directly verifies that the code doesn't use the future.

## Performance and simplifications

- The structure functions are **vectorised** (fast); the state machine is a Python loop: on a few years of M5 data (hundreds of thousands of candles) it's fine, for huge volumes you can optimise with Numba.
- The code uses a single direction (long) for simplicity: for a complete system add sells and handle the case of opposing signals.
- It doesn't handle swap, commissions or news filters: these are extensions to add and test.

## Useful extensions

- **Bias filters:** adding a direction score (D1/H4 structure) as a condition.
- **News filter:** excluding signals near calendar events.
- **More liquidity levels:** PDH/PDL, equal highs/lows with tolerance.
- **Order block as an alternative area to the FVG.**
- **Recording features** (sweep size, displacement in ATR) for each signal, to analyse afterwards.

## In short

- Each feature is written to be known only when it would be in real time (shift, closed candles, levels available after the interval ends).
- The signal generator is a state machine: sweep → MSS with displacement → return into the FVG.
- Verify the code with unit tests, visual checks and the "shift the future" test.
- Start from simple definitions and add complexity only if the data justify it.

## Practical exercise

1. Save the two libraries, load an M5 CSV and generate signals over 6 months.
2. Verify 5 signals by hand on TradingView and run the "shift the future" test.
3. Add the bearish version of the signals and a feature log for every signal.

?? How does find_swings avoid look-ahead? || It moves the swing value to the confirmation candle with shift(n) | It uses future data | It doesn't avoid it || 1 || At the confirmation candle the swing is already known: no information from the future.
?? What does the "shift the future" test do? || Compares signals generated on cut data with those on the whole dataset | Speeds up the code | Changes the time zone || 1 || Signals before the cut date must be identical: if they change, the code uses the future.
?? Why is the Asian level available only after the range ends? || Because before that it isn't yet known in real time | Because it looks nicer | Because pandas requires it || 1 || Using it earlier would mean knowing the final high/low in advance.
?? What does bullish_signals return? || A series of signals (1) and one of stops | Only the profit | A chart || 1 || Signals indicate entry at the next candle; stops are needed by the backtest.`
    ),

    lesson(
      "backtest-senza-illusioni",
      "Backtesting without illusions: costs, statistics, walk-forward and Monte Carlo",
      "A backtest engine with costs and prudent assumptions, statistics with confidence intervals, walk-forward, Monte Carlo simulation and the techniques for not fooling yourself.",
      `You have the signals: now you have to **measure** them. A well-made backtest is stricter than the average trader: it adds costs, assumes the least favourable case when it doesn't know, and returns numbers with **margins of error**. In this lesson you'll find the complete code (lib_backtest.py) and the control methods that separate an honest test from a pretty illusion.

## The backtest engine (lib_backtest.py)

~~~python
import numpy as np
import pandas as pd


def backtest(df, signals, stops, rr=2.0, pip=0.0001, spread_pips=1.0, buffer_pips=2.0, max_bars=48):
    """Long-only. Enters at the open of the candle after the signal.
    If both stop and target are touched in the same candle, the stop wins (prudent assumption).
    Returns a DataFrame with one trade per row and the outcome in R, costs included."""
    rows = []
    idx = df.index
    i = 0
    n = len(df)
    while i < n - 1:
        if signals.iloc[i] != 1:
            i += 1
            continue
        entry = df["open"].iloc[i + 1] + spread_pips * pip      # you buy at the ask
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
            if hit_stop:                     # caution: the stop wins when in doubt
                outcome, exit_bar = -1.0, j
                break
            if hit_tp:
                outcome, exit_bar = rr, j
                break
        if outcome is None:                  # time exit at the close of the last candle
            exit_bar = min(i + max_bars, n - 1)
            outcome = (df["close"].iloc[exit_bar] - entry) / risk
        rows.append({"time": idx[i + 1], "r": outcome, "risk_pips": risk / pip})
        i = exit_bar + 1                     # one position at a time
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
    """Shuffles the order of the results in R and measures the maximum drawdown of each sequence."""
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
    """Slides consecutive windows: 'run(df_window)' must return the window's results in R."""
    out = []
    start = 0
    while start + train_bars + test_bars <= len(df):
        test = df.iloc[start + train_bars : start + train_bars + test_bars]
        out.append(np.asarray(run(test), dtype=float))
        start += test_bars
    return out
~~~

### Design choices (and why)

- **Entry at the open of the candle after** the signal, paying the **spread** (you buy at the ask).
- **Stop = the sweep's low minus a margin**, the risk is the entry-stop distance; the **target** is rr times the risk.
- **Stop and target in the same candle → the stop wins**: prudent assumption.
- **Time exit** (max_bars): if after a maximum number of candles nothing has happened, it closes at the close.
- **One position at a time**: avoids overlaps and unwanted combined risks.
- **Results in R, costs included**: the spread cost is already inside the entry.

### A typical run

With a df of M5 candles and the signals from the previous lesson:

~~~python
from lib_signals import bullish_signals
from lib_backtest import backtest, stats, monte_carlo

sig, stops = bullish_signals(df)
trades = backtest(df, sig, stops, rr=2.0, spread_pips=1.0, buffer_pips=2.0)
s = stats(trades["r"])
print(s["trades"], s["win_rate"], s["expectancy_R"], s["ci95_R"], s["max_drawdown_R"])
print(monte_carlo(trades["r"], n_sims=5000))
~~~

The result is a dictionary with number of trades, win rate, expectancy, **95% confidence interval**, maximum drawdown and maximum losing streak. If the interval includes zero, **you have no evidence of an edge**.

## Reading the statistics

The stats function computes what you saw in module 4: win rate, average R of wins and losses, **expectancy**, **confidence interval** (E ± 1.96 × SE), **profit factor**, maximum drawdown and consecutive losing streak. What to look at first:

1. **Number of trades:** if fewer than 100, everything else is unreliable.
2. **Expectancy and interval:** does the interval exclude zero?
3. **Maximum drawdown** and **Monte Carlo (p95)**: is the real risk bearable?
4. **Sensitivity to costs:** recalculate with double spread: does expectancy stay positive?

## The enemies of the backtest

| Enemy | What happens | Remedy |
|---|---|---|
| **Look-ahead** | The signal uses future information | "Shift the future" test, shift, closed candles |
| **Overfitting** | You try 200 combinations and keep the best | Few parameters, out-of-sample, walk-forward |
| **Underestimated costs** | Spread, commissions, slippage ignored | Test with double costs; entry at the next candle |
| **Data quality** | Gaps, shifted hours, duplicates | Data checks; same source throughout |
| **Small sample** | Few trades | A large sample is needed; look at the interval |
| **Survivorship** | You test only the pair/period that works | More pairs and periods |
| **Execution optimism** | You assume perfect fills | Prudent stop, slippage, delay |

## Out-of-sample and walk-forward

**Simple out-of-sample:** you develop the rules on the first 60% of the data and verify them, **without changes**, on the remaining 40%.

**Walk-forward:** you slide consecutive windows through time: you use one window to "train" (define parameters) and the next to test, then move everything forward. It simulates how you'd really use the system: always with data it has never seen.

The walk_forward function returns the R results of each test window. Then you concatenate them and compute overall statistics:

~~~python
from lib_backtest import walk_forward
import numpy as np

def run(df_window):
    sig, stops = bullish_signals(df_window)
    return backtest(df_window, sig, stops)["r"]

# 3 months of M5 = about 25,000 candles; test on 1 month at a time
results = walk_forward(df, run, train_bars=3 * 22 * 288, test_bars=1 * 22 * 288)
all_r = np.concatenate(results)
print(stats(all_r))
~~~

If the rules are fixed (no optimisation), walk-forward simply shows **stability over time**: does the system earn similarly in every window or depend on a single lucky period?

## Parameter sensitivity

Change one parameter at a time within a small range (for example displacement 1.2 / 1.5 / 1.8; RR 1.5 / 2.0 / 3.0) and compare expectancy:

~~~python
import itertools
for disp, rr in itertools.product([1.2, 1.5, 1.8], [1.5, 2.0, 3.0]):
    sig, stops = bullish_signals(df, disp=disp)
    tr = backtest(df, sig, stops, rr=rr)
    if len(tr) > 0:
        print(disp, rr, len(tr), round(stats(tr["r"])["expectancy_R"], 3))
~~~

What to look for: **a plateau**, that is nearby values with similar results. If only one combination "shines" and neighbours collapse, it's a fit to noise (an "isolated peak").

## The control case (in code)

Compare your model with a simple control, same management: for example **random** signals in the killzone with the same frequency:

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

Repeat the random draw many times (for example 200) and you get the **distribution of expectancy "by chance"**. Your model has an edge if its expectancy sits clearly beyond that distribution (for example above the 95th percentile).

## Monte Carlo: what it tells you

The monte_carlo function shuffles the order of results and returns: median drawdown, drawdown at the 90th and 95th percentile and the final capital at the 5th percentile and median. Interpretation:

- **dd_p95** is the drawdown you'll *exceed only in 5% of cases*: use it to choose risk per trade.
- **final_p5** is the "unlucky but plausible" result at the end of the sample.

:::example From Monte Carlo to size
The system has expectancy +0.20R and dd_p95 = 14R over 200 trades. If you risk 1% per trade, the drawdown at the 95th percentile is about 14% of the account. If that's beyond your threshold (say 10%), reduce risk to 0.7%: the expected drawdown falls to about 10%.
:::

## What this code does NOT do

- It doesn't handle **swap**, **per-lot commissions** and **variable slippage**.
- It doesn't optimise size (it's in R).
- It doesn't treat **news** and **gaps** specially.
- It's **long-only** and one position at a time.

These are deliberate limits to keep the code readable. Before trusting a result, extend the engine (for example with an hourly variable spread) and repeat the tests.

## In short

- An honest backtest includes costs, prudent assumptions (stop before target) and entry at the next candle.
- Statistics must be read with the confidence interval: if it includes zero, there's no evidence.
- Validate with out-of-sample, walk-forward, parameter sensitivity (look for a plateau) and a random control.
- Monte Carlo gives you the realistic drawdown to use for choosing risk.
- Remember the model's limits and extend it before trusting it.

## Practical exercise

1. Run the backtest on your dataset and compute statistics with the confidence interval.
2. Recalculate with double spread and with entry delayed by one candle: what changes?
3. Run the sensitivity grid and the random control (200 draws). Does your model exceed the 95th percentile of chance?

?? Why does the stop win in case of doubt in the backtest? || To be prudent and not inflate results | Because it's faster | Because the broker says so || 1 || Not knowing the event order within a candle, the unfavourable case is assumed.
?? What do you look for in parameter sensitivity? || A plateau of similar results between nearby values | A single isolated peak | The value that maximises profit || 1 || An isolated peak indicates a fit to noise.
?? What is dd_p95 from Monte Carlo used for? || To choose risk per trade based on realistic drawdown | To predict the next trade | To calculate the spread || 1 || It's the drawdown exceeded in only 5% of simulations.
?? How is the random control case used? || To see whether the model's expectancy exceeds what can be obtained "by chance" | To increase signals | It isn't needed || 1 || If the model doesn't beat chance, there's no evidence of an edge.`
    ),

    lesson(
      "esecuzione-e-rischio-degli-algoritmi",
      "Execution, monitoring and risk of an algorithm",
      "From test to live account: paper trading, architecture, execution with MetaTrader 5, the essential safety systems, monitoring drift and what to do when things go wrong.",
      `A positive backtest is **not** a green light. Between the test and the live account there are obstacles the test doesn't see: variable spreads, slippage, rejected orders, bugs, connection outages, broker rule changes. This lesson guides you through a **gradual and prudent** transition, with the safety systems that must exist **before** running an algorithm with money.

:::warning Safety first
A bug in an execution program can open repeated or oversized positions and destroy an account in minutes. Never run untested code on a live account. The code in this lesson is a **teaching outline** to be used only on a **demo account** until you've tested it thoroughly.
:::

## The recommended phases

1. **A solid backtest** with realistic costs and validation (previous modules).
2. **Paper trading** (real-time data, simulated orders or on a demo account) for **at least a few weeks** and a minimum number of trades.
3. **Live with minimum size** (risk 0.1-0.25%) for 1-3 months, to verify execution, slippage and real behaviour.
4. **Gradual increase** only if results stay consistent with the test and the safety limits work.

## What changes between test and live

| Aspect | In the backtest | Live |
|---|---|---|
| Entry price | Open of the next candle | Available price with slippage and delay |
| Spread | Fixed or average | Variable: widens on news and at night |
| Order rejection | Never | Possible (requote, market closed, margin) |
| Outages | None | Connection, broker servers, updates |
| Hours | Clean data | Clock changes, holidays, unusual closures |
| Behaviour | Fixed rules | Temptation to intervene by hand |

## The architecture of an execution system

A simple but robust system has these blocks:

1. **Data ingestion:** reads closed candles (from the broker or a reliable source).
2. **Signal engine:** the same code used in the backtest, applied in real time to the candle that has just closed.
3. **Risk manager (risk guard):** a module that **can block any order** (daily limits, maximum positions, abnormal spread, hours).
4. **Executor:** sends orders to the broker **with stop loss and take profit** already set.
5. **Log:** records every decision, order and response.
6. **Monitoring and alerts:** notifies errors and threshold breaches.
7. **Kill switch:** a simple way to shut everything down (even by hand).

**The key principle:** the risk guard must be **independent** of the signal engine and have the last word.

## A risk guard example

An outline in pure Python (no broker dependencies), to be thoroughly tested:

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
            self.killed = True          # daily loss limit reached

    def can_trade(self, spread_pips, open_positions, now=None):
        now = now or datetime.now(timezone.utc)
        if now.date() != self.day:
            self.reset_day()
        if self.killed:
            return False, "kill switch: daily loss reached"
        if self.trades_today >= self.max_trades_per_day:
            return False, "maximum daily trades"
        if open_positions >= self.max_open_positions:
            return False, "maximum open positions"
        if spread_pips > self.max_spread_pips:
            return False, "abnormal spread"
        if not (self.allowed_hours[0] <= now.hour < self.allowed_hours[1]):
            return False, "outside the time window"
        return True, "ok"
~~~

Every order goes through can_trade: if it returns False, **nothing is sent** and the reason is written to the log.

## An order-sending example with MetaTrader 5 (outline only, on demo)

MetaTrader 5 has an official Python library (the MetaTrader5 package, on Windows). An outline of sending an order **with stop and take profit**:

~~~python
import MetaTrader5 as mt5

def open_long(symbol, lots, sl, tp, magic=20260101):
    if not mt5.initialize():
        raise RuntimeError("MT5 not initialised")
    tick = mt5.symbol_info_tick(symbol)
    request = {
        "action": mt5.TRADE_ACTION_DEAL,
        "symbol": symbol,
        "volume": lots,
        "type": mt5.ORDER_TYPE_BUY,
        "price": tick.ask,
        "sl": sl,
        "tp": tp,
        "deviation": 10,                 # maximum tolerated slippage (in points)
        "magic": magic,                  # identifies your algorithm's orders
        "comment": "algo-demo",
        "type_time": mt5.ORDER_TIME_GTC,
        "type_filling": mt5.ORDER_FILLING_IOC,
    }
    result = mt5.order_send(request)
    ok = result is not None and result.retcode == mt5.TRADE_RETCODE_DONE
    return ok, result
~~~

Key points: **stop and take profit sent with the order**, a magic number to recognise your positions, a slippage limit (deviation), the retcode check and **never** an order without going through the risk guard. The details (filling modes, symbols, decimals) depend on the broker: read the official documentation and try on demo.

## The essential safety systems

- **A stop loss on every position**, sent to the broker together with the order (not managed "by the program").
- **A daily and weekly loss limit** that shuts the algorithm down.
- **A maximum number of positions** and a **maximum size** (a "hard" value in the code: if the calculation produces an enormous volume through a bug, it's cut).
- **Spread filter** and **time filter**.
- **An easy-to-use manual kill switch** (for example a "STOP" file the program checks every loop).
- **Check of open positions** at startup: avoids opening duplicates after a restart.
- **Complete log** of every decision and order, with UTC date and time.
- **No "martingale"** or automatic size increases after losses.

## Monitoring: how to notice something is wrong

Regularly compare **live** statistics with the backtest's:

- Win rate, average R of wins and losses, expectancy.
- **Average slippage** and effective spread paid.
- Number of expected vs. occurred signals.
- Real drawdown vs. the Monte Carlo distribution.

If after a significant sample (say 50-100 trades) live statistics are **much worse** than the expected interval, stop the algorithm and investigate: the market may have changed, the test was optimistic or there's an execution error. Rule: **before risking more, verify that live confirms the test**.

## What can go wrong (and how to prepare)

| Scenario | Defence |
|---|---|
| A bug opening multiple positions | Maximum positions and size limits; check at startup |
| Connection loss with open positions | Stop and TP already at the broker; alert |
| Abnormal spread or news | Spread and news filter |
| The broker changes leverage, symbols or hours | Periodic check of conditions |
| The server restarts | Position reconciliation; restart script |
| Losing streak longer than expected | Daily/weekly limits; Monte Carlo for realistic expectations |
| The market changes regime | Drift monitoring; shutdown if statistics collapse |

To run the algorithm without interruption many use a **virtual private server (VPS)**, but this adds costs and error surface: assess whether it's really needed.

## Course conclusion

You've travelled a whole path: market structure, liquidity, areas, timing, trading model, management, plan, statistical validation, critical evaluation of evidence and automation. The real skill isn't knowing the terms: it's **being able to measure whether an idea has an edge, manage risk when it doesn't and stay honest with your own data**. Go slowly, with capital you can afford to lose, always keep a journal of your results and remember that the best protection is **prudence**.

Come back whenever you like to the [community](page:community) to share your tests, to the [tools](page:strumenti) to calculate risk and size and to the [market analysis](page:analisi) to train reading context.

## In short

- From backtest to live: paper trading, live at minimum size, gradual growth.
- Execution requires an independent risk guard, stop and TP at the broker, logs and a kill switch.
- Try every piece of code on demo and make it impossible to open positions outside the rules.
- Monitor live statistics against the test and stop if they diverge significantly.
- Plan for failure scenarios and put prudence first.

## Practical exercise

1. Write the rules of your risk guard (daily loss, number of trades, maximum spread, hours).
2. Test the RiskGuard class with hand-built cases (maximum loss reached, high spread, out of hours).
3. Prepare a paper-trading plan of at least a month with algorithm stop thresholds if statistics diverge from the test.

?? Why must stop and TP be sent with the order? || Because the protection then exists at the broker even if the program stops | Because it's free | Because it looks nicer || 1 || If the program hangs, the stop at the broker still protects the position.
?? What is the risk guard's role? || To block any order violating the limits, independently of the signal engine | To generate signals | To improve the backtest || 1 || It must have the last word on orders.
?? What do you do if live statistics are much worse than expected? || Stop the algorithm and investigate | Double the size | Ignore the problem || 1 || There may be a regime change, an optimistic test or an execution error.
?? Why start with minimum size live? || To verify execution and slippage with contained risk | To earn more | It isn't needed || 1 || Live shows what the test can't see: the cost of a mistake must stay small.`
    ),
  ],
};
