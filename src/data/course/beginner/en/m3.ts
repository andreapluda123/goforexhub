import { lesson, type CourseModule } from "../../types";

export const m3: CourseModule = {
  title: "Module 3 — Risk, numbers and mind",
  summary: "The part that decides who survives: how much to risk, how to calculate size, why risk/reward and expectancy matter more than win rate, how to manage your head and how to keep a journal that works.",
  lessons: [
    lesson(
      "gestione-del-rischio-per-principianti",
      "Risk management: the most important lesson of the whole course",
      "How much to risk per trade, how to calculate size step by step, daily limits and the rules that keep the account alive.",
      `If you could save only one lesson from the whole course, it would be this one. No strategy wins all the time: **what decides whether you survive is how much you lose when you're wrong**. A mediocre trader with excellent risk management can last for years and learn; a brilliant one with reckless risk blows up at the first bit of bad luck. Here we turn the concept into written rules and real calculations.

## Why risk management comes before everything

Imagine you have a system that wins 50% of the time, with equal gains and losses. Sounds good. But if you risk 10% of the account per trade, **five losses in a row** (perfectly normal, statistically frequent) are enough to lose about 41% of your capital. If you risk 1%, with the same five losses you lose 5%. Exactly the same system: in the first case you're out of the game, in the second you carry on calmly.

:::key The principle
The probability of a losing streak doesn't depend on how good you are: it depends on chance. What you can control is **how much each loss costs you**. Your first job is to stay in the game long enough to learn.
:::

## The risk-per-trade rule

Decide **beforehand** how much of the account you're willing to lose on a single trade. Professionals usually risk between **0.25% and 2%**, very often around 1% or less. As a beginner start at **0.5-1%**.

With 5,000:

| Risk | Maximum loss per trade | 5 losses in a row | 10 losses in a row |
|---|---|---|---|
| 0.5% | 25 | about −2.5% | about −4.9% |
| 1% | 50 | about −4.9% | about −9.6% |
| 2% | 100 | about −9.6% | about −18.3% |
| 5% | 250 | about −22.6% | about −40.1% |
| 10% | 500 | about −41% | about −65% |

(Values calculated compounding losses on the remaining capital.) Looking at the table, you see why beginners who risk 5-10% "to be quick" blow up after a few weeks.

## How to calculate size, step by step

Size (lots) comes **from the stop loss**, not from instinct. Here is the procedure, always the same:

1. **Decide the money at risk:** balance × risk %. With 5,000 and 1% = 50.
2. **Decide the stop in pips** based on the chart (below a support, beyond the noise), not on convenience. Example: 25 pips.
3. **Find the pip value** per lot (for EUR/USD and a dollar account, about $10).
4. **Calculate the lots:** risk ÷ (stop in pips × pip value). 50 ÷ (25 × 10) = **0.20 lots**.

:::example The same risk, different stops
Account 5,000, risk 1% = 50.
- 10-pip stop → 50 ÷ (10 × 10) = 0.50 lots.
- 25-pip stop → 50 ÷ (25 × 10) = 0.20 lots.
- 50-pip stop → 50 ÷ (50 × 10) = 0.10 lots.
The money at risk is **always 50**. What changes is the position size. That's how the market decides the stop, and you adapt with size.
:::

You can do all the calculations with the [lot size calculator](tool:position-size): enter balance, risk and stop and it gives you the size.

## The stop loss comes from the chart, not from your wallet

A very common mistake: "I want to risk little, so I'll put the stop at 5 pips". If the market's normal noise is 10 pips, you'll be stopped out constantly for no reason. The stop goes where **your idea is invalidated** (lesson on orders). If that point is far away, you don't tighten the stop: **you reduce the lots**. That way the money at risk stays the same.

You can use the ATR (indicators lesson): a stop of 1.5-2 times the ATR sits outside ordinary noise.

## Total risk: beware of multiple positions

If you have several trades open at once, the risk adds up. Common-sense rules:

- **Total open risk** no more than 2-3% of the account (for example no more than two or three 1% trades).
- **Watch correlations:** two trades on EUR/USD and GBP/USD are almost the same idea (previous lesson): treat them as one when computing risk.
- **Don't add** to a losing position to "average down": it's the classic way to turn a small loss into a disastrous one.

## Daily, weekly and monthly limits

Besides risk per single trade, set "safety" limits:

- **Maximum daily loss:** for example 2-3% of the account. Once reached, you close the platform for the day.
- **Maximum number of trades per day:** for example 2 or 3, to avoid overtrading.
- **Maximum weekly loss:** for example 5%. Once reached, take a break and review the journal.
- **Maximum monthly loss:** for example 8-10%: if you reach it, go back to demo and work out what isn't working.

These limits protect you from your worst enemy on bad days: **yourself**, wanting to "get it back".

## Losses aren't linear: recovery

If you lose 10% you need +11.1% to get back to even. If you lose 20%, +25%. If you lose 50%, you need **+100%**. The deeper the hole, the harder to climb out. That's why the absolute priority is **not to dig deep holes**. You can see the full table with the [drawdown calculator](tool:drawdown).

## What NOT to do, ever

- **Increase size after a loss** to recover (revenge trading).
- **Move the stop** further away because "price will come back".
- **Trade without a stop** because "I'll watch it myself".
- **Use all the available margin.**
- **Risk money you need** to live.

## Your "risk rulebook"

Write it on a sheet, make it law. An example:

1. Risk per trade: 0.75% of the account.
2. Maximum 2 open trades, maximum total risk 1.5%.
3. Stop loss always set, never moved further away.
4. Maximum daily loss 2%: once reached, stop for today.
5. After 3 losses in a row: break until the next day.
6. Maximum weekly loss 5%: break and journal review.

## In short

- Risk management decides whether you survive: a losing streak is inevitable, but you choose its cost.
- Risk a small percentage per trade (0.5-1% at first).
- Size = money at risk ÷ (stop in pips × pip value). If the stop is wide, reduce the lots, don't tighten it.
- Add up the risk of open positions and consider correlations.
- Set daily/weekly limits and a written rulebook.

## Practical exercise

1. With your capital (even demo) write your risk rulebook in six lines.
2. Calculate with the [lot size calculator](tool:position-size) the size for three trades with 15, 30 and 60-pip stops, keeping the same risk.
3. Simulate on a sheet 10 losses in a row at 1% risk and at 5% risk: see where the account ends up.

?? How is size determined? || By feel | Money at risk ÷ (stop in pips × pip value) | From the broker's balance || 2 || Size comes from the stop and the chosen risk, not from instinct.
?? If your stop has to be wider than planned, what do you do? || Tighten it so as not to risk too much | Reduce the lots keeping the same money at risk | Increase the lots || 2 || The chart decides the stop; you adapt the position size.
?? After a 50% loss, how much do you need to get back to even? || +50% | +100% | +25% || 2 || From 100 to 50: to get back to 100 you have to double, that's +100%.
?? What is "averaging down" a losing position? || Adding lots to the position going wrong, usually dangerous | Closing it immediately | A type of stop || 1 || Increasing exposure on an idea that is failing is one of the fastest ways to burn the account.`
    ),

    lesson(
      "rischio-rendimento-e-aspettativa",
      "Risk/reward and expectancy: the maths that tells you whether a system works",
      "Risk/reward ratio, win rate, expectancy in R, profit factor, drawdown and why you don't need to be right often.",
      `I'll tell you something that surprises almost everyone: **you can be wrong more often than right and still make money**. And you can be right 70% of the time and lose money. What makes the difference is a single thing: the maths of the relationship between what you make when you win and what you lose when you're wrong. Understanding it frees you from the obsession with "getting everything right" and gives you an objective way to judge any strategy.

## The risk/reward ratio (R:R)

**Risk/reward** compares how much you can lose with how much you can win on a trade. It's measured as the ratio between the distance to the target and the distance to the stop.

- Stop 30 pips, target 60 pips → R:R = **1:2** (risk 1 to make 2).
- Stop 20 pips, target 20 pips → 1:1.
- Stop 30 pips, target 90 pips → 1:3.

For convenience we use the letter **R** as the unit of risk: a stopped trade = **−1R**. A target at 2 times the stop = **+2R**. With this unit you can compare trades of different sizes and currencies.

## The breakeven point: how much must you win?

The minimum percentage of winning trades not to lose is:

**Breakeven win rate = 1 ÷ (1 + R:R)**

| R:R ratio | Breakeven win rate |
|---|---|
| 1:0.5 | 66.7% |
| 1:1 | 50% |
| 1:1.5 | 40% |
| 1:2 | 33.3% |
| 1:3 | 25% |
| 1:4 | 20% |

With an R:R of 1:2 you only need to win **one trade in three** to break even (before costs). This changes everything: if you have a system aiming for 2R, you can afford to be wrong 60% of the time and stay positive.

You can try the numbers with the [risk/reward calculator](tool:risk-reward).

## Expectancy

The ratio alone isn't enough: you have to combine it with the real win rate. **Expectancy** is the average gain per trade, in R:

**Expectancy = (win % × average win in R) − (loss % × average loss in R)**

:::example Two systems compared
**System A:** wins 60% of the time, but earns on average +0.5R and loses −1R.
Expectancy = 0.6 × 0.5 − 0.4 × 1 = 0.30 − 0.40 = **−0.10R** per trade. Despite winning 60%, it **loses money**.
**System B:** wins only 35% of the time, but earns +3R and loses −1R.
Expectancy = 0.35 × 3 − 0.65 × 1 = 1.05 − 0.65 = **+0.40R** per trade. With only 35% wins it **makes money**.
Over 100 trades risking 50 per trade: system A loses about 500, B makes about 2,000.
:::

A system is interesting if it has **positive expectancy** over a large sample and with costs included. Careful: that "+0.40R" is an **average**; in the short run you can have long losing streaks even with an excellent system.

## Consecutive losses: how many to expect

Even a valid system has losing streaks. The probability of *n* losses in a row with a loss rate *p* is approximately *pⁿ*. With 60% losing trades (a 40% win-rate system):

| Losses in a row | Probability per "attempt" |
|---|---|
| 3 | 21.6% |
| 5 | 7.8% |
| 8 | 1.7% |
| 10 | 0.6% |

Over hundreds of trades, a streak of 8-10 losses is far from rare. That's why risk per trade must be small: at 1% per trade, 10 losses in a row cost about 10% of the account, which is bearable. At 5% it isn't.

## Other useful measures

- **Profit factor:** sum of gains ÷ sum of losses (in absolute value). Above 1 the system makes money; values between 1.3 and 2 are considered good. Very high values on little data are suspicious.
- **Maximum drawdown:** the maximum loss from the capital peak. It tells you whether you could endure that system.
- **Average R per trade:** the expectancy. It's the most important figure.

## Sample uncertainty

If you've made 20 trades and won 12 (60%), you don't know what your system is truly worth: with little data the statistical error is huge. With 100 trades and 50% observed wins, the "true" rate could comfortably be between 40% and 60%. Rule of thumb: **don't draw conclusions before at least 50-100 trades** recorded with fixed rules.

## Why you don't need to be right often

Many beginners chase a high win rate because "feeling right" is pleasant. But closing gains quickly and letting losses run (so as not to be "wrong") is the way to build a system with an unfavourable R:R. A good system **accepts being wrong often** but limits losses and lets profits run.

:::warning The high-percentage trap
If you win 80% of the time but the losses are 5 times the gains, you're losing: 0.8 × 1 − 0.2 × 5 = −0.2R. Strategies that sell "90% wins" very often hide rare but enormous losses. Always ask: **what's the ratio and what's the drawdown?**
:::

## In short

- R:R compares risk and potential gain; measure everything in R (−1R the stop, +2R a double target).
- Breakeven win rate = 1 ÷ (1 + R:R): with R:R 1:2, 33% is enough.
- Expectancy = win% × win R − loss% × loss R: if positive, the system earns on average.
- Even a good system has losing streaks: size the risk accordingly.
- You need at least 50-100 trades to judge, costs included.

## Practical exercise

1. Take your last 30 trades (even demo) and note each result in R.
2. Calculate win rate, average R of wins, average R of losses and expectancy.
3. With the [risk/reward calculator](tool:risk-reward) check which win rate you need to break even with your typical R:R.

?? With R:R 1:2, what is the breakeven win rate (no costs)? || 50% | 33.3% | 20% || 2 || 1 ÷ (1+2) = 33.3%: winning one trade in three you break even.
?? Can a system with 60% wins lose money? || No, never | Yes, if average losses exceed average gains | Only on demo || 2 || Expectancy is what counts: if you win little and lose a lot, 60% isn't enough.
?? What is expectancy in R? || The average gain per trade, in multiples of risk | The maximum monthly gain | The spread || 1 || It's the average of the results in R: if positive, the system earns over the long run.
?? After how many trades does it make sense to judge a system? || After 3 | After 5 | After at least 50-100 recorded with fixed rules || 3 || With little data the statistical error is too high to draw conclusions.`
    ),

    lesson(
      "psicologia-del-trading",
      "Trading psychology: the real opponent is you",
      "Fear, greed, FOMO, revenge trading, overtrading: why your mind betrays you and how to build habits and rules that keep it in check.",
      `You can have the best strategy in the world and wreck your account in a week, because trading puts pressure on exactly the parts of the brain that make you err: fear of losing, the urge to win it back, the thrill of winning. It isn't personal weakness: it's **neurobiology**. The good news is you can learn to manage it, not with willpower (which runs out) but with **rules and habits** that decide for you when you're under stress.

## Why trading puts us in difficulty

The brain is built to survive on the savannah, not to handle probabilities and financial risk. Some natural tendencies work against you:

- **Loss aversion:** a loss hurts more than an equivalent gain pleases (about twice as much, according to Kahneman and Tversky's research). That's why we tend to close profits too early (to "lock them in") and hold losses too long (to avoid "realising" them).
- **Overconfidence:** after three wins you feel invincible and raise risk; after three losses you lose confidence and pass on good setups.
- **Confirmation bias:** you only see the signals that confirm what you want.
- **Gambling:** uncertainty and variable reward activate the same circuits as slot machines. Every trade can become a "dose".

## The classic traps

### FOMO (Fear Of Missing Out)

The fear of missing the move: price takes off and you enter late, at the peak, with the stop far away. Almost always you enter at the worst possible price. **Remedy:** enter only if the setup meets *all* the written rules; if you missed it, another will come. The market doesn't run away.

### Revenge trading

Right after a loss you open another trade, bigger and less thought out, to "win it back". It's the most destructive behaviour: it turns a normal loss into a disaster. **Remedy:** a daily loss limit and a mandatory break after two or three losses.

### Overtrading

Trading out of boredom, habit or to feel "in". More trades don't mean more profit: they mean more costs and more mistakes. **Remedy:** a maximum number of trades per day and a checklist every trade must pass.

### Moving the stop

Price approaches your stop and you move it "to give it room". You turn a small loss into a big one. **Remedy:** once placed, the stop moves only in your favour (protection), never against.

### Closing winners early

You close right away at +0.3R for fear it'll come back, and then let losses run: your real R:R becomes terrible. **Remedy:** targets decided beforehand and planned partials.

### The "perfect system" syndrome

Changing strategy every time it loses. No system wins all the time: if you change it after 5 trades, you'll never know whether it worked. **Remedy:** a minimum sample of trades before judging (previous lesson).

## Concrete tools (that really work)

1. **Rules written in advance.** Trading plan, checklist and risk rulebook: when you're in the grip of emotion, you decide with the head you had yesterday.
2. **Small risk.** If every loss is worth 1%, it doesn't hurt. Emotions are proportional to what's at stake: reduce the stake.
3. **The journal** (next lesson): writing what you feel before and after each trade makes patterns visible.
4. **Scheduled breaks.** After two or three losses in a row close the platform and go for a walk.
5. **Routine.** Fixed hours, morning preparation, evening close. Professional trading is boring.
6. **Sleep, exercise, food.** A tired brain makes impulsive decisions.
7. **Timed demo.** Mistakes on demo are free: use them to understand how you react.

:::tip The 10-second rule
Before opening a trade (especially after a loss) pause for 10 seconds and ask yourself: "Am I entering because the setup meets my rules, or because I want to recover / I'm afraid of missing the move?" If you can't answer honestly, don't enter.
:::

## Accepting loss as a cost of business

Professionals treat loss as **a cost**, like rent for a shop. It isn't a personal failure: it's the price of access to the wins. If your system has positive expectancy, losses are expected and already "counted" in the calculations. Changing perspective hugely reduces anxiety.

## Realistic expectations

- Nobody makes money every day.
- Steady, moderate returns beat spectacular, irregular ones.
- Be wary of anyone showing accounts that "double every month": either they're selected screenshots, or behind them there's a risk that will soon present the bill.
- The road is long: most traders who become consistent take **years**, not weeks.

## When to stop

Stop and take a long break (days or weeks) if:

- You've broken your rules more than once in a few days.
- You feel anger, strong anxiety or euphoria when looking at the chart.
- You're trading to recover.
- The loss affects your sleep or work.

It isn't a defeat: it's **personal risk management**.

## In short

- The brain is wired for wrong decisions in trading: loss aversion, overconfidence, thrill-seeking.
- The main traps: FOMO, revenge trading, overtrading, moving the stop, closing winners early.
- The defences are written rules, small risk, a journal, breaks and routine, not willpower.
- Treat losses as an expected cost of business.
- Stopping when emotions take over is a skill.

## Practical exercise

1. Write which trap affects you most and the concrete rule you'll use to handle it (for example: "after 2 losses, I close the platform for the day").
2. Prepare a checklist of five questions to tick before every trade.
3. For a week, before each trade write one line on how you feel.

?? What is revenge trading? || Trading in a group | Immediately opening another, bigger trade to recover a loss | A type of order || 2 || It's an emotional reaction that usually turns a normal loss into a disaster.
?? Which tool is most effective against emotions? || Willpower in the moment | Rules written in advance and small risk | Increasing size || 2 || Rules decide for you when you're under stress; small risk reduces emotional intensity.
?? What does "loss aversion" mean? || That you love losing | That a loss weighs more than an equivalent gain | That you can never lose || 2 || It's a well-known bias: it leads to closing profits early and holding losses.
?? When is it wise to stop for a long break? || Never | When you repeatedly break rules or trade to recover | Only at year end || 2 || Stopping is personal risk management: it prevents emotional errors piling up.`
    ),

    lesson(
      "il-diario-di-trading",
      "The trading journal: the tool that turns mistakes into skill",
      "What to record, how to keep a journal that lasts, how to analyse it and which statistics to calculate every week.",
      `If you want to improve at any activity, you have to measure what you do. In trading, almost nobody does: you remember the trade that went well, forget the ugly one, and end up thinking you're better (or unluckier) than you really are. The **trading journal** is the simplest and most powerful tool to break out of that loop. It's boring, it takes discipline and... it's what separates those who improve from those who repeat the same mistakes for years.

## What it's really for

- **Seeing the real data:** win rate, average R, drawdown: not feelings.
- **Discovering your patterns:** at what hours you lose most, which setups make money, when you break the rules.
- **Keeping emotions in check:** writing how you feel before and after makes you aware.
- **Learning from mistakes:** reviewing screenshots you see what you hadn't noticed.
- **Knowing whether you have an edge:** only with a documented sample can you say whether your method works.

## What to record for each trade

The bare minimum:

1. Date, time and session.
2. Instrument and direction (long/short).
3. **Reason for entry** in one sentence (which setup, which conditions).
4. Entry price, stop loss, take profit.
5. Size and risk as a % of the account.
6. **Expected risk/reward ratio.**
7. Result in pips, money and **R**.
8. **Screenshot** of the chart before entry and after exit.
9. Whether you followed the plan (yes/no) and, if not, why.
10. **State of mind** before, during, after (1-5 or one word).

For a richer analysis you can add: timeframe, setup type, market conditions (trend/range), scheduled news, any mistake made.

## How to do it in practice

You don't need expensive software: a **spreadsheet** (Excel, Google Sheets) is perfect. One row per trade, one column per data point. Some tips:

- **Fill it in right away**, not at the end of the week: details get lost.
- **Use fixed categories** (e.g. setup types: "bounce off support", "breakout", "pullback to average") so you can filter.
- **Save the screenshots** in a folder with the date.
- **Be honest.** The journal works only if it also records the ugly trades and rule violations.

:::example An example row
15/09 | 10:12 | London | EUR/USD long | Pullback on D1 support + H1 engulfing | Entry 1.0952 | SL 1.0925 (27 pips) | TP 1.1030 (78 pips) | 0.18 lots, risk 0.9% | Expected R:R 1:2.9 | Result: −1R (stop) | Plan followed: yes | Emotion: calm before, irritated after | Note: correct entry, D1 context fine, it retested the stop by 2 pips.
:::

## How to analyse it: the weekly review

Once a week (say on Saturday), dedicate 30 minutes to a review:

1. **Statistics:** number of trades, win rate, average R of wins and losses, expectancy, profit factor, the week's drawdown.
2. **By setup:** which setup type did best? Which is losing?
3. **By hour/day:** in which slots do you do better or worse?
4. **Plan violations:** how many times and why? How much did lack of discipline cost?
5. **Emotions:** are there recurring patterns (for example mistakes after a loss)?
6. **One single improvement** for the following week: not ten, one.

:::key The power of the "most expensive mistake"
Every week identify the **most expensive mistake** (in R) and write a rule to avoid it. After three months you've eliminated twelve mistakes: a huge improvement, achieved without changing strategy.
:::

## The key metrics to calculate

| Metric | How it's calculated | What it tells you |
|---|---|---|
| Win rate | Winners ÷ total | Frequency of success |
| Average R wins / losses | Average of results in R | Quality of management |
| Expectancy | win% × win R − loss% × loss R | Whether the system earns |
| Profit factor | Sum of gains ÷ sum of losses | Efficiency |
| Maximum drawdown | Largest loss from the peak | Real risk endured |
| Maximum losing streak | Consecutive losses | Emotional tolerance required |

## Typical mistakes in keeping the journal

- Filling it in only when you win.
- Not recording emotional states.
- Changing rules midway through a sample.
- Never rereading it: a journal that's never reread is just an archive.
- Wanting to measure everything and giving up after two weeks: better a few columns kept up than twenty forgotten.

## In short

- The journal shows you the real data of your results and patterns.
- Record every trade: reason, levels, size, R, screenshots, plan adherence and emotions.
- A spreadsheet is enough; consistency matters more than tools.
- Do a weekly review: statistics, setups, hours, violations, emotions.
- Each week eliminate one mistake: improvements compound.

## Practical exercise

1. Create your journal sheet today with the columns listed.
2. Record your next 10 demo trades, with screenshots and state of mind.
3. Set a fixed weekly 30-minute appointment for the review.

?? Why is the journal so important? || Because it is required by law | Because it shows real data and your repeated patterns | Because it increases leverage || 2 || Only by measuring what you do can you understand what to improve and whether the method works.
?? When is it best to fill in the journal? || Right after each trade | At year end | Only after wins || 1 || Details (reason, emotion) fade over time and memory selects.
?? What is it best to do in the weekly review? || Change strategy | Identify the most expensive mistake and write a rule to avoid it | Increase size || 2 || Small, targeted, repeated improvements grow skill.
?? What is a maximum losing streak? || The maximum number of consecutive losses | The number of trades per day | The cost of the spread || 1 || It shows the emotional and capital tolerance the system requires.`
    ),
  ],
};
