import { lesson, type CourseModule } from "../../types";

export const m4: CourseModule = {
  title: "Module 4 — Validating what you learn",
  summary: "The module that separates people who learn from people who fool themselves: a well-run manual backtest, statistics with error margins, and an honest lesson on the evidence for and against ICT and SMC.",
  lessons: [
    lesson(
      "backtest-manuale",
      "Manual backtesting: how to test a setup without fooling yourself",
      "A complete procedure with replay and a spreadsheet, sample size, the biases that distort the test, how to split the data, costs, robustness and the random control.",
      `On social media every method seems to work, because only the successful examples are shown. The only way to know whether a setup really has an edge is to **measure it** over many cases, with rules fixed in advance and costs included. **Manual backtesting** is the most accessible way: it needs no programming, lets you see the market "as it is" and teaches you a great deal. But it's also the easiest to distort without noticing. This lesson gives you a rigorous procedure.

## Why manual backtesting (and its limits)

**Advantages:** you can test concepts that are hard to code (like an order block "by eye"), you learn to recognise real cases, no programming needed.
**Limits:** it's slow (100 trades can take 6-10 hours), it's subject to the tester's biases, and it rarely goes beyond a few hundred cases. That's why we'll later pair it with an automated test.

## The tools

- **TradingView Bar Replay:** lets you go back to a past date and advance candles one at a time. It's the correct way to "hide the future". (The free plan limits historical depth; for M15/M5 a few months are often enough.)
- **A spreadsheet** (Google Sheets/Excel) to record every trade.
- **A fixed time zone** (UTC) on the chart.

## The procedure, step by step

### 1. Write all the rules BEFORE looking at the data
Context, setup, trigger, stop, target, management, risk. If it isn't written, it isn't testable. Better still: save the document with the date.

### 2. Define the sample
- **Instrument and period:** for example EUR/USD, last 12 months.
- **Different regimes:** make sure it includes trend, range, high and low volatility.
- **Minimum number:** at least 100 trades (the more the better). With fewer than 30, results are almost unusable.

### 3. Hide the future
Use replay and advance **one candle at a time**. Never look to the right. If your setup requires knowing whether "the MSS will have displacement", wait for the candle to close.

### 4. Record every trade the rules generate
**Every one.** Even the ugly ones, even those you "don't like", even those that lose immediately. If the rules say enter, you enter (on the sheet).

### 5. Don't change the rules while testing
If you notice a rule needs improving, **note it** and finish the sample with the original rules. Then create a version 2 and test it on **new** data.

### 6. Include costs
For each trade subtract spread and commissions (for example 1.0-1.5 pips on EUR/USD in the killzones, more elsewhere). Remember slippage: enter at the candle **after** confirmation, not at the "perfect" price.

### 7. Calculate the statistics (next lesson)
Win rate, average R, expectancy, profit factor, drawdown, maximum losing streak, with the **margin of error**.

## The recording sheet

| Field | Example |
|---|---|
| ID | 037 |
| Date/time (UTC) | 2026-03-12 07:35 |
| Pair | EURUSD |
| Direction | Long |
| Bias (score) | +4 |
| Sweep (level, size) | AL, 9 pips |
| MSS (displacement in ATR) | 3.1 |
| Area (type, size) | FVG, 9 pips |
| Entry | 1.0971 |
| Stop | 1.0944 |
| Target | 1.1042 |
| Outcome in R (costs included) | +1.8 |
| Rule broken? | No |
| Notes | Slow retracement, partial close at 1R |

Add a column for every variable you'll want to analyse later (killzone, area type, entry depth). **Record discarded cases** with the reason ("no displacement", "insufficient R:R"): they'll show you whether the rules are too rigid.

## The biases that distort a manual backtest

1. **Look-ahead:** "recognising" the setup because you already know what happens next. Replay reduces the problem but doesn't eliminate it: if you've already seen that chart (for example on Twitter), you're contaminated. Choose periods you've never analysed.
2. **Selection (cherry-picking):** skipping "doubtful" cases or marking only the good-looking setups in hindsight.
3. **Rule drift:** subtly modifying criteria as you go, because "you've got it now".
4. **Overfitting:** tweaking parameters until the sample "fits". The system learns noise.
5. **Ignored or underestimated costs.**
6. **Small sample:** 20 trades "say" something only to those who want to hear it.
7. **Survivorship / pair choice:** testing 10 pairs and showing the best.
8. **Wrong hour:** daylight saving handled badly (see the timing lesson).
9. **Execution optimism:** in reality you'll enter a bit later, with slippage and variable spread.

:::warning The most contaminated test is the one you do "after reading the example"
If you've already seen on a YouTube channel an example of a setup on a certain date, your brain will look for it and find it. Choose random periods (for example, randomly draw 40 days from the last 12 months with a number generator) and **don't look in advance** at the chart of the drawn days.
:::

## Splitting the data: development and verification

A simple method not to fool yourself:

- **Development (in-sample):** for example the first 6 months. Here you can refine the rules (in moderation).
- **Verification (out-of-sample):** the following 6 months, **never looked at** during development. The rules are **frozen** and applied without modification.

If results collapse in the second period, the system was fitted to noise. If they hold (even slightly worse, which is normal), it's a good sign.

:::example A realistic comparison
Development (6 months, 62 trades): win rate 44%, average win +2.0R, losses −1 → expectancy = 0.44 × 2 − 0.56 = +0.32R.
Verification (6 months, 58 trades, frozen rules): win rate 38%, same R → 0.38 × 2 − 0.62 = +0.14R.
The result worsens but stays positive. With costs of 0.1R per trade: 0.22R and 0.04R. The second sample is close to zero: the edge, if it exists, is **small** and not yet demonstrated. This is precious information, obtained without risking a cent.
:::

## Robustness: small changes, big differences?

A robust system doesn't depend on exact values. Check:

- **Parameter sensitivity:** change the displacement threshold from 1.5 to 1.3 and 1.7 × ATR, the FVG minimum size from 0.3 to 0.2 and 0.4. If the result changes radically, it was a fragile fit.
- **Different pairs:** apply the same rules to GBP/USD, USD/JPY. It doesn't have to work *identically*, but it mustn't collapse suspiciously.
- **Different periods:** strong trend vs. range.
- **Execution delay:** enter 1 candle later: what changes?

## The random control: the question few ask

Your setup has an edge *compared to what*? Build a **control case** with the same management (same stops and targets in ATR, same R:R) but with "random" or simpler entries:

- **Control 1:** market entry at every killzone open, in the direction of the bias.
- **Control 2:** entry on the 50% retracement of every impulse, with no sweep or FVG.

If your model doesn't beat these controls (consistently higher expectancy), the additional components (sweep, FVG...) add no value. It's the same logic as a clinical trial with a control group.

## When the sample is "enough"

There's no magic number. A practical rule: calculate the **standard error** of the expectancy (next lesson). If the 95% confidence interval includes zero, **you can't say** the system has an edge. In practice, to detect an expectancy of +0.2R with typical trade dispersion (standard deviation ~1.5R) you need **about 200-300 trades**. For +0.1R, about 900-1,000. That's why a statistic on 30 "nice" trades is worth nothing.

## From backtest to demo

If the backtest is promising, the next phase is **demo** (50-100 trades) with the same rules and the same journal, to verify execution, slippage and discipline. Only after that, live at minimum risk.

## Typical mistakes

- **Running few tests and drawing conclusions.**
- **Testing until the result pleases you.**
- **Not recording broken rules.**
- **Forgetting costs and slippage.**
- **Having no control.**
- **Confusing "works in the test" with "works over time".**

## In short

- Manual backtesting with replay is accessible and instructive, but vulnerable to bias: rules written first, sample ≥ 100, all cases recorded, costs included.
- Split the data into development and verification and freeze the rules before verification.
- Check robustness (parameters, pairs, periods) and compare with a simple control.
- A small sample proves nothing: you need hundreds of trades for small expectancies.
- After the backtest, demo; only then live at minimum risk.

## Practical exercise

1. Write the rules of the sweep-MSS-FVG model and save them with the date.
2. Test 100 trades on never-seen periods, recording everything with 1 pip of costs.
3. Apply two simple controls and compare expectancy.

?? Why not change the rules during the test? || Because otherwise you don't know on which rules you have the results (and you fit the system to the sample) | Because it's forbidden | Because it's faster || 1 || Mid-course changes produce overfitting: rules must be frozen and retested on new data.
?? What is a random control? || A simple/random version with the same management, to see whether your setup has an edge | A type of order | An indicator || 1 || Without a comparison you don't know whether the setup adds value beyond stop, target and chance.
?? Why keep the discarded cases? || To understand whether the rules are too restrictive | To fill the sheet | It isn't needed || 1 || They show what you're missing and whether the conditions are well calibrated.
?? With 30 "nice" trades can you say the system works? || No, the sample is too small and selected | Yes, always | Only on M1 || 1 || The statistical error is huge and selection distorts the result.`
    ),

    lesson(
      "statistiche-del-trader",
      "The statistics that matter: R, expectancy, standard error, drawdown and Monte Carlo",
      "How to measure in R, calculate expectancy and profit factor, estimate uncertainty with the standard error, understand drawdown and losing streaks and use a Monte Carlo simulation.",
      `You have a sample of trades: now what? Statistics serves to answer three questions: **does the system earn on average?** (expectancy), **how sure are we of this estimate?** (uncertainty) and **how much can I suffer along the way?** (drawdown). Many traders look only at the win rate, the least informative measure. Here we look at the right statistics, with formulas and numbers.

## Measuring in R

**R** is the initial risk of a trade. If you risk 50, a 100 win is **+2R** and a 50 loss is **−1R**. Recording everything in R makes trades of different size and pairs comparable and separates the quality of the system from the size of the position. Everything else is calculated from the list of results in R.

## Expectancy

**Expectancy** is the average gain per trade, in R:

**E = (W × R_win) − (L × R_loss)**

where W = win percentage, L = loss percentage, R_win = average R of wins, R_loss = average R (in absolute value) of losses. It equals simply the **arithmetic mean** of the results in R.

:::example A sample of 100 trades
42 wins with average R +2.1 and 58 losses with average R −1.0 (costs included).
E = 0.42 × 2.1 − 0.58 × 1.0 = 0.882 − 0.58 = **+0.30R** per trade.
With a fixed risk of 50 per trade, the sample is worth about 100 × 0.30 × 50 = **+1,500** (before taxes and with the limits we'll see).
:::

## Profit factor and other measures

- **Profit factor (PF):** sum of gains ÷ sum of losses (in absolute value). Above 1 the system earns. Values of 1.3-2 are good; very high values on little data are suspicious. In the example: gains = 42 × 2.1 = 88.2R; losses = 58R; PF = 1.52.
- **Payoff ratio:** average R of wins ÷ average R of losses (here 2.1).
- **Win rate:** useful but not on its own.
- **Average R per trade** = expectancy.
- **Sharpe and Sortino:** ratios between return and volatility of results. Useful for comparing systems, but need care (unreliable on small samples).

## Uncertainty: the standard error

The sample gives you an **estimate** of expectancy, not its true value. The statistical error depends on the **dispersion** of results and the number of trades:

**Standard error (SE) = σ ÷ √n**

where σ is the standard deviation of results in R and n the number of trades. The **95% confidence interval** is approximately **E ± 1.96 × SE**.

:::example How sure are we?
Continuing the example: E = +0.30R, n = 100. With wins at +2.1R and losses at −1R, the standard deviation is about σ ≈ 1.6R. SE = 1.6 ÷ 10 = 0.16. 95% interval: 0.30 ± 1.96 × 0.16 = **from −0.01R to +0.61R**.
The interval includes zero: **with 100 trades you can't rule out that the system has no edge at all.** With n = 400 (same results), SE = 0.08 and the interval becomes 0.30 ± 0.16 = from +0.14R to +0.46R: now yes. The same average is "credible" or not depending on sample size.
:::

For an observed win percentage *p*, the standard error is √(p(1−p) ÷ n): with p = 0.50 and n = 100, SE = 5 points; the 95% interval is 40%-60%. A 60% win rate on 30 trades has SE ≈ 9 points: it could very well be a real 45%.

### Beware: multiple comparisons

If you try 20 variants of your system and keep the best, the "best" will almost certainly have an expectancy inflated by pure luck (the *data snooping* problem). Remedies: declare **beforehand** what you'll test, adjust down the results of the "chosen" variants and **always verify on new data** (out-of-sample).

## Drawdown and losing streaks

- **Maximum drawdown (MDD):** the maximum loss from the capital peak (in R or %). It measures the pain you'll have to endure.
- **Drawdown duration:** how long (or how many trades) to get back to the high.
- **Maximum losing streak:** the longest consecutive losses.

With a loss percentage *q*, the probability of *k* consecutive losses is about *q^k* per "attempt". With q = 0.58: 5 in a row = 6.6%, 8 in a row = 1.3%, 10 in a row = 0.4%. Over 300 trades, a streak of 8-10 losses is far from rare.

| Losing streak | Cost at 0.5% risk | At 1% | At 2% |
|---|---|---|---|
| 5 | −2.5% | −4.9% | −9.6% |
| 10 | −4.9% | −9.6% | −18.3% |
| 15 | −7.2% | −14.0% | −26.1% |

**Practical rule:** choose risk per trade so that the *expected* drawdown (not the best, the typical) stays within what you're willing to bear — both in money and emotionally.

## Monte Carlo simulation: your history is one of many possible

The order of your trades is random: with the same results (the same list of R) the order might have been different, with very different drawdowns. The **Monte Carlo** (or *bootstrap*) simulation works like this:

1. Take the list of your *n* results in R.
2. **Shuffle** the order (or draw *n* values with replacement) and rebuild the equity curve.
3. Repeat 1,000-10,000 times.
4. Look at the **distribution** of results: maximum drawdown, final capital, losing streaks.

It tells you **the realistic range** of what you might experience: for example "the maximum drawdown is below 12% in 90% of simulations and above 20% in 5%". Your historical sequence is just one case.

In module 5 you'll see the Python code to do it. With a spreadsheet it can be done with the random function and a table of 1,000 columns, but Python is more convenient.

## Risk of ruin

The **risk of ruin** is the probability of losing an unacceptable share of capital. It depends on expectancy, dispersion and risk per trade. For fixed-risk systems, one qualitative rule always holds: **the risk of ruin grows explosively with risk per trade**. Halving risk drastically reduces the probability of nasty surprises, at the cost of slower growth.

## Equity curves: what to look at

Plot the equity chart (cumulative R) and observe:

- **Constant slope** or in jumps? A system that earns everything in a few "lucky" trades is fragile.
- **Recovery from drawdowns:** quick or very slow?
- **Trend over time:** improving, worsening or stable? A decline in the last period may signal that the regime has changed.
- **Concentration of gains:** what happens when you remove the 3 best trades? If expectancy becomes negative, the system depends on a few events.

## Typical mistakes

- **Looking only at the win rate.**
- **Ignoring the standard error:** thinking +0.3R on 40 trades is "proven".
- **Choosing the best variant among many** without verification.
- **Underestimating losing streaks.**
- **Not simulating risk** with Monte Carlo before raising size.

## In short

- Measure everything in R; expectancy is the mean of results.
- The standard error (σ ÷ √n) tells you how much to trust the estimate: with little data the interval can include zero.
- Profit factor, payoff, maximum drawdown and losing streak complete the picture.
- Monte Carlo shows the realistic range of drawdown and results.
- Risk per trade decides drawdown and probability of ruin.

## Practical exercise

1. Calculate on 100 trades: win rate, R of wins/losses, expectancy, PF, maximum drawdown and losing streak.
2. Calculate the standard error and the 95% confidence interval of expectancy. Does it include zero?
3. Shuffle the order of your R 20 times on a sheet and note the maximum drawdown of each sequence.

?? What does the standard error of an expectancy measure? || The uncertainty of the estimate: it falls with more trades and less dispersion | The broker's speed | The pip value || 1 || SE = σ/√n: more data and less dispersion give a more reliable estimate.
?? A 95% confidence interval from −0.01R to +0.61R indicates that: || You can't rule out that the system has no edge | The system is certainly winning | The system is certainly losing || 1 || Including zero, the data are compatible with no edge.
?? What is the Monte Carlo simulation for? || To estimate the realistic range of drawdown and results by shuffling trades | To predict the next trade | To calculate the spread || 1 || Your historical sequence is only one of the possible ones: Monte Carlo shows the distribution.
?? Why is risk per trade decisive? || Because it determines drawdown and probability of ruin | Because it always raises profits | It isn't decisive || 1 || High risk amplifies losing streaks and can lead to unacceptable losses.`
    ),

    lesson(
      "evidenze-e-limiti-di-ict-smc",
      "What we really know about ICT and SMC: evidence, limits and how to evaluate claims",
      "A critical lesson: what research says about technical analysis, why these methods can seem effective, how to evaluate claims from a course or channel and how to use the concepts with a scientific attitude.",
      `This is the most important lesson of the course, and the one you usually **don't find** in paid ICT/SMC courses. It has taught you to define the concepts precisely and to test them. Now we give you the honest picture: what is known, what isn't, why methods can seem effective even when they aren't, and how to evaluate any claim (including this course's) with a critical eye.

:::key Transparency
This course is an independent educational introduction. "ICT" refers to the materials of Michael Huddleston (Inner Circle Trader); the course is not affiliated with the author nor is it his product. The concepts are described in our own words and organisation. Nothing here is financial advice.
:::

## What research says about technical analysis

As far as we know at the time of writing:

- **We know of no independent, peer-reviewed, high-quality studies** demonstrating a statistical edge for the *specific setups* of the ICT/SMC approach (order blocks, FVGs, killzones...) after costs and on samples outside the development period. This **doesn't mean** they don't work: it means solid public evidence is missing.
- For **technical analysis in general**, academic research gives mixed results. A large literature review (Park and Irwin, 2007) found that many modern studies report some profitability, but that they often suffer from problems such as *data snooping*, unrealistic transaction costs and poor stability of results over time. In the foreign exchange market, various studies have documented profits from technical rules in past periods that then shrank or disappeared.
- On the behaviour of **retail traders**, regulatory data say that a **large majority lose** (European and UK brokers must disclose percentages typically between 70% and 85%).

This evidence isn't a condemnation: it's an invitation to **caution** and **personal verification**.

## Why these methods can seem effective (even if they aren't)

The psychological and statistical mechanisms at play are well known:

1. **Flexibility:** the concepts have many definitions. In hindsight, almost every chart contains an order block or FVG that "worked", if you look for it. It's **chart pareidolia**.
2. **Survivorship and selection bias:** those who succeed show the results; those who lose stay quiet (or quit). Public examples are selected.
3. **Confirmation bias:** we remember the cases that confirm the idea.
4. **Old ideas, new names:** many concepts (support and resistance, supply and demand, stop hunting, Fibonacci retracements) are versions of classic ideas. They often work as a *description of the past*, much less as a forecast.
5. **Partly self-fulfilling prophecies:** if many traders watch the same levels, price can react to them *because* they watch them. This can give a temporary edge that disappears when levels become too popular.
6. **Variance:** on small samples, luck is indistinguishable from skill. A trader can have a streak of 20 winning trades with a system that has no edge.
7. **Hindsight bias:** after seeing the move, the explanation always seems obvious.

## What remains useful

Even without direct proof of an "edge", these concepts offer concrete things:

- **A precise vocabulary** to describe structure, context and areas.
- **Operational discipline:** bias, hours, entry and stop rules defined *beforehand*.
- **A way of thinking about risk:** stops at points where the idea is invalidated, targets on defined areas, explicit R:R.
- **Formalisable, testable ideas** (which is what we're doing in this course).
- **Structure for the journal and learning:** if nothing else, it forces you to observe and record.

## How to evaluate the claims of a course, a channel or a "mentor"

Use this checklist with any source:

| Question | Positive sign | Warning sign |
|---|---|---|
| Are the rules **written and verifiable**? | Yes, with numbers and yes/no conditions | Vague ("when price looks strong") |
| Are there **complete statistics**? | Number of trades, expectancy, drawdown, period | Only winning examples or screenshots |
| Are results **out-of-sample** and with **costs**? | Declared | Not mentioned |
| Are **losses** shown? | Yes, with the same prominence as gains | None, or "the market's fault" |
| Is the method **falsifiable**? | Says when it does *not* work | Explains every case, even when it fails |
| Does the seller have **conflicts of interest**? | Declared | Sells courses, signals, brokers without declaring it |
| Are the **promises** realistic? | Prudent, with risk | "Guaranteed" returns, "very high win %" |
| Are there **independent verifications** of results? | Third-party verified accounts | Just screenshots |

### The phrases that should raise an eyebrow

- "90% win rate."
- "The market is manipulated by the big players coming to take your stops" (without showing how it's verified).
- "I prove it with these 10 examples."
- "If it doesn't work it's because you don't apply it well."
- "Only for a few" / "limited spots" / "discount today".

## A scientific attitude: the rules of the game

1. **Formulate falsifiable hypotheses.** Not "the order block works", but "OBs with displacement and FVG generate an expectancy > 0.1R after costs over 200 out-of-sample cases".
2. **Declare beforehand what you'll test.** It reduces data snooping.
3. **Try to disprove yourself.** Use controls and different periods. If you've found "an edge", ask which more boring explanation (chance, costs, bias) might have generated it.
4. **Prefer simplicity.** Fewer parameters, less risk of fitting noise.
5. **Update beliefs when data change.** A system that worked can stop.
6. **Keep confidence proportional to the evidence.** "I have a 300-trade sample with expectancy +0.15R and an interval of 0.03-0.27" is an honest sentence. "This method beats the market" is not.

## And if my tests say it doesn't work?

It's a **useful** result, not a failure. You've saved money and time. You can:

- Simplify (sometimes structure and risk management alone have more value than "advanced" concepts).
- Change hypothesis and retry, with new data.
- Focus on what's under your control: costs, discipline, sizing.
- Decide that short-term discretionary trading isn't for you. It's a rational choice.

## How to use all this, in practice

- **Treat every concept** as a hypothesis, not a truth.
- **Test every rule** on your data, with realistic costs and out-of-period samples.
- **Be wary** of anyone promising high win rates or guaranteed returns.
- **Start** with a demo or a tiny size: the cost of learning must stay sustainable.
- **Always keep the journal**: it's the only proof you'll have of your method.

@@chart FX:EURUSD | 60 | | EUR/USD on 1 hour. Pick one of your "favourite setups", write it as a rule and try to find 20 cases where it did *not* work: real learning starts there.

## In short

- No independent high-quality studies on ICT/SMC setups are known; on technical analysis in general results are mixed and often shrink with costs and over time.
- The methods seem effective through flexibility, selection, confirmation, variance and hindsight, not necessarily through a real edge.
- They remain useful as vocabulary, discipline and structure for testing ideas.
- Evaluate every source with the checklist: written rules, complete statistics, costs, losses, falsifiability, conflicts of interest.
- Be scientific: falsifiable hypotheses, out-of-sample tests, simplicity, confidence proportional to data.

## Practical exercise

1. Take a "trading" video or post you follow and apply the checklist: how many questions does it pass?
2. Write one of your own hypotheses in falsifiable form and the data with which you'd refute it.
3. List three "boring" explanations (chance, costs, bias) that could produce a positive result in your test.

?? What does the evidence say, in short, on ICT/SMC setups? || No independent high-quality studies are known that demonstrate their edge after costs | It has been proven they always work | It has been proven they never work || 1 || The absence of solid proof isn't proof of ineffectiveness, but it calls for caution and verification.
?? Which of these is a warning sign in a course? || It shows only winning examples and promises high win percentages | It shows complete statistics with losses | It declares conflicts of interest || 1 || Selection and unrealistic promises are the classic negative signs.
?? What does it mean for a hypothesis to be falsifiable? || That you can establish in advance which data would refute it | That it is false | That it is always true || 1 || A method that explains everything, even failures, isn't verifiable.
?? What do you do if your tests say the setup has no edge? || Treat it as a useful result: simplify, change hypothesis or change approach | Raise leverage | Ignore the test || 1 || Discovering it before risking money is an advantage.`
    ),
  ],
};
