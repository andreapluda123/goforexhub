import type { CourseModule } from "../types";

export const module5: CourseModule = {
  title: "Module 5 — Algorithmic trading",
  summary: "From written rules to Python code, backtesting and execution: how to automate (and verify) an approach without illusions.",
  lessons: [
    {
      slug: "intro-to-algorithmic-trading",
      title: "Introduction to algorithmic trading",
      summary: "What it is, which kinds of strategies exist, advantages, limits and tools to get started.",
      minutes: 8,
      blocks: [
        { h: "What it is", p: [
          "Algorithmic trading means defining precise entry, exit and risk management rules and having a program execute them. The main advantage is not 'earning more': it is consistency, the ability to test the rules on lots of data and the absence of emotion at execution time."] },
        { h: "Strategy families", ul: [
          "Trend following: you follow the move (moving averages, breakouts of highs, momentum)",
          "Mean reversion: you bet on a return to the mean after an excess",
          "Volatility breakout: entries on the break of a range",
          "Arbitrage and market making: they require infrastructure and costs the retail trader doesn't have"] },
        { h: "Advantages", ul: [
          "Verifiable, repeatable rules",
          "Testing on years of data in minutes",
          "No hesitation or revenge trading",
          "Ability to monitor several instruments together"] },
        { h: "Limits", ul: [
          "A badly executed algorithm loses money in a perfectly consistent way",
          "Backtests can deceive: overfitting and underestimated costs are the main risk",
          "Markets change and rules can stop working",
          "You need programming skills and continuous maintenance"] },
        { h: "Tools to get started", ul: [
          "Python with pandas and numpy for analysis and backtesting",
          "MetaTrader 5, which also lets you connect Python or write Expert Advisors in MQL5",
          "TradingView with Pine Script for quick prototypes of indicators and strategies",
          "Reliable historical data, with the same session and the same time zone for the whole test"] },
        { h: "Regulatory note", p: [
          "Automating your own account is allowed. If in the future you wanted to sell an algorithm, offer signals or manage other people's money, authorisation requirements may apply (for example in the EU and UK): get professional advice before doing so."] },
      ],
    },
    {
      slug: "from-idea-to-rules",
      title: "From idea to rules: writing a testable strategy",
      summary: "How to turn a discretionary concept into numeric rules, without ambiguity and with few parameters.",
      minutes: 9,
      blocks: [
        { h: "Hypothesis before code", p: [
          "Start from a one-sentence hypothesis: 'after a sweep of the Asian low during London, with a bullish MSS, price tends to reach the previous day's high'. The code exists to verify it, not to find it by chance in the data."] },
        { h: "The four pieces of every strategy", ul: [
          "Entry: exact conditions and entry price (for example the open of the candle after the signal)",
          "Exit: stop and target or a closing rule, in pips or in ATR multiples",
          "Size: a fixed percentage risk per trade",
          "Filters: hours, days, minimum volatility, announcements to avoid"] },
        { h: "Making concepts measurable", ul: [
          "Swing: a high with n lower candles to the left and right (n chosen in advance)",
          "MSS: a close beyond the last opposite swing after the sweep",
          "Strong candle: body larger than k times the ATR",
          "FVG: high of candle 1 lower than the low of candle 3 (and vice versa), with a minimum size in ATR",
          "Premium or discount zone: above or below 50% of the major swing's range"] },
        { h: "Few parameters", p: [
          "Every extra parameter is a degree of freedom with which to fit the model to the past. Prefer strategies with 3-5 parameters, and choose 'round', sensible values (n=3, ATR=14) instead of searching for those that maximise the backtest."] },
        { h: "Exercise", ul: [
          "Rewrite the sweep-MSS-FVG model as a list of numeric conditions, with no vague words",
          "Have someone else read the list: they must be able to arrive at the same signal on the chart. If not, it is still ambiguous"] },
      ],
    },
    {
      slug: "coding-swings-and-fvg-in-python",
      title: "Coding swings and fair value gaps in Python",
      summary: "Two clean pandas functions to detect swings and FVGs, with attention to look-ahead.",
      minutes: 12,
      blocks: [
        { h: "Data format", p: [
          "We assume a pandas DataFrame with a time index and open, high, low, close columns, sorted from oldest to newest. The code is educational and must be adapted to your data."] },
        { h: "Swing highs and swing lows", p: ["Careful: a swing with n candles on the right is only known n candles later. If you use it as a signal at candle i, you are looking into the future. That is why the function also returns the confirmation index."],
          code: `import pandas as pd

def find_swings(df: pd.DataFrame, n: int = 3) -> pd.DataFrame:
    """Swing high/low with n candles per side.
    'confirmed_at' is the position at which the swing becomes known (i + n)."""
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
        { h: "Fair value gap", p: ["The FVG is confirmed at the close of the third candle: there is no need to look further, so there is no look-ahead."],
          code: `def find_fvg(df: pd.DataFrame, min_size: float = 0.0) -> pd.DataFrame:
    """Detects three-candle FVGs. min_size is in price units."""
    gaps = []
    for i in range(2, len(df)):
        c1_high, c1_low = df["high"].iloc[i - 2], df["low"].iloc[i - 2]
        c3_high, c3_low = df["high"].iloc[i], df["low"].iloc[i]
        if c3_low - c1_high > min_size:       # bullish FVG
            gaps.append({"pos": i, "type": "bullish", "low": c1_high, "high": c3_low})
        elif c1_low - c3_high > min_size:     # bearish FVG
            gaps.append({"pos": i, "type": "bearish", "low": c3_high, "high": c1_low})
    return pd.DataFrame(gaps)` },
        { h: "Minimum size", p: ["A gap of a tenth of a pip is noise. Use a threshold tied to volatility, for example a fraction of the 14-period ATR computed up to the previous candle."],
          code: `def atr(df: pd.DataFrame, period: int = 14) -> pd.Series:
    prev_close = df["close"].shift(1)
    tr = pd.concat([
        df["high"] - df["low"],
        (df["high"] - prev_close).abs(),
        (df["low"] - prev_close).abs(),
    ], axis=1).max(axis=1)
    return tr.rolling(period).mean()` },
        { h: "How to continue", ul: [
          "Build a function that, at each candle, uses only the swings with confirmed_at less than or equal to the current candle",
          "Generate the signal (for example a return into the FVG after the sweep) and store it in a Series of +1, -1 and 0",
          "Pass the signal to the backtest in the next lesson"] },
      ],
    },
    {
      slug: "backtesting-without-illusions",
      title: "Backtesting without illusions: costs, overfitting and walk-forward",
      summary: "A minimal Python backtest with costs, the statistics in R and the techniques for not fooling yourself.",
      minutes: 12,
      blocks: [
        { h: "A minimal backtest", p: [
          "The code below enters at the open of the candle after the signal, uses fixed stops and targets in pips and, if both are touched in the same candle, cautiously assumes the stop was hit first. The spread cost is subtracted in R."],
          code: `import numpy as np

def backtest(df, signals, stop_pips, rr=2.0, pip=0.0001, spread_pips=0.8):
    """signals: Series with +1 (long), -1 (short), 0 (no signal)."""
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
            if hit_stop:              # caution: the stop wins when in doubt
                outcome = -1.0
                break
            if hit_tp:
                outcome = rr
                break
            j += 1
        if outcome is None:
            break
        results.append(outcome - spread_pips / stop_pips)   # cost in R
        i = j + 1
    return np.array(results)` },
        { h: "Statistics", code: `def stats(r):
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
        { h: "The enemies of the backtest", ul: [
          "Look-ahead: using in a candle information you only know afterwards (like unconfirmed swings)",
          "Overfitting: trying 200 parameter combinations and keeping the best. The best is almost always luck",
          "Costs: spread, commissions, slippage and swap. Test with costs higher than expected",
          "Data quality: gaps, shifted hours, differences between brokers",
          "Sample: few trades prove nothing"] },
        { h: "Control techniques", ul: [
          "In-sample and out-of-sample: develop on one part of the data, verify on the other, never looked at",
          "Walk-forward: optimise on one window, test on the next, and slide the windows through time",
          "Parameter sensitivity: if changing n from 3 to 4 makes the result collapse, the model is fragile",
          "Testing on different instruments and periods, without changing the rules",
          "Monte Carlo on trade order to estimate possible drawdowns"] },
        { h: "Golden rule", p: ["If the result looks too good to be true, there is probably an error in the test. Look for the bug before believing the result."] },
      ],
    },
    {
      slug: "execution-and-algo-risk",
      title: "Execution, monitoring and risk of an algorithm",
      summary: "From test to live account: paper trading, infrastructure, safety limits and what to check every day.",
      minutes: 9,
      blocks: [
        { h: "Recommended phases", ul: [
          "A solid backtest with realistic costs",
          "Paper trading (demo or real-time data without money) for at least a few weeks",
          "Live with minimum size, to verify execution, slippage and real behaviour",
          "Gradual size increase only if results stay consistent with the test"] },
        { h: "How to execute", ul: [
          "An Expert Advisor in MQL5 on MetaTrader 5, running directly in the platform",
          "A Python script connected to MetaTrader 5 through the official library, or to broker APIs where available",
          "A virtual private server (VPS) to keep the program running without interruption"] },
        { h: "What can go wrong", ul: [
          "Differences between backtest and real execution: variable spreads, slippage, rejected orders",
          "Bugs that open repeated or oversized positions",
          "Connection loss with open positions",
          "Broker rule changes (leverage, hours, symbols)"] },
        { h: "Essential safety systems", ul: [
          "A stop loss on every position, sent to the broker together with the order",
          "A daily and weekly loss limit that shuts the algorithm down",
          "A maximum number of open positions and a maximum size",
          "A manual switch (kill switch) that is easy to use",
          "A log of every decision and order, to understand what happened"] },
        { h: "Monitoring", p: [
          "Regularly compare the live statistics with the backtest ones: win rate, average R, drawdown. If they drift significantly for a long period, stop the algorithm and investigate: the market may have changed or the test was optimistic."] },
        { h: "Course conclusion", p: [
          "You have seen a whole path: structure, liquidity, zones, timing, trading model, statistical validation and automation. The real skill is not knowing the terms, but being able to measure whether an idea has an edge and manage risk when it doesn't. Go slowly, with capital you can afford to lose, and always keep a journal of your results."] },
      ],
    },
  ],
};
