import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Module 1 — From message to trade",
  summary: "How a signal is built, what to check before you enter, how to size the position and how to place your orders without improvising.",
  lessons: [
    lesson(
      "anatomy-of-a-signal",
      "Anatomy of a signal: the alert, the card and the updates",
      "What each part of a room signal means: the opening alert, instrument, order type, entry zone, stop, take profits, stated ratio and updates.",
      `A signal is a **trading opinion** from the team's traders: it says where, in their view, it makes sense to enter, where the idea is wrong and where to take profit. It isn't a guarantee and it isn't financial advice: it's you who decides whether to act on it, with what risk, and whether it fits your limits. To use it well you need to be able to read every part of it. The examples in this lesson use made-up numbers for teaching purposes.

## The three parts of a room signal

In the rooms every trade comes in three moments, and everything you see is plain text:

1. **The opening alert:** a short line like "XAUUSD SELL NOW" (or "BUY NOW"). It tells you the traders are about to enter and in which direction. It isn't enough to trade on: it's an alarm to get you ready.
2. **The signal card:** it arrives right after and carries all the data you need to execute the trade.
3. **The updates:** during the life of the trade they tell you what's happening (take profit hit, stop moved, early close, stop hit).

## The fields on the card

| Field | What it means |
|---|---|
| Instrument | What's being traded (XAUUSD, a currency pair...) |
| Direction | BUY (a bet on a rise) or SELL (a bet on a fall) |
| Order type | Market (right now at the current price), limit (waits for a better price) or stop (enters when price breaks a level) |
| Entry | A single price, or a **zone** (for example 3982–3986) |
| Stop loss | The price beyond which the idea is wrong: you exit with a loss |
| Take profit | One or more targets (TP1, TP2, TP3...) |
| Stated ratio | The reward-to-risk ratio the trader estimates for the trade |

:::key The ratio is stated, not verified
The reward-to-risk ratio shown is the trader's estimate: it's neither a result nor a promise. The real ratio depends on the price you actually get filled at, on spread, and on how you manage the exit.
:::

## A full example, step by step

:::example Teaching example (made-up numbers)
**SELL LIMIT XAUUSD** · entry 3982–3986 · stop 3996 · TP1 3970 · TP2 3958 · TP3 3940.
The signal says: wait for price to rise into the 3982–3986 zone and sell there; if price goes above 3996 the idea is wrong; the targets are 3970, 3958 and 3940.
:::

Now look at what changes depending on where you get filled inside the zone. The risk is the distance to the stop; the targets are measured from your entry price:

| Filled at | Risk (points) | TP1 | TP2 | TP3 |
|---|---|---|---|---|
| 3986 (top of zone) | 10 | 16 pts = 1.6R | 28 pts = 2.8R | 46 pts = 4.6R |
| 3984 (middle) | 12 | 14 pts = 1.2R | 26 pts = 2.2R | 44 pts = 3.7R |
| 3982 (bottom of zone) | 14 | 12 pts = 0.9R | 24 pts = 1.7R | 42 pts = 3.0R |

The same signal offers very different ratios depending on your entry point: at the bottom of the zone, TP1 is worth less than 1R. That's why the **zone** matters, and why you size on the worst case (you'll see how in the sizing lesson).

## The order type changes everything

- **Limit:** you place a pending order at a better price than the current one. It may never trigger (if price doesn't get there). If it does, the entry is at the price you wanted.
- **Market:** you enter right now at the current price. It's faster but suffers from spread and slippage.
- **Stop (breakout):** you enter when price breaks a level; it usually means getting in while price is running.

A limit order that didn't fill means **the trade didn't happen**: it's not a loss and you shouldn't chase it.

## What a signal does NOT contain

- No lot size: that depends on your account and your risk.
- No guarantee that price will do what's expected: that's what the stop is for.
- No chatter and no images: the rooms show only what you need to act.
- No obligation to take it: you can skip it, and you should if it doesn't fit your rules.

## In short

- A signal is a trading opinion in three moments: alert, card, updates.
- Always read instrument, direction, order type, zone, stop and targets.
- The reward-to-risk ratio is stated by the trader: yours depends on your fill price.
- A limit order that didn't trigger isn't a loss: the trade simply didn't happen.

## Practice

1. Take the example signal and work out the risk and ratios for a fill at 3985 and at 3983.
2. Write the signal in your own words: where you enter, where you're wrong, where you take profit.
3. Check how a limit order looks on your broker's platform and where the stop and take profit go.

?? What is the opening alert? || The full signal | A short line saying the traders are about to enter, and in which direction | An update || 2 || It gets you ready: the full signal follows right away.
?? The stated reward-to-risk ratio is? || A guaranteed result | The trader's estimate, not verified | Calculated by the broker || 2 || The real ratio depends on your fill price and management.
?? A limit order didn't trigger. What does that mean? || You lost | The trade didn't happen: it's not a loss | You must enter at market || 2 || If price doesn't reach the zone, you don't enter.
?? Why does the entry zone matter? || It doesn't | Because the reward-to-risk ratio changes depending on where you get filled | Because the broker changes || 2 || The same signal offers different ratios at the top and bottom of the zone.`
    ),

    lesson(
      "before-you-enter-the-checklist",
      "Before you enter: the sixty-second checklist",
      "Six quick checks that tell you whether you can take the signal within your plan, and when it's better to skip it.",
      `The signal's here and the notification made you jump. This is the most dangerous moment: urgency pushes you to hit the button without checking anything. The answer is a **short, fixed checklist** you run every time, in sixty seconds. It isn't bureaucracy: it's what separates an orderly execution from an impulse.

## The six checks

**1. Am I within my limits?**
Have you already hit your maximum daily loss or maximum number of trades? If so, this signal isn't for you today. No signal is worth more than your rulebook.

**2. How much risk do I already have open?**
Add up the risk on your open positions. Does this trade push you over your cap? Watch for correlations: several gold trades, or several dollar trades, are largely the same idea.

**3. Is price still where it should be?**
If the signal is a limit order, is price still below (for a sell) or above (for a buy) the zone? If it's already inside the zone or beyond it, the lateness rule applies (lesson 7). If it has already moved a meaningful way toward the first target, the setup has expired.

**4. Spread and news.**
Look at the current spread: is it normal for the instrument? If it's unusual (say twice the usual) or high-impact news is about to hit, you risk a worse fill. Check the times on the economic calendar.

**5. Can I carry out the whole plan?**
The whole plan needs: an entry order, a stop loss and take profit entered **straight away**, and the ability to follow the updates. If you're in a meeting, driving or about to fall asleep, you can't: skip the trade or use pending orders with an expiry only.

**6. What's the lot size?**
Work it out with the formula (next lesson) or with the [position size calculator](tool:position-size). Never by eye.

:::key The golden rule
If even one check fails, **you don't enter.** Missing a signal costs nothing; entering badly can cost a lot.
:::

## Why sixty seconds is enough

The first time it will take you five minutes, which isn't good because the signal expires. But after ten repetitions the checklist becomes automatic. Put it on a sheet or in a phone note and keep it handy. The point is to create a **gap** between the impulse and the action, and fill it with yes/no questions.

## When to skip a signal (and not feel guilty)

Skip without hesitating if:

- you've hit a limit in your rulebook;
- you can't follow the trade (work, travel, sleep);
- you're in an altered emotional state (anger after a stop, euphoria after a win);
- price has already moved beyond the zone;
- the spread is out of the ordinary;
- you don't understand some part of the signal.

A professional doesn't take everything: they take what fits the rules. You don't have to "make up" for what you skipped: there are plenty of signals, and you have one discipline.

## About your emotional state

One extra question worth its weight in gold: **how am I right now?** After a heavy loss, or after a win that makes you feel invincible, decisions get worse. If you notice urgency, anger or euphoria, treat the signal as if it hadn't arrived.

## In short

- A fixed sixty-second checklist prevents impulsive executions.
- Check limits, open risk, price, spread and news, whether you can execute everything, and lot size.
- If a check fails, you don't enter. Skipping a signal costs nothing.
- Your emotional state is a check too.

## Practice

1. Write your checklist in six lines, adapted to your plan, and keep it handy.
2. Simulate a signal arriving and fill it in in under a minute, timing yourself.
3. Look back at your last trades: in how many should you have skipped the signal, and why?

?? What do you do if a checklist item fails? || Enter anyway with a smaller lot | Don't enter | Enter after five minutes || 2 || Skipping a signal costs nothing.
?? Why do you need a checklist? || For bureaucracy | To create a gap between impulse and action | To slow down the broker || 2 || It cuts down impulsive executions.
?? What does "can I carry out the whole plan" mean? || Having read the signal | Being able to enter the order, stop and take profit straight away and follow the updates | Having a big account || 2 || You don't enter without a stop in place.
?? You're euphoric after three wins. What do you do with the new signal? || Raise the lot size | Treat it with caution or skip it, because your emotional state distorts decisions | Enter twice || 2 || Euphoria is a bias: it raises your risk for no reason.`
    ),

    lesson(
      "sizing-a-signal",
      "Sizing a signal: from the entry zone to the stop",
      "How to work out the lot size from the worst case in the zone, with examples on gold and currencies, and how to split the position across take profits.",
      `The signal doesn't contain a lot size, and it can't: it depends on your account and the risk you've chosen. You know the formula from the risk course: lots = money at risk ÷ (stop distance × value per point). Here we apply it to room signals, where the entry is often a **zone** and there's more than one take profit.

## Rule one: size on the worst case

If the signal gives you an entry zone, you don't know where inside it you'll be filled. To avoid risking more than planned, size the lot using the edge of the zone **furthest from the stop**: that's the case where you risk the most.

:::example Gold (teaching numbers)
SELL LIMIT XAUUSD, entry 3982–3986, stop 3996. For a sell, the edge furthest from the stop is 3982 (14 points from the stop); 3986 is 10 points away.
Balance $10,000, risk 1% = $100. On gold a standard lot is usually 100 ounces: a $1 move is worth $100 per lot (check the contract specification on your platform).
Lots = 100 ÷ (14 × 100) = 0.0714, **rounded down to 0.07 lots**.
If you're filled at 3982 and the stop triggers: 14 × 100 × 0.07 = $98. If you're filled at 3986: 10 × 100 × 0.07 = $70. In neither case do you go over the planned $100.
:::

## On currencies

The reasoning is identical; only the pip value changes. On EUR/USD a pip is worth about $10 per standard lot. With $100 at risk and a 25-pip stop: 100 ÷ (25 × 10) = 0.40 lots. On pairs where the second currency isn't the dollar (for example GBP/CHF) the pip value is expressed in that currency and has to be converted into your account currency: use the [position size calculator](tool:position-size) and check the pip value in your platform's specifications.

## Spread and the effective stop

If you're short, your stop triggers when the **ask** price reaches the level: the spread works against you. With short stops, add the spread to the distance, or leave a margin in the lot size (risking a little less than your limit).

## Splitting the position across take profits

A signal with three targets suggests not closing everything at one point. To replicate that you need several orders with the same stop and different take profits, so you need **divisible lot sizes**:

| Total lot | Possible split |
|---|---|
| 0.06 | 0.02 + 0.02 + 0.02 |
| 0.07 | 0.03 + 0.02 + 0.02 |
| 0.10 | 0.04 + 0.03 + 0.03 |
| 0.03 | can't split into three with a 0.01 step: use two targets (0.02 + 0.01) or just one |

With a small account you often can't split in three. That's fine: choose to follow two targets or one, **but choose once and for all** and apply the same rule to every signal, otherwise you'll never be able to evaluate your results.

## What if the minimum lot makes you risk too much?

If even the minimum lot (0.01) risks more than your limit (wide stop, small account), there are two ways out: **skip the signal**, or, only if you're fully aware of it, accept a bigger risk and **record it in your journal**. Don't pretend it's still 1%: risk management only makes sense if the numbers are true.

## The most common mistake

Copying "someone else's" lot size, or always using the same lot. The right lot is the one that, with the stop on **this** signal, risks the percentage **you** decided on.

## In short

- The signal doesn't contain the lot size: you work it out with your own risk.
- With an entry zone, size on the edge furthest from the stop.
- Lots = money at risk ÷ (stop distance × value per point), rounded down.
- To split across take profits you need divisible lots; choose one rule and always apply it.

## Practice

1. With your own balance and risk, work out the lot size for the example signal (zone 3982–3986, stop 3996).
2. Work out how to split it across the three take profits, or decide how many targets to follow with your account.
3. Calculate what you'd lose in the worst-case and best-case fill.

?? With an entry zone, which price do you size on? || The one closest to the stop | The edge furthest from the stop (worst case) | Always the average || 2 || That way the risk never exceeds your chosen limit.
?? Balance 10,000, risk 1%, 14-point stop on gold ($100 per point per lot): lots? || 0.07 | 0.14 | 0.70 || 1 || 100 ÷ (14 × 100) = 0.0714 → 0.07 rounded down.
?? The minimum lot makes you risk more than your limit. What do you do? || Pretend it's still 1% | Skip the signal, or knowingly accept it and record it in the journal | Remove the stop || 2 || The numbers have to be true.
?? Why choose one take-profit rule and always apply it? || To do less work | So you can evaluate your own method's results | Because the broker wants it || 2 || Without a fixed rule you measure nothing.`
    ),

    lesson(
      "entering-limit-market-and-zones",
      "Entering: limit orders, market orders and entry zones",
      "How to place the order correctly, what to do with an entry zone, and how to handle slippage and the expiry of pending orders.",
      `You've checked, you've sized the trade: now it's time to place the order. This is a technical stage where trivial, expensive mistakes get made: forgetting the stop, getting the direction wrong, leaving a pending order live for days. Always go through it in the same order.

## The order-entry sequence

1. **Instrument and direction:** double-check it's the right instrument and the right direction (buy or sell). It sounds obvious, but getting it wrong is far easier than you'd think when you're in a hurry.
2. **Order type:** limit, market or stop, as stated in the signal.
3. **Volume:** the lot size you worked out.
4. **Entry price** (for limit and stop orders).
5. **Stop loss and take profit,** entered **straight away**, in the same order window.
6. **Expiry** for pending orders.
7. **Check the preview** before sending: price, stop, target, volume.

Absolute rule: **no position without a stop.** If for some reason you can't set it, you don't enter.

## Limit orders: patience and expiry

A limit order waits for price. That's an advantage (you enter at a better price) and a risk (you're left with a live order while conditions change). So:

- **Set an expiry** (for example the end of the session, or a few hours). A forgotten order can trigger days later, in a context that has nothing to do with the signal any more.
- **Cancel it if the setup is invalidated:** if price heads for the first target without filling you, or an update cancels the signal, the order has to go.
- **Don't move it to "force" the entry.** If price doesn't come down into the zone, there's no trade.

## Market orders: speed and price

You enter immediately, but at the current price (with the spread) and with possible **slippage**. That's acceptable when the signal itself is a market one (the "SELL NOW" case) and price is still close to the one indicated. Before sending, compare the current price with the zone: if it's already far off, skip it (the lateness rule).

On some platforms you can set a **maximum deviation** (allowed slippage): if price moves beyond it, the order isn't filled. It's a useful safeguard.

## The entry zone: three ways to handle it

When the signal gives a zone (say 3982–3986), you can:

1. **One order at the edge nearest to price:** simple; you get in sooner, at a slightly less favourable ratio.
2. **One order in the middle:** a compromise.
3. **Two split orders** (half the lot at the top, half at the bottom): if price only reaches the top edge you're in with half a position; if it drops all the way, with all of it.

Whichever you choose, **size on the worst case** (previous lesson) and **always use the same method**, so you can compare results in your journal.

## Slippage and spread in difficult hours

The risky hours are session opens and high-impact news: wider spreads, worse fills. If a signal arrives at one of those moments, a limit order is safer than a market order. If you have to enter at market, accept that the real price will be worse than the one indicated and recalculate the ratio before deciding.

## After you send it

- Check that the position or order appears with the right stop and take profit.
- Record price, lot size, time and the signal's price in your journal.
- Keep notifications on for updates and don't leave your phone on silent while the trade is open.

## In short

- Always follow the same sequence: instrument, direction, type, volume, price, stop and take profit, expiry, preview.
- No position without a stop.
- Limit orders have an expiry and must be cancelled if the setup is invalidated.
- For zones, pick a method (one order or two) and always use it; size on the worst case.

## Practice

1. On a demo account, place a limit order with a stop, take profit and expiry: check the preview before sending.
2. Try setting the maximum deviation on a market order, if your platform allows it.
3. Write down how you'll handle entry zones (one order or two) and in which circumstances you'll cancel a pending order.

?? When do you set the stop loss? || After the trade goes well | Straight away, in the same order window | Never || 2 || No position without a stop.
?? Why give a limit order an expiry? || So it never triggers | To stop it triggering days later in a context that's no longer valid | To pay less spread || 2 || A forgotten order can trigger when the signal no longer makes sense.
?? Price went towards the first target without filling you. What do you do? || Move the order higher | Cancel the order: the trade didn't happen | Enter at market || 2 || You don't chase an expired setup.
?? What do you do in the hours around high-impact news? || Use only market orders | Prefer limit orders or skip, because spread and slippage get worse | Double the lot || 2 || Execution is more uncertain and more expensive.`
    ),
  ],
};
