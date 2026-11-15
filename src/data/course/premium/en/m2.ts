import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Module 2 — Behaviour, exercises and plan",
  summary: "Two behaviour playbooks (after a losing streak and after a big win), chart exercises, calculation exercises with solutions, and the quarterly plan with the monthly review.",
  lessons: [
    lesson(
      "playbook-after-a-losing-streak",
      "Playbook: after a losing streak",
      "A five-step restart protocol: stop, review, decide whether the problem is the system or the execution, restart at reduced risk, and clear criteria for getting back to normal.",
      `**Scenario:** you've had a losing streak (say four or five stops in a row, or a drawdown that's passed your first limit). As you saw in the risk course, losing streaks are normal. But they're also when the costliest mistakes get made. This playbook isn't about the market: it's about **you**.

## The principle

In a losing streak there are two possibilities, and the cure is different:

| Situation | What it means | What you do |
|---|---|---|
| **In-plan losses** | You followed the plan and the market didn't cooperate | The system isn't broken: cut the risk, carry on |
| **Off-plan losses** | You broke the rules (moved the stop, revenge, FOMO) | The problem is execution: stop and fix it |

The first step is knowing which of the two you're in, and for that you need a review with the protocol, not a feeling.

## The five-step protocol

**1. Stop.** You're done for today. Close the platform. Don't look for "just one trade to win it back". If you've passed your weekly or monthly limit, the break is longer, as per your rulebook.

**2. Physical reset.** Sleep, eat, go outside, move. A decision made after a losing streak, in the evening, with an overloaded mind, is almost always worse.

**3. Review with the protocol** (lesson 2) all the trades in the streak, with the score. Key questions:
- How many losses were in-plan (high score)?
- How many off-plan, and in which areas (context, plan, execution, management, emotions)?
- Has the context changed (volatility, news, market regime) in a way my playbooks don't cover?

**4. Decide.**
- If **in-plan losses predominate:** no change to the system. For the next 10 trades **halve your risk** and keep the same plan. The aim is to get back to executing well, not to recover.
- If **off-plan losses predominate:** fix the rule that was broken (write it better, add friction, cut the number of trades) and go back to demo or minimum risk until you get a run of in-plan trades.
- If **the context has changed** (volatility very different from your sample, a new regime): suspend the playbooks that don't apply and go back to observing.

**5. A gradual restart.** Use clear criteria for returning to normal risk, for example: 10 consecutive trades with a review score of at least 8/10, and the current drawdown back below your first threshold. Write them down beforehand.

## What NOT to do

- **Change strategy mid-streak:** with little data you can't know whether it works.
- **Raise the risk to recover:** it's the shortest road to the cliff edge (see the recovery lesson).
- **Switch instrument or timeframe** looking for "the one that works".
- **Seek comfort** in new signals, groups or indicators: it's often avoidance.
- **Judge yourself:** a losing streak isn't a verdict on you.

## When the break should be long

A break of several days (or weeks) is wise if:

- you broke the rules several times in the same week;
- you notice you're trading to win it back or out of anger;
- trading is affecting your sleep, mood or relationships;
- you're trading money you can't afford to lose.

It isn't a failure: it's personal risk management.

## A message to read out loud

Write on a sheet, and read it before restarting: *"A losing streak is an expected cost of my trade. My job today isn't to recover: it's to execute the plan well."* It sounds trivial, but it works as an anchor.

## What to measure

- How many streaks you've had and how long they lasted.
- How long it took you to get back in line with the rules.
- Whether restarting at halved risk reduced your mistakes.

## In short

- After a losing streak, first tell in-plan losses from off-plan ones, with the review.
- Five steps: stop, physical reset, review, decide, a gradual restart with written criteria.
- Don't change the system mid-streak or raise risk to recover.
- A long break is personal risk management, not a failure.

## Practice

1. Write your restart criteria (how many trades, what score, what drawdown).
2. Review your last five losing trades with the protocol: how many were in-plan?
3. Write your message to read before restarting.

?? After a streak of in-plan losses, what do you do? || Change the system | Halve the risk for the next trades and carry on with the same plan | Double the lot || 2 || The system isn't broken: you need to get back to executing well.
?? After off-plan losses? || Carry on | Fix the broken rule and restart at minimum risk or in demo | Raise the risk || 2 || The problem is execution.
?? Which mistake is the most dangerous after a losing streak? || Taking a break | Raising the risk to recover | Reviewing the trades || 2 || Raising risk is the quickest road to the cliff edge.
?? When do you go back to normal risk? || After a day | When the written criteria are met | Never || 2 || Clear criteria, set beforehand.`
    ),

    lesson(
      "playbook-after-a-big-win",
      "Playbook: after a big win",
      "Overconfidence after success, the effect of money already won, and a protocol for staying clear-headed: fixed risk, review, rules on withdrawals.",
      `**Scenario:** you've had a big win, or a run of wins. It feels like the best moment and it's actually one of the most dangerous. After a success your guard drops: risk goes up, the checklist gets shorter, the urge to "make the most of the momentum" grows. Many accounts aren't blown after a losing streak, but right after a stretch of big successes.

## Why it's dangerous

- **Overconfidence:** "I've figured out the market". A few dozen trades don't prove skill, as you saw in the lessons on biases.
- **House-money effect:** it feels like you're risking the market's money, not yours, and you take risks you wouldn't take with your starting capital. But that money is yours.
- **Euphoria:** an emotional state in which you decide badly.
- **Regression to the mean:** an exceptionally good period is, by definition, less likely than usual: a peak is more often followed by a normal period than by another peak.

## The protocol

**1. Fixed risk.** Risk per trade doesn't change, neither after one win nor after ten. Write it: "The risk stays at X% until the monthly review says otherwise."

**2. The same checklist.** No shortcuts: every trade goes through the full checklist, like the first one.

**3. Process review.** Review winning trades with the same rigour as the losers: were they in-plan (high score) or were you lucky? If some wins were "lucky mistakes", flag them and fix the habit.

**4. Luck or skill?** Calculate the expectancy in R over the whole sample, not just the good period. If the exceptional period moves the average a lot, it's probably partly luck.

**5. A rule for profits.** Decide in advance what you do with winnings, for example: a share (decided beforehand) is **withdrawn** or set aside; the rest stays in the account. Withdrawing makes the result real and reduces the temptation to bet "everything".

**6. No "celebration trade".** No off-plan trade to celebrate, no raising the lot size because "today's going well".

## A daily limit on the upside too (optional)

Some traders also set a **daily profit cap**: once they reach a certain amount (say +3R), they end the session. It's a debated rule: it protects against euphoria and giving profits back, but it limits exceptional days. Decide whether you need it from your own data: after your best days, what happened in the hours that followed? If you often "gave them back", the rule may help you.

## What NOT to do

- **Raise the lot size** to exploit the momentum.
- **Skip the review** because "everything's fine".
- **Switch instrument or style,** attracted by bigger gains.
- **Post results** or tell them as a guarantee of the future: they aren't.
- **Make life decisions** (quit your job, take on debt) on the back of a good spell.

## What to measure

- How your review score changes after a big win (does it drop?).
- How many winning days are followed by an off-plan losing day.
- Your drawdown after peak periods.

## The comparison with the losing-streak playbook

The two playbooks share the same logic: **risk and process shouldn't depend on how you're doing.** Not after losses (reduced risk, but the same discipline) and not after wins (constant risk, the same discipline). Someone who treats wins and losses with the same calm is already doing what separates a professional from a gambler.

## In short

- After a big win, confidence and euphoria rise: it's a dangerous moment.
- The protocol: fixed risk, the same checklist, a process review, telling luck from skill, a rule on profits, no celebration trade.
- A daily profit cap can help but should be decided from your own data.
- Risk and process shouldn't depend on how you're doing.

## Practice

1. Write your rule on profits (how much you withdraw or set aside, and when).
2. Review your three best days: were they in-plan? What happened the next day?
3. Decide whether a daily profit cap is for you and note the data you base it on.

?? What doesn't change after a big win? || Risk per trade | The type of instrument | The broker || 1 || The risk stays fixed until the monthly review says otherwise.
?? What's the house-money effect? || An order type | Risking more because it feels like the market's money, not yours | A tax || 2 || That money is yours and has to be protected like your starting capital.
?? How do you tell luck from skill? || By feel | With expectancy in R over the whole sample and a review of the processes | By the number of wins || 2 || An exceptional period shifts the average and may be partly luck.
?? What do you do with profits under the protocol? || Reinvest them all in the lot size | Apply a rule decided in advance, for example withdrawing a share | Ignore them || 2 || It makes the result real and reduces the temptation to bet everything.`
    ),

    lesson(
      "chart-exercises-structure-and-liquidity",
      "Chart exercises: structure and liquidity",
      "Six exercises to do on live charts to train your eye: swings, structure, range, sweeps, levels and zones, with check questions for each.",
      `The eye is trained on real charts, not by reading. Each exercise has a live chart (it updates), a task and a **check question**. Do the exercises with pen and paper (or with the chart's drawing tools) and note the results in your journal: after a few weeks you'll see your recurring mistakes. There are no "drop-down solutions": the chart is always different, so the solution is your rule, applied consistently.

## Exercise 1: swings

Mark the last **8 swings** (significant highs and lows) using a written rule (for example: a high with at least three lower candles on each side).

@@chart OANDA:XAUUSD | 240 | | XAUUSD on 4 hours. Mark the last 8 swings with your rule and note the structure: rising highs and lows, falling, or mixed?

*Check:* if someone else applied your rule, would they mark the same swings? If not, the rule isn't precise enough.

## Exercise 2: current structure and invalidation

State in one sentence the current structure and the **precise level** that would invalidate it.

@@chart OANDA:XAUUSD | 60 | | XAUUSD on 1 hour. Write: "The structure is ___; it's invalidated if price closes beyond ___."

*Check:* is the invalidation level a price (not "roughly here")? If it isn't, you can't set a stop.

## Exercise 3: the range and its edges

Find a range and note how many touches there are on both sides. Then count how many times price went out of the edge and back in (a sweep) and how many times it really broke.

@@chart OANDA:XAUUSD | 15 | | XAUUSD on 15 minutes. Mark a range during the day and count sweeps with re-entry and real breakouts.

*Check:* in your sample, do sweeps come back in more often or break more often? Does it differ between morning and afternoon?

## Exercise 4: the obvious liquidity

Mark on the chart the "obvious" highs and lows (the ones everyone sees, where stops pile up): double tops, equal lows, session highs and lows.

@@chart OANDA:XAUUSD | 60 | | XAUUSD on 1 hour. Mark double tops, equal lows and the previous day's highs and lows. Then check what price did when it reached them.

*Check:* in how many cases did price go slightly beyond and then come back? In how many did it carry on?

## Exercise 5: the zone of interest

After a clear move, find the zone it started from (the last consolidation area before the impulse) and see what price did when it came back to touch it.

@@chart OANDA:XAUUSD | 60 | | XAUUSD on 1 hour. Mark 10 impulse-origin zones and note how often the return to the zone produced a reaction.

*Check:* is your definition of "zone" precise enough to give the same result if you repeat it next week?

## Exercise 6: the complete plan, without executing it

Pick any point on the chart as if you were there in real time (cover the future) and write a complete plan: scenario, entry, stop, targets, reward-to-risk, what invalidates it. Then **uncover the future** and compare.

@@chart OANDA:XAUUSD | 15 | | XAUUSD on 15 minutes. Scroll the chart back, cover the right-hand side, write the plan, then uncover it and compare.

*Check:* was the plan complete before you saw the outcome? If the outcome is different, what was different: the plan or chance?

## How to use the exercises

- **One a day** for a few weeks, not all at once.
- **Always in writing,** with a precise rule.
- **Repeat on the same charts after a week:** if you change your answer, the rule isn't stable.
- **Note recurring mistakes** and bring them into your weekly review.

## In short

- Exercises on live charts train the eye better than reading.
- Each exercise needs a precise rule and a check question.
- Repeating exercises over time shows whether your rules are stable.
- Recurring mistakes go into the weekly review.

## Practice

1. Do Exercise 1 and Exercise 2 today, and compare with another person, or with yourself in a week.
2. Pick one exercise to repeat every week on a different chart.
3. Note your most recurring mistake emerging from the exercises.

?? Why do you need a precise rule for marking swings? || To be quicker | So another person can get the same result | You don't || 2 || Without objective rules, results can't be compared.
?? What does it mean that an invalidation level must be a price? || It has to be a precise number, otherwise you can't set the stop | It has to be round | The broker decides it || 1 || The stop goes at a defined price.
?? What does repeating an exercise after a week show? || Nothing | Whether your rule is stable | That the chart is wrong || 2 || If you change your answer, the rule isn't precise enough.
?? What do you check in exercise 6? || The trade's result | Whether the plan was complete before you saw the outcome | Speed || 2 || You judge the process, not the outcome.`
    ),

    lesson(
      "chart-exercises-planning-the-trade",
      "Calculation exercises: planning the trade with risk, lots and exposure",
      "Six numerical problems with full solutions on lot size, entry zone, reward-to-risk, total exposure, management with partials and drawdown recovery.",
      `These exercises are numerical: they're there to make the calculation automatic, because under pressure the calculation has to be a reflex. Try to solve them **before** reading the solution. The amounts are made up.

## Exercise 1: lot size on gold

Balance $8,000, risk 1%. A buy on XAUUSD with entry 3950 and stop 3942. First target 3962, second 3974. (1 lot = 100 ounces.)
a) How many lots? b) What reward-to-risk do the two targets have?

**Solution.** Risk = $80. Stop = $8. Lots = 80 ÷ (8 × 100) = **0.10**. Check: 8 × 100 × 0.10 = $80. TP1: $12 of gain on $8 risked = **1.5R**. TP2: 24 on 8 = **3R**.

## Exercise 2: lot size on a pair

Balance $12,500, risk 0.5%. A sell on EUR/USD, entry 1.0850, stop 1.0880, target 1.0790. ($10 per pip per lot.)
a) How many lots? b) Actual risk? c) Ratio?

**Solution.** Risk = $62.50. Stop = 30 pips. Lots = 62.5 ÷ (30 × 10) = 0.208, rounded down to **0.20**. Actual risk = 30 × 10 × 0.20 = **$60**. Target: 60 pips on 30 = **2R**.

## Exercise 3: entry zone

Balance $10,000, risk 1%. A sell limit on XAUUSD, zone 3990–3995, stop 4003, first target 3980.
a) Lots, sizing on the worst case? b) Loss if you're filled at 3995 and at 3990? c) The first target's ratio in the two cases?

**Solution.** For a sell, the worst case is the edge furthest from the stop: 3990 ($13 from the stop). Risk $100. Lots = 100 ÷ (13 × 100) = 0.0769, rounded down to **0.07**.
If filled at 3990: loss = 13 × 100 × 0.07 = **$91**. At 3995: 8 × 100 × 0.07 = **$56**.
First target: from 3995 it's $15 on 8 risked = **1.9R**; from 3990 it's $10 on 13 = **0.77R**. At the bottom of the zone the first target doesn't reach 1R: you might decide to use a single order at the top edge.

## Exercise 4: total exposure

You have two open positions with risks of 1% and 0.5% and a total cap of 2%. A signal arrives with a standard risk of 1%.
a) Can you open it? b) What maximum risk can you give it?

**Solution.** Open risk = 1.5%. With the cap at 2%, **0.5%** remains. If the signal has a standard risk of 1%, **you can't open it as it is**: either you cut the lot size to risk 0.5%, or you skip it. If the two open positions are on the same idea (say both on gold), consider correlation and don't add.

## Exercise 5: management with partials

Over 100 trades, a setup behaves like this: 50 end in a stop (−1R); in 50 price reaches +1R and at that point you close half the position (+0.5R) and move the stop to breakeven on the rest; of those 50, 20 reach +3R on the second half (+1.5R) and 30 come back to breakeven (0).
a) Expectancy per trade? b) How does it change if you don't use partials and aim only for +1R?

**Solution.** With partials: −50 + 50 × 0.5 + 20 × 1.5 = −50 + 25 + 30 = **+5R** over 100, or **+0.05R** per trade.
Only a +1R target: 50 wins of +1R and 50 losses of −1R = **0R**.
Only a +3R target: 20 wins of +3R (+60R) and 80 losses (−80R) = **−20R**, or −0.2R per trade.
Here partials turn a break-even system into a slightly positive one; with realistic costs (0.05R could be absorbed by spread and slippage) the margin is thin. In your reality you have to measure your own numbers.

## Exercise 6: recovering from a drawdown

The account has fallen from 10,000 to 8,200. a) What's the drawdown? b) How much do you need to get back to 10,000? c) At 1% risk and an expectancy of +0.3R per trade, how many trades does it take on average?

**Solution.** a) Drawdown = 1,800 ÷ 10,000 = **18%**. b) 10,000 ÷ 8,200 = 1.2195: you need **+21.95%**. c) Each trade is worth on average +0.3R = +0.3% of the account (at 1% risk); but today's balance is lower and gains compound. As a rough calculation: 21.95% ÷ 0.3% ≈ 73 trades, a bit fewer with compounding. The point is the scale: **dozens of trades**, not a handful. And the average hides the variance: even in a recovery phase there are losing streaks.

## How to use them

- Redo each exercise changing the numbers until the calculation becomes automatic.
- Rebuild them with your real numbers (balance, risk, instruments).
- Then move on to your own trades: recalculate the lot sizes of your last five to see whether they were in line.

## In short

- Calculating lot size, zone and exposure should be a reflex.
- With an entry zone you size on the worst case; the ratio changes with the fill point.
- The total-risk cap can force you to cut or skip a trade.
- Partials and drawdown are judged with numbers, not by feel.

## Practice

1. Redo exercises 1-3 with your own balance and risk.
2. Recalculate the lot sizes of your last five trades: were they in line?
3. Write your total-risk cap and test it with three scenarios.

?? Balance 8,000, risk 1%, an $8 stop on gold: lots? || 0.10 | 0.01 | 1.00 || 1 || 80 ÷ (8 × 100) = 0.10.
?? With an entry zone, which price do you size a sell on? || The edge closest to the stop | The edge furthest from the stop | The mid price always || 2 || It's the case where you risk the most.
?? You already have 1.5% open and a 2% cap: how much can you risk on the new trade? || 1% | 0.5% | 2% || 2 || 0.5% remains: either you cut the lot size or you skip.
?? After an 18% drawdown, what do you need to get back to even? || 18% | 21.95% | 36% || 2 || 10,000 ÷ 8,200 = 1.2195.`
    ),

    lesson(
      "quarterly-plan-and-monthly-review",
      "The quarterly plan and the monthly review: turning everything into a process",
      "Process goals instead of profit goals, the indicators to follow, a monthly-review template and rules for raising, holding or cutting risk.",
      `You have methods, playbooks, exercises, a journal. The last step is putting them into a **process** that repeats: a plan for the quarter and a review every month. Without that framework you improvise; with it you improve a little at a time and decide with data.

## Process goals, not profit goals

A goal like "make 10% a month" doesn't depend on you: it depends on the market. It pushes you to risk more and force trades. Better to set goals you **control**:

| Profit goal (avoid) | Process goal (prefer) |
|---|---|
| Make 10% a month | Follow the rules on 90% of trades |
| Never lose | Never exceed the daily loss limit |
| Make more trades | Fill in the journal every day |
| Find the perfect strategy | Review every Friday and improve one thing |

If the process is good and the system has an edge, profit follows over the long run. If you chase profit, the process falls apart.

## The quarterly plan on one page

Every three months, write:

1. **Capital and risk:** risk per trade, total cap, daily/weekly/monthly limits.
2. **The quarter's playbooks:** one or two to apply (no more).
3. **One habit to build:** for example "no trade after two stops", "a checklist before every entry".
4. **Indicators I follow:** rule-following (%), expectancy in R, maximum drawdown, number of trades, average review score.
5. **Decision thresholds:** when I raise, hold or cut risk (see below).
6. **Dates:** the three monthly reviews and the end-of-quarter review.

## The indicators and what they tell you

| Indicator | Example threshold | Reading |
|---|---|---|
| Rule-following | ≥ 90% | Below 90% the problem is execution |
| Expectancy in R (≥ 50 trades) | > 0 | Positive: the system has an edge in your sample |
| Maximum drawdown | Within the plan's limit | Beyond it: cut risk |
| Average review score | ≥ 8/10 | Below: work on the weakest area |
| Number of trades | Within the maximum | Too many: overtrading |

Thresholds to adapt; what matters is that they're written beforehand.

## The monthly review: a template

Once a month, calmly (60-90 minutes), answer:

1. **The numbers:** trades, total R, expectancy, drawdown, rule-following, average score.
2. **By playbook and setup:** which produced what? Over how many trades?
3. **Recurring mistakes:** which, and how much did they cost in R?
4. **Comparison with the plan:** did I respect the limits (daily, weekly, monthly)?
5. **Emotions:** on which days did I trade worst, and why?
6. **Decisions:** raise, hold or cut? Write the reason.
7. **One thing to improve** next month.

## Decision rules on risk

Decide **now** how you'll use the numbers:

- **Raise risk** (just one step, for example from 0.5% to 0.75%) if, for at least two months: rule-following ≥ 90%, positive expectancy over a sample of at least 50 trades, drawdown within limits.
- **Hold** if the numbers are good but the sample is still small.
- **Cut** if you exceed the planned drawdown, if rule-following slips, or if you're trading badly for emotional reasons.
- **Stop** if you break your loss limits or notice signs of impulsive trading.

Risk per trade does **not** go up because "you need to earn more": it goes up only with data.

## The end-of-quarter review

At the end of the three months look at the whole picture:

- What have I learned about myself?
- Which playbook do I keep, which do I drop?
- Is my capital consistent with my goals? (If the capital is small, the money you earn will be small: that's not a reason to risk more.)
- What changes in next quarter's plan?

For the tax side of your trading, talk to a qualified professional: it depends on your country and your situation.

## How to carry on

The premium zone doesn't end here. As the team's traders close trades, we'll add commented reviews of real ones, using the protocol you've learned. In the meantime your journal is your personal premium zone: every review you do is a lesson written to measure for you.

## In short

- Process goals (rule-following, journal, review) instead of profit goals.
- A quarterly plan on one page: capital and risk, playbooks, habit, indicators, thresholds, dates.
- A monthly review in seven questions; risk goes up only with data.
- Your journal is your personal premium zone.

## Practice

1. Write your quarterly plan on one page, with the decision thresholds.
2. Put the three monthly reviews and the end-of-quarter one in your calendar.
3. Do your first monthly review with the seven questions.

?? Why prefer process goals? || Because they're easier to post | Because they depend on you, while profit depends on the market | Because they need no numbers || 2 || You control the process, not the market.
?? When do you raise risk? || When you need to earn more | Only with data: rules followed, positive expectancy over an adequate sample, drawdown within limits | After a win || 2 || Risk goes up with data, not with needs.
?? How many playbooks should you keep in the quarter? || All of them | One or two | None || 2 || Better a few, well known.
?? What's your "personal premium zone"? || The broker | Your journal, with your reviews | The platform || 2 || Every review is a lesson written to measure.`
    ),
  ],
};
