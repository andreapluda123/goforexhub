import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Module 2 — Trading gold with a method",
  summary: "Volatility and ATR, spread, slippage and gaps, the typical mistakes, scalping and a trading plan for gold.",
  lessons: [
    lesson(
      "gold-volatility-and-atr",
      "Volatility and ATR on gold: sizing stops and targets to real movement",
      "What ATR is, how to use it to choose a sensible stop, how the lot size changes, and how realistic your targets are.",
      `Gold moves a lot, but not always the same amount: there are quiet days and days when price covers tens of dollars. If your stops and targets don't allow for that reality, you'll get stops hit by noise alone, or targets that never get reached. The simplest tool for measuring volatility is the **ATR**.

## What ATR is

The **ATR (Average True Range)** is the average "true range" of the last N candles (usually 14). A candle's true range is the largest distance between its high, its low and the previous close, so it includes gaps. In practice: **how far price moves, on average, per candle,** on the timeframe you're looking at.

- ATR(14) on H1 = $6: on average an hourly candle moves about $6.
- ATR(14) on D1 = $30: on average a day has a range of about $30.

The numbers are for teaching: you read yours off your own chart and it changes over time. Some periods (news, tension) can double it. ATR **describes the present and the recent past, it doesn't predict the future**: but volatility tends to cluster (turbulent periods follow turbulent periods), so it's a reasonable guide.

## Choosing your stop with ATR

A stop shorter than the ATR of your timeframe will be hit very often by noise alone. A starting rule, to test:

| Type of trade | Timeframe you read | Starting stop |
|---|---|---|
| Intraday | H1 | 1-2 times the H1 ATR (and in any case beyond structure) |
| Short swing | H4 / D1 | About 1 times the D1 ATR |

:::example With H1 ATR(14) = $6 and D1 ATR(14) = $30
**Intraday:** stop at 1.5 × 6 = **$9**. With $100 at risk: lots = 100 ÷ (9 × 100) = 0.111 → **0.11 lots** (actual risk $99).
**Swing:** stop at $30. With $100 at risk: lots = 100 ÷ (30 × 100) = 0.033 → **0.03 lots** (actual risk $90).
Same money at risk, very different lot sizes: the wider the stop, the less you can open.
:::

The stop still has to sit **where the idea is invalidated** (beyond a structure): ATR is there to check it isn't too close to the noise, not to decide on its own.

## Targets: are they realistic?

A target should be compared with the period's volatility. If on H1 with an ATR of $6 you aim for a target $60 away, you're asking price to travel **ten ATRs** in one direction: possible, but not an everyday scenario. A healthy test: **how many times in the last 50 days did price cover that distance in one direction without pulling back beyond your stop?** If the answer is "rarely", the target is ambitious.

## The link with risk

One important consequence: if getting out of the noise takes a $9 stop and the realistic target is $12 away, the ratio is 1.3 and you need a high win rate to have a positive expectancy (we cover that in the risk course). Don't force a 1:3 ratio with unrealistic targets just because "it makes the numbers work": the market doesn't know.

## Adjusting risk when volatility rises

When ATR doubles (news day, tension), at constant risk the lot size halves (the stop gets wider). That's what's supposed to happen: **the money at risk stays the same, the size changes.** If you keep the lot size instead, you're risking double without noticing. Check the ATR every day, before sizing.

## Volatility and emotional state

When gold moves in jerks it's easier to make impulsive decisions. Small size and clear rules help: a position that swings your account by 3% in an hour is too big for your nervous system, and almost always for your plan.

## In short

- ATR measures how far price moves on average per candle: it's volatility's compass.
- A stop below the ATR of your timeframe gets hit by noise.
- At constant risk, more volatility means a wider stop and smaller lots.
- Compare targets with ATR: if they take many ATRs, they're ambitious.

## Practice

1. Read today's H1 and D1 ATR(14) on gold: what proportionate stop comes out, and what lot size at your risk?
2. Take a target from your recent trades and measure how many ATRs away it was.
3. Note the daily ATR for a week: how does it change on news days?

?? What does ATR measure? || Volume | How far price moves on average per candle | Spread || 2 || It's the average true range of the last N candles.
?? H1 ATR = $6, stop at 1.5 ATR, $100 at risk: lots? || 0.11 | 0.50 | 1.00 || 1 || A $9 stop: 100 ÷ (9 × 100) = 0.111 → 0.11 rounded down.
?? If ATR doubles and you want the same risk, what do you do with the lot size? || Double it | Halve it | Leave it the same || 2 || The stop widens: at constant risk the lot size falls.
?? A target 10 ATRs away is? || Very easy | Ambitious: it needs a big move in one direction | Always reached || 2 || It should be checked against history.`
    ),

    lesson(
      "gold-spread-slippage-and-gaps",
      "Spread, slippage and gaps on gold: the costs you can't see on the chart",
      "How much execution costs really weigh on gold relative to risk, and how to protect yourself from gaps and spread spikes.",
      `On the chart every trade looks clean: entry, stop, target. In reality every trade pays **costs** that no candle shows you. On gold they weigh more than on the major currency pairs, and if you don't measure them you can have a system that's "positive on the chart" and negative in your account.

## Spread

The spread is the difference between the buy and sell price. When you open a position you start out down by that amount. On gold the spread is expressed in dollars (for example $0.40) and varies: it widens at session opens, during news and around the broker's daily rollover.

:::example What the spread costs (teaching numbers)
A $0.40 spread on 0.10 lots (10 ounces): cost = 0.40 × 10 = **$4** per trade.
With a $10 stop ($100 at risk): the spread takes **4% of the risk**, or 0.04R.
With a $3 stop ($100 at risk, lots = 0.33, that is 33 ounces): the spread costs 0.40 × 33 = $13, or **0.13R**: three times as much, proportionally.
:::

The shorter the stop, the more the spread weighs. That's why very tight stops on gold are hostile territory.

## Slippage

When the market's running, execution happens at a worse price than the one requested. On gold, during news or opens, it can be a dollar or more.

:::example $1.50 of slippage on the stop
$10 stop with 0.10 lots: $1.50 of slippage = $15 extra, or **0.15R**: real risk is 1.15R instead of 1R.
$3 stop with 0.33 lots: the same $1.50 of slippage costs $50, or **0.5R**: the loss is 50% bigger than planned.
:::

Add it all up (spread + slippage) with short stops and the cost can eat a huge slice of the statistical edge you thought you had. That's why every backtest and every journal must include costs.

## Gaps: the jump

On gold, gaps happen mostly across the weekend (the market closes on Friday evening and reopens on Sunday evening) and after unexpected events. If price reopens beyond your stop, the order is filled at the first available quote.

:::example Weekend gap
A 0.10-lot position with a $10 stop ($100 at risk). On Monday the market reopens $30 against you: loss = 30 × 10 = **$300**, or 3R instead of 1R.
:::

## How to protect yourself

1. **Leave a margin** in your risk: if you want to lose 1% at most, plan on 0.8% to allow for spread and slippage.
2. **Avoid very tight stops:** the costs weigh too much.
3. **Prefer limit orders** when you're not in a hurry: entry is at the price you want and you still pay the spread, but not slippage on the way in.
4. **Stay out of difficult hours:** no new positions in the minutes around news or just before the broker's daily rollover, when spreads widen.
5. **Weekend:** decide in advance whether to hold positions or close them on Friday. For trades you want to hold, cut the lot size so you can accept a possible gap.
6. **Check the spread** before every entry and don't enter if it's more than double the normal.

## Measuring real costs

In your journal, add two columns: **planned price** and **executed price** for entry and exit. The difference, in R, is your real cost per trade. After 50 trades you know what spread and slippage cost you, and can decide whether your style (tight stops, difficult hours) is sustainable.

## In short

- On gold, spread and slippage weigh a lot, especially with short stops.
- A gap can lose you several times your planned risk: decide how to handle the weekend.
- Plan with a margin, prefer limit orders and don't trade in difficult hours.
- Measure real costs in the journal: planned price against executed price.

## Practice

1. Work out the spread cost in R for your usual lot size with $3, $6 and $12 stops.
2. For a week, note the XAUUSD spread during the hours you trade.
3. Write your weekend rule: close, reduce or hold?

?? The shorter the stop, the spread weighs...? || Less | More, in proportion to the risk | The same || 2 || The same dollar cost is a bigger fraction of a small risk.
?? $10 stop, 0.10 lots, a $30 gap against you: the loss is? || $100 | $300 | $30 || 2 || $30 × 10 ounces = $300, or 3R.
?? How can you reduce slippage on entry? || With a bigger lot | By preferring limit orders | By trading during news || 2 || A limit order fills at your price (or doesn't fill).
?? What's worth measuring in the journal? || Only the gross result | Planned and executed price, to know the real costs | The colour of the candle || 2 || That's how you find out what spread and slippage cost your style.`
    ),

    lesson(
      "typical-gold-mistakes",
      "Typical gold mistakes: leverage, tight stops, martingale and the safe-haven myth",
      "The behaviours that blow up the most accounts on gold, explained with numbers, and how to avoid them.",
      `Almost every account that's blown on gold is blown for the same few reasons. Knowing them doesn't make you immune, but it lets you recognise them as they're about to happen, and stops you feeling "different from everyone else".

## 1. Thinking gold is a safe investment

Gold has a reputation as a safe haven: over the long run it has held its value. But **a leveraged CFD on gold is one of the most volatile instruments there is** and even as a metal, gold can fall a long way for years: between 2011 and 2015 it lost about 45% from its peak. Safe haven doesn't mean no risk, and a leveraged position isn't an investment: it's a short-term bet with a stop.

## 2. Leverage and lot sizes that are too big

Lot size is mistake number one. With $5,000 in your account, 1 lot (notional value of about $400,000) means a $50 move (about 1.3% of the price) is worth $5,000: your whole account. A "small" lot on gold is a lot bigger than it looks. Always size from the stop (lesson 1).

## 3. Stops that are too tight

In a market with an hourly ATR of $6, a $2 stop gets hit by noise. Costs (spread and slippage) make it worse (lesson 6). Traders with stops that are too tight feel like they're "risking little" but lose many times, and the accumulated cost is huge.

## 4. Martingale: doubling after a loss

"If I lose I double up, and the first win covers everything." It's the oldest trap. Look at the numbers: starting from 1 unit and doubling after every loss, after five losses you've put 1+2+4+8+16 = 31 units at stake, and the sixth attempt needs 32 just to get back one unit. The account is gone long before the "due" win (which, as you saw in the risk course, isn't due at all: the gambler's fallacy).

## 5. Averaging down a losing position

Adding lots to a position that's going wrong is the slow version of martingale. If your idea was wrong, making it bigger doesn't make it right. That's what the stop is for.

## 6. Trading news with no plan

Spreads that explode, slippage, double moves: if you have no written rule, you're gambling. The simplest choice is to not be exposed (lesson 4).

## 7. Ignoring correlations

Buying gold while selling the dollar on other pairs (or the reverse) can double your exposure to the same idea. Add up the risk and keep a total cap.

## 8. Trading after a loss to win it back

Revenge trading on gold is especially costly, because moves are large and fast. Pause rule and daily limit (risk course, module 2).

## 9. Taking every signal, at every hour

Taking everything, day and night, without being able to follow the trade: it's a way to pile up unmanaged exposure. Choose your hours.

## 10. Not measuring

Without a journal you don't know whether the system is positive or whether you're just lucky or unlucky. Most traders who "don't understand why they lose" have never calculated their expectancy.

## The mistake checklist

Before opening a trade, ask yourself, in order:

1. Does the lot size come from the stop, or from instinct?
2. Is the stop beyond the ATR and beyond the structure?
3. Is total open risk within the cap?
4. Are spread, news and time of day all fine?
5. Am I clear-headed, or am I reacting?

If any answer is "no", it's not a trade for today.

## In short

- Gold as a long-term haven doesn't make a leveraged CFD safe.
- The recurring mistakes are oversized lots, tight stops, martingale, averaging down and trading news without a plan.
- Martingale blows risk up: five doublings burn 31 units to win back one.
- A five-question checklist stops you before the mistake.

## Practice

1. Reread your recent gold trades and mark which of the listed mistakes you've made at least once.
2. Work out what a $50 move is worth on your usual lot size, as a percentage of your account.
3. Write your mistake checklist in five questions.

?? Why is martingale dangerous? || Because it takes too long | Because the risk grows exponentially and the account is gone before the "due" win | Because it's banned || 2 || After five doublings you have 31 units at stake to win back one.
?? Does gold as a safe haven make a leveraged CFD safe? || Yes | No: leverage and volatility make the instrument risky | Only with a stop || 2 || A long-term haven doesn't remove short-term volatility.
?? What does averaging down mean? || Closing it | Adding lots to a position that's going wrong, enlarging the mistake | Moving the stop to breakeven || 2 || If the idea was wrong, making it bigger doesn't make it right.
?? What's mistake number one? || A lot size that's too big for the stop | Trading in the morning | Using ATR || 1 || On gold a "small" lot is far bigger than it looks.`
    ),

    lesson(
      "gold-scalping",
      "Gold scalping: what it really takes and why it's harder than it looks",
      "What scalping is, how costs change the maths, the win rate you need, and the minimum rules for anyone who wants to try.",
      `**Scalping** is very short-term trading: positions lasting from a few seconds to a few minutes, with stops and targets of a few dollars on gold. It's attractive because it promises quick gains and plenty of opportunities. It's also one of the fastest ways to find out how much costs weigh, and one of the most mentally draining. This lesson isn't meant to put you off: it's meant to make you decide with numbers.

## The maths of costs

In scalping stops and targets are small, but costs (spread and slippage) stay roughly the same in dollars. The result is that they weigh much more in proportion. Suppose an average cost of $0.50 per trade (spread plus a little slippage):

| Stop | Target | Win rate needed to break even (costs included) |
|---|---|---|
| $2 | $2 | 62.5% |
| $3 | $4.50 | 46.7% |
| $10 | $10 | 52.5% |
| $10 | $15 | 42% |

*(Calculation: p × (target − cost) = (1 − p) × (stop + cost).)*

With a $2 stop and a $2 target, to avoid losing you need to win almost two trades out of three, **before** you've made anything. With wider stops and targets, costs weigh far less. It's no accident that professional scalpers have very low costs (direct market access, minimal commissions) and optimal execution: conditions a retail account rarely has.

## What it takes

- **Low, stable spread:** trade only when the spread is normal.
- **Fast, reliable execution:** a stable connection, a responsive platform, no rejections.
- **Full attention:** you don't scalp "in between other things".
- **Very precise yes/no rules** and a detailed journal with planned and executed prices.
- **Strict limits:** a maximum number of trades, a maximum daily loss, a pause after a stop.

## The psychological risks

Scalping produces many decisions in a short time: mental fatigue, tiredness errors, the temptation to raise the lot size to "make the time count". Rapid feedback (wins and losses every few minutes) feeds euphoria and anger, the two states in which you decide worst. And lots of trades means far more spread paid: **the more you trade, the more costs eat the result.**

## Is there proof it works?

There's no general proof that scalping gold with a retail account is systematically profitable. Some traders manage it; for most, costs and fatigue are too high. If you want to try, **try it in demo first,** with realistic costs, and measure your net-of-costs expectancy after at least 100 trades.

## Minimum rules if you decide to try

1. **Reduced risk per trade** (say 0.25-0.5%) until you have data.
2. **A cap on trades per day,** say 5-10, and two stops in a row = end of session.
3. **Only in hours with good liquidity,** never in the minutes around news and opens.
4. **Stop and targets entered straight away;** no position without a stop.
5. **Costs in the journal:** planned price, executed price, spread at the time.
6. **A review after 100 trades:** if net expectancy isn't positive, change the type of trading (higher timeframe, wider stops).

## A sensible alternative: raise the timeframe

Moving to M15 or H1, with $6-10 stops and wider targets, cuts the weight of costs, the number of decisions and the fatigue, and leaves more time to think. Many traders find that the part of their system that worked in scalping works better this way.

## In short

- In scalping costs weigh far more in proportion: with a $2 stop and target, you need 62.5% winners just to break even.
- It needs a low spread, reliable execution, full attention and strict rules.
- There's no proof it's systematically profitable for retail accounts: try it in demo and measure net of costs.
- Raising the timeframe cuts costs, decisions and stress.

## Practice

1. Work out the break-even win rate for your usual stop and target with a $0.50 cost.
2. In demo, log 30 scalping trades with planned and executed price: how much do costs weigh in R?
3. Write your minimum rules and the net-expectancy threshold below which you stop.

?? Stop $2, target $2, cost $0.50: what win rate do you need to break even? || 50% | 62.5% | 40% || 2 || p × 1.5 = (1 − p) × 2.5, so p = 62.5%.
?? Why is scalping more sensitive to costs? || Because the broker knows | Because stops and targets are small and costs in dollars stay similar | Because it has no costs || 2 || The same cost weighs far more on a small risk.
?? What's worth doing before scalping with real money? || Nothing | Trying it in demo with realistic costs and measuring expectancy over 100 trades | Raising the lot size || 2 || You need data net of costs.
?? An alternative that cuts costs and stress? || A bigger lot | Moving to a higher timeframe with wider stops | More trades || 2 || Fewer decisions and less weight from costs.`
    ),

    lesson(
      "your-gold-plan",
      "Your gold plan: putting it all on one page",
      "A trading-plan sheet specific to gold (hours, setups, risk, limits, news, management) and how to use it alongside the rooms' signals.",
      `You've seen what XAUUSD is, what moves it, when it moves, how it reacts to news, how much costs weigh and which mistakes to avoid. Now it all goes on one page: your **gold plan.** A written plan doesn't guarantee results: it guarantees that, when you're under stress, the plan decides and not the impulse.

## The plan sheet

Copy this structure and fill it in with your numbers:

**1. Why I trade gold** (one honest line: to learn, to diversify, to...).

**2. Hours**
- Trading window: from __ to __ (my local time).
- Outside the window: no market positions I can't follow.
- First 15-30 minutes of each open: observation only.

**3. Risk**
- Risk per trade: __ % (calculated from the stop, on the current balance).
- Total open-risk cap: __ %.
- Maximum daily loss: __ %; weekly: __ %.
- After one stop: a pause of __ minutes; after two: session closed.

**4. Volatility and stops**
- I read the H1 and D1 ATR every morning.
- Stop: beyond structure and not below 1 ATR of my timeframe.
- Lots = risk ÷ (stop in dollars × 100), rounded down.

**5. News**
- Calendar checked every morning.
- No-trade window: __ minutes before and after high-impact events.
- Positions open ahead of an event: __ (reduce / close / hold with stop at breakeven).

**6. Costs**
- I don't enter if the spread is above $__ (about double the normal).
- I record planned and executed price.

**7. Trade management**
- Exits: targets and partials as per the written rule; breakeven only as per the rule.
- Never move a stop further away; never average down.

**8. Weekend**
- I close / reduce / hold with a reduced lot to absorb a gap.

**9. What I never do**
- Trade to win it back; raise the lot size after a win; enter without a stop; trade tired.

**10. Review**
- Journal filled in daily; weekly review with one thing to improve; monthly with expectancy by setup.

## How to use it with the rooms' signals

The gold rooms offer signals with different approaches (one built on structure and liquidity, the other on price levels). The plan serves you in two ways:

1. **Filter:** a signal enters your trading only if it fits the plan (time, risk, spread, news, lateness).
2. **Consistency:** pick a reference room (or both, with clear rules for conflicts) and follow it for a trial period, with the same management, before judging.

The signal is an idea; the plan is what turns the idea into a trade that's sustainable for you.

## How to test the plan

1. **A week in demo,** applying it without exceptions.
2. **Then at minimum risk** (0.25-0.5%) for at least a month.
3. **Review:** how many times did you follow the plan? What's your expectancy in R, costs included? What was the drawdown?
4. **Only then,** if numbers and behaviour are good, consider raising risk gradually.

## The plan changes, but with method

You change the plan in cold blood, with data (dozens of trades, a journal that shows a recurring problem), not in the middle of a losing streak and not after a single trade. Record the date and reason of every change.

## In short

- A written plan decides in place of impulse when you're under stress.
- The sheet covers hours, risk, volatility, news, costs, management, weekends, bans and review.
- With the rooms' signals the plan is a filter and a guarantee of consistency.
- You test it in demo, then at minimum risk, and you change it only with data.

## Practice

1. Fill in every part of the sheet with your own numbers and print it.
2. For a week in demo, apply it without exceptions, noting every violation.
3. Set the date of your first monthly review.

?? What's a written plan for? || To impress others | To let the plan, not impulse, decide when you're under stress | To avoid keeping a journal || 2 || It's the defence against emotional decisions.
?? How do you use the plan with a room signal? || Ignore it | As a filter: the signal enters only if it fits time, risk, spread, news and lateness | Double the lot size || 2 || The signal is an idea; the plan turns it into a sustainable trade.
?? When do you change the plan? || After every trade | In cold blood, with data on many trades | During a losing streak || 2 || Changing mid-stress is reaction, not method.
?? What's the right order of testing? || A live account straight away | Demo, then minimum risk for at least a month, then gradual increases if the numbers justify it | Demo for ever || 2 || You raise risk only with solid numbers and behaviour.`
    ),
  ],
};
