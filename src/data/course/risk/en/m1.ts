import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Module 1 — Risk in numbers",
  summary: "How much to risk, how to work out position size, what drawdowns and losing streaks really look like, how leverage and margin work, where to put a stop and how to exit with a plan.",
  lessons: [
    lesson(
      "risk-per-trade-and-position-size",
      "Risk per trade and position size: the formula that decides how long you last",
      "How to turn a risk percentage into lots, with different stops, spread included, minimum lot size and small accounts.",
      `In the beginner course you met the 1% rule. Here we put it to work: we turn it into a routine you can repeat on every trade without thinking, even when you're tense. It starts from one simple idea that a lot of people mix up: **risk is not the lot size you open, it's the loss you take if your stop is hit.** Two trades with the same lot size can carry very different risk, and two trades with different lot sizes can carry exactly the same.

## Risk in money

You decide the risk per trade **before** you enter, as a percentage of your account, and turn it into money:

**Money at risk = account balance × risk percentage**

| Balance | 0.5% | 1% | 2% | 5% |
|---|---|---|---|---|
| 1,000 | 5 | 10 | 20 | 50 |
| 5,000 | 25 | 50 | 100 | 250 |
| 10,000 | 50 | 100 | 200 | 500 |
| 25,000 | 125 | 250 | 500 | 1,250 |

The amounts are in your account currency. With 10,000 and a 1% rule, you're prepared to lose 100 on this trade, and not a cent more if things go as planned.

## From risk to lots

Lot size is the last thing you work out, not the first:

**Lots = money at risk ÷ (stop in pips × value of one pip per lot)**

:::example EUR/USD, dollar account
Balance $10,000, risk 1% = $100. On EUR/USD a pip is worth about $10 per standard lot. With a 25-pip stop: lots = 100 ÷ (25 × 10) = **0.40 lots**. Check: 25 pips × $10 × 0.40 = $100.
With a 50-pip stop: 100 ÷ (50 × 10) = **0.20 lots**. With a 12.5-pip stop: **0.80 lots**. The risk is always $100; only the size changes.
:::

Notice the logic: **the chart decides the stop** (the lesson on structure tells you where the idea is wrong), **you decide the risk**, and the lot size follows. If keeping the stop where it belongs would need a lot size that's too big, you don't tighten the stop: you cut the size or skip the trade.

## Why 1%?

There's no magic number, but there is a way to think about it: how many losses in a row does it take to really hurt your account? Here's how many consecutive losses it takes to drop below 80% of your starting balance, a 20% loss:

| Risk per trade | Losses in a row to fall below 80% |
|---|---|
| 1% | 23 |
| 2% | 12 |
| 5% | 5 |
| 10% | 3 |

At 5%, five stops in a row is enough, and that's far from rare (the lesson on losing streaks will show you). At 1% you have room to get things wrong, learn from them and stay in the game. For a beginner, 0.5% often makes even more sense: the cost of a mistake is tiny while you build your method.

## A percentage of today's balance

Recalculate the money at risk on **today's** balance, not the starting one. After a losing run your balance is lower, so your money at risk is lower too: the next losses are smaller and the slide slows down. After a winning run it works the other way round. It's a handy built-in feature: your size adjusts itself to how you're doing.

## Spread is part of the risk

The stop you see on the chart isn't the true cost of the trade. If you buy, you enter at the ask but your stop is triggered by the bid price: you pay the spread either way. With tight stops it matters: a 10-pip stop with a 1.5-pip spread is really 11.5 pips of effective risk. To be precise, include the spread (and a little room for slippage) when you set the stop, before you work out the lots.

## Minimum lot and small accounts

Brokers let you trade in steps (often 0.01). If your calculation says 0.0167 lots, you must **round down** to 0.01, never up: rounding up means risking more than you decided. The trouble starts with very small accounts and wide stops. With $500 and 1% ($5) and a 30-pip stop you'd need 0.017 lots; the 0.01 minimum risks $3, which is fine. But with an 80-pip stop the minimum 0.01 lots would risk $8, or 1.6%. Then you either skip the trade or knowingly accept the bigger risk and write it in your journal. Don't pretend it's still 1%.

## The most common mistakes

- **Sizing by feel,** or always using the same lot size whatever the stop.
- **Tightening the stop to make the numbers fit,** into a spot the price will almost certainly touch.
- **Raising your risk after a loss** to win it back, or after a winning streak because you're "on fire".
- **Forgetting the account currency:** if your account is in euros, the pip value depends on the exchange rate. Use a calculator and check your broker's contract specifications.

## In short

- Decide the risk as a percentage, turn it into money, and only then into lots.
- Lots = money at risk ÷ (stop in pips × pip value).
- The chart dictates the stop; if it's wide, reduce the size.
- Recalculate on your current balance, include spread, and always round down.

## Practice

1. Pick a balance (demo is fine) and a risk percentage, and write both numbers at the top of your journal.
2. With the [position size calculator](tool:position-size), work out the size for three EUR/USD trades with 15, 30 and 60-pip stops. The money at risk must stay identical.
3. Redo the calculation including a 1.2-pip spread. How much does the size change?
4. Check your platform for the minimum lot and the step on your account. What's the widest stop at which you can still respect your risk?

?? What's the right order of the calculation? || Choose the lot size, then the stop, then the risk | Choose the risk, read the stop off the chart, work out the lots | Choose the tightest stop possible || 2 || The risk is decided first, the chart dictates the stop, and the lot size follows.
?? Balance 10,000, risk 1%, 20-pip stop on EUR/USD (10 per pip per lot): how many lots? || 0.20 | 0.50 | 1.00 || 2 || 100 ÷ (20 × 10) = 0.50 lots: 20 pips × 10 × 0.50 = 100.
?? Your calculation gives 0.017 lots. What do you do? || Round up to 0.02 | Round down to 0.01 | Open 0.10 || 2 || Always down: rounding up means risking more than you decided.
?? Why recalculate on the current balance? || To pay less spread | After losses the money at risk shrinks, so the slide slows down | To raise the size after every loss || 2 || Your size follows your balance, so losses get smaller when things go badly.`
    ),

    lesson(
      "drawdown-and-the-math-of-recovery",
      "Drawdown and the maths of recovery: why losing 50% is far worse than it sounds",
      "What drawdown is, why recovering always takes more than you lost, how to read an equity curve and which limits to set.",
      `**Drawdown** is the distance between your account's highest point and where it is now, as a percentage. If your account peaked at 10,000 and now sits at 8,500, you're in a 15% drawdown. It's the most honest measure of how much a system hurts: the final profit doesn't tell you what you went through to get it, but the drawdown does.

## The recovery trap

Here's the counter-intuitive bit. Losing 50% and then gaining 50% **doesn't put you back where you started**: from 100 you drop to 50, and 50% of 50 is only 25, so you're at 75. To get back to 100 you need to gain 100%. As a formula: to recover a loss of L% you need a gain of L ÷ (100 − L).

| Loss | Gain needed to break even |
|---|---|
| 10% | 11.1% |
| 20% | 25% |
| 30% | 42.9% |
| 40% | 66.7% |
| 50% | 100% |
| 60% | 150% |
| 70% | 233% |
| 80% | 400% |
| 90% | 900% |

Up to about 20% the climb back is reasonable. Beyond 40-50% it becomes a mountain: you have to make in a few months what took you a long time to lose, with a smaller account and a clouded head. That's why the first rule of risk management isn't "make money". It's **"don't dig a hole you can't get out of."**

## An equity curve, trade by trade

Take twelve trades risking 1% on a 10,000 account. The results in R-multiples: +2, −1, −1, +2, −1, −1, −1, +3, −1, −1, +2, −1. There are 4 winners out of 12, just a third, and yet the total is +9R −8R = **+1R**.

| Trade | Result (R) | Balance | Drawdown from peak |
|---|---|---|---|
| 1 | +2 | 10,200 | 0% |
| 2 | −1 | 10,098 | −1.0% |
| 3 | −1 | 9,997 | −2.0% |
| 4 | +2 | 10,197 | 0% |
| 5 | −1 | 10,095 | −1.0% |
| 6 | −1 | 9,994 | −2.0% |
| 7 | −1 | 9,894 | −3.0% |
| 8 | +3 | 10,191 | −0.1% |
| 9 | −1 | 10,089 | −1.1% |
| 10 | −1 | 9,988 | −2.1% |
| 11 | +2 | 10,188 | −0.1% |
| 12 | −1 | 10,086 | −1.1% |

The maximum drawdown is 3%. At 5% risk per trade, the exact same sequence would have produced a maximum drawdown of about 15%. Same results, different size. Risk per trade is the dial that sets how much pain you're willing to live with.

## Types of drawdown

- **Maximum drawdown:** the worst in the history of the account or system. It's the number to know before you start.
- **Current drawdown:** how far below the peak you are right now.
- **Duration:** how long you spend below the peak. A long drawdown is often more wearing than a deep one.

When you look at a backtest or a trader's stats, always ask for the maximum drawdown and how long it lasted. A system that promises big returns without showing its drawdown is hiding half the picture.

## Drawdowns are expected, not a failure

Even a system with a positive statistical edge goes through bad stretches, sometimes long ones. If your strategy has historically had a 10% maximum drawdown at 1% risk, it's normal to meet one like it live, and sooner or later one worse than the historical one. The right question isn't "how do I avoid it?" but "can my plan survive it, in money and in my head?"

## Limits to write into your plan

A limit written in advance beats a thousand good intentions in the middle of a storm. An example ladder, to adapt:

- **−5% from peak:** halve your risk per trade until you're back above −3%.
- **−10%:** stop trading for a few days and do a full review of your journal.
- **−15/−20%:** a long break, back to demo or minimum risk until you work out whether the problem is the system or your behaviour.

These aren't numbers to copy. They're a way of deciding **today**, clear-headed, what you'll do **tomorrow** when you're in trouble.

## In short

- Drawdown is the distance from your account's peak: it measures how much you really suffer.
- Recovery is asymmetric: −50% needs +100%.
- For the same sequence of results, a higher risk per trade produces a much deeper drawdown.
- Write your risk-reduction and stop-trading limits down in advance.

## Practice

1. Take your last 20 results (or invent them) and build the equity curve at 1% risk, then at 3%. Compare the two maximum drawdowns.
2. Work out what you'd need to recover losses of 15%, 35% and 55%.
3. Write your ladder of limits (−5%, −10%, −20%), with the concrete action for each.

?? How much do you need to get back to even after a 50% loss? || +50% | +100% | +75% || 2 || From 100 to 50, you have to double to get back to 100.
?? What does maximum drawdown measure? || The biggest profit | The worst drop from an equity peak to the next low | The widest spread || 2 || It's the historical pain of a system.
?? A strategy has a 10% historical maximum drawdown at 1% risk. At 3% risk on the same sequence, what should you expect? || The same 10% | A much deeper drawdown | A smaller one || 2 || Risk size scales drawdown: three times the risk gives roughly three times the drawdown or more, because of compounding.
?? Why write limits down in advance? || To decide clear-headed what to do when you're under stress | To impress people | You shouldn't, you decide on the day || 1 || You decide worse under stress: a written rule decides for you.`
    ),

    lesson(
      "losing-streaks-and-risk-of-ruin",
      "Losing streaks and risk of ruin: how many to expect",
      "The real odds of five, eight or ten losses in a row, and how risk per trade changes the chance of disaster.",
      `Almost everyone underestimates losing streaks. After three stops in a row we think "something's wrong". After five we're convinced the system is broken. Yet the maths says losing streaks are **normal**: they aren't a sign of a mistake, they're a property of chance. Knowing the numbers helps you stay calm when they arrive.

## How likely is a losing streak?

If each trade is independent with a win probability p, the chance that the next k trades all lose is (1 − p) to the power of k. But the question that really matters is a different one: **over a given number of trades, how likely are you to meet a streak of k losses in a row at least once?** Over 100 trades:

| Win rate | ≥5 losses in a row | ≥8 | ≥10 |
|---|---|---|---|
| 40% | 98% | 49% | 21% |
| 50% | 81% | 17% | 4.4% |
| 60% | 46% | 3.6% | 0.6% |

Take your time with these. Even a trader who wins 60% of the time has nearly a one-in-two chance of seeing five stops in a row in the next 100 trades. With a 40% win rate (perfectly normal for systems with a high reward-to-risk ratio), a run of eight losses turns up about once in every two sets of 100 trades, and a run of ten about once in five. (The figures come from an exact calculation assuming independent trades. In real markets there are stretches that favour your method and stretches that don't, so streaks can run longer.)

## What a losing streak does to your account

A run of losses doesn't wear down your balance in a straight line, because each loss is a percentage of what's left:

| Risk per trade | After 5 losses | After 10 | After 20 |
|---|---|---|---|
| 1% | −4.9% | −9.6% | −18.2% |
| 2% | −9.6% | −18.3% | −33.2% |
| 5% | −22.6% | −40.1% | −64.2% |
| 10% | −41.0% | −65.1% | −87.8% |

At 1% risk, ten losses in a row cost less than 10%: a bad patch, but the account is still standing. At 5%, the same ten losses take 40% off and you'd need almost +67% to recover. Position size is the most powerful lever you have over your own fate.

## Risk of ruin

**Risk of ruin** is the probability of losing so much of your account that you can't keep playing. It depends on three things: the risk per trade, the system's statistical edge (win rate and reward-to-risk ratio) and the number of trades.

A teaching simulation. A system with a 45% win rate and a 1:2 reward-to-risk ratio (so an expectancy of +0.35R per trade, a rather nice assumption). We run 20,000 paths of 500 trades and count how many hit a 50% drawdown at any point:

| Risk per trade | Paths that hit −50% |
|---|---|
| 1% | almost none |
| 2% | almost none |
| 5% | about 1.5% |
| 10% | about 16% |

Even with a **good** system, risking 10% per trade sends more than one path in six down to half its capital. And what if the system has no edge? With a 40% win rate and a 1:1 ratio (expectancy −0.2R) the simulation shows about 95% of paths hitting −50% even at 1% risk: **no amount of risk management turns a losing system into a winning one.** It can only buy time.

The exact figures depend on the assumptions (it's a simulation, not a forecast); the message holds up: risk per trade is what separates a system with an edge that survives from one that destroys itself.

## What to do when the streak arrives

1. **Check you followed your rules.** If you did, the losses are the cost of doing business. If you didn't, the problem is your execution, not the system.
2. **Don't change the system mid-streak.** With so little data you can't tell whether it works.
3. **Apply your written limits** (see the drawdown lesson): cut the risk or stop.
4. **Record your state of mind.** After five losses the biggest danger isn't the market, it's emotional: the urge to win it back.

## When it really is the system

The difference shows in the numbers: if your current drawdown is well beyond the maximum you saw in backtest and demo (say one and a half or two times as deep), or the stats of your last 50-100 trades are far from what you expected, then it makes sense to question the system. A short streak isn't enough to convict it.

## In short

- Losing streaks are normal: even at 60% wins, five stops in a row over 100 trades happen almost half the time.
- A streak hits your account in proportion to your risk per trade: 10 losses cost −9.6% at 1% risk and −40% at 5%.
- Risk of ruin climbs fast with risk per trade, even for systems with an edge.
- No risk management can rescue a system with no edge.

## Practice

1. In a spreadsheet, simulate 200 trades with a 45% win probability and 1:2 reward-to-risk (use a random function). Note the longest losing streak. Repeat five times.
2. Work out the effect of 8 losses in a row at 1%, 2% and 3% risk.
3. Write down what you'll do at the third, fifth and eighth consecutive stop.

?? At a 60% win rate, how likely are at least 5 losses in a row over 100 trades? || Under 1% | About 46% | About 99% || 2 || Even with a good win rate, runs of five losses show up often.
?? 10 losses in a row at 5% risk per trade cost about? || 10% | 40% | 50% || 2 || 0.95 to the power of 10 is about 0.60: −40% of your balance.
?? Can risk management save a system with no statistical edge? || Yes, with the right stop | No, it can only buy time | Yes, with high risk || 2 || With negative expectancy, the account falls anyway; low risk just slows the fall.
?? After 4 stops in a row, your first step is? || Double the lot size | Check you followed your rules and apply your written limits | Change strategy || 2 || A short streak proves nothing: check the execution first, then apply your limits.`
    ),

    lesson(
      "leverage-margin-and-total-exposure",
      "Leverage, margin and total exposure: the risk you can't see",
      "How margin and margin level work, why leverage isn't the same as risk, and how to add up the risk of correlated positions.",
      `Leverage is the most misunderstood topic in retail trading. Some people hear "high leverage" and think "high risk"; others blame it for every blown account. In reality leverage sets **how much margin the broker holds back**, not how much you can lose on a single trade: that's decided by the risk you set with your stop and lot size. The real danger of leverage is something else: it lets you open positions far bigger than your account, and that's where disasters start.

## Margin and leverage

When you open a position, the broker holds part of your balance as **margin** (a deposit as collateral). The margin required depends on the position's value (the notional) and the leverage:

**Margin = notional ÷ leverage**

:::example 0.40 lots of EUR/USD at 1.10
The notional is 0.40 × 100,000 × 1.10 = $44,000. At 1:30 leverage the margin is $1,467; at 1:100 it's $440; at 1:500 it's $88. In all three cases, with a 25-pip stop the planned maximum loss is the same: $100. The only thing that changes is how much of your capital is tied up.
:::

Higher leverage frees up margin, so you can do more things at once (including getting more things wrong). For retail clients in Europe, regulated brokers apply leverage limits (for instance 1:30 on major currency pairs) precisely to reduce the damage; where leverage is far higher, the client is usually registered with an entity outside those protections.

## Margin level and stop out

The broker constantly watches your **margin level**:

**Margin level = equity ÷ used margin × 100**

Equity is your balance plus the profit or loss on open positions. When the level falls below a threshold (margin call) the broker warns you; below an even lower one (stop out) it starts closing your positions, usually the biggest loser first, whether you like it or not. The thresholds depend on the broker, so look up your account conditions: they differ from one broker to the next.

If you respect your risk per trade and don't pile on too many positions, you'll never get anywhere near these levels. If you see them, it's almost always because you opened too much, too close together or too correlated.

## Total exposure

A 1% risk rule applies to **one** trade. But if you have three trades open at once, each risking 1%, you have 3% of your account in play. And if the three trades are correlated, the real risk can be close to that of a single big trade.

:::warning Correlated positions
Buying EUR/USD, GBP/USD and AUD/USD together is essentially **selling the dollar three times**. If the dollar strengthens, all three positions will lose at roughly the same time. Three 1% trades can behave like one 3% trade.
:::

Two practical rules:

- **Total open risk:** set a cap on the sum of risks across open positions (for example 3% for a cautious account) and never go over it.
- **One idea per currency:** if you already have a big exposure on one currency (say, long the dollar), don't stack more trades on the same idea, unless you split the risk between them.

## Positions that grow

Another trap is adding size while a trade is in profit, or averaging down (adding) on one that's losing. Adding to a winner can make sense if total risk stays within your limits and your stop moves to protect you. Adding to a loser means raising the bet on an idea the market is rejecting: it's one of the most common ways accounts get blown.

## Leverage as a way of life

A simple rule: your **effective leverage** (total notional ÷ account) should stay low. If with $10,000 you hold positions worth $200,000 in notional, your effective leverage is 20: a 5% move against you wipes out the account, even if the broker's maximum leverage is far higher. Working out your effective leverage tells you how exposed you really are.

## In short

- Margin is collateral: notional ÷ leverage. Leverage doesn't change a trade's maximum loss, it changes the margin tied up.
- The danger of leverage is opening positions that are too big, or too many at once.
- Margin level decides whether the broker closes your positions: with proper risk management you'll never see it.
- Add up the risks of your open positions, allowing for correlation, and set a cap.

## Practice

1. Work out the margin required for 0.50 lots of EUR/USD at 1.08 with 1:30 and 1:200 leverage.
2. List the pairs in your portfolio and, for each, which currency you're buying and which you're selling. Do any overlap?
3. Write the total open-risk cap for your plan.

?? Does higher leverage raise a single trade's maximum loss? || Yes, always | No, the maximum loss is set by stop and lot size | It depends on the day || 2 || Leverage changes the margin held, not the loss if your stop is respected.
?? Three buys on EUR/USD, GBP/USD and AUD/USD amount to? || Three independent ideas | Essentially one idea (short the dollar) repeated three times | A hedge || 2 || They're highly correlated: the real risk is close to that of one big position.
?? What is a stop out? || A stop you place yourself | The broker automatically closing positions when margin level is too low | An order type || 2 || It's the broker's protection, and it usually comes after excessive exposure.
?? Which habit is the most dangerous? || Moving a stop to breakeven | Averaging down on a losing position | Respecting your risk per trade || 2 || Raising the bet on a wrong idea is one of the fastest ways to blow an account.`
    ),

    lesson(
      "stop-loss-gaps-and-slippage",
      "Stop loss, gaps and slippage: when the loss is bigger than planned",
      "Where to put a stop, why you shouldn't move it, and what happens when price jumps: slippage, weekend gaps and news.",
      `A stop loss is your insurance: the point where you admit the idea was wrong. But it isn't an absolute guarantee. Understanding how it really works spares you nasty surprises, and tells you how much room to leave in your calculations.

## Where to put the stop

A stop makes sense if it sits where, **if price gets there, your idea is invalidated**. Not where it's convenient for keeping the lot size big, and not at some arbitrary distance ("20 pips for everything").

- **Beyond a structure:** for a buy, below the low that started the move; for a sell, above the high.
- **With a margin for noise:** price often pokes at a level before respecting it. Put your stop a little beyond it, not exactly on the level.
- **In proportion to volatility:** on a very choppy chart a 10-pip stop will get hit by noise alone. The ATR (average true range) gives you a feel for typical movement; stops smaller than one ATR are almost always too tight.

If the stop, placed where it belongs, forces a lot size too small to be interesting, the trade isn't worth taking. That's not a reason to tighten the stop.

## Never move the stop further away

Widening the stop as price approaches it ("I'll give it more room") is the error that turns a small loss into a big one. You can move a stop **only in your favour**: to lock in profit or to take it to breakeven once the trade has done its work. Never in the direction that increases the risk. If you want more room, you should have given it at the start and used a smaller lot size.

## A mental stop isn't a stop

A stop "in your head" doesn't exist when you need it: at the critical moment you'll find a thousand reasons to wait a little longer. A stop is an **order** sent to the broker along with the entry. The only exception is when a written plan prescribes different handling and you follow it to the letter.

## Slippage: when you're filled at a worse price

A stop loss is normally an order that becomes a market order once price is touched. If at that moment the market is moving fast or liquidity is thin, you get filled at a price **worse** than your stop. The difference is **slippage**.

:::example 3 pips of slippage
You hold 0.40 lots of EUR/USD with a 25-pip stop (planned risk: $100). Because of slippage you're filled 28 pips from your entry: the loss is 28 pips × $4 = $112, which is 12% more than planned.
:::

Slippage is normal, especially around news and market opens. You can't eliminate it, but you can **allow for it**: leave a safety margin in your calculations (risk a little under your limit) and avoid holding tight-stop positions in the minutes around high-impact news.

## Gaps: when price jumps

A **gap** is a jump in price between one close and the next open: typically over the weekend, but also after unexpected news. If the market reopens well beyond your stop, the order is filled at the first available quote, not at the level you wanted.

:::example Weekend gap
You hold 0.40 lots with a 25-pip stop. On Monday the market reopens 60 pips against you: your stop fills there. The loss is 60 × 4 = $240, or 2.4% instead of 1%.
:::

To reduce gap risk: close or cut positions before the weekend if you don't want to run it, don't hold oversized positions into unpredictable events, and remember that some brokers offer guaranteed stops, usually for a fee or with restrictions: check whether yours does, and on what terms.

## Real risk is a range

Treat your risk as a precise number when you plan, but know that the real loss will fall in a range: usually a little above the planned figure (spread and slippage), rarely far above (gaps). That's why risking 1% per trade is prudent and 10% is out of control: a single event can cost you two or three times what you planned.

## In short

- A stop goes where the idea is invalidated, with room for noise, not where it suits your lot size.
- Never move a stop further away; only in your favour.
- A stop is an order sent to the broker, not a promise to yourself.
- Slippage and gaps can cost more than planned: leave a safety margin and don't hold positions that are too big when risk is high.

## Practice

1. Pick three charts and, for a hypothetical trade on each, say where you'd put the stop and why (which condition invalidates the idea).
2. Work out what happens to your risk with 2 and 5 pips of slippage on a 20-pip stop.
3. Look back through your journal: how many times did you move a stop? In which direction?

?? Where does a stop belong? || At the same fixed distance for everything | Where, if price gets there, the idea is invalidated | Wherever lets you use a big lot size || 2 || The chart dictates the stop, not your wallet.
?? Can you widen a stop as price approaches it? || Yes, to give it room | No: a stop only moves in your favour | Only if you're sure || 2 || Widening it raises the risk and turns small losses into big ones.
?? What is slippage? || The spread | The difference between the expected price and the execution price | The swap cost || 2 || It happens mostly in fast markets or thin liquidity.
?? What can cost you more than planned over a weekend? || The spread | A gap at the reopening | Leverage || 2 || The market can reopen beyond your stop and the order is filled at the first available price.`
    ),

    lesson(
      "exits-partials-and-r-multiples",
      "Exits, partials and R-multiples: how to measure a trade without fooling yourself",
      "What an R-multiple is, how partial closes and breakeven work, and why a system is judged by expectancy, not by a single trade.",
      `In the beginner course you met the reward-to-risk ratio. Here we go further with the tool professionals use: the **R-multiple**. It's the simplest and most honest way to measure every trade, whatever the account size or the instrument.

## What R is

**1R is the loss you take if your stop is hit.** If you risk $100 per trade, 1R = $100. Every result is measured in R:

- stop hit: **−1R**
- closed at +$200 with $100 risked: **+2R**
- closed at breakeven: **0R**
- closed with a $50 loss: **−0.5R**

The big advantage is comparability: a +2R trade on a $1,000 account and one on a $100,000 account are the same result. And managing trades turns into simple arithmetic: the sum of your R tells you how the system's doing, regardless of size.

## Expectancy in R

Expectancy is the average result per trade, in R:

**Expectancy = (win probability × average R of wins) − (loss probability × average R of losses)**

With 40% winners at +2R and 60% losers at −1R: 0.4 × 2 − 0.6 × 1 = **+0.2R** per trade. Over 100 trades, on average +20R. With 50% winners at +1R: 0.5 − 0.5 = 0: no edge (and costs make it negative). Win rate on its own tells you nothing: it only matters in combination with the ratio of wins to losses.

## One take profit, or partial closes?

With a single target, every trade either hits the target or hits the stop (or goes to breakeven). With **partial closes** you take some of the position off at a first target and let the rest run towards a second. The most common setup: close 50% at +1R, move the stop to breakeven, and leave the other half heading for a more distant target.

:::example Three ways of managing the same system (made-up teaching numbers)
Over 100 trades the same setup reaches +1R 55% of the time and +3R 20% of the time.
**Single target at +1R:** 55 wins of +1R, 45 losses of −1R → +10R in total, +0.10R per trade.
**Single target at +3R:** 20 wins of +3R, 80 losses of −1R → −20R in total, −0.20R per trade.
**Partial:** 45% lose (−1R each = −45R); 55% reach +1R: on half the position you bank +0.5R (+27.5R in all); of those 55, twenty reach +3R on the second half (+1.5R each = +30R) and 35 come back to breakeven (0R). Total: −45 + 27.5 + 30 = **+12.5R**, or +0.125R per trade.
:::

The numbers are invented to explain the mechanism: in real life you estimate them from your own data. The point is that choosing between a single target and partials changes the **shape** of your results (more small wins, fewer long losing streaks), and you judge it by expectancy, not by "feels better". Partials don't magically improve a system: they redistribute the result and usually reduce variability, which helps psychologically.

## Breakeven: protection or a choke?

Moving your stop to breakeven after an initial move in your favour removes any chance of losing on that trade. But it has a cost: price often pulls back toward your entry before moving on, and a breakeven set too early will knock you out at zero just before the move you were waiting for. There's no universal rule: what matters is deciding it **in advance**, writing it down, and measuring in your journal whether, for your system, breakeven improves or hurts expectancy.

## Emotional exits

Closing a winner "because there's something in it already" or holding a loser "because it'll come back" are emotional decisions, not system ones. A good exit is one of these three:

1. **The planned target** has been reached.
2. **The stop** has been hit.
3. **A written invalidation condition** in your plan has occurred (for example, the structure that got you in has broken).

Everything else is emotional noise. If you often close before the target or move the target, log it in your journal with the reason: you'll find out what it costs you.

## Sample size matters

An expectancy calculated over 10 trades tells you nothing: the statistical error is huge. You need dozens, ideally hundreds, of trades under fixed rules to say whether a system works. A single trade, win or lose, proves nothing about the system or about you.

## In short

- 1R is your initial risk: every result is measured in multiples of R, whatever the account size.
- Expectancy in R is the average result: that's the number that matters, not the win rate.
- Partial closes and breakeven change the shape of your results: decide them in advance and measure them.
- Exit on target, stop or written invalidation, not on emotion.

## Practice

1. Take your last 30 trades (demo is fine), express each in R and work out the expectancy.
2. Write down your exit rule: target, partials, when you move the stop.
3. For your next 20 trades, note each time whether you followed the rule and what the result would have been had you followed it to the letter.

?? What does +2R mean? || A gain of 2 pips | A gain equal to twice the initial risk | A 2% gain || 2 || R is the initial risk: +2R is twice what you risked.
?? 40% winners at +2R and 60% losers at −1R: expectancy? || −0.2R | 0R | +0.2R || 3 || 0.4 × 2 − 0.6 × 1 = +0.2R per trade.
?? Do partial closes always improve a system? || Yes, always | No: they change the shape of results and must be measured by expectancy | No, they're always harmful || 2 || They redistribute the result and often reduce variability, but improving expectancy isn't guaranteed.
?? Which exit is emotional? || The planned target | Closing a winner because there's something in it already | The stop being hit || 2 || Exits should come from a target, a stop or a written invalidation.`
    ),
  ],
};
