import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Module 2 — The trader's mind",
  summary: "The biases that cost you money, revenge trading, FOMO and overtrading, the routines and limits that protect your discipline, and a journal that actually measures how you trade.",
  lessons: [
    lesson(
      "the-biases-that-cost-you-money",
      "The biases that cost you money: spotting them before they decide for you",
      "Loss aversion, the disposition effect, overconfidence, confirmation bias and the gambler's fallacy: how they show up in trading and how to defend yourself.",
      `The market doesn't beat you with strategy: it beats you with your own head. The same mental shortcuts that help us in everyday life turn into systematic, expensive mistakes in trading. They're called **cognitive biases**, and they have one annoying feature: you can't see them from the inside. You only spot them afterwards, looking at the results. That's why the defence isn't "pay more attention". It's written rules and a journal that makes them visible.

## Loss aversion

Behavioural research shows that a loss hurts more than an equal gain feels good, often estimated at around twice as much. Losing 100 stings more than winning 100 pleases. In trading it produces two opposite but mirrored behaviours:

- **You hold on to losers,** hoping they'll come back, because closing them means accepting the pain.
- **You cut winners too early** to "lock them in", because the fear of losing what you've gained is stronger than the wish to let it run.

The result is a pattern of lots of small wins and a few huge losses: statistically the quickest way to end up with a negative expectancy even though you win often. It's also known as the **disposition effect**, and it's documented in many studies of investor behaviour.

*Defence:* stop and target decided in advance, orders sent to the broker, and a journal column that says "exited by rule / exited by emotion".

## Overconfidence

After a run of wins you're sure you've "figured out the market". You raise your risk, skip your checklist, take half-quality trades. Luck, which had been helping you, stops. Overconfidence is the most common bias among traders with a few months' experience and a few lucky wins. A few dozen trades don't prove skill: they're consistent with chance.

*Defence:* a fixed risk rule (you don't raise it after wins), and an expectancy calculated over a large sample before you change anything.

## Confirmation bias

We look for (and remember) information that confirms what we already think. If you're long gold, you read the bullish analyses, you watch the indicators that agree with you, and you ignore the higher-timeframe chart saying otherwise. Then, when the trade goes wrong, you're surprised.

*Defence:* before you enter, write down **two reasons the trade could fail** and what will make you get out. If you can't find any, you haven't looked hard enough.

## The gambler's fallacy

"I've had four losses, so a win is due." No: if trades are independent, the probability of the next one doesn't change because of the past ones. The market owes you nothing. The same mistake in reverse is the "hot hand": five wins in a row and you think you're in a magic streak.

*Defence:* every trade is its own event; your checklist decides, not the recent score.

## Sunk cost

"I've already lost 200, I can't close now." Money already lost is gone, and the decision to stay should depend only on what you expect to happen **from now on**. Ask yourself: if I didn't hold this position today, would I open it on the same terms? If the answer is no, close it.

## Recency and anchoring

We give too much weight to recent events (one bad week makes you change everything) and cling to a reference number ("I bought at 1.0850, I won't sell below that"). The market doesn't know where you got in.

## How to defend yourself, in practice

1. **Rules written in advance:** the plan decides when you're under stress.
2. **Orders at the broker:** a stop and target sent straight away leave less room for emotional decisions.
3. **A checklist before entry,** including the question "why might I be wrong?".
4. **A journal with your emotional state:** note how you feel (calm, anxious, euphoric) on every trade and, at the end of the week, compare state with results.
5. **Small risk:** with small risk, emotions stay manageable. If your decisions change when the risk goes up, the risk is too high.

## In short

- Biases are mental shortcuts that cause systematic errors, and you can't see them from inside.
- Loss aversion: you hold losers and cut winners short.
- Overconfidence grows out of winning streaks; confirmation bias hides the opposing signals.
- The defence is written rules, orders at the broker, a checklist and a journal.

## Practice

1. Reread your last 20 trades: in how many did you hold a loss past your stop, or close a winner before the target? What number do you get?
2. For your next trade, write down, before entering, two reasons you might be wrong.
3. Start an "emotional state" column in your journal and fill it in for two weeks.

?? What does the disposition effect describe? || Selling winners too early and holding losers too long | Trading only when in the mood | Closing everything on Friday || 1 || It follows from loss aversion and it's documented in studies of investor behaviour.
?? After four losses in a row, is a win "due"? || Yes, by the law of large numbers | No: if trades are independent the probability doesn't change | Only at a 50% win rate || 2 || The market owes you nothing: that's the gambler's fallacy.
?? Which defence works against confirmation bias? || Reading only analyses that agree with your idea | Writing down two reasons the trade could fail | Raising the lot size || 2 || It forces you to look for the opposing information.
?? What does "sunk cost" mean? || A commission fee | Money already lost that shouldn't influence whether you stay or close | The broker's cost || 2 || You decide by looking forward, not at what you've already lost.`
    ),

    lesson(
      "revenge-trading-fomo-and-overtrading",
      "Revenge trading, FOMO and overtrading: the three fastest ways to blow an account",
      "How to recognise the three behaviours, what triggers them, and the concrete rules that stop them before they get expensive.",
      `Look at how newer traders' accounts end and you'll almost always find one of these three behaviours, or all three at once. It isn't a lack of knowledge: people who do these things often know their strategy well. They're **emotional** behaviours, so you need **mechanical** rules that don't depend on willpower.

## Revenge trading: "now I'll win it back"

After a loss (especially one that felt unfair) you immediately open another trade, often bigger and with no real setup, with one goal: to get the money back. It's a reaction to pain, not a trading decision. Typical signs:

- You open a position **within minutes** of a stop-out.
- The lot is larger than usual, "to recover faster".
- You enter without looking at the stop, or you remove it.
- You feel anger, urgency, a sense that you "have to" do something.

The mechanism is perverse: the first loss (normal, within your risk) turns into a string of runaway losses, because decisions made in that state are worse than average.

*Rules that work:* after every stop, a **mandatory pause** (say 30 minutes away from the screen); a **two-loss rule** (after two consecutive stops in the same session, you're done for today); a fixed maximum lot size that can't be raised during the day.

## FOMO: the fear of missing out

You watch price take off without you and jump in late, at a worse price, with a stop too far or too tight, just so you don't miss the move. People who buy on FOMO usually buy near the top of the move, and their stop sits exactly where the market will go and take it.

A truth that helps: **the market offers opportunities every day.** A missed train isn't the last one. The trade you missed isn't a wasted chance: against your plan, it simply didn't exist.

*Rules that work:* if price has already covered more than a set share of the expected move (say half the distance to the first target), the setup has expired and you don't enter; **you enter only with your full checklist ticked**; a signal you've seen "late" gets skipped (the signals course covers this).

## Overtrading: too many trades, of too low a quality

Trading a lot isn't trading well. Overtrading has two faces: too many trades (bored, or wanting to feel active) and excessive overall risk. Costs (spread and commissions) pile up and every average-quality trade drags the system's expectancy down. The best trading is often boring: a few trades, all in line with the plan.

*Rules that work:* a **maximum number of trades per day** (say 2-3); **set trading hours**; "if I don't see a setup from my list, I do nothing". Waiting is a position.

## What triggers these behaviours

- **Tiredness and little sleep:** they weaken impulse control.
- **Outside stress** (work, money, relationships): it brings into trading what doesn't belong there.
- **The need to win:** if the account has to pay the rent, every loss weighs double and your judgement suffers. Trading money you can't afford to lose is the best recipe for revenge trading.
- **Risk that's too high:** when a loss really hurts, you react. With small risk the reaction is softer.
- **Too much availability:** markets open around the clock and an app always in your pocket make acting on impulse far too easy.

## Adding friction

One effective strategy against impulse is to add **friction**: make the wrong action harder.

- A checklist to fill in **before** you send the order.
- A daily loss limit beyond which you close the platform (or delete it from your phone for the day).
- A friend, or a study group, you tell your rules to: knowing you'll have to answer for them helps.
- A timer after every stop.

## In short

- Revenge trading, FOMO and overtrading are emotional behaviours: you need mechanical rules.
- After one stop: pause; after two stops in a day: session over.
- If price has already gone past your setup, you don't chase it: there'll be another train.
- Limit your number of trades and hours, and add friction to impulsive actions.

## Practice

1. Write your rule after a stop (how long a pause? what do you do meanwhile?) and your two-loss rule.
2. Set your maximum number of trades per day and the time window you trade in.
3. For two weeks, flag every "impulsive" (off-plan) trade in your journal: how many are there, and how much do they cost you in R?

?? What is revenge trading? || An analysis method | Opening another trade straight away, often bigger, to win back a loss | A hedging strategy || 2 || It's an emotional reaction that turns a normal loss into a runaway string of them.
?? An effective rule after two consecutive stops in a session? || Double the lot to recover | End the session for today | Switch strategy immediately || 2 || A mechanical rule stops decisions getting worse under stress.
?? Price took off without you: what do you do? || Enter anyway, with a wider stop | If the setup has expired, wait for the next one | Double the lot || 2 || A missed train isn't the last one: chasing is FOMO.
?? Which helps against overtrading? || More trades to compensate | A daily trade cap and set hours | More leverage || 2 || Fewer trades, closer to the plan, improve expectancy.`
    ),

    lesson(
      "routines-limits-and-discipline-rules",
      "Routines, limits and discipline rules: building the system around yourself",
      "Routines before and after a session, daily and weekly loss limits, realistic expectations and your own personal rulebook.",
      `Discipline isn't a gift: it's a **system**. People who seem disciplined have usually removed the chances to be undisciplined, with routines, limits and written rules. This lesson helps you build yours without relying on willpower, which runs out exactly when you need it.

## The routine before a session

Five to ten minutes, always the same, before you open a single chart to trade:

1. **How am I?** Sleep, stress, hurry. If you're off, you either cut your risk or skip the session.
2. **Economic calendar:** which high-impact news is on today and at what time? Where won't you trade?
3. **Context:** direction on the higher timeframes, key levels already marked.
4. **Today's limits:** risk per trade, maximum number of trades, maximum daily loss.
5. **Plan:** which setups you're looking for, and which ones you don't care about today.

## The routine after a session

- Log every trade in the journal with a screenshot, entry reason, result in R and emotional state.
- Note whether you followed your rules (yes/no), regardless of the result: a losing trade done right is a good trade, a winning one done wrong is a mistake you got away with.
- Close the platform. Trading around the clock is the best way to wear yourself out.

## Loss limits: daily, weekly, monthly

A limit is a switch that shuts activity off when things go badly. Pick your own numbers and write them down:

| Limit | Example | What happens |
|---|---|---|
| Daily | −2R or −2% | Done for today, platform closed |
| Weekly | −4R or −4% | Stop until Monday, journal review |
| Monthly | −8% | A week off, reduce risk when you return |

The exact value matters less than the fact that it exists and is respected. A limit is useful precisely because it stops you when you feel you don't want to be stopped.

## Realistic expectations

One of the main sources of indiscipline is an unrealistic expectation. A few numbers to bring you back to earth:

- European brokers must disclose the percentage of retail clients who lose money on CFDs: it's usually somewhere between about 60% and 80%. That's the starting point: most people don't make it.
- A 2% monthly return, kept up for a year and compounded, comes to about +27%. A 10% monthly return would mean more than +213% a year: a figure no professional promises, and one you only get by taking a level of risk that sooner or later destroys the account.
- With a small account you don't "live off trading": 5% a month on 1,000 is 50 a month. Anyone trying to speed it up by raising the risk ends up in everything you've studied in the earlier lessons.

Trading is a trade where the first stage (it can be years) is learning not to lose. People who treat it as a quick way to get rich tend to lose. People who treat it as a skill to build have a slightly better chance.

## The learning curve

The first months are paid learning: even in demo, what matters is building data (your journal) and checking that you follow your rules. If you can't follow your rules in demo, you won't with real money, where emotions are stronger. A reasonable roadmap: demo with fixed rules (50-100 trades), then a live account at minimum risk, then gradually more only if the numbers justify it.

## Your personal rulebook

Put it on one page and reread it every morning:

1. Maximum risk per trade: __ %
2. Maximum total open risk: __ %
3. Maximum trades per day: __
4. Maximum loss per day / week / month: __ / __ / __
5. Permitted setups (with yes/no rules): __
6. Hours I trade and hours I don't: __
7. After one stop: a pause of __ minutes; after two: session closed
8. What I NEVER do: move a stop further away, average down, trade to win it back, trade tired

If you break it, write it in your journal with the reason: that will be your best source of improvement.

## In short

- Discipline is a system of routines, limits and written rules, not willpower.
- A routine before (how am I, news, context, limits) and after (journal and rule-following).
- Daily, weekly and monthly loss limits: they're switches.
- Realistic expectations: most retail clients lose; high returns only come with risks that destroy accounts.

## Practice

1. Write your personal rulebook, fill in every line, and print it.
2. Turn the five-minute pre-session routine into a checklist.
3. Set a daily and a weekly limit and write them where you'll see them every day.

?? Why is a daily loss limit useful? || Because it guarantees you never lose | Because it stops you when you feel you don't want to be stopped | Because it raises profits || 2 || It halts activity at the moment decisions get worse.
?? A 10% monthly return compounded over a year is about? || +120% | +213% | +50% || 2 || 1.10 to the power of 12 is about 3.14: more than +213%, a target that takes enormous risk.
?? How do you judge a well-executed trade? || By the result | By following the rules, whatever the outcome | By the number of pips || 2 || A losing trade done right is a good trade.
?? When should you move to a live account? || Straight away | After following fixed rules in demo over an adequate number of trades, with minimal risk at first | After a win || 2 || If you can't follow your rules in demo, you won't with real money.`
    ),

    lesson(
      "the-advanced-journal-and-weekly-review",
      "The advanced journal and the weekly review: turning trades into data",
      "What to record, which metrics to calculate (expectancy, profit factor, MAE and MFE) and how to run a weekly review that actually changes something.",
      `In the beginner course you started a journal. Here we turn it into an analysis tool. A journal does one job: finding out **which behaviours make you money and which cost you money**, with numbers, not feelings. Without data, memory fools you: you remember the good trades and delete the bad ones.

## What to record for every trade

| Field | Why you need it |
|---|---|
| Date, time, instrument, direction | To find your best hours and instruments |
| Setup (name from your list) | To compare setups with one another |
| Money at risk and % | To work out R |
| Entry price, stop, target | To check the quality of the plan |
| Result in R | The main measure |
| Rules followed? (yes/no) | The most valuable data point |
| Emotional state (1-5) | To see how your state affects results |
| Screenshot and note | For the review |

If you're consistent, two minutes per trade is enough. A spreadsheet works perfectly.

## The metrics that matter

With at least 30-50 trades you can start calculating:

| Metric | How to calculate it | What it tells you |
|---|---|---|
| Win rate | Winners ÷ total trades | Frequency, not much use on its own |
| Average R of wins / losses | Average in R | The real ratio between wins and losses |
| Expectancy | Average of results in R | What you make per trade, in R |
| Profit factor | Sum of wins ÷ sum of losses (absolute value) | Above 1 you're making money; weigh costs too |
| Maximum drawdown | Worst drop from a peak | The system's pain |
| Longest losing streak | Consecutive losses | What you need to be able to endure |

In a spreadsheet, expectancy is the average of the "R" column; profit factor is the sum of the positive values divided by the absolute value of the sum of the negatives.

## MAE and MFE: looking inside the trade

Two more advanced measures that show how price behaves **during** your trades:

- **MAE (maximum adverse excursion):** the most it moved against you before you closed.
- **MFE (maximum favourable excursion):** the most it moved in your favour.

If your winning trades almost always have a small MAE (say never beyond 0.4R), a tighter stop would have cut those losses without touching the winners. If they often reach an MFE of 2R but you close at +1R, you're leaving profit on the table: it's worth reviewing your exits. These are hypotheses to test on a large sample, not to act on after five trades.

## Tag your trades to find the flaws

Add tags so you can filter:

- **By setup:** which has the best expectancy? Which the worst?
- **By session/time:** do you trade better in the morning or the afternoon?
- **By weekday:** do Fridays cost you?
- **By emotional state:** do trades at state 1-2 (tired, agitated) have a different expectancy?
- **By rule-following:** the gap between "in-plan" and "off-plan" trades is usually the clearest information of all.

You'll often find that the system is positive but indiscipline makes it negative. At that point you know the work isn't on the strategy, it's on you.

## The weekly review

Once a week, with markets closed, 30-45 minutes:

1. **The numbers:** trades, total R, expectancy, drawdown, how many times you followed your rules.
2. **The best trade and the worst:** why? Was the worst one off-plan?
3. **Recurring mistakes:** is there a behaviour that keeps repeating (moving the stop, entering late, trading after a stop)?
4. **One thing to improve** next week: just one, concrete and measurable.
5. **One thing you did well,** to repeat.

One improvement at a time: people who try to change ten habits at once usually change none.

## The monthly review

Once a month, look at the numbers on a larger sample: expectancy by setup, drawdown, rule-following, how you did against your limits. Then decide: confirm, cut risk, stop a setup that isn't working, or increase gradually only if the data and your behaviour justify it.

## Sample size matters

A month of data is a few dozen trades: too few to conclude that a setup "doesn't work". It only becomes a signal if the difference is very marked. Change the rules only with enough numbers, or for clear execution errors.

## In short

- A journal exists to find, with numbers, what makes you money and what costs you money.
- Record setup, risk, R, rule-following, emotional state and a screenshot.
- Calculate expectancy, profit factor and drawdown; MAE/MFE show how price behaves in your trades.
- Do a weekly review with one thing to improve; the monthly one looks at bigger samples.

## Practice

1. Create the sheet with the fields in the table and fill it in for your next 20 trades.
2. Work out expectancy, profit factor and maximum drawdown for your first 30 trades.
3. Do your first weekly review following the five points, and pick ONE thing to improve.

?? What's the most valuable thing to record? || The number of pips | Whether you followed your rules (yes/no) | The colour of the candle || 2 || It separates trades done right from trades done wrong, whatever the result.
?? How do you calculate profit factor? || Winners ÷ trades | Sum of wins ÷ absolute value of the sum of losses | Losses ÷ wins || 2 || Above 1 means gross profit exceeds gross loss; read it alongside costs and a large sample.
?? What does MAE measure? || The most it moved in your favour | The most it moved against you before you closed | The average spread || 2 || It's the maximum adverse excursion: it helps you judge your stops.
?? How many things should you improve per week? || Ten | One, concrete and measurable | None || 2 || Changing too many habits at once usually changes none.`
    ),
  ],
};
