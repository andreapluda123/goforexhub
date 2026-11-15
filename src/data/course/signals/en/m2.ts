import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Module 2 — Managing and checking",
  summary: "Multiple take profits and breakeven, how to read every update, what to do if you're late or get several signals, and how to check your results honestly.",
  lessons: [
    lesson(
      "multiple-take-profits-and-breakeven",
      "Multiple take profits and breakeven: managing the position",
      "How to replicate a signal's targets, what moving the stop to breakeven means, and why you should pick one rule and apply it to every trade.",
      `A signal with several take profits poses a question: how do I manage the position along the way? There's no single answer, but there is a right way to answer: **pick a rule, write it down, apply it every time and measure the results.** Changing your management on every trade, depending on your mood, is the best way never to find out whether your method works.

## The options

For a signal with three targets you can:

| Option | How it works | Pros | Cons |
|---|---|---|---|
| **A single target** (TP1, TP2 or TP3) | The whole position closes there | Simple, clear rules | TP1 is often close: you make little; TP3 is far: it's rarely hit |
| **Proportional partials** | For example half at TP1, the rest at TP2 or TP3 | You bank early and let some run | Needs divisible lot sizes |
| **All three, split** | A third per target | You follow the signal exactly | Needs larger lot sizes |

In the risk lessons you saw with numbers that partial closes **change the shape of your results**: more small wins, fewer long losing streaks. They don't magically improve expectancy, but they make the journey easier to live with. Choose what's sustainable for you.

## Breakeven

Moving the stop to your entry price (breakeven) after the trade has moved in your favour means that, from then on, you can't lose on that position (spread and slippage aside). When the team's traders announce "stop to breakeven", this is exactly what they're doing.

Breakeven has a cost: price often pulls back toward your entry before moving on, and a stop at breakeven takes you out at zero just before the expected move. That's normal and part of the method: **a small share of trades will return to breakeven after having been in profit.** You have to budget for it, not experience it as an injustice.

:::key Follow the traders' updates
If the signal calls for moving to breakeven after TP1, your plan is to replicate it. Don't do it early "to be safe" and don't delay it "to let it breathe": every deviation changes the reward-to-risk ratio you accepted and makes your results impossible to compare with the stated ones.
:::

## A written rule, as an example

One possible set-up (adapt it):

1. Enter with the lot size worked out on the worst case, split into two orders.
2. **Order A** (half): take profit at TP1.
3. **Order B** (half): take profit at TP2 (or TP3, depending on what you want to measure).
4. When TP1 is hit, you move order B's stop to breakeven, as indicated by the update.
5. You don't intervene in any other way, unless the traders post an update.

With a small lot (say 0.02) you might only have one order: then you pick a single target, and **you pick it once and for all.**

## Where you move the stop: the details

- The move to breakeven is at the **entry price**, or a touch beyond it to cover spread and costs (a couple of points on gold, a couple of pips on currencies).
- Remember you have to move the stop on **each** separate order. Forgetting one is common: check every position.
- If you split across three orders, after TP1 move all the others to breakeven.

## Manual closes: when yes and when no

Sometimes the traders announce an **early close** (for example, "we're closing here, the situation has changed"): in that case you close as indicated. What you shouldn't do is close **on your own initiative** because you're afraid of losing the profit, or hold on because you're hoping. Emotional exits are exactly what a written plan is there to prevent.

## In short

- Pick one management rule (a single target or partials), write it down and apply it to every signal.
- A stop at breakeven removes the risk of loss on the position, but sometimes takes you out at zero before the expected move: it's part of the method.
- Follow the traders' updates without anticipating or delaying.
- Check the stop has been moved on all your open positions.

## Practice

1. Write your management rule in five lines, with the number of orders and where you put the targets.
2. Over the next month, apply it without exception to every signal you take.
3. At the end, compare the result in R with what you'd have got with a single target.

?? Why pick just one management rule? || To click less | So you can measure whether the method works | Because the broker requires it || 2 || If you change every time you'll never know what's producing the results.
?? What does moving the stop to breakeven mean? || Closing the trade | Moving the stop to the entry price: you can't lose on that position any more | Doubling the lot || 2 || From then on the worst case is a breakeven (costs aside).
?? If you have three orders, what do you do after TP1? || Leave them | Move the stop to breakeven on all the remaining orders | Close everything || 2 || Forgetting one is very common: check every position.
?? Breakeven can take you out at zero before a move. Is that a mistake? || Yes, never use it | No, it's a normal cost of the method and you budget for it | Yes, the broker gets it wrong || 2 || Price often pulls back toward the entry before moving on.`
    ),

    lesson(
      "reading-the-updates",
      "Reading the updates: what to do at every message",
      "What each kind of update means (take profit hit, stop to breakeven, early close, all targets, stop hit) and the right action for each.",
      `After the signal, the most important part begins: **the updates.** They're the messages that say what's happened to the trade and what to do. Many traders lose money right here: they read half-heartedly, jump the gun or forget. Knowing what each update means and what action it calls for saves you from silly mistakes.

## The kinds of update

| Update | What happened | What you do |
|---|---|---|
| **TP hit** (TP1, TP2...) | Price reached a target | If you have an order with that take profit, the broker has already closed it. Check you've carried out any linked instruction (for example the move to breakeven) |
| **Stop to breakeven** | The traders move the stop to the entry price | Move the stop on your remaining positions to the entry price (with a small margin for costs) |
| **Early close** | The traders close before the targets | Close your remaining positions. If you have pending orders that haven't triggered, cancel them |
| **All targets hit** | The signal has finished successfully | Check everything is closed and record the result |
| **Stop hit** | Price reached the stop: the idea was wrong | Check the position is closed (if you set the stop, it is). Record the loss and **don't react** with a new trade |

## When the updates arrive

Updates arrive in the middle of the night or while you're at work. That's why there are two checks:

1. **Before you enter** you need to know whether you'll be able to follow them (checklist, point 5).
2. **Your orders must protect you even when you're not watching:** a stop and take profit entered straight away do the basic job even if you miss an update.

The notification is a help, not your only defence: your stop at the broker is.

## The pending-order case

A classic mistake: the signal was a limit order, price went straight to TP1 without triggering yours, and "TP1 hit" arrives. If your order is still pending, **cancel it**: for you, that trade didn't happen, and if it triggered now you'd be entering a trade that's already over, at a terrible ratio.

## Updates you can't carry out in time

You may read "stop to breakeven" late, with price already back and the position closed by the original stop. It happens, and it's part of the game: it's neither your fault nor the traders', it's the cost of not always being in front of a screen. If it happens often, use rules that don't need constant presence (orders with a stop and targets entered straight away, fewer simultaneous trades, only the hours you can follow).

## How to log the updates

In your journal, for each signal you took, note:

- the time and price of your entry, compared with the signal;
- each update received and **whether and when you acted on it**;
- the final result in R and whether you followed the plan (yes/no).

Over time you'll find out what delays cost you and whether you should change your management rules.

## Losses are part of the game

Stops hit are announced like any other update: the rooms don't hide losses. That's deliberate: a service that only shows wins gives you no real idea of what to expect. Budget for the fact that **a good share of signals will end in a stop**, and that it's the ratio between wins and losses, not the single trade, that makes the result.

## In short

- Every update has a precise action: read them calmly and always respond the same way.
- A stop and take profit at the broker protect you even when you're not watching.
- If the pending order hasn't triggered and the signal has moved on, cancel it.
- After a stop, don't react: record it and follow your rules.

## Practice

1. Write the table of updates on a sheet with the action for each in your plan.
2. For the next five signals, log each update and how long it took you to act on it.
3. Ask yourself: if I received the update while at work, what would happen to my position?

?? "TP1 hit" arrives and your limit order never triggered. What do you do? || Leave it | Cancel it: for you, that trade didn't happen | Move it || 2 || If it triggered now you'd be entering a trade that's already over, at a terrible ratio.
?? "Early close" means? || The signal is unchanged | The traders close before the targets: I close my remaining positions | I should raise the lot size || 2 || Follow the update and cancel any pending orders that haven't triggered.
?? After a stop hit, your first step is? || Open another trade straight away to recover | Record the loss and follow your rules | Move the next trade's stop || 2 || Reacting on impulse is revenge trading.
?? Why enter the stop and take profit straight away at the broker? || To pay less | Because they protect you even when you're not watching the updates | To trigger the notifications || 2 || The notification is a help; the stop at the broker is the real defence.`
    ),

    lesson(
      "arriving-late-and-multiple-signals",
      "Arriving late and several signals at once: two situations to plan for",
      "When a signal has expired for you, how to decide with a numeric rule, and how to handle several signals or opposing ones without doubling your risk.",
      `Sooner or later it'll happen: you read the signal ten minutes late, or two arrive at the same moment, or two rooms give you opposite readings on gold. In these moments instinct is almost always wrong. Better to have a rule decided in cold blood.

## Arriving late: is the signal still valid?

Price moves, and a signal taken late isn't the same signal: the risk (distance to the stop) goes up and the target gets closer, so the ratio gets worse.

:::example Teaching example (made-up numbers)
Signal: SELL at market on XAUUSD, entry 3984, stop 3996 (12 points), TP1 3970 (14 points, 1.2R ratio), TP3 3940 (44 points, 3.7R).
You read the signal when price is already at 3978, six points on. If you enter now, the stop stays at 3996: you risk **18 points**. TP1 is 8 points away (**0.4R**) and TP3 is 38 points away (**2.1R**). Same signal, same stop, but the ratio to TP1 has gone from 1.2R to 0.4R: you're risking 18 to make 8.
:::

The conclusion is clear: **the later you are, the worse the deal.** Here's a numeric rule to set (adapt the numbers to your style):

- Recalculate risk and ratio **from the current price**.
- If the ratio to TP1 drops below a threshold (say 0.8R), or if price has already covered more than a quarter of the distance to TP1, **you don't enter.**
- You don't change the stop to make the numbers work, and you don't chase with a bigger lot.

A signal skipped for lateness isn't a lost opportunity: it's a trade that, on current terms, doesn't fit your rules.

## Several signals at the same time

Two or three simultaneous signals can look like three opportunities; they're often triple the risk. Check:

- **Total open risk:** does the sum of risks respect your cap? If your cap is 3% and you already have 2% open, the new trade has to fit within 1% or you skip it.
- **Correlation:** two gold signals in the same direction are almost the same trade; a buy on EUR/USD and a buy on GBP/USD are both "short the dollar".
- **Priority:** if you can't take them all, pick the ones that best fit your checklist, or the ones from the room you follow most.

## Opposing signals

If you have access to more than one gold room, one may give a buy while the other gives a sell (different approaches, different horizons). What do you do?

- **Don't take both** unless you understand what you're doing: two opposite positions on the same instrument largely cancel your exposure but **pay the spread twice**, and double the complexity.
- **Choose a reference room** for gold, the one best suited to your style and schedule, and follow it consistently for a trial period: only then can you evaluate its results.
- If the signals genuinely conflict and you have no rule, **skip.**

## At work, at night, travelling

If a market signal arrives when you can't follow it, **you don't take it.** If it's a limit order with the stop and targets entered straight away, you can leave it with an expiry, knowing you might miss an update. Decide in advance the hours you trade and keep notifications on only for those; the rest is time when you're not a trader.

## Don't try to make up for what you skipped

A skipped signal that then goes to target hurts: that's FOMO. Remember you applied a rule: some skipped signals would have hit target, others would have been stopped out. If you want to know whether skipping pays, log the signals you skipped too, along with **what would have happened**: after a large sample you'll know whether the lateness rule protects you or not.

## In short

- A late signal has a worse ratio: recalculate from the current price and use a numeric threshold.
- More signals means more risk: check total open risk and correlations.
- Opposing signals on the same instrument: choose a reference room or skip.
- If you can't follow the trade, you don't take it.

## Practice

1. Set your lateness threshold (minimum ratio to TP1 and maximum share of the distance already covered).
2. Write your open-risk cap and what you do if a new signal would breach it.
3. For two weeks, log skipped signals in your journal too, with the reason and how they turned out.

?? A signal arrives late. What really matters? || That the traders are good | The reward-to-risk ratio recalculated from the current price | Your mood || 2 || The later you are, the worse the deal.
?? Two gold signals, both buys, at the same moment. They are? || Two independent ideas | Largely the same exposure: add up the risks | A hedge || 2 || Correlation means the risks add up.
?? One room says buy and another says sell on gold. What do you do? || Take both | Choose a reference room, or skip if you have no rule | Double the lot || 2 || Opposite positions pay the spread twice and cancel the exposure.
?? How do you check whether the lateness rule pays? || Trust it | Log skipped signals too, and what would have happened, over a large sample | It can't be checked || 2 || Only data tells you whether the rule protects you.`
    ),

    lesson(
      "checking-results-honestly",
      "Checking your results honestly: your numbers matter more than the stated ones",
      "How to measure your real result on the signals, include costs, avoid cherry-picking the good trades, and stay clear-eyed about the service's conflict of interest.",
      `After a few weeks you'll have a question in your head: **does it work?** To answer honestly, looking at the last month or the best trade isn't enough. You need a simple method and a healthy dose of scepticism, including towards this service.

## Your result isn't the stated one

Signals carry a reward-to-risk ratio stated by the trader. Your real result can differ, for many reasons:

- a different **execution price** (zone, lateness, slippage);
- the **spread and commissions** on your account;
- **management:** did you follow the targets and breakevens, or improvise?
- **skipped signals,** or ones taken late;
- **different lot sizes** because of a small account.

That's why the only number that counts is **yours**, recorded in your journal.

## Record everything, not just the nice trades

The most common mistake is selection: you remember and show only the winners. For an honest result:

1. Log **every signal** received, taken or skipped.
2. For **taken** ones: entry price, lot size, exit, result in R, costs, whether you followed the plan.
3. For **skipped** ones: the reason and what would have happened.

After a decent sample you can calculate two expectancies: that of the signals you took and that of all the signals (had you followed them by the plan). The difference tells you what your execution is worth.

## An account example, with costs

:::example Ten signals taken (made-up numbers)
Results in R: +1.2 · −1 · +2.1 · −1 · −1 · +0.5 · +3 · −1 · 0 · +1.4.
Total: **+4.2R**, expectancy **+0.42R** per trade, with 5 winners out of 10.
Now costs: if spread and slippage average 0.1R per trade, take off 1R in all: **+3.2R**, or **+0.32R** per trade. The real result is about a quarter lower than the gross.
:::

Two caveats: ten trades prove nothing (the statistical error is huge; you need dozens or hundreds of trades), and costs add up: the more you trade, the more spread and commission you pay. Always include them.

## Past results guarantee nothing

Even an excellent period doesn't say the next one will be. Markets change and traders go through good and bad stretches; a serious service doesn't promise results. Signals are **trading opinions**: they can go wrong and will go wrong, even in streaks. The right question isn't "how much will I make?" but "can I withstand the worst that can happen at my risk level?".

## The conflict of interest, spelled out

The service is free because the partner broker pays the site a commission on the volume clients trade. That means the site has a financial interest in activity on your account. A simple thing follows for you: **don't trade more than your plan says.** If you notice yourself opening off-plan trades just "to keep the account active" or so you don't miss a signal, you're hurting yourself. The access conditions ask for a minimum level of activity; that's no reason to break your rulebook: if you can't respect both, you can give up the rooms. The account stays yours and the rest of the academy stays open.

## When to stop

Stop and review everything if:

- your drawdown goes past the limits written in your plan;
- you break your rules more than once a week;
- you notice you're trading to win it back, out of anxiety about missing signals, or to keep the account active;
- you're using money you can't afford to lose.

Stopping trading for a while isn't a failure: it's risk management, the very thing this whole course is about.

## In short

- The only result that counts is yours, in R and after costs.
- Log all signals, taken and skipped: no cherry-picking the nice trades.
- A small sample proves nothing; past results don't guarantee future ones.
- The service has a declared conflict of interest: don't trade more than your plan.

## Practice

1. Prepare a sheet with all the month's signals, including skipped ones, with the reason and a hypothetical outcome.
2. Calculate the expectancy in R of the signals you took, before and after costs.
3. Write down the three conditions in which you'd stop and review your plan.

?? Which number really counts for you? || The one stated by the traders | Your real result, in R and net of costs | The overall win rate || 2 || Execution, spread and management make the difference.
?? Why log skipped signals too? || Out of guilt | To know whether skipping protected you, without cherry-picking the good trades | Because the broker asks || 2 || It avoids selection and measures the value of your rules.
?? Do ten positive trades prove the method works? || Yes | No: the sample's too small | Yes, if they're in a row || 2 || You need dozens or hundreds of trades.
?? What do you do if you notice you're trading off-plan just to keep the account active? || Carry on | Stop, review the plan and remember you can give up the rooms | Raise the lot size || 2 || Your plan comes before the required activity.`
    ),
  ],
};
