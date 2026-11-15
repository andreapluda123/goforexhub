import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Module 1 — Review method and context playbooks",
  summary: "How to study with this zone, the protocol for reviewing a trade, and five playbooks for the most common contexts: trend, range, news day, London open and New York open.",
  lessons: [
    lesson(
      "how-to-use-the-premium-zone",
      "How to use the premium zone: a method, not a bag of tricks",
      "What you'll find here, how a playbook is built, the weekly study rhythm and what this zone is not.",
      `The premium zone doesn't contain "secret strategies" or guaranteed signals. It contains two things people trading on their own usually lack: a **method for reviewing your own trades** and **playbooks**, cards that tell you, for each market scenario, what to watch, what to do, what to avoid and what invalidates the idea. They're there to help you decide better and to leave less room for improvisation.

## What you'll find

1. **The review protocol:** a grid for analysing every trade (yours, or the signals') without being steered by the result.
2. **The playbooks:** daily trend, range and false breakouts, news day, London open, New York open, and two **behaviour** playbooks (after a losing streak, after a big win).
3. **Chart exercises:** to do on live charts, with check questions.
4. **The quarterly plan and monthly review:** to turn everything into a process.

## What a playbook is

Every playbook has the same structure, so you learn to read them and can build your own:

| Item | The question it answers |
|---|---|
| Scenario | In what context does it apply? |
| Conditions | What has to be there for me to consider it? |
| Plan | Where do I enter, where am I wrong, where do I take profit? |
| Risk | How much, and what reduces it? |
| Invalidation | What tells me the scenario is wrong? |
| Typical mistakes | How does this scenario get ruined? |
| Review | What do I measure afterwards? |

A playbook doesn't say "buy here". It says: **if** A, B and C happen, **then** the plan is this; **if** a condition is missing, it isn't this scenario.

## Hypotheses, not truths

The playbooks gather working hypotheses about how price tends to behave in certain contexts. **None of them is a guarantee.** Each one has to be tested on your own data with your journal: if on a decent sample it doesn't produce a positive expectancy for you, you don't use it, however "classic" it is.

## The study rhythm

A sustainable rhythm, for example a typical week:

- **Monday:** reread one playbook and mark it on the chart of the last 20 sessions (how often did it show up?).
- **During the week:** apply the plan and fill in the journal; no more than two playbooks at a time.
- **Friday:** review the week's trades with the protocol.
- **Once a month:** monthly review and choice of which playbooks to keep.

Learning one playbook at a time, until you spot it at a glance, is worth more than knowing ten superficially.

## What this zone is not

- **It isn't a signals service:** those are in the rooms.
- **It isn't financial advice:** it doesn't know your situation.
- **It doesn't promise results:** no method does.
- **It isn't a substitute for your journal:** the value is in putting it into practice with your own numbers.

## Reviews of real trades

As the team's traders close real trades, we may add commented reviews of them here, using the protocol in the next lesson: what was done well, what wasn't, what it teaches. We don't publish "made-up" reviews: a review only makes sense if it starts from a real trade with its real numbers.

## In short

- The premium zone offers a review method and scenario playbooks, not secret strategies or guarantees.
- A playbook answers: scenario, conditions, plan, risk, invalidation, mistakes, review.
- They're hypotheses to test on your data.
- Learn one playbook at a time, with a steady weekly rhythm.

## Practice

1. Pick the first two playbooks to study and the day of your weekly review.
2. Copy the playbook table and try writing your own, for a scenario you know well.
3. Decide the rule by which you'll drop a playbook that doesn't work for you.

?? What's a playbook? || A guaranteed signal | A card that sets out conditions, plan, risk and invalidation for a scenario | A book of tricks || 2 || It describes what to watch and what to do, with yes/no rules.
?? How do you judge a playbook? || By hearsay | With your own journal data, on an adequate sample | By how famous it is || 2 || Hypotheses have to be tested: no playbook is a guarantee.
?? How many playbooks should you learn at a time? || All at once | One or two, until you know them well | None || 2 || A few well known beat many superficial ones.
?? The premium zone is? || A signals service | A study and review method, not a guarantee | Personalised advice || 2 || Signals are in the rooms; here you learn to decide and review.`
    ),

    lesson(
      "the-trade-review-protocol",
      "The trade review protocol: judge the process, not the result",
      "A six-step grid for reviewing a trade (context, plan, execution, management, emotions, lesson) and how to use it to really improve.",
      `After a trade the temptation is to look only at the result: it won, so it was good; it lost, so it was wrong. It's the quickest way to learn the wrong things. A winning trade can be badly done (you broke your rules and got lucky), and a losing trade can be done perfectly. Review exists to separate **process** from **result**.

## The principle: four combinations

| | Positive result | Negative result |
|---|---|---|
| **Correct process** | Good trade, repeat it | Good trade, unlucky: change nothing |
| **Faulty process** | Lucky mistake: dangerous, fix it | Mistake punished: fix it |

The most treacherous cell is the top right: a correct trade that lost pushes you to change a system that works. And the bottom left: a rewarded mistake reinforces a harmful habit.

## The six-step protocol

For every trade you review, answer in writing.

**1. Context.** What did the higher timeframe say? Was the trade with it or against it? Were there news or difficult hours? Did the reference playbook really apply?

**2. Plan.** Were entry, stop and targets set **before** you got in? Was the estimated reward-to-risk sensible? Did the lot size come from the stop?

**3. Execution.** Did you enter where planned? How much did lateness or slippage cost (planned price against executed)? Was the stop entered straight away?

**4. Management.** Did you follow your exit rule (targets, partials, breakeven)? Did you move the stop? In which direction? Did you close out of emotion?

**5. Emotions.** How were you feeling before, during and after? Was there any bias (FOMO, revenge, overconfidence, loss aversion)?

**6. Lesson.** One sentence: what will you do differently (or the same) next time? If the answer is "nothing, it was a good trade", that's perfectly fine.

## Scoring it

To make reviews comparable over time, give each area a score from 0 to 2:

| Score | Meaning |
|---|---|
| 2 | Fully in line with the rules |
| 1 | Small deviation |
| 0 | Violation or improvisation |

Add the five areas (context, plan, execution, management, emotions): the maximum is 10. After 20-30 reviewed trades you'll see a profile: where do you lose the most points? Often one recurring area stands out (management, say), and that's where the work pays best.

:::example Review sheet (purely illustrative, made-up data)
Trade: SELL XAUUSD · result −1R · context 2 · plan 2 · execution 2 · management 1 (I moved the stop $2 further away) · emotions 1 (anxiety) · score 8/10.
Lesson: "A well-built trade that lost for market reasons. The only deviation was the stop I moved: the rule is never to move it further away."
This is not a real trade: it's there to show you how to fill in the sheet.
:::

## What to look at across a group of trades

After a number of reviews, aggregate:

- **Average score by area:** the lowest is your priority.
- **Expectancy by score:** do 9-10 trades have a different expectancy from those scoring 6 or less? If so, discipline has a measurable value.
- **In-plan losses versus off-plan losses:** how much indiscipline cost you, in R.

## Review the skipped trades too

For every signal or setup you skipped, note why, and what would have happened. The sample will tell you whether skipping protects you or costs you.

## When to review

- **Soon after** the close, with the memory fresh but emotions calmed (not in the five minutes after a stop).
- **A group review** on Friday, with markets closed.
- **Never during** a trading session.

## In short

- You judge the process, not the result: a winning trade can be a lucky mistake.
- The protocol has six steps: context, plan, execution, management, emotions, lesson.
- A 0-2 score per area makes reviews comparable and shows where you lose points.
- Review the skipped trades too, with markets closed.

## Practice

1. Take your last five trades and fill them in with the six-step protocol and the score.
2. Find the area with the lowest average score.
3. Write a concrete rule to improve that area next week.

?? A winning trade made by breaking the rules is? || A good trade | A lucky mistake, dangerous because it reinforces the habit | A neutral trade || 2 || A positive result doesn't make the process correct.
?? How many steps does the protocol have? || Three | Six | Ten || 2 || Context, plan, execution, management, emotions, lesson.
?? When do you review a trade? || During the session | With emotions calmed, never in the minutes after a stop | Never || 2 || Review needs a clear head.
?? Why review skipped trades too? || Out of guilt | To know whether skipping protects you or costs you | No need || 2 || It measures the value of your selection rules.`
    ),

    lesson(
      "playbook-clean-daily-trend",
      "Playbook: the clean daily trend",
      "Conditions, plan, risk, invalidation and typical mistakes for trading a clear trend with entries on pullbacks.",
      `**Scenario:** the market is in an orderly trend, with rising highs and lows (or falling ones) on the higher timeframes. It's one of the "cleanest" contexts for anyone trading with the direction. Like every playbook, it's a **working hypothesis**, not a guarantee: you have to test it on your own data.

## Conditions (all must be present)

1. **Clear direction on D1 and H4:** a structure of rising highs and lows (for longs) or falling ones (for shorts) (see [market structure](lessonof:ict/struttura-di-mercato) and [multi-timeframe analysis](lessonof:ict/analisi-multi-timeframe)).
2. **Price isn't in a zone of excessive extension:** not close to a major level on the opposite side and not after an already very stretched move (compare it with the ATR).
3. **An orderly pullback towards an area of interest** (a broken level now acting as support, a demand zone, an area of value).
4. **No high-impact event** in the minutes ahead.

If one of the four is missing, it isn't this scenario.

## Plan

- **Entry:** on the pullback, in a zone defined on the chart *beforehand*, with a confirmation of your choice written in your rulebook (for example a rejection candle, or the break of a small structure on the lower timeframe).
- **Stop:** beyond the last low/high that, if broken, negates the trend (with room for noise and a glance at the ATR).
- **Targets:** the previous high/low as the first objective; an extension as the second. Check on history that the targets are realistic.
- **Management:** a partial at the first target and stop to breakeven as per your written rule.

## Risk

- Risk per trade as per your rulebook (don't raise it "because the trend is clear").
- One position per idea; watch correlations.
- After two stops in the same scenario in a day: session over.

## Invalidation

- Price breaks the structure that supports the trend (a close beyond the last reference low/high).
- A change of structure appears on the higher timeframe.
- News arrives that changes the context.

If it happens, **you exit or you don't enter**: don't try to save the idea.

## Typical mistakes

- **Chasing** in the middle of the move, with no pullback: the reward-to-risk is terrible.
- **Calling something a "trend"** when it's just a move of a few candles.
- **Putting the stop where it suits the lot size,** not where the idea is wrong.
- **Exiting too early** out of fear, and repeating the habit until the written rule stops it.

## What to measure in the journal

- How many times the scenario showed up in a month and how many you took.
- Expectancy in R of the trades taken with this playbook.
- How many trades are "with the higher timeframe" and how many aren't: the difference is usually instructive.

## Review questions

1. Was the trend really clear on D1 and H4, or did I tell myself it was?
2. Did I wait for the pullback or did I chase?
3. Was the stop where the idea was wrong?
4. Did I follow the exit rule?

## In short

- The trend playbook needs a clear direction on the higher timeframes and an orderly pullback toward an area of interest.
- The stop sits where the trend's structure is negated; targets must be realistic.
- Typical mistakes are chasing, calling a short move a "trend" and exiting out of fear.
- Measure how often it shows up and what expectancy it produces in your data.

## Practice

1. Open a 4-hour gold chart and mark the last six swings: is the trend clear by your own rule?
2. Mark three past pullbacks and write, for each, where you'd have put entry, stop and first target.
3. Calculate the reward-to-risk of each: how many meet your minimum?

@@chart OANDA:XAUUSD | 240 | | XAUUSD on 4 hours. Mark the last 6 swings and declare the structure; then find a pullback and write entry, stop and first target using the playbook's rules.

?? When does the trend playbook not apply? || When even one condition is missing | Never | Only on Fridays || 1 || All the conditions have to be there.
?? Where does the stop go? || Where it suits the lot size | Beyond the point that, if broken, negates the trend | At a fixed distance || 2 || The stop sits where the idea is wrong.
?? What's a typical mistake? || Waiting for the pullback | Chasing price in the middle of the move | Respecting your risk || 2 || Chasing worsens the reward-to-risk.
?? How do you test the playbook? || With confidence | With your journal's stats over an adequate sample | You don't || 2 || No playbook is a guarantee.`
    ),

    lesson(
      "playbook-range-and-false-breakouts",
      "Playbook: range and false breakouts",
      "How to recognise a range, how highs and lows behave (liquidity), the plan for the re-entry, and why sometimes the range really does break.",
      `**Scenario:** price oscillates between a defined high and low, with no clear direction. Ranges are common, especially in quiet hours and ahead of news. The risk is mistaking a range for a trend, and vice versa. This too is a **working hypothesis** to test on your own data.

## Conditions

1. **At least two touches** (ideally three) on both the high and the low, and no clear close beyond.
2. **A sensible width:** wide enough relative to the ATR for stops and targets to make sense (a range that's too narrow is just noise).
3. **No high-impact event** imminent (ranges ahead of news are often compression before expansion).
4. **Higher-timeframe context** neutral or compatible with the range.

## Why the edges are dangerous (and interesting)

Above a range's high and below its low, orders pile up: the stops of traders inside the range and the orders of those who want to enter on a break. When price pokes out slightly and comes back in, it's called a **false breakout** or a **sweep**: price has "taken" that liquidity and then returned inside. (See [liquidity and stop hunts](lessonof:ict/liquidita-e-stop-hunt).) It's frequent behaviour, but not a law: sometimes the break is real and carries on.

## Plan: the re-entry after the sweep

- **Setup:** price goes beyond the high (or low) and **closes back inside** the range, within a set number of candles.
- **Entry:** after the re-entry close (not during the sweep), in the opposite direction to the break, or on a small retest of the edge.
- **Stop:** beyond the sweep's extreme, with a small margin.
- **Targets:** the middle of the range as the first objective; the opposite edge as the second.
- **Management:** a partial at mid-range and stop to breakeven as per your rule.

## The cautious variant: wait for the close

Entering against a break before you see the re-entry is "guessing". The safer rule is to **wait for a candle to close** inside the range: you pay a slightly worse entry in exchange for far fewer false starts.

## When the range really breaks

Not every break comes back in. Signs the break is real:

- a **clean close beyond the edge** and, above all, a second close beyond;
- a **retest** of the edge from the other side that holds (the old high becomes support);
- **expansion** of volatility and direction consistent with the higher timeframe.

In that case you're no longer in the range playbook: your plan becomes the trend one (or you simply get out).

## Risk

- Standard risk per trade; a range with edges that are too close makes the stop too tight and the costs heavy: skip it.
- A maximum of two attempts a day on the same range.
- Never average down a short on a break to the upside "because it has to come back in".

## Invalidation

- A second close beyond the edge.
- News that changes the context.
- Price retests and holds on the other side.

## Typical mistakes

- **Selling at the top of the range** without waiting for the re-entry: if it's a real break, you're going against an emerging trend.
- **A stop too close to the edge,** where the sweep picks it up.
- **Holding the position after a real break,** hoping it comes back.
- **Trading ranges that are too small,** where costs exceed the edge.

## What to measure

How many sweeps followed by re-entry and how many by a real break you see, on your instrument and at your hours: it's a figure that varies a lot between instruments and sessions.

## In short

- A range has multiple touches at its edges and a sensible width relative to ATR.
- The false breakout is a liquidity grab beyond the edge followed by a re-entry: you enter after the re-entry close.
- A real break shows closes beyond the edge and a retest that holds: then you exit or switch playbook.
- Waiting for the close reduces false starts.

## Practice

1. On a 15-minute gold chart, find a range and mark the sweeps: how many came back in and how many broke?
2. For one sweep, write entry, stop and targets according to the playbook.
3. Decide how many closes beyond the edge count, for you, as confirming a break.

@@chart OANDA:XAUUSD | 15 | | XAUUSD on 15 minutes. Find a range during the day, mark the sweeps of the edges and count how many came back in and how many turned into real breakouts.

?? What's a false breakout? || A break that carries on | Price goes beyond an edge, grabs liquidity and comes back into the range | A platform error || 2 || A sweep followed by a re-entry close.
?? Why wait for the re-entry close? || To waste time | To cut false starts, accepting a worse entry | To pay less spread || 2 || Entering earlier is guessing.
?? A sign of a real break? || Price goes straight back in | A second close beyond the edge and a retest that holds | Low spread || 2 || Then the range is gone.
?? How many attempts on the same range per day? || Unlimited | At most two | Ten || 2 || The limit protects against overtrading.`
    ),

    lesson(
      "playbook-news-day",
      "Playbook: the news day",
      "A plan for before, during and after a high-impact event: stay out, reduce, or trade the second move, with precise rules.",
      `**Scenario:** today there's a high-impact event (a Fed decision, inflation, jobs...). Gold can move tens of dollars in a few seconds, with very wide spreads. The news-day playbook is mostly about **not getting hurt**: the first decision is what *not* to do.

## Before: preparation

The evening before or in the morning:

1. **Write down the day's events** and their exact time (your local time).
2. **Define the no-trade window:** for example from 30 minutes before to 15-30 minutes after the event, no new positions.
3. **Decide what you do with open positions:** close, reduce, move the stop to breakeven if already in profit, or leave them if the stop is already at breakeven.
4. **Cut the risk per trade** for the day (say by half), because slippage and spread distort the calculations.
5. **Mark the structure levels** you care about: you'll need them after the news.

## During: nothing

In the first minutes after the release **don't trade.** The first move is often a spike that reverses; spreads are exceptional; orders fill worse. People who enter "on the first jolt" usually pay the costs and get stopped out. Just watch.

## After: the second move (only if you have a plan)

When the spread has returned to normal and price has shown a direction, a tradeable context may open. One possibility, to be tested:

- **Conditions:** spread back to normal; price has made a clear move and then **pulled back** with clear structure on the lower timeframe (say M5-M15).
- **Entry:** on the pullback, in the direction of the move that's established itself, with a confirmation written in your rulebook.
- **Stop:** beyond the pullback's extreme, allowing for the ATR (which is high after the news: the stop will be wide and the lot small).
- **Targets:** realistic relative to the range already covered.

If there's no clear structure, there's no trade. That's perfectly fine.

## The simplest choice

For someone learning, the plan is: **a no-trade window, no open positions, review the chart when the market's calm.** It isn't a choice "for the weak": it's the choice of someone who knows the edge, in those minutes, is reduced and the cost of a mistake is high.

## Risk

- Risk per trade halved (or less) on post-news trades.
- One attempt per event.
- A maximum of one loss on a news day before you stop.

## Invalidation

- The spread doesn't return to normal.
- Price keeps making disorderly moves with no structure.
- A second release or statement reverses the context.

## Typical mistakes

- **Opening a position "just before"** to anticipate the number.
- **Keeping the stop tight,** hit by the spike's noise alone.
- **Chasing the first jolt.**
- **Forgetting another event** on the same day.
- **Ignoring the spread** in the risk calculation.

## What to measure

For every event traded or watched: the move in the first 5 minutes and in the following half hour, the maximum spread, and whether the first jolt's direction held. After 10-15 events you have a real picture of how gold behaves on the news that matter to you.

## In short

- The first aim of a news day is not to get hurt: no-trade window, handling of positions, reduced risk.
- In the first minutes after the number, you don't trade.
- The second move can be tradeable only with a normal spread and clear structure, with a wide stop and small lot.
- Staying out is a valid choice and the simplest for a learner.

## Practice

1. Pick a past high-impact event and, on a 5-minute chart, observe the first jolt, the pullback and the second move.
2. Write your plan for the next event: no-trade window, open positions, risk.
3. Decide whether you'll trade the second move and on what conditions.

@@chart OANDA:XAUUSD | 5 | | XAUUSD on 5 minutes. Pick the latest high-impact event: mark the first jolt, the pullback and the second move; note the spread you remember or see, and whether the first jolt held.

?? What do you do in the first minutes after an important number? || Enter immediately | Don't trade: watch | Double the lot || 2 || Spread and slippage are extreme and the first jolt often reverses.
?? Why is the lot small on post-news trades? || Because the broker imposes it | Because ATR is high and the stop wide, for the same risk | By chance || 2 || At constant risk, a wide stop means a small lot.
?? What's a typical mistake? || Opening a position just before the number | Respecting the no-trade window | Halving the risk || 1 || Anticipating the number is gambling.
?? When is there no trade after the news? || When there's no clear structure or the spread isn't normal | Never | Always || 1 || It's perfectly fine not to trade.`
    ),

    lesson(
      "playbook-london-open",
      "Playbook: the London open",
      "How price often behaves relative to the Asian range at the London open, as a working hypothesis with conditions, plan and invalidation.",
      `**Scenario:** during the Asian hours price builds a small range. At the London open (around 9:00 Central European time, give or take daylight-saving differences) many participants arrive and price often leaves that range. In many structure and liquidity methods it's observed that the first move is a **liquidity grab** (a sweep of one side of the Asian range) followed by the session's real direction. It's a **hypothesis**: to be tested on your instrument and your data.

## Conditions

1. **A defined Asian range:** high and low marked, with a usable width (not almost zero).
2. **Higher-timeframe context** known (daily bias, key levels) (see [daily bias](lessonof:ict/daily-bias) and [sessions and killzones](lessonof:ict/sessioni-e-killzone)).
3. **No imminent news** that upends the following hours.
4. **Spread back to normal:** you don't enter in the first minutes after the open.

## Plan: the sweep hypothesis

- **Observation (first 15-30 minutes):** you don't trade. You watch whether price goes beyond the Asian high or low.
- **Setup:** price goes beyond one side of the Asian range (a sweep) and then **comes back in** with a break of structure on the lower timeframe (M5/M15) in the opposite direction.
- **Entry:** on a pullback after the break of structure, in a defined zone.
- **Stop:** beyond the sweep's extreme.
- **Targets:** the opposite side of the Asian range as the first objective; a higher-timeframe level as the second.

If price breaks one side of the Asian range and **keeps going** without coming back, the hypothesis is refuted for that day: no trade (or you treat the break as a trend, only if your rulebook provides for it).

## Why it's a hypothesis, not a rule

"Sweep and reversal" behaviour is frequent in some periods and less so in others; it changes with volatility, with the day's news and with the instrument. Some days London simply continues the Asian direction. So:

- measure **how often** the hypothesis holds in your sample;
- compare the expectancy of trades made with this playbook against everything else;
- if it has no edge in your data, you don't use it.

## Risk

- Standard or reduced risk for your first attempts.
- One trade per London open; at most two attempts if the first stops out immediately.
- Don't trade if the spread is out of the ordinary or there's news within an hour.

## Invalidation

- Price breaks the range and **closes** beyond it, without coming back.
- News changes the context.
- After the sweep, price doesn't produce a break of structure.

## Typical mistakes

- **Entering in the first minutes,** with wide spread and maximum noise.
- **Anticipating:** selling/buying the Asian high/low without waiting for confirmation.
- **A stop on the Asian high/low,** exactly where the sweep reaches.
- **Forcing the playbook** when the Asian range isn't defined.
- **Ignoring the context** of the higher timeframe.

## What to measure

For each day: the Asian range's width, which side was swept, whether there was a re-entry, how long the move lasted. A sheet covering twenty days tells you more than any article.

## In short

- At the London open price often leaves the Asian range, sometimes with a liquidity grab followed by a reversal: it's a hypothesis, not a rule.
- You watch for 15-30 minutes, then trade only after a break of structure in the opposite direction to the sweep.
- If price breaks the range and keeps going, there's no trade.
- Measure how often the hypothesis works in your data.

## Practice

1. For twenty days, mark the Asian range and what London did: sweep and re-entry, break and continuation, or something else?
2. Calculate the percentage of days the hypothesis held.
3. Write entry, stop and targets for three days on which the playbook would have worked.

@@chart OANDA:XAUUSD | 15 | | XAUUSD on 15 minutes. Mark one day's Asian range and watch what London does: a sweep followed by a re-entry, or a break that keeps going? Repeat over 10 days.

?? What do you do in the first 15-30 minutes of the open? || Trade at market | Observe, because spread and noise are at their maximum | Double the lot || 2 || Confirmation comes later.
?? If price breaks the Asian range and carries on? || The hypothesis is refuted for that day: no trade | Sell anyway | Buy anyway || 1 || Don't force the playbook.
?? How do you use the playbook properly? || As an absolute law | As a hypothesis to measure on your data | You don't || 2 || Measure frequency and expectancy.
?? Where shouldn't the stop go? || Beyond the sweep's extreme | Exactly on the Asian high/low where the sweep arrives | At a fixed distance || 2 || The sweep collects those stops.`
    ),

    lesson(
      "playbook-new-york-open",
      "Playbook: the New York open",
      "Continuation or reversal after the US data at 14:30: how to read the context London left behind and how to decide whether to trade.",
      `**Scenario:** in the early afternoon Central European time, London and New York overlap and, normally, US data comes out (typically at 14:30, which is 8:30 in New York). It's often the fastest stretch of the day. After London, price may **continue** the direction already set or **reverse**. Here too no rule is universal: the playbook defines a way of deciding, to test on your own data.

## Conditions for considering trading

1. **A clear London context:** which direction did the morning take? Did it form a session high or low that price can now reach?
2. **The 14:30 event:** is there an important release? If so, the news-day playbook applies (no-trade window, no trading in the first minutes).
3. **Readable structure** on your trading timeframe.
4. **A normal spread.**

## Two possible patterns

**A) Continuation.** Price has had an orderly direction since the morning, pulls back into a zone and moves off again. You trade as in the trend playbook, **after** the data and with a normal spread.

**B) Reversal.** Price reaches the London session's high or low, goes slightly beyond it (a liquidity grab) and comes back with a break of structure on the lower timeframe. It's the reversal hypothesis after stops are collected, similar to the Asian range one (see [power of 3](lessonof:ict/power-of-3)).

The distinction isn't always clear in real time: that's why **you don't decide in advance** and you wait for price to show its own structure.

## Plan

- **Before the data:** no new positions; manage open ones as per your rule.
- **After the data** (spread normal, first jolt over): work out whether it's pattern A or B using the conditions above.
- **Entry:** on a pullback in a defined zone after the structure confirms.
- **Stop:** beyond the extreme that invalidates the idea (wide, because volatility is high: small lot).
- **Targets:** the day's high/low or the higher-timeframe level.

## When to skip

- The spread's still abnormal.
- Disorderly movement with no structure.
- You've already hit your daily limit (the afternoon is when people try to "win it back").
- You're tired: the American session is long and tiredness makes mistakes.

## Risk

- Standard or reduced risk, with wide stops and small lots.
- One main trade for the American session; at most two attempts.
- A strict daily limit.

## Invalidation

- Price beyond the extreme you named as invalidation.
- A second release or statement that changes the tone.
- Loss of structure on your trading timeframe.

## Typical mistakes

- **Trading the data** instead of waiting.
- **Trying to win back** the morning's losses.
- **Assuming** New York has to reverse London, or has to continue it.
- **A stop that's too tight** for a high-volatility phase.

## What to measure

For each day: London's direction, the direction after the data, whether New York continued or reversed, how much volatility there was. After a month you have a real picture: does your instrument tend to continue or to reverse? They're not the same for every instrument or in every period.

## In short

- The American session, often with the 14:30 data, is fast: continuation or reversal of London's direction.
- You don't decide in advance: you wait for a normal spread and readable structure.
- Wide stops and small lots; one main trade and a strict daily limit.
- Measure whether your instrument tends to continue or reverse.

## Practice

1. For twenty days, note London's direction and the behaviour after the 14:30 data.
2. Count on how many days New York continued and on how many it reversed.
3. Write your plan for the American session: what you do and what you don't.

@@chart OANDA:XAUUSD | 15 | | XAUUSD on 15 minutes. Mark the London session's high and low and watch what happens after 14:30: continuation or reversal? Repeat over 10 days.

?? How do you decide between continuation and reversal? || In advance, by feel | By waiting for a normal spread and readable structure | With a coin || 2 || Price shows its own structure.
?? When do you skip the American session? || If you've already hit the daily limit or the spread is abnormal | Never | Always || 1 || The afternoon is when people try to win it back.
?? Stop and lot in the American session? || Tight stop and big lot | Wide stop and small lot, at constant risk | No stop || 2 || Volatility is high.
?? What do you measure? || Nothing | Whether your instrument tends to continue or reverse after the data | The gold price in 1970 || 2 || Behaviour changes between instruments and periods.`
    ),
  ],
};
