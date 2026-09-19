import { lesson, type CourseModule } from "../../types";

export const m4: CourseModule = {
  title: "Module 4 — From plan to practice",
  summary: "Building a strategy with written rules, verifying it with an honest backtest and putting everything together into a trading plan and a gradual path from demo to a live account.",
  lessons: [
    lesson(
      "costruire-una-strategia",
      "Building a strategy: from an idea to written, verifiable rules",
      "What a statistical edge is, the main trading styles, how to write unambiguous rules and a complete step-by-step example.",
      `So far you've learned the tools: market, costs, orders, charts, indicators, fundamentals, risk, mind. Now we put them together. A **strategy** isn't a magic indicator and it isn't "I buy when it feels right": it's a set of **written rules** that say when to enter, where to place the stop, when to exit and how much to risk, so precisely that another person, applying them, would reach the same decision.

## What we're looking for: a statistical edge

An **edge** is a condition that, repeated many times, produces positive expectancy: over the long run you earn more than you lose, costs included. It doesn't mean winning every time: it means having the maths on your side (expectancy lesson). An edge comes from:

- **A plausible reason:** why should it work? (for example: in strong trends, pullbacks toward the average tend to be resumed; or: many stops are placed above obvious highs.)
- **A precise rule** that captures it.
- **Risk management** that lets you survive the losing streaks.
- **Verification** on historical data and in demo (next lesson).

Be wary of "mysterious" edges with no explanation: they are often random fits to the past.

## The main strategy styles

| Style | Idea | Typical timeframes | Pros | Cons |
|---|---|---|---|---|
| Trend following | Follow the trend as long as it lasts | H4, D1 | Few trades, big wins | Many small losses in ranges |
| Pullback / continuation | Enter on pullbacks in the trend's direction | H1, H4 | Short stops, good R:R | Needs patience and context |
| Breakout | Enter on the break of a range | H1, H4 | Catches expansions | Frequent false breakouts |
| Mean reversion (range) | Buy at range lows and sell at highs | M15, H1 | High frequency | Loses in strong trends |
| News trading | React to economic data | M1-M15 | Fast moves | Slippage and spread, high risk |

For a beginner the most sensible style is almost always the **pullback in a trend**: it uses structure, allows short stops and has a naturally favourable risk/reward.

## The four components of every strategy

Every complete strategy answers four questions:

1. **Context (filter):** when do I *look* for setups? (uptrend on D1, time window, no imminent news).
2. **Setup (area):** where do I expect a reaction? (support, moving average, retracement).
3. **Trigger (entry):** what makes me press the button? (a confirmation candle, a breakout).
4. **Management (exit and risk):** where do I place stop and target, how much do I risk, when do I close or move to breakeven.

## How to write unambiguous rules

A vague rule ("I enter when price looks strong") isn't testable. A precise rule ("I enter when an H1 candle closes above the previous high, with a body larger than 1.2 times the ATR") is. Always try to make conditions **yes/no**.

Bad: "I buy at an important support with a good pattern."
Good: "I buy if: (1) D1 is in an uptrend (HH and HL, price above EMA 50); (2) price touches the previously identified support zone; (3) on H1 a bullish candle forms that closes above the previous one; (4) there is no high-impact news in the next 2 hours."

## A complete example: pullback to the EMA in a trend

Here's a complete, teaching example. It's not a strategy proven profitable: it's a model to learn how to write and test rules.

:::example "Pullback to the 50 EMA" strategy
**Instrument and hours:** EUR/USD, GBP/USD; window 8:00-16:00 London time.
**Context:** on H4 price above EMA 50 and EMA 50 rising (for buys; the opposite for sells). No trades 30 minutes before and after high-impact news.
**Setup:** on H1, price pulls back until it touches or comes within 5 pips of the EMA 50.
**Trigger:** an H1 candle that closes in the trend's direction and above the previous candle's high (for buys) with RSI(14) above 45.
**Stop:** below the pullback low (last swing) minus a 3-pip margin, never beyond 1.5 times the H1 ATR(14); otherwise no trade.
**Target:** 2R; I close half at 1R and move the stop to breakeven.
**Risk:** 0.75% per trade, maximum 2 uncorrelated open trades, maximum 2 trades per day; if I lose 2% in a day, stop.
:::

See how every item is verifiable. You can try to find it yourself on a real chart:

@@chart FX:EURUSD | 60 | STD;EMA,STD;RSI,STD;Average_True_Range | EUR/USD H1 with EMA, RSI and ATR. Look for a pullback to the EMA in a trend and see whether the conditions above would have been met.

## Parameters: few and simple

Each parameter (average period, RSI threshold, ATR multiplier) is a degree of freedom with which you could fit the strategy to the past. The more you have, the more likely your system is an illusion. **Use standard values** (EMA 50, RSI 14, ATR 14) and don't optimise them to make the results fit.

## How to build it in practice (a 6-step method)

1. **Observe** the market for weeks and note what repeats (trends, pullbacks, hours).
2. **Form a hypothesis** in one sentence: "In strong trends on H4, pullbacks to the 50 EMA on H1 tend to resume direction".
3. **Write the rules** in the four components.
4. **Test by hand** on historical data (next lesson), recording every case.
5. **Analyse** expectancy, drawdown, number of trades.
6. **Try on demo** for at least a few dozen trades, then live with minimal risk.

## Typical construction mistakes

- **Too many rules:** the more conditions you add, the fewer signals you get and the more you fit the system to the past.
- **Copying an influencer's strategy** without understanding its logic or verifying it.
- **Changing it after every loss.**
- **Ignoring costs** (spread, commissions).
- **Neglecting risk management** and focusing only on entry.
- **Looking for the strategy "with no losses".**

## In short

- A strategy is a set of written, verifiable rules; the goal is positive expectancy.
- To start, the pullback in a trend is the most suitable style: short stops and good R:R.
- Every strategy has context, setup, trigger and management.
- Rules must be yes/no with few standard parameters.
- Proceed hypothesis → rules → test → demo → live.

## Practical exercise

1. Write your own strategy in the four components, on one page, with yes/no conditions.
2. Ask someone else to read it: would they reach the same decision on a chart? If not, it's ambiguous.
3. Find 10 historical examples on the chart where the conditions would have been met and note the result in R.

?? What is an edge? || A secret indicator | A condition that produces positive expectancy over the long run | Higher leverage || 2 || It's a statistical advantage: repeated many times, it earns more than it loses.
?? Which style is recommended for a beginner? || Scalping on M1 | Pullback in a trend | News trading || 2 || It uses structure and allows short stops with a good risk/reward.
?? Why use few parameters? || Because each extra parameter raises the risk of fitting the system to the past | Because the broker forbids it | Because it looks nicer || 1 || Over-optimisation leads to systems that fail on the future.
?? A good entry rule is: || Vague and flexible | Verifiable with a yes or a no | Based on instinct || 2 || Unambiguous rules are testable and repeatable.`
    ),

    lesson(
      "backtest-e-validazione",
      "Backtesting and validation: verifying a strategy without telling yourself stories",
      "How to test a strategy by hand on historical data, the biases that deceive, how much data you need, what in-sample/out-of-sample mean and how to move to demo.",
      `You've written a strategy: good. Now comes the uncomfortable question: **does it really work?** The only honest way to know is to measure it over many cases, with fixed rules and costs included. Doing it before risking real money is what separates the trader who builds from the one who hopes. This lesson teaches you manual backtesting (the most useful to start), the biases that distort it and how to interpret the results.

## What a backtest is

A **backtest** is the simulation of a strategy on past data: you apply the rules to every historical situation and record what would have happened. There are two ways:

- **Manual:** you scroll the chart candle by candle hiding the future (with TradingView's *replay* function or by covering the screen) and record every trade the rules would have generated. Slow, but it teaches you a great deal.
- **Automatic:** you write a program that applies the rules to the data (which you'll see in the advanced course). Fast and on lots of data, but it requires programming skills.

## Procedure for a correct manual backtest

1. **Write the rules** in full (context, setup, trigger, stop, target, risk) *before* looking at the data.
2. **Choose the sample:** one pair, a period (for example 12 months), several market regimes (trend, range, high/low volatility).
3. **Hide the future:** use replay or scroll manually. Don't look at what happens afterwards.
4. **Record every trade** the rules generate: date, entry, stop, target, outcome in R, notes. **Even the uncomfortable ones.**
5. **Don't change the rules** while testing. If you want to modify them, start over on new data.
6. **Include costs:** subtract the spread and commission from every trade (for example 1 pip for EUR/USD, more for the others).
7. **Reach a sufficient sample:** at least 100 trades; with fewer, results are unstable.

## The biases that distort a backtest

- **Look-ahead (peeking at the future):** "recognising" the setup only because you already know the outcome. Replay exists to avoid this.
- **Selection bias:** counting only the good-looking setups or skipping "doubtful" ones. If the rules say enter, you enter.
- **Survivorship / cherry-picking:** choosing the period or pair where the system does well.
- **Overfitting:** tweaking parameters until the past fits. The system learns noise, not signal.
- **Ignored costs:** spread, commissions and slippage reduce each trade; on low timeframes they can wipe out the edge.
- **Small sample:** 20 trades prove nothing.
- **Optimism about execution:** in reality you'll enter a bit later and with slippage.

:::warning "Too good to be true"
If your backtest shows 90% wins and no drawdown, you almost certainly have an error (usually look-ahead). A real system has losing streaks and imperfect results. Look for the mistake before believing it.
:::

## How to split the data: in-sample and out-of-sample

A simple method not to fool yourself:

- **In-sample (development):** a part of the data (say the first 12 months) on which you develop and define the rules.
- **Out-of-sample (verification):** data **never looked at** (the following 6 months) to which you apply the rules *without modifying them*.

If the results on the second sample collapse, the system was fitted to noise. If they hold (even slightly worse, which is normal), it's a good sign.

:::example A realistic comparison
In-sample (12 months, 120 trades): win rate 42%, average win +2.1R, losses −1R → expectancy = 0.42 × 2.1 − 0.58 × 1 = +0.30R.
Out-of-sample (6 months, 55 trades): win rate 38%, same R → 0.38 × 2.1 − 0.62 = +0.18R.
The result worsens but stays positive: a good sign. If it had collapsed to −0.2R, you'd have discovered the illusion without risking a cent.
:::

## Interpreting the results

With the recorded sample calculate (previous lessons):

- **Number of trades** and period covered.
- **Win percentage** and **average R** of wins and losses.
- **Expectancy** in R (costs included).
- **Profit factor**.
- **Maximum drawdown** and **maximum losing streak**.

Questions to ask yourself: is expectancy positive *after* costs? Is the drawdown bearable for you (emotionally and in money)? Are results similar across different periods? Is the number of trades sufficient?

## The next step: demo

If the backtest is promising, move to **demo** for at least 50 trades, recording everything in the journal. Why? Because on demo you verify things a backtest doesn't show: real execution, slippage, your emotional behaviour, following the rules in real time. If demo results are consistent with the test, you can move to live with minimal risk.

## Monte Carlo (the idea)

With your trades in R you can run an experiment: shuffle their order a thousand times and see how many different drawdowns can arise from the same results. It shows you the **realistic range** of what you might experience, not just the lucky or unlucky historical sequence. You don't have to do it by hand: free spreadsheets and tools automate it.

## In short

- A backtest simulates the rules on the past: it tells you whether there's an edge before risking money.
- Manual method: rules written first, replay without looking at the future, all trades recorded, costs included, at least 100 cases.
- Biases (look-ahead, selection, overfitting, ignored costs, small sample) distort the result.
- Split the data into in-sample and out-of-sample to check the system isn't fitted to noise.
- Before live: demo for at least 50 trades.

## Practical exercise

1. Take the strategy written in the previous lesson and test it for 12 months of EUR/USD with TradingView's replay, recording every trade in R.
2. Recalculate expectancy subtracting 1 pip of cost per trade.
3. Test the same rules on another 6 months never looked at: what changes?

?? What is look-ahead bias? || Using information you didn't have at the time (the future) | Looking at the H4 chart | Using too many indicators || 1 || Recognising the setup in hindsight distorts the test because in real time you wouldn't know the outcome.
?? What is out-of-sample for? || Verifying the rules on data never looked at | Calculating the spread | Reducing lots || 1 || If results hold on new data, the system isn't merely fitted to the past.
?? How many trades are needed at least for a useful backtest? || 5 | 20 | At least 100 || 3 || With little data results are too unstable to draw conclusions.
?? A backtest with 90% wins and no drawdown suggests: || A perfect system | Almost certainly an error or bias | You can raise leverage || 2 || Real systems have losses: results that are too good point to an error to find.`
    ),

    lesson(
      "primo-trade-in-demo-e-piano",
      "Your first demo trade and the complete trading plan",
      "Putting it all together: a one-page trading plan, a checklist, a gradual path from demo to live, realistic expectations and next steps.",
      `Here we are at the last lesson. You've seen how the market works, how to read charts and indicators, how to manage risk and mind, how to build and verify a strategy. Now put everything together in **one document** and a **gradual path**: your trading plan and the road from demo to a live account. This is what, in practice, separates a beginner who plays from a trader who is building a business.

## Why demo, and how to use it well

A demo is an account with virtual money and real prices. It lets you make mistakes without paying for them, but it has a limit: **it doesn't test your emotions**, because you have nothing to lose. That's why it must be used with method, otherwise it becomes a video game:

- **Same rules as live:** same size (calculated from % risk, as if the account were real), same hours, same journal.
- **Realistic capital:** set the demo with an amount similar to what you'll really use (for example 2,000-5,000, not 100,000).
- **Written rules and checklist** followed on every trade.
- **At least 50-100 trades** before judging.

:::key The demo test
If on demo you can't follow the rules, you won't manage it with real money either (where it's harder). Demo is mainly to test **your discipline**, not just the strategy.
:::

## The one-page trading plan

The plan is the document that decides **everything** about your trades, before stress arrives. Here's a complete outline to adapt:

### 1. Goals and personal limits
- Why I trade and what I expect in a year (a realistic, learning-oriented goal, not a profit target).
- Starting capital and how much I can afford to lose.
- Time I dedicate (for example 2 hours a day).

### 2. Market and hours
- Instruments traded (e.g. EUR/USD and GBP/USD) and why.
- Time window (e.g. 8:00-11:00 London time).
- Days and situations when I don't trade (high-impact news, Friday afternoon, holidays).

### 3. Strategy (the four components)
- Context, setup, trigger, management: written in a verifiable way.

### 4. Risk management
- Risk per trade (e.g. 0.75%).
- Maximum total open risk (e.g. 1.5%).
- Daily (2%), weekly (5%) and monthly (8%) loss limits.
- Maximum number of trades per day.

### 5. Behaviour rules
- What I do after 2-3 losses in a row (break).
- What I do if I break a rule (note it, break until the next day).
- I don't move the stop further away; I don't increase size after a loss.

### 6. Routine
- Morning preparation (calendar, levels, bias).
- Evening close and journal entry.
- Weekly review.

## The pre-trade checklist

A control list you must tick *before every trade*. Example (adapt it):

1. Am I in my time window and are there no imminent high-impact news?
2. Is the context (higher timeframe) consistent with the trade's direction?
3. Does the setup meet **all** the written conditions?
4. Is the stop where the idea is invalidated (not where it suits me)?
5. Is the risk/reward at least the plan's minimum (e.g. 1:1.5)?
6. Did I calculate size from the stop with the set risk?
7. Is total open risk (correlations included) within the limit?
8. Am I in a good mental state (not angry, tired, euphoric)?
9. Did I take the screenshot and fill in the journal?

If an answer is "no", **you don't enter**.

## The gradual path

There's no hurry: whoever reaches a live account first isn't better. A sensible path:

| Phase | What you do | When you move on |
|---|---|---|
| 1. Study | Complete the course, do the exercises | You know the concepts and have written the plan |
| 2. Backtest | Test the strategy on at least 100 cases | Positive expectancy after costs |
| 3. Demo | At least 50-100 trades following the plan | Rules followed ≥ 90%, results consistent with the test |
| 4. Live, minimum size | Very low risk (0.25-0.5%) for 1-3 months | Stable behaviour and results |
| 5. Gradual growth | Raise risk only if metrics stay good | Always, with clear limits |

:::warning How much capital to use
Use only money you can afford to lose without consequences for your life. Don't borrow, don't use emergency savings, don't "try to double your salary". Your initial goal isn't to profit: it's **to learn not to lose**.
:::

## Practical and legal aspects (briefly)

- **Tax:** trading gains are generally taxable, with rules that depend on the country and instrument type. Check with an accountant or tax adviser.
- **Security:** strong passwords, two-factor authentication, never share credentials, be wary of "managers" promising returns.
- **Paid signal providers and courses:** check that they declare real, third-party-verified results with drawdowns. Be wary of guarantees and pressure.

## What to really expect

The typical road isn't a straight line. It usually goes through: initial enthusiasm, first losses, a crisis moment, reorganisation (and here the journal and rules make the difference), slow improvement. Many quit in the crisis phase. Those who continue with method, scaling down risk and learning from data, have far better odds of becoming consistent. No course guarantees anything, not even this one: it gives you the tools. **The work remains yours.**

## How to keep growing

- Repeat the backtests with new pairs and periods.
- Join our [community](page:community): share your plan and get feedback.
- Use the [free tools](page:strumenti) to calculate size and risk.
- Follow the [market analysis](page:analisi) to train reading context.
- When you master these basics, move to the [advanced course on market structure, ICT, SMC and algorithmic trading](course:ict).

## In short

- Use demo with the same rules as live: it serves to test discipline.
- The one-page trading plan decides goals, market, strategy, risk, behaviour and routine.
- The pre-trade checklist prevents impulsive entries: a "no" means don't enter.
- The path is gradual: study, backtest, demo, live at minimum size, growth.
- Use only capital you can afford to lose and check tax and security.

## Final exercise

1. Write your trading plan on one page with the six sections.
2. Prepare your checklist of 8-10 questions.
3. Open your first demo trade following it and record everything in the journal, then reflect: what did you learn?

?? Why should demo be used with the same rules as a live account? || For fun | To test your discipline and make results meaningful | Because brokers demand it || 2 || Only with realistic size, hours and rules do demo results and behaviour mean anything.
?? What happens if an answer on the checklist is "no"? || You enter anyway with reduced size | You don't enter | You move the stop || 2 || The checklist exists precisely to prevent entries that violate the plan.
?? How much capital should you use in the live account? || All your savings | Only money you can afford to lose | A loan || 2 || The risk of losing capital is always there: it must not put your life at risk.
?? When does it make sense to move from demo to live? || After the first win | After 50-100 trades following the plan, with results consistent with the test | Right away || 2 || You need a documented sample of discipline and results before risking real money.`
    ),
  ],
};
