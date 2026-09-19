import { lesson, type CourseModule } from "../../types";

export const m3: CourseModule = {
  title: "Module 3 — Timing and trading models",
  summary: "Sessions and killzones, the Power of 3 daily model, bias, a complete trading model with yes/no rules, trade management and the written plan with checklist.",
  lessons: [
    lesson(
      "sessioni-e-killzone",
      "Sessions and killzones: when to trade and how to measure it",
      "The time windows where activity concentrates, how to translate them to your time zone (with daylight saving), how to build the Asian range and how to check whether a time slot has an edge.",
      `In forex the **when** matters almost as much as the **what**. The same setups have very different results at 3 in the morning and at 3 in the afternoon, because liquidity, spread, volatility and participants change. The ICT approach popularised the idea of **killzones**: time windows in which setups are sought. Let's see what they are, how to translate them correctly to your time zone and, most importantly, how to **measure** whether they work.

## Why time matters: liquidity and participants

The market passes the baton between financial centres. Volatility isn't uniform: it concentrates at the London and New York opens, and especially in the hour around the release of macroeconomic data. Concrete effects:

- **Lower spreads** in moments of high liquidity, higher at night and at rollover.
- **Wider and more persistent directional moves** during London and New York.
- **Aimless moves** at dead hours: price oscillates going nowhere and stops out positions.

## The killzones (New York time, ET)

The values below are **indicative** and widespread in the ICT community; they aren't a law and must be verified on your own data.

| Window | ET time | What typically happens |
|---|---|---|
| **Asia** | 20:00 – 00:00 | Range phase: builds highs and lows that will be "taken" later |
| **London** | 02:00 – 05:00 | Often the first directional move of the day; sweep of the Asian range |
| **New York** | 07:00 – 10:00 | Overlap with London, US data (8:30 ET is the time of many releases) |
| **London close** | 10:00 – 12:00 | Possible retracements and profit-taking |

## Translating to UK and Italian times without mistakes

The most frequent error is converting badly with daylight saving. Rules:

- New York is on **ET**: UTC−5 in winter (EST), UTC−4 in summer (EDT).
- The UK (GMT/BST) is UTC+0 in winter, UTC+1 in summer; Italy (CET/CEST) is UTC+1 in winter, UTC+2 in summer.
- When the **US and Europe are both on daylight saving or both on standard time**, the difference between New York and the UK is **5 hours**; with Italy it's **6 hours**.

| Killzone | ET | UK (5 h difference) | Italy (6 h difference) |
|---|---|---|---|
| Asia | 20:00-00:00 | 01:00-05:00 | 02:00-06:00 |
| London | 02:00-05:00 | 07:00-10:00 | 08:00-11:00 |
| New York | 07:00-10:00 | 12:00-15:00 | 13:00-16:00 |
| London close | 10:00-12:00 | 15:00-17:00 | 16:00-18:00 |

:::warning The "out-of-step" weeks
The United States changes clocks on the second Sunday of March and the first of November; Europe on the last Sunday of March and the last of October. For about **three weeks in spring and one in autumn** the difference is 4 hours (UK) or 5 hours (Italy). If your chart is set to a different time zone, always check the conversion: a wrong hour falsifies the whole test.
:::

Practical tip: set the chart to **UTC** or **New York** and always work in the same time zone; convert only to know when to sit in front of the screen.

## Building the Asian range

Many intraday models start from the **Asian range**: the high and low formed during the Asian session. Define it in writing:

~~~
Asian range = [low, high] of the candles between 00:00 and 06:00 UTC (parameters to fix)
Valid if: range amplitude < 1.0 x daily ATR(14)   ("compressed" day)
Useful levels: Asian high (AH), Asian low (AL), midpoint of the range
~~~

The Asian range is useful for two reasons: it defines **obvious liquidity levels** (high and low) that London can "take" and gives an idea of the compression before expansion. Some traders consider days with a narrow Asian range more reliable.

## Session and pair

Not all pairs move at the same hours. General rule: trade pairs when **the currencies involved have their session**.

| Pair | Most active sessions |
|---|---|
| EUR/USD, GBP/USD | London and overlap with New York |
| USD/JPY, AUD/JPY | Asia and New York |
| AUD/USD, NZD/USD | Sydney/Asia and the London open |
| USD/CAD | New York (US data and oil) |

## The economic calendar inside the killzones

Many windows contain high-impact announcements (US inflation at 8:30 ET, for example). Before trading check the [economic calendar](page:calendario): if important news is expected in a killzone, decide **in advance** whether to stay out, reduce size or trade only after the initial reaction. Don't add positions straddling the announcement.

## How to check whether a time slot has an edge

Killzones are a hypothesis. Here's a simple, honest test, on 6 months of data:

1. Split the day into one-hour slots (in UTC).
2. For each slot calculate: **average size of moves** (in ATR or pips), **average spread** and, if you have an entry rule, **expectancy in R**.
3. Build a table and a bar chart.
4. Observe: are volatility and your strategy's result really concentrated in the killzones? Do they change between summer and winter?

:::example A typical result
On EUR/USD H1, 6 months: average ATR by slot (pips): 00-06 UTC = 6.1; 07-10 UTC = 11.4; 12-15 UTC = 12.8; 16-20 UTC = 8.3; 21-23 UTC = 4.9. The London and New York slots have about double the volatility of the night. With a strategy that has expectancy +0.15R in the killzones and −0.05R outside, you have an *objective* reason to limit yourself to the best windows.
:::

## A single session: the advantage of limiting yourself

Deciding to trade **only one killzone** (for example 07:00-10:00 UK time) has advantages beyond statistics: fewer hours in front of the screen, less overtrading, a steadier routine and better emotional control. For a working trader, it's often the only sustainable choice.

@@chart FX:EURUSD | 15 | | EUR/USD on 15 minutes. Mark the Asian range (01:00-05:00 UK time) of 10 days and note whether London swept its high or low.

## Common mistakes

- **Converting daylight saving badly** and testing the wrong hour.
- **Trading all hours** hoping not to miss opportunities.
- **Ignoring announcements** inside the killzone.
- **Believing in killzones without verifying them** on your own data.
- **Comparing** summer and winter days without accounting for the hours.

## In short

- Liquidity and spreads vary with the hour: the London and New York sessions are the most active.
- The killzones (Asia, London, New York, London close) are indicative: convert them carefully accounting for daylight saving.
- Always work in a fixed time zone (UTC or ET) and define the Asian range in writing.
- Verify with your data in which slots volatility and your strategy pay most.
- Limiting yourself to one killzone improves discipline and emotional control.

## Practical exercise

1. Set the chart to UTC and define the Asian range in writing.
2. Over 6 months calculate the average ATR per time slot and build the table.
3. Choose one killzone and stay in it for 30 days: how many valid setups appear per day?

?? With the US and Europe both on daylight saving, how big is the difference between New York and the UK? || 5 hours | 2 hours | 12 hours || 1 || With the same daylight-saving regime, New York is 5 hours behind the UK (6 hours behind Italy).
?? Why check the "out-of-step" weeks? || Because for a few weeks the difference is 4 hours instead of 5 | It isn't needed | Because the market is closed || 1 || The clock changes don't coincide: a wrong hour falsifies tests.
?? What is the Asian range? || The high and low formed during the Asian session, often used as liquidity levels | An indicator | The New York close || 1 || It's the basis of many intraday models because it defines obvious highs and lows.
?? How do you check whether a killzone has an edge? || By measuring volatility and expectancy per time slot over many months | By looking at a single day | By asking social media || 1 || Only a large sample shows where the strategy really pays.`
    ),

    lesson(
      "power-of-3",
      "Power of 3 (AMD): accumulation, manipulation, distribution",
      "The conceptual model describing the typical day in three phases: how to read it on the chart, how to translate it into measurable rules and why many days don't follow it.",
      `The **Power of 3** (PO3), also called **AMD** (*Accumulation, Manipulation, Distribution*), is a narrative scheme widespread in the ICT community to describe how a day (or a candle of any timeframe) unfolds. It's a **descriptive** model: it proposes a typical sequence, not a law. Here we translate it into measurable rules and, above all, show you how to check *how often* it really occurs.

## The three phases

The model divides the day into three moments:

1. **Accumulation (A):** price consolidates in a tight range, generally in the Asian session. The Asian high and low (liquidity areas) form.
2. **Manipulation (M):** a **false** move in one direction, often at the London open: price exceeds the Asian high (or low), "takes" the liquidity and returns. In ICT language this move is also called a **Judas swing**.
3. **Distribution (D):** the **real** move, in the direction opposite to the manipulation, carrying price toward the day's target (the opposite high/low, the PDH/PDL).

On a **bullish day**: Asia in range → **downward** manipulation (sweep of the Asian low) → **upward** distribution. On a bearish day it's the opposite: upward manipulation, then downward distribution.

## The Judas swing

The name comes from the idea that the London open "betrays" those who enter in the wrong direction: price seems to start one way (attracting entries) and then reverses with force. On the chart it's recognised like this:

- Price **breaks** one side of the Asian range in the first minutes of London.
- The break doesn't continue: a candle with a long wick or a close that **returns** into the range.
- Shortly after, an **MSS** appears in the opposite direction, with displacement.

:::example A bullish PO3
Asia: a 25-pip range between 1.0960 and 1.0985 (daily ATR 70 pips: compression). At 07:10 UK time price falls to 1.0949 (sweep of the Asian low by 11 pips), then returns into the range. At 08:00 it breaks the internal high upward with a strong candle (MSS + displacement). Over the morning it rises to 1.1040 (PDH), about 90 pips from the Judas swing low. With entry at 1.0975, stop 1.0945 (30 pips), the move is worth +3R.
:::

## How to translate it into measurable rules

A narrative model becomes useful only when you define it verifiably. Here's a possible definition of the three elements for a bullish day:

~~~
A (accumulation): Asian range with amplitude < 1.0 x ATR(14) D1
M (manipulation): between 07:00 and 10:00 UTC price makes a low < Asian low
                  (sweep with return: close of an H1/M15 candle >= Asian low)
D (distribution): after M, price exceeds the Asian high before the end of New York
Bullish PO3 day if A, M, D occur in sequence on the same day.
~~~

And for a bearish day, the mirror criteria. With these rules you can **label every day** mechanically: *bullish PO3*, *bearish PO3*, *pure trend* (no manipulation), *range* (no distribution), *other*.

## The fundamental limit: many days don't follow it

Beware of a typical mistake: after learning the model you see it **everywhere**, because in hindsight any day contains a high, a low and a move. Real days are different:

- **Trend from the open:** price starts in one direction and never retraces (no manipulation).
- **Range all day:** no real distribution.
- **Double manipulation:** sweep of both sides with no clear direction.
- **News days:** the model is overwhelmed by the announcement.

If the PO3 appears, say, on 25% of days, you can't build your trading on the expectation that it happens *every day*. But you can build a strategy that trades only when the **partial setup** (for example the sweep of the Asian range) occurs, and measure what happens next.

## The test you must do

On at least 100 days of a pair:

1. Label each with the rules above (bullish PO3 / bearish / pure trend / range / other).
2. Calculate the percentages.
3. For days with a **sweep of the Asian range**, measure: how often does price, after the sweep, reach the opposite side of the Asian range? And the PDH/PDL?
4. Compare with the same test at a **different time** (for example a "sweep" of a random 6-hour interval) to see whether the effect is specific to London.

The percentages you obtain are **your statistical base**. If they're weak (say 50%: a coin toss), the model gives you no edge; if they're robust across different periods and pairs, you have a useful element.

## How it's used in the plan (without illusions)

- **As a context filter:** on a day when the sweep of the Asian low has occurred and there's a bullish MSS, you have one more reason to look for buys.
- **As a map of targets:** distribution tends to aim at the Asian high, the PDH or the opposite liquidity.
- **Not as a forecast:** don't anticipate the manipulation. Wait for it to happen and for structure to confirm.

:::warning The risk of the "always the same"
The appeal of narrative models is that they seem to explain everything. But a model that explains every case (even those where it doesn't occur, "it was a different day") isn't falsifiable, so it isn't useful. Define in advance when the model is **valid** and when it **isn't**, and count the cases in both categories.
:::

## The PO3 on other timeframes

The scheme is fractal: an H4 or D1 candle can be read as accumulation (range), manipulation (wick sweeping a level) and distribution (body closing in the opposite direction). A week can also follow the scheme (accumulation Monday-Tuesday, manipulation Wednesday, distribution Thursday-Friday). The same principle applies: **measure the frequency**, don't presume it.

@@chart FX:EURUSD | 15 | | EUR/USD on 15 minutes. Label 20 days with your rules (bullish PO3, bearish, pure trend, range) and calculate the percentages.

## In short

- The PO3 describes the day in three phases: accumulation (Asian range), manipulation (sweep) and distribution (real move).
- The Judas swing is the false break in London followed by an opposite MSS.
- Turn it into measurable rules and measure how often it occurs.
- Many days don't follow it: don't build "every day" expectations.
- Use it as context and target map, not as a forecast.

## Practical exercise

1. Define in writing A, M and D for a bullish and bearish day.
2. Label 100 days and calculate the percentages of each category.
3. On days with a sweep of the Asian range, calculate how often price reaches the opposite side.

?? What does manipulation describe in the PO3? || A false move that takes liquidity before the real move | The final move | The overnight range || 1 || It's the sweep of one side of the Asian range followed by a return.
?? What is a Judas swing? || The false break at the London open followed by reversal | A type of order | An indicator || 1 || Price lures entries in the wrong direction and then reverses with force.
?? Why do many days not follow the PO3? || Because there are trends from the open, all-day ranges and news days | Because the model is always valid | Because the broker forbids it || 1 || The model is descriptive: the real frequency must be measured.
?? How is the PO3 used prudently? || As context and a map of targets, waiting for structure confirmation | Always anticipating the manipulation | Ignoring it || 1 || It isn't a forecast: it serves to orient, not to decide on its own.`
    ),

    lesson(
      "daily-bias",
      "How to build the daily bias with a repeatable procedure",
      "A five-step procedure to decide before the open whether to look for buys, sells or stay out, how to turn it into a score and how to verify its accuracy over time.",
      `The **bias** is the preferred direction you expect from price during the day. It isn't a certain forecast: it's a **filter** that tells you to look only for buys, only for sells, or to stay out. Its value lies in removing improvisation from your trading: before the open you've already decided which side to look at. Here we build a repeatable procedure and, above all, a way to **measure how accurate your bias is**.

## Bias is not a forecast

Let's distinguish:

- **Forecast:** "today price will rise to 1.1050".
- **Bias:** "today I look only for buys; if the conditions for a buy don't appear, I don't trade".

The second is a **rulebook**, not a prophecy: you can be right even when price goes the wrong way, if you followed the rules and didn't trade. And you can be wrong without damage if the stop protects.

## The five-step procedure

To be done every day, before the London open (10-15 minutes):

### Step 1 — Structure on the high timeframe (D1 and H4)
Bullish trend, bearish trend or range? What's the last protected swing? Has there been a recent BOS or CHoCH?

### Step 2 — Position in the range (premium/discount)
Relative to the last D1/H4 dealing range, is price in premium or in discount? A rise with price deep in premium has less "room"; in discount it has more.

### Step 3 — Nearby liquidity (targets and traps)
Where are the obvious levels above and below? PDH/PDL, week's highs/lows, equal highs/lows, Asian high and low. Which liquidity is nearest? The one price is "attracted" to is the probable target.

### Step 4 — Areas of interest
Which high-timeframe order blocks and FVGs sit near price, above and below? Are they consistent with the direction you hypothesise?

### Step 5 — Economic calendar
Are there high-impact events today? At what time? Do they change the plan (staying out before the announcement, trading after the reaction)?

## Turning the five steps into a score

To make the decision objective, assign each step a score from −1 (bearish) to +1 (bullish), 0 if neutral:

| Step | Condition | Score |
|---|---|---|
| 1. D1 structure | Bullish / range / bearish | +1 / 0 / −1 |
| 1b. H4 structure | Bullish / range / bearish | +1 / 0 / −1 |
| 2. Premium/discount | Discount / EQ / premium | +1 / 0 / −1 |
| 3. Nearest liquidity | Above / equidistant / below | +1 / 0 / −1 |
| 4. Area of interest | Consistent support below / none / resistance above | +1 / 0 / −1 |

Sum between −5 and +5. A possible rule: **bullish bias if sum ≥ +3, bearish if ≤ −3, otherwise neutral (no trades)**. The score removes gut-feel interpretation and gives you *measurable* data over time.

:::example A bias built step by step
EUR/USD, Tuesday. D1 bullish (+1). H4 bullish after a BOS (+1). Price in discount relative to the weekly range (+1). Nearest liquidity: yesterday's high (PDH) 25 pips above, yesterday's low 55 pips below (+1). Area of interest: a bullish H4 order block just below price (+1). Sum = +5: **strong bullish bias**. Events: at 13:30 UK time high-impact US data is released: plan to trade only in the London killzone and stay out during the news.
:::

## Extra elements many traders use

- **Reference opens:** daily, weekly and monthly open. Price above the opens = bullish pressure; below = bearish.
- **Yesterday's action:** is yesterday's close near the high or the low? (Trend days tend to continue, sometimes).
- **Intermarket sentiment:** dollar (DXY), yields, equity indices. For example EUR/USD and DXY tend to move in opposite directions.
- **The Asian session:** range amplitude and price position.

The more elements you add, the more complex the bias becomes and **the greater the risk of overfitting**. Keep the system simple.

## How to measure the bias's accuracy

The bias is useful only if it has a **measurable** value. Keep a log:

| Date | Bias (score) | Real end-of-day direction | Outcome |
|---|---|---|---|
| 12/09 | Bullish (+4) | Bullish (close above open) | Correct |
| 13/09 | Neutral (+1) | Bearish | — |
| 14/09 | Bearish (−3) | Bullish | Wrong |

After 60-100 days calculate:

- **Percentage of correct biases** (excluding neutrals). A steady 55-60% is already interesting if combined with a good R:R; 50% is a coin toss.
- **Frequency of neutral days.**
- **Expectancy in R** trading only in the direction of the bias vs. trading both ways.

If trading *in the direction of the bias* doesn't improve expectancy compared with trading without a filter, your bias adds no value and needs revising.

## Typical mistakes

- **Changing bias mid-day** after a contrary candle. If the written conditions haven't changed, the bias stays. If structure on the chosen timeframe changes, you redefine it, but you **write it in the journal**.
- **Forcing a bias when it's neutral:** "there's no bias" is a valid answer.
- **Confirming the bias in hindsight:** record it *before* the open (a screenshot with the time).
- **Ignoring news.**
- **Confusing bias and target:** the bias doesn't say where price will arrive, only from which side to look for setups.

@@chart FX:EURUSD | 240 | | EUR/USD on 4 hours. Build the bias for the last 20 days using the score and check how many were correct.

## In short

- Bias is a direction filter, not a forecast.
- Five-step procedure: HTF structure, premium/discount, nearby liquidity, areas of interest, calendar.
- Turn it into a score (−5/+5) with written thresholds; below threshold the bias is neutral and you don't trade.
- Record the bias before the open and measure accuracy over 60-100 days.
- If the bias doesn't improve expectancy, revise or drop it.

## Practical exercise

1. Every evening write the next day's bias with score and reasons.
2. The following evening verify: right, wrong or neutral.
3. After 30 days calculate the percentage of correctness and compare expectancy trading with and without bias.

?? What's the difference between bias and forecast? || Bias is a direction filter with rules; a forecast says where price will arrive | They're the same thing | Bias is always correct || 1 || The bias orients trades and can also be "neutral".
?? With a bias score between −2 and +2, what do you do (thresholds ±3)? || You don't trade: the bias is neutral | Buy | Sell || 1 || Below threshold there's no declared edge: you stay out.
?? Why record the bias before the open? || To avoid confirming it in hindsight | Because it's mandatory | To increase the spread || 1 || Only a bias recorded beforehand can be evaluated honestly.
?? How do you tell whether the bias has value? || By comparing expectancy trading in the direction of the bias with that without a filter | By looking at one day | By asking a friend || 1 || If it doesn't improve results, the filter adds no value.`
    ),

    lesson(
      "modello-sweep-mss-fvg",
      "Trading model: sweep, MSS with displacement and entry on FVG/OB",
      "A complete setup with yes/no rules from context to exit, with stop, target and management, a detailed numerical example, the cases in which not to enter and the variants to test.",
      `Now we put the pieces together: bias, killzone, liquidity, structure, entry area. The **sweep → MSS → FVG/OB model** is a complete example of an SMC/ICT setup. Let's be clear right away: it's a **teaching model** to learn to write precise rules, **not a strategy proven profitable**. Its purpose is to give you a skeleton you can test, improve or discard with data.

## The idea in one sentence

*After price has taken liquidity on one side (sweep) and shown strength in the opposite direction (MSS with displacement), you look for an entry on the return into an inefficiency area (FVG) or an order block, with the stop beyond the sweep and the target on the opposite liquidity.*

## The conditions, in order (for a buy)

**0. Context filter:** bullish daily bias (score ≥ +3), killzone active, no high-impact news in the next 30 minutes.

**1. Sell-side liquidity sweep:** price exceeds with the wick a liquidity level (Asian low, PDL, equal lows, session low) and returns (closes above the level).

**2. MSS with displacement (execution timeframe, M5/M15):** after the sweep, a candle closes above the last internal lower high ("protected" by the sweep) with a body greater than 1.5 × ATR(14). This is the confirmation of strength.

**3. Entry area:** the displacement leaves an **FVG** (or an order block). The area is defined as:
- FVG: the zone [C1.high, C3.low] of the sequence that created the MSS;
- OB: the last bearish candle before the impulse.

**4. Retracement:** wait for price to return **into the area**, ideally in *discount* of the reference range (below 50% of the sweep→MSS move), preferring the OTE.

**5. Entry:** at market with a small confirmation (for example an M1 rejection candle), or a limit order at the FVG's CE.

**6. Stop:** below the sweep's low, plus a margin (for example spread + 2 pips).

**7. Target:** first target = last internal swing high or the range's equilibrium; final target = opposite buy-side liquidity (PDH, Asian high, equal highs).

**8. Minimum ratio:** risk/reward at the first target ≥ 1:1.5 (or as per plan). If it can't be reached, don't enter.

For a sell: mirror conditions.

## Writing each condition as yes/no

The rule is valid only if verifiable. Here's how to translate the "in words" formulation into a numerical condition:

| In words | Verifiable rule |
|---|---|
| "Price has taken the liquidity" | Low of the candle < level L and Close ≥ L, wick beyond L ≥ 0.2 × ATR |
| "Strong displacement" | Body > 1.5 × ATR(14) and close beyond the last internal swing high |
| "Valid FVG" | C1.high < C3.low and amplitude ≥ 0.3 × ATR |
| "Return into the area" | Low of the candle ≤ FVG's CE within 20 candles of the MSS |
| "In discount" | Entry price < 50% of the range [sweep low, impulse high] |
| "Killzone active" | UTC time in 07:00-10:00 or 12:00-15:00 |

When each item becomes yes/no, the model is **testable** (by hand and with code) and **replicable**.

## A complete numerical example

:::example A buy on EUR/USD, London killzone
**Context:** D1 and H4 bullish, bias +4, price in discount relative to the weekly range. No news until 13:30 UK time.
**Sweep:** at 07:20 (UK time) price falls below the Asian low 1.0955 to 1.0946 (a 9-pip wick = 1.3 × M15 ATR of 7 pips) and the M15 candle closes at 1.0961 (above the level).
**MSS + displacement:** at 07:45 an M15 candle rises from 1.0961 to 1.0983 (body 22 pips = 3.1 × ATR) and closes above the last internal lower high 1.0972. In the process it leaves a **bullish FVG** between 1.0965 (C1.high) and 1.0974 (C3.low): CE = 1.09695.
**Retracement:** price returns into the FVG at 08:10, touches 1.0968 (below the CE) and an M1 rejection candle closes at 1.0971.
**Entry:** 1.0971. **Stop:** 1.0946 − 2 pips = 1.0944 (27 pips). **Target 1:** 1.1012 (the range's equilibrium and previous internal high, 41 pips): R:R 1:1.5, consistent with the plan's minimum. **Final target:** the PDH at 1.1042 (71 pips: R:R 1:2.6). The plan calls for closing 50% at target 1 with the stop to breakeven on the rest.
**Development:** price reaches 1.1012 (half closed: +1.5R), then rises to 1.1035 and retraces; the rest closes at 1.1028 with a trailing stop below the last swing (+2.1R). Composite result: (1.5 + 2.1) ÷ 2 = **+1.8R**.
**Size:** with a 5,000 account and 0.75% risk (37.5): 37.5 ÷ (27 × 10) ≈ 0.14 lots.
:::

Note that the case "went well", but the value is in the procedure: every decision was written beforehand.

## When NOT to enter

- The **MSS occurs without a prior sweep** (the liquidity grab and the model's context are missing).
- The **sweep has occurred** but the "MSS" is weak (small body, no displacement).
- **The target is too close** relative to the stop (R:R < minimum).
- **Less than 30 minutes to a high-impact announcement.**
- **You've already hit** the maximum daily loss or the maximum number of trades.
- The **HTF context is against** (neutral or opposite bias).
- **Price is already beyond 62% toward the target** at entry (the "train" has left).
- **The spread is abnormal.**

## Variants to test (one at a time)

- **Entry:** at the FVG's CE vs. at the OB vs. after a CHoCH on M1.
- **Stop:** below the sweep vs. below the OB/FVG (tighter, more stop-outs).
- **Target:** fixed at 2R vs. on liquidity vs. partial at 1R.
- **Filter:** only days with a narrow Asian range; only in discount; only with the D1 bias.
- **Execution timeframe:** M5 vs. M15.

For each variant: 100 cases on replay, expectancy in R, drawdown, costs included. Change **one** thing at a time, otherwise you can't tell what improved or worsened.

## How to build the tracking table

For each case (even those discarded by a rule) record: date, killzone, bias, sweep (level and size), MSS (displacement in ATR), FVG (size), entry, stop, target, outcome in R, notes. Record **also** the cases where the model is "almost" valid but isn't: they are the most instructive part.

@@chart FX:EURUSD | 15 | STD;Average_True_Range | EUR/USD on 15 minutes with ATR. Look for 10 historical cases of the whole sweep → MSS → FVG sequence and calculate the outcome in R.

## In short

- The model: liquidity sweep → MSS with displacement → entry on FVG/OB in discount → stop beyond the sweep → target on opposite liquidity.
- Each condition must be written as yes/no with numerical values (ATR, tolerances, times).
- Don't enter without a sweep, without displacement, with insufficient R:R, near news or against the bias.
- Variants to test one at a time on at least 100 cases.
- It's a teaching model: its validity depends on your data and costs.

## Practical exercise

1. Write the eight conditions with numerical thresholds for your pair.
2. Find 100 cases on replay and record the outcome in R.
3. Calculate expectancy and drawdown with costs (1 pip). Does the model exceed zero?

?? Which condition confirms strength after the sweep? || An MSS with displacement | A doji candle | The weekend || 1 || A change of structure with strong candles shows the opposite move has vigour.
?? Where does the stop go in the bullish model? || Below the sweep's low, with a margin | Above the high | At 5 fixed pips || 1 || If price falls beyond the sweep, the idea is invalidated.
?? When don't you enter? || When the sweep, displacement or minimum R:R is missing or news is imminent | Always | Only on Mondays || 1 || Missing conditions indicate an invalid setup.
?? Why change only one variant at a time? || To understand what improved or worsened the results | Because it's quicker | It isn't needed || 1 || Changing several things together prevents attributing the effect.`
    ),

    lesson(
      "gestione-del-trade",
      "Trade management: size, stop, partials, breakeven and exits",
      "How to size from the stop distance, where to place stop and target, how to handle partials and breakeven, daily limits and the effect of each rule on expectancy.",
      `You can have an excellent entry model and lose money through poor management. Conversely, disciplined management turns a modest edge into a consistent result. In this lesson we put together everything that happens **after** entry: how much to risk, where to stay out, how to exit, what to do when the trade goes well or badly. Every choice must be **written** and **tested**, because it changes your system's statistics.

## Size comes from risk (operational recap)

First of all, the rule that doesn't change:

**Lots = (balance × risk %) ÷ (stop distance in pips × pip value per lot)**

With risk of 0.5-1% of the account. If the stop is wide, you reduce lots; you don't tighten the stop to "risk less". You can calculate everything with the [lot size calculator](tool:position-size).

:::example Three stops, one risk
Account 8,000, risk 0.75% = 60.
- 15-pip stop → 60 ÷ (15 × 10) = 0.40 lots
- 30-pip stop → 60 ÷ (30 × 10) = 0.20 lots
- 60-pip stop → 60 ÷ (60 × 10) = 0.10 lots
:::

## The stop: where it goes

The stop isn't "the number of pips I'm willing to lose", but **the point where the idea is invalidated**. In the sweep-MSS-FVG model:

- **Below the sweep's low** (for a buy), plus a margin for spread and volatility.
- **Not inside the entry area**: if price crosses it on a close, the hypothesis is refuted.
- **Beyond the noise:** check that the stop is at least ~1-1.5 × ATR(M15/M5) so as not to be hit by normal movement.

### The margin

Add a margin to the stop: typical maximum spread + 1-3 pips (or 0.2 × ATR). The aim is to avoid stops hit by a spread spike, not to "give room" to a wrong trade.

### "Mental" stop and real stop

The stop must **always be sent to the broker** with the order. The "mental" stop ("I'll close it myself") is the shortcut to disasters: in moments of stress you won't respect it.

## Targets

The target is built on objective elements:

- **First target:** the last internal swing or the range's equilibrium.
- **Final target:** the opposite liquidity (PDH/PDL, Asian high/low, equal highs/lows).
- **Minimum ratio:** if the first target doesn't offer at least the plan's minimum R:R (for example 1:1.5), the trade isn't valid or you must define the final target as the reference.

## Partial closes

Closing part of the position at a first target reduces emotional risk and locks in a gain. But it has a statistical cost: it reduces the average gain of winners. Examples of rules:

| Rule | Typical effect |
|---|---|
| Close 50% at 1R, rest at final target | Less stress, higher perceived win rate, lower average R of winners |
| Close 33% at 1R, 33% at 2R, rest as a runner | More exits, more complexity |
| No partials | Maximum expectancy if the edge is concentrated in the long target, but more swings |

**There's no best rule in absolute terms**: it depends on your system and temperament. Test on at least 100 cases.

## Breakeven

Moving the stop to the entry price (or +1 pip) after the trade goes into profit removes risk. Pros and cons:

- **Pros:** protection, reduced stress.
- **Cons:** many normal retracements bring price back to entry and stop you *before* the real move. It reduces the win percentage and can worsen expectancy.

Reasonable rules to test: move to breakeven only after a **BOS** in the direction of the trade (structure has confirmed), or after the first partial target, not "at 10 pips of profit".

## Trailing stop and dynamic exits

- **Structure trailing:** move the stop below each new protected swing low (for a buy). It lets profits run in a strong trend, but gives back part of the gain.
- **ATR trailing:** stop at *n* × ATR from the highest point reached.
- **Time exit:** close at the end of the killzone or at a certain hour (a *time stop*), because the model's edge is concentrated in that window.

## The risk of a day: limits

Beyond risk per trade, limits protect from your worst enemy on bad days: yourself.

- **Maximum daily loss:** 2-3% (once reached, close the platform).
- **Maximum number of trades per day:** 2-3.
- **Maximum weekly loss:** 5%.
- **After two consecutive stops:** break until the next killzone.
- **Total open risk** (correlations included): not above 1.5-2%.

:::example A day's scenario
Account 10,000, risk 0.75% (75), daily limit 2% (200). Trade 1: stop → −75. Trade 2: partial at 1R (+37.5) and the rest at breakeven → +37.5. Total −37.5. Trade 3 (the last allowed): stop → −75. Total −112.5: below the limit; the day is closed anyway because the maximum trades are 3. No revenge, no drama: it's a normal day.
:::

## How management rules change expectancy

Each rule transforms the distribution of results. An example with 100 trades on a system with wins at +2R (40%) and losses at −1R (60%):

- **Without management:** expectancy = 0.4 × 2 − 0.6 × 1 = **+0.20R**.
- **With breakeven at 1R:** suppose 25% of the trades that would have reached 2R retrace to the entry after breakeven and get stopped at 0 (then resume without you). Winners drop from 40% to 30% and 10% becomes "breakeven": expectancy = 0.3 × 2 − 0.6 × 1 = **0.00R**. You've removed more stress than you expected, but also all the expectancy.

This does *not* mean breakeven is wrong: it means **its usefulness must be measured**. The number of cases and the costs decide.

## Typical mistakes

- **Widening the stop** when price approaches.
- **Adding to a losing position** (averaging down).
- **Closing at a loss "before" the stop** out of fear.
- **Changing the management rule midway through a sample.**
- **Not respecting daily limits** after a loss.

## In short

- Size = money at risk ÷ (stop × pip value): the chart decides the stop, size adapts.
- The stop goes beyond the sweep/area, with a margin, and is always sent to the broker.
- Target on liquidity; first target and minimum ratio written in the plan.
- Partials, breakeven and trailing change the statistics: write and test them.
- Daily and weekly limits protect from emotional errors.

## Practical exercise

1. Write your management rules: risk, stop, target, partials, breakeven and limits.
2. On 100 backtest cases compare two rules (for example with and without breakeven) and calculate expectancy.
3. Print the rulebook and keep it in front of you while you trade.

?? If the stop has to be wider than planned, what do you do? || Reduce the lots keeping the same risk | Increase the lots | Remove the stop || 1 || Size adapts to the stop to keep the money at risk constant.
?? Where does the stop go in the sweep-MSS model? || Beyond the point where the idea is invalidated (below the sweep for a buy) | Anywhere | At 5 fixed pips || 1 || The stop protects against the scenario in which the hypothesis is refuted.
?? Why must breakeven be tested? || Because it can reduce the win percentage by stopping trades before the move | Because it's forbidden | It isn't needed || 1 || Every management rule changes the statistics: it must be measured.
?? Why must the stop be sent to the broker? || Because a mental stop isn't respected in moments of stress | Because it's free | Because it looks better || 1 || The real stop is the only reliable protection.`
    ),

    lesson(
      "piano-di-trading-e-checklist",
      "Trading plan and checklist: turning everything into an operating document",
      "How to write a complete trading plan for an SMC/ICT approach, a ten-second pre-trade checklist, the specific journal and the weekly review.",
      `You've seen structure, liquidity, areas, timing, bias, model and management. That's a lot of pieces: without a **document** holding them together, you'll apply them inconsistently. The trading plan is your "constitution": it decides everything beforehand, when you're lucid, so in moments of stress you simply execute. In this lesson we build it, with a checklist and a journal designed for the SMC/ICT approach.

## Why you need a written plan

- **It reduces emotional decisions:** when price rises and you feel you're missing a move, you already know what to do.
- **It makes every rule testable:** only what's written can be measured.
- **It lets you distinguish bad luck from mistakes:** if you followed the plan and lost, it's variance; if you didn't follow it, it's an error to fix.
- **It makes you feel like a professional**, not someone who "tries".

## Plan structure (one page, six sections)

### 1. Goals and limits
- Learning and process goal (for example "follow the plan in at least 95% of trades"), not only a profit goal.
- Capital, maximum tolerable risk, time horizon.

### 2. Instruments and hours
- Pairs traded (for example EUR/USD, GBP/USD) and why.
- Chosen killzone (explicit time zone): "07:00-10:00 UK time".
- Days and situations when you don't trade (news, Friday afternoon, holidays).

### 3. Analysis (the bias procedure)
- Timeframes: D1 (context), H1 (area), M15/M5 (execution).
- Five-step procedure with score and thresholds.
- Reference levels (PDH/PDL, Asian range, opens).

### 4. Setup (the model)
- The model's yes/no conditions (with numbers).
- When **not** to enter.
- Permitted variants (none: only tested ones).

### 5. Risk and trade management
- Risk per trade, total risk, daily/weekly/monthly limits.
- Stop, target, partials, breakeven rules.

### 6. Behaviour and review
- What you do after two losses in a row.
- What you do if you break a rule.
- Preparation, closing and weekly review routine.

## A plan example (excerpt)

:::example "Sweep-MSS-FVG" plan
**Instruments:** EUR/USD, GBP/USD. **Window:** 07:00-10:00 UK time (London). **Bias:** score D1/H4/premium-discount/liquidity/areas ≥ |3|.
**Setup:** sweep of AH/AL/PDH/PDL (wick ≥ 0.2 × M15 ATR) → MSS with body ≥ 1.5 × ATR → FVG ≥ 0.3 × ATR → entry in the FVG at the CE (limit) with M1 confirmation.
**Management:** risk 0.75%; stop below the sweep + 2 pips; minimum R:R 1:1.5; 50% at 1R and stop to breakeven after BOS; final target on opposite liquidity.
**Limits:** 2 trades/day; −2% daily; after 2 consecutive stops, end of session.
**Golden rule:** if a condition is missing, I don't enter.
:::

## The pre-trade checklist (ten seconds)

A control list to tick **before every order**. It must be short and binary:

1. Am I in my killzone and are there no news in the next 30 minutes?
2. Is today's bias defined (score ≥ |3|) and is this entry in its direction?
3. Was there a valid liquidity **sweep** (level, wick ≥ threshold)?
4. Is there an **MSS with displacement** on the execution timeframe?
5. Is price in the **area** (FVG/OB) and, if possible, in consistent discount/premium?
6. Is the stop where the idea is invalidated (not where it suits me)?
7. Is the R:R at the first target ≥ minimum?
8. Is size calculated from the stop with the set risk?
9. Do I still have daily risk and trade margin?
10. Am I in a good mental state (not angry, not euphoric)?

If an answer is "no", **you don't enter**.

## The journal specific to the model

Besides the general fields (date, pair, direction, entry, stop, target, outcome, R, screenshots, emotions), add:

| Field | Why |
|---|---|
| Bias score | To verify the filter's accuracy |
| Liquidity level taken and sweep size | To understand which sweeps work |
| Displacement (in × ATR) | To see whether the MSS's strength matters |
| Type of area (FVG/OB) and entry depth | To optimise entry |
| Killzone | To see which window pays most |
| Plan followed (yes/no) | To measure discipline |

Record **also** the non-traded but valid cases ("missed setups") and those discarded by a rule: they tell you whether the rules are too restrictive.

## The weekly review

Once a week (30-45 minutes):

1. **Statistics:** number of trades, win rate, average R of wins/losses, expectancy, drawdown.
2. **Discipline:** percentage of trades with the plan followed. Between two weeks with different results, high discipline and a negative result indicates variance; low discipline indicates an error.
3. **Segmentations:** by killzone, pair, bias score, type of area, displacement.
4. **The most expensive mistake** of the week and the rule to avoid it.
5. **Plan changes:** only every 30-50 trades, never after a single loss, and always **after a test**.

:::warning Don't rewrite the plan after a bad week
The strongest temptation after a losing streak is to change the rules. A losing streak is normal in any system. Modify the plan only if the data (on a large sample) say an element doesn't work, not if it "feels" like it doesn't.
:::

## In short

- The written plan reduces emotional decisions and makes every rule testable.
- Structure: goals, instruments/hours, analysis, setup, management, behaviour/review.
- The pre-trade checklist is short and binary: a "no" means don't enter.
- The specific journal records bias, sweep, displacement, area, killzone and discipline.
- Change the plan only after a large sample and a test.

## Practical exercise

1. Write your plan on one page with the six sections.
2. Prepare the checklist of 8-10 questions and print it.
3. For two weeks tick the checklist before every order and record missed setups in the journal too.

?? Why write the plan before trading? || To decide with a cool head and make rules testable | Because the broker requires it | To make more trades || 1 || A written plan reduces emotional improvisation.
?? What does a "no" to a checklist answer mean? || You don't enter | You enter with less size | You move the stop || 1 || The checklist exists to block entries that violate the plan.
?? Why record missed setups too? || To understand whether the rules are too restrictive | To show off | It isn't needed || 1 || They help you see whether you're discarding good opportunities through overly rigid rules.
?? When is it sensible to modify the plan? || After a large sample of trades and a test | After a single loss | Every day || 1 || Changing the plan in the heat of the moment introduces emotion and prevents evaluation.`
    ),
  ],
};
