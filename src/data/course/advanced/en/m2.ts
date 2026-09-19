import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Module 2 — SMC and ICT concepts",
  summary: "Liquidity, order blocks, fair value gaps, premium and discount, breakers: the operational definitions, how to identify them repeatably, how to use them and, above all, where they fail.",
  lessons: [
    lesson(
      "liquidita-e-stop-hunt",
      "Liquidity: buy-side, sell-side, equal highs/lows and sweeps",
      "Why price tends to reach the levels where stops accumulate, how to recognise liquidity areas, the difference between a sweep and a breakout and how to measure (without believing) whether the phenomenon works.",
      `If one concept made the SMC/ICT approach popular, it's **liquidity**. The idea, simplified, is that price doesn't move randomly but tends to reach the points where many orders concentrate, because to execute large positions you need counterparties. It's a fascinating and partly plausible hypothesis. Here we study it rigorously: what it says, how it translates into verifiable rules and, just as important, **how to avoid telling yourself stories**.

## What liquidity is (and why big operators care)

To buy or sell a large amount of currency you need someone on the other side. If a fund wants to buy 500 million, it can't do it all in an instant without moving the price against itself: it has to find **counterparties** willing to sell. Where are many sell orders "waiting"? In predictable places:

- **Buyers' stop losses**, which are *sell* orders placed below recent lows.
- **Short sellers' stop losses**, which are *buy* orders placed above recent highs.
- **Breakout orders** from traders who buy above highs and sell below lows.

These orders are "fuel": when price reaches them, they trigger at market and generate volume. Hence the hypothesis: **price is attracted to areas with many waiting orders**. In SMC language these areas are called *liquidity pools*.

:::warning A hypothesis, not a law
This explanation is consistent with what is often observed (price "goes to take" obvious highs and lows) but **isn't proven as a mechanism**. Alternative explanations exist: many traders watch the same levels, so price reacts to them; volatility concentrates at decision points; in hindsight any move can be told as a "liquidity grab". Keep this caution throughout the lesson: **always verify with data**.
:::

## Buy-side and sell-side

- **Buy-side liquidity (BSL):** above the highs. It contains sellers' stops and breakout buyers' entry orders.
- **Sell-side liquidity (SSL):** below the lows. It contains buyers' stops and breakdown sellers' entry orders.

Mind the name: "buy-side" indicates that above the highs there's liquidity that *buys* when price reaches it (stopped-out sellers buy to exit), not that you should buy.

## Where it accumulates: objective clues

Not all highs and lows are equal. The most "loaded" areas are the most **obvious**, because more traders place orders there:

| Type of level | Description | Note |
|---|---|---|
| **Equal highs / equal lows** | Two or more highs (or lows) at almost the same level | Many stops and breakouts just beyond: concentrated liquidity |
| **Previous day's high/low (PDH/PDL)** | References shared by everyone | Widely used as targets and as sweep areas |
| **Week/month high/low** | Wider scale | Larger orders |
| **Session highs/lows** | Asian range, London open | Basis of intraday models |
| **Heavily touched trendlines** | Those who trade the touches put stops just beyond | "Dynamic" liquidity |
| **Round levels (1.1000, 1.0500)** | Psychological numbers | Pending orders and option barriers |

**Equal highs/lows in practice:** define a numerical tolerance, for example "two swing highs at a distance below 0.1 × ATR(14)". Without a written tolerance the concept becomes subjective: any pair of highs "looks" equal if you want it to.

## The sweep: operational definition

A **sweep** (or *stop hunt*, *liquidity grab*) happens when price **exceeds a liquidity level with the wick and then returns**, closing on the opposite side. Unlike a real break, the candle (or the first following candles) **closes back inside** the area.

An example written rule:

~~~
Sweep of a high L (apparent rally):
  1) high of the candle > L (exceeds the level)
  2) close of the same candle (or the next) < L (returns)
  3) the wick beyond the level >= 0.2 x ATR(14)  (excludes trivial touches)
~~~

A **sweep on its own is not an entry signal**. It becomes interesting when followed by a **shift of structure in the opposite direction** (MSS with displacement): the sequence *sweep → MSS → return into an area* is the basis of the trading model you'll see in module 3.

## Sweep or real break? How to tell them apart

Price exceeds a level: sweep (returns) or breakout (continues)? You can't know in advance. But you can reduce uncertainty with objective clues:

- **The close:** a clean close beyond the level with a full body is more likely a break; a close that returns is a sweep.
- **Displacement:** a break with strong candles and continuation = breakout.
- **Trend context:** a sweep against the major trend is more likely to be a simple pullback.
- **Time:** quick returns (within 1-3 candles) are more typical of sweeps.

:::example Sweep of the Asian high
EUR/USD's Asian range has a high of 1.0985 and a low of 1.0955. At the London open, price rises to 1.0994 (9 pips beyond the high, a wick of 0.25 × ATR), then the H1 candle closes at 1.0975: **sweep of the Asian high**. In the next candle price falls to 1.0960 with a full-body candle and closes below the last internal low (1.0970): **bearish MSS with displacement**. Operational idea: sell on the return toward the area of the decline, with a stop above 1.0996 (the sweep's high) and a target at the Asian low and beyond.
:::

## Liquidity as a target ("draw on liquidity")

A very practical use: **use liquidity areas as targets**. If you buy after a sweep of the low, the natural target is the *opposite* liquidity (the previous high, the PDH, equal highs). The reason isn't "magic": they're points where activity tends to concentrate and where it makes sense to take profit. Verify, as always, how often price reaches them.

## How to measure whether the concept works

The part almost no course shows you. Here's a simple experiment, repeatable in a couple of hours on an M15 or H1 chart:

1. On 60 days of data, mark for each day the **Asian high and low** and the PDH/PDL.
2. For each day note: did price sweep the level during London/New York? (yes/no)
3. In case of a sweep: after the sweep, did price reach the *opposite* level before returning to exceed the sweep? (yes/no)
4. Calculate the percentages and compare them with a **control case**: take random levels (for example any round number) and repeat the same test.

If price "reacts" to your liquidity levels the same way it does to random levels, the concept adds nothing. If it reacts differently and consistently, you've found something useful. In the lesson on evidence we'll return to why this test is essential.

## What liquidity is not

- **Every high or low on the chart.** Only the obvious and significant ones.
- **A guarantee of reversal.** After a liquidity grab price can continue.
- **A forecast.** It's an area where you expect activity, not a certain direction.

:::key The right way to think of it
Liquidity doesn't tell you where price will go: it tells you **where a reaction is likely** and therefore where it makes sense to look closely. The reaction must be confirmed by structure (MSS) and managed with stop and target.
:::

@@chart FX:EURUSD | 15 | | EUR/USD on 15 minutes. Find the high and low of a day's Asian range and check whether London swept them. Repeat on 10 days.

## Common mistakes

- **Marking liquidity "by eye"** without a written tolerance.
- **Considering every touch beyond the level a sweep**, even the ones that continue.
- **Entering on the sweep** without waiting for structure confirmation.
- **Forgetting context:** a sweep in the direction of the major trend means something different from one against it.
- **Not recording failures:** you remember the "perfect" sweeps and forget those that continue.

## In short

- Liquidity is the set of waiting orders above highs (BSL) and below lows (SSL): a plausible hypothesis, not a law.
- The most loaded areas are equal highs/lows, PDH/PDL, session highs/lows, trendlines and round numbers; written tolerances are needed.
- A sweep exceeds the level with the wick and returns; on its own it's not a signal.
- The interesting sequence is sweep → MSS with displacement → entry in an area.
- Use liquidity as a target and check with a control test whether the concept works.

## Practical exercise

1. On 60 days of EUR/USD M15 mark the Asian high/low and PDH/PDL and count sweeps during London/New York.
2. For each sweep check whether price then reached the opposite level.
3. Repeat with a random level (round number) and compare the percentages.

?? What is buy-side liquidity? || Waiting orders above the highs (sellers' stops and breakout buyers) | Orders below the lows | The daily buying volume || 1 || Above the highs there are sellers' stops (buy orders) and breakout entries.
?? What distinguishes a sweep from a real break? || In a sweep price exceeds the level with the wick and then returns, closing on the opposite side | A sweep lasts a week | There's no difference || 1 || The close back inside the area after the wick beyond the level is the sweep's hallmark.
?? A sweep on its own is: || A certain entry signal | Information to confirm with structure | A broker order || 2 || It becomes interesting when followed by an MSS with displacement; on its own it can continue.
?? How do you check whether the concept works? || By comparing reactions at liquidity levels with those at random control levels | By reading a book | By asking an influencer || 1 || A control test shows whether your levels add real information.`
    ),

    lesson(
      "order-block",
      "Order block: operational definition, use, variants and limits",
      "What an order block is, how to identify it without too much subjectivity, how to use it (entry, stop, target), which criteria make it more credible and why it is not a guaranteed bounce.",
      `The **order block** (OB) is perhaps the most quoted and most misunderstood concept in the SMC/ICT approach. On social media it's drawn everywhere, in hindsight, with always spectacular results. Here we treat it as a **hypothesis to be defined in writing and verified**: what it would be, how to mark it repeatably, how one would use it and the reasons why it often doesn't work.

## The idea

In the most widespread version, an order block is **the last opposite candle before an impulsive move that breaks structure**:

- **Bullish OB:** the last bearish candle before a strong rally that exceeds a swing high.
- **Bearish OB:** the last bullish candle before a strong drop that breaks a swing low.

The hypothesis is that in that zone big operators accumulated many orders (often in several tranches), and that when price *returns* to that area there is still residual interest, with a resulting reaction. It's a plausible hypothesis but, once again, **unproven**: the alternative explanation is that price simply reacts to an area where it has already reversed, as in any support/resistance analysis.

## How to mark it repeatably

The main problem with the OB is **subjectivity**: two traders mark different zones on the same chart. To reduce it, define a fixed procedure:

1. **Identify the displacement:** a move with strong candles (body greater than 1.5 × ATR, or a series of consecutive candles in the same direction) that **breaks a structure** (BOS or MSS).
2. **Go back to the opposite candle** that originated the displacement (the last candle of opposite colour before the impulse).
3. **Define the zone** in a fixed way. The most used options:
   - from the high to the low of the candle (with wicks);
   - from the body (open-close);
   - the lower/upper half of the body.
4. **Record the choice** (for example "body + wicks") and apply it **always the same way**.

| Definition | Pros | Cons |
|---|---|---|
| Whole candle (with wicks) | Wide zone, safer stop | Wider stop, worse R:R |
| Body only | Narrower zone, short stop | Easier to "break through" |
| 50% of the body (mean threshold) | Precise entry level | Risk of not being reached |

## When an OB is "more credible": quality criteria

Not all OBs are equal. Commonly used criteria (to be tested, not believed):

- **Strong displacement:** the impulse is clear and fast (not a slow slide).
- **Break of structure:** the displacement produces a BOS or an MSS.
- **Leaves a fair value gap:** the impulse created an inefficiency area (next lesson).
- **Preceded by a liquidity sweep:** the OB sits right after the liquidity grab.
- **Not yet mitigated:** price hasn't yet returned to that zone (an OB already touched has less "fuel" in the hypothesis).
- **In a zone consistent with context:** a bullish OB in the *discount* of a major range (see dedicated lesson).
- **Consistent with the high-timeframe trend.**

An objective way to apply these criteria: build a **score** (for example +1 for each criterion met) and test whether high-scoring OBs behave better than low-scoring ones. If they don't, the criteria have no value.

## How it would be used: the procedure

1. **HTF context:** direction (for example D1/H4 bullish) and area (an H1 OB in discount).
2. **Wait for the return** of price to the OB zone (don't anticipate).
3. **Look for confirmation on the lower timeframe:** for example a CHoCH on M5/M15 while price is in the OB. This avoids buying "the first touch" and reduces entries into an OB that gets broken through.
4. **Entry:** at market after the confirmation, or a limit order at 50% of the OB (more aggressive, with more missed fills).
5. **Stop:** beyond the opposite extreme of the OB (below the low for a bullish OB), with a margin for spread and volatility.
6. **Target:** the first opposite swing or the liquidity area (previous high, PDH) and, for the remaining part, the larger target.

:::example A bullish OB with numbers
H1 EUR/USD, D1 uptrend. Price falls into the discount area and sweeps a low at 1.0930 (wick), then rises with three strong candles to 1.0985, breaking the swing high 1.0970 (**BOS**, also leaving an FVG). The last bearish candle before the impulse has a high of 1.0958 and a low of 1.0938 (body 1.0955-1.0941): **bullish OB** 1.0938-1.0958.
Price retraces, enters the zone at 1.0955 and on M5 makes a **bullish CHoCH** at 1.0951. Entry at 1.0952, **stop 1.0932** (below the OB's and sweep's low, 20 pips), target 1.0985 (33 pips, the impulse high) and 1.1010 (58 pips). R:R at the first target 1:1.65; at the second 1:2.9. With a 5,000 account and 0.75% risk (37.5): 37.5 ÷ (20 × 10) ≈ 0.19 lots.
:::

## Why it often doesn't work: the honest limits

- **Multiple definitions:** with at least five variants (whole candle, body, single/multiple, with or without FVG...), every chart offers several "OBs" to choose from. Choosing in hindsight always guarantees a winning example.
- **Selection bias:** every chart has dozens of potential OBs in the past; you remember the ones that "worked" and forget those that were crossed.
- **Many OBs get crossed** with no reaction, especially those against the major trend.
- **Timeframe matters:** an H1 OB in a noise area on M5 is irrelevant; scale consistency is needed.
- **Costs:** with tight stops (10-15 pips) the spread weighs a lot.
- **Your entry isn't "theirs":** even if the hypothesis were true, nobody knows where the big operators really enter.

## How to really test it

1. Write **your definition** in three lines (marking procedure, quality criteria, entry rule).
2. Apply it **mechanically** to 100 historical cases, without choosing the best. You can use TradingView's *replay*.
3. Record for each: return to the area? reaction? crossing? R obtained with fixed stop and target.
4. Calculate expectancy and drawdown (costs included).
5. Compare with a **control**: the result obtained by entering on "random areas" (for example a level halfway down the last retracement) with the same management.

If the OB doesn't beat the control, it adds nothing beyond what structure already gives you.

@@chart FX:EURUSD | 60 | | EUR/USD on 1 hour. Mark with your rule 20 bullish and bearish order blocks and check how many produced a reaction and how many were crossed.

## In short

- The OB is the last opposite candle before an impulse that breaks structure: a hypothesis, not a fact.
- Subjectivity is reduced with a fixed procedure (displacement, candle, zone definition).
- Quality criteria: displacement, break of structure, FVG, prior sweep, unmitigated, HTF context.
- Use: wait for the return, confirmation on LTF, stop beyond the OB, target on liquidity.
- It must be tested on many mechanical cases and compared with a control.

## Practical exercise

1. Write your OB definition (marking procedure, zone, criteria).
2. Apply it to 100 historical cases with replay and record the outcome in R.
3. Build the control with random levels and compare expectancy.

?? What is a bullish order block in the most widespread definition? || The last bearish candle before a strong rally that breaks structure | The longest candle of the day | A previous day's high || 1 || It's the last opposite candle before the bullish impulse that breaks a swing high.
?? Why is subjectivity the main problem of the OB? || Because there are many definitions and choosing in hindsight always guarantees a winning example | Because it's too simple | Because it costs too much || 1 || With several variants you always find an OB that worked: a fixed written procedure is needed.
?? What is needed before entering an OB? || Confirmation on the lower timeframe and a stop beyond the zone | A maximum-leverage order | No confirmation || 1 || A confirmation avoids buying the first touch of an OB that gets crossed.
?? How do you check whether the OB adds value? || By comparing it with a control on random areas with the same management | By looking at a single case | By asking social media || 1 || Only a comparison with a control shows whether there's a real edge.`
    ),

    lesson(
      "fair-value-gap",
      "Fair Value Gap (imbalance): how it forms, how to measure it, how to handle it",
      "The precise three-candle definition of the FVG, how to filter by size, partial fill, consequent encroachment, inverse FVG, uses and limits with numerical examples.",
      `The **Fair Value Gap** (FVG), also called *imbalance* or *inefficiency*, is probably the easiest concept to define in a **completely objective** way: it's based on three consecutive candles and an inequality between prices. That makes it ideal to measure, test and program (we'll do it in Python). Let's see how it forms, how it's used and what the data really say.

## The three-candle definition

Take three consecutive candles **C1, C2, C3**. The second, C2, is the "strong" one (large body). An FVG forms when **between the high of C1 and the low of C3 (or vice versa) there remains a non-overlapping space**:

- **Bullish FVG:** the **high of C1 < low of C3**. The zone between the two is the gap.
- **Bearish FVG:** the **low of C1 > high of C3**.

~~~
Bullish FVG:  C1.high < C3.low     zone = [C1.high , C3.low]
Bearish FVG:  C1.low  > C3.high    zone = [C3.high , C1.low]
~~~

The gap isn't a "hole" between two closes (like Monday's opening gap): it's a space in which, in candle C2, price moved so fast that no "overlapping" trading between C1 and C3 ranges was left.

## Why it matters (the hypothesis)

The hypothesis is that such a fast move leaves unexecuted orders ("inefficiency"), and that price tends to **return** to fill at least part of that area. In practice a return is often observed, but:

- Not **always**: many FVGs are never reached.
- Not **all the way**: price often fills only part.
- Not **at the same speed**: sometimes it happens after a few minutes, sometimes after weeks.

These very percentages (how many fill, how much, how quickly) make the FVG an excellent experimentation ground.

## Filtering FVGs by size

On a chart there are hundreds of micro-gaps, and most are noise. A widely used filter: consider only FVGs whose **size is at least a fraction of the ATR**, for example 0.3-0.5 × ATR(14). This way:

- you avoid meaningless 1-pip gaps;
- the threshold adapts to volatility.

:::example Filtering by ATR
EUR/USD M15, ATR(14) = 7 pips. You find three bullish FVGs of 1.5 pips, 3.2 pips and 6 pips. With a threshold of 0.4 × ATR = 2.8 pips, the second and third remain. The first is considered noise.
:::

## Partial fill and "consequent encroachment"

Price doesn't always fill the whole gap. Useful conventions (to put in writing):

- **Partial fill:** price enters the gap without crossing all of it.
- **50% fill (*consequent encroachment*, CE):** price reaches the gap's midpoint. It's a much-used level as an **entry point** or a "reaction" threshold.
- **Full fill:** price closes beyond the opposite side: the gap is **invalidated** (in ICT logic it can become an *inverse FVG*, see below).

You can measure the statistic for your pair: "in how many cases does price reach at least 50% of the FVG within 20 candles?". It's a number that varies enormously across pairs, timeframes and periods: that's why you shouldn't trust the one you read elsewhere.

## Inverse FVG (IFVG)

When an FVG is **crossed on a close** from the opposite side, some traders consider it "flipped": a bullish FVG broken downwards becomes an area that can act as **resistance** on the return (and vice versa). It's this language's equivalent of the *role reversal* principle of support and resistance. As always, it's a hypothesis to test.

## How it's used: three applications

1. **As an entry area:** after an impulse that breaks structure and leaves an FVG, wait for the return into the gap in the direction of the move and enter (with confirmation or a limit at the CE).
2. **As confirmation of strength:** an FVG created by the move that breaks structure is a clue to displacement. A BOS without an FVG is, in this logic, weaker.
3. **As a target:** an unfilled opposite FVG, in the direction of your trade, is a point where price might be attracted.

:::example A traded bullish FVG
H1 EUR/USD. C1: high 1.0960; C2: strong bullish candle from 1.0958 to 1.0995 (body 37 pips, ATR = 12 → 3 × ATR); C3: low 1.0972. **Bullish FVG = 1.0960-1.0972 (12 pips)**, CE = 1.0966. Price rises to 1.1010 (BOS) and retraces. It enters the gap at 1.0972, touches the CE 1.0966 and on M5 shows a bullish CHoCH. Entry 1.0968, stop 1.0950 (below C1's low with margin, 18 pips), target 1.1010 (42 pips): R:R 1:2.3.
With the same stop, though, if price had closed below 1.0950 the FVG would have been invalidated: the stop protects you exactly from this scenario.
:::

## What the data say (and what they don't)

In the analyses you can run yourself on historical data, these aspects typically emerge:

- A **consistent but not total share** of FVGs is filled at least partly, often within a few dozen candles.
- That share **depends on the size filter**, the timeframe and the regime (in strong trends, fewer counter-trend FVGs fill).
- An FVG that fills **doesn't imply** that price then resumes the impulse's direction: they are two distinct events.
- Many FVGs fill simply because price **oscillates** and passes through there, as it would for any random level.

That's why it's always wise to compare with a **control**: how often does price reach a randomly chosen level (at the same distance) in the same interval? If the FVG fill rate is similar, the gap has nothing special.

## Common mistakes

- **Treating all gaps as FVGs** without a size filter.
- **Expecting a guaranteed bounce** at the first touch.
- **Ignoring context:** an FVG against the high-timeframe trend carries less weight.
- **Confusing the FVG with the opening gap.**
- **Not recording the cases where the gap is never reached** (price runs away and doesn't return).

@@chart FX:EURUSD | 15 | | EUR/USD on 15 minutes. With the rule C1.high < C3.low mark all bullish FVGs of a day (with a size threshold) and count how many were filled at least 50% within 20 candles.

## In short

- Bullish FVG: high of C1 < low of C3; bearish: low of C1 > high of C3.
- Filter by size (for example ≥ 0.3-0.5 × ATR) to remove noise.
- The CE (50% of the gap) is a useful level; a full fill invalidates the gap.
- Use it as an entry area, confirmation of displacement or target.
- Measure how many FVGs fill and compare with a control: without a test there is no evidence.

## Practical exercise

1. Mark all FVGs of the last week on M15 with a 0.4 × ATR threshold.
2. Calculate in how many cases price reaches at least 50% within 20 candles, and in what median time.
3. Repeat on three pairs and compare with a control level at the same distance.

?? When does a bullish FVG form? || When the high of C1 is below the low of C3 | When C2 is small | When there's an opening gap || 1 || A non-overlapping space remains between the range of C1 and that of C3.
?? What is consequent encroachment? || The midpoint (50%) of the FVG | A type of order | The weekly close || 1 || It's the level halfway through the gap, used for entry or as a reaction threshold.
?? Why filter FVGs by ATR? || To remove micro-gaps that are noise | To get more signals | It isn't needed || 1 || Many gaps are tiny and insignificant: the threshold adapts to volatility.
?? Does an FVG that fills imply the trend resumes? || Yes, always | No: they are two distinct events | Only on H1 || 2 || The fill doesn't say what happens next: it must be measured separately.`
    ),

    lesson(
      "premium-discount-ote",
      "Premium, discount and equilibrium: the reference range and the OTE",
      "How to build the dealing range, how to divide it (50%, Fibonacci), what premium and discount mean, what the OTE is and what we can honestly say about the levels.",
      `After structure, liquidity, order blocks and FVGs, the fifth element of the "vocabulary" is the **position of price inside a range**: is it expensive or cheap relative to the last big move? The concept is very old (Fibonacci has been used since the nineties) but the SMC/ICT terminology of *premium* and *discount* makes it a simple, powerful filter. Let's see how to build it and, above all, what to honestly say about the evidence.

## The dealing range: where to start

The **dealing range** is the price interval between two significant extremes: for example the last swing low and the last swing high that defined the main move. The choice of extremes matters a lot, so it must be **written down**:

- **Uptrend:** from the protected low (which originated the last high) to the high.
- **Downtrend:** from the protected high to the low.
- **Sideways range:** from the low to the high of the range.

With different extremes, the "50%" changes. Rule: decide in advance, per timeframe, how to select the extremes (for example "the last swing with *n* = 7 and amplitude ≥ 2 × ATR").

## Equilibrium, premium and discount

Divide the range in half:

- **Equilibrium (EQ):** the 50% level.
- **Premium:** the **upper** half (above 50%): price is "expensive" relative to the range.
- **Discount:** the **lower** half (below 50%): price is "cheap".

The operational rule that follows, simple and widespread:

- **Buys** preferably in **discount**.
- **Sells** preferably in **premium**.

It's a version of the old principle "buy low, sell high", with an objective level (the 50%) as the watershed. Its practical value lies more in **avoiding** the worst entries (buying at the top of the range, selling at the bottom) than in finding perfect entries.

:::example Building a dealing range
EUR/USD H4, uptrend. Last protected swing low 1.0800, last swing high 1.1000. Range = 200 pips, EQ = 1.0900. Price retraces to 1.0870: we're in **discount** (below 1.0900), 35% from the top (1.1000 − 1.0870 = 130 pips, that is a 65% retracement). For a buy it's a consistent position. If instead price were at 1.0960 (premium, a 20% retracement), a buy would be "at the top" of the range: an entry to avoid according to the filter.
:::

## Optimal Trade Entry (OTE)

The **OTE** is the retracement zone between **62% and 79%** of the move (with **70.5%** often given as the central level). They are Fibonacci levels (0.618 and about 0.79; 0.705 is the average). The practical logic: a deep retracement allows a **very short stop** relative to a long target, hence an excellent risk/reward.

How it's built (uptrend):

1. Draw the Fibonacci from the protected low to the high.
2. The OTE zone is between 0.618 and 0.79 of retracement (that is in deep discount).
3. Look for an entry in that zone with LTF confirmation.

| Level | Meaning |
|---|---|
| 0.5 | Equilibrium (premium/discount watershed) |
| 0.618 | Golden retracement, start of OTE |
| 0.705 | Centre of the OTE |
| 0.79 | End of OTE |

## What we really know about the levels

It must be said clearly:

- There is **no solid evidence** that the 0.618, 0.705 and 0.79 levels have *greater* predictive power than nearby levels (for example 0.6 or 0.75) or random ones. Research on Fibonacci retracements gives mixed results.
- The OTE's practical merit is to provide a **clear, repeatable entry criterion with a short stop**, not to be "magic".
- Very deep retracements (beyond 79-100%) mean the structure is about to be invalidated: if price goes beyond the protected low, the idea is wrong, and the stop says so.
- The flip side: waiting for the OTE means **skipping** many moves that don't retrace that deep (price restarts sooner). It's a trade-off (fewer entries, but better?): it must be measured.

## Measuring: the test you must do

Suggested experiment on at least 100 retracements (after BOS) of a pair:

1. For each bullish impulse, record the **maximum depth** of the retracement (as % of the impulse) before price makes a new high.
2. Derive the distribution: what percentage of retracements stops below 38%? between 38 and 50? between 50 and 62? in the OTE (62-79)? beyond 79?
3. Calculate, for an entry rule at the various levels (with stop below the protected low and target at the high), **which offers the best expectancy**.

A counterintuitive result often emerges: very deep entries have a better R:R but **fewer fills** (price doesn't arrive), shallower ones have more fills but a lower R:R. Finding the optimal compromise on your instrument is what makes the difference, and it's not a universal rule.

## Premium/discount as a multi-timeframe filter

You can calculate the dealing range on **different timeframes**: for example weekly, daily, H4 range. An entry in *discount* on both the H4 and the D1 has (in the hypothesis) more consistency than one in discount on the H4 but in premium on the D1. In practice: the high timeframe defines the **bias**, the medium one the area.

:::warning Don't use it as an absolute rule
In strong trends price can stay for a long time in "premium" (a rally that never retraces) and in "discount" (a decline that never bounces). A rigid "buy only in discount" filter would make you miss the best starts of trends. Use it as a **penalty** on the entry (for example, require more confirmations in premium), not as an absolute ban, and verify on the data.
:::

@@chart FX:EURUSD | 240 | | EUR/USD on 4 hours. With the "Fibonacci retracement" tool (on the left) draw from the swing low to the last swing high and check where the last 10 retracements stopped.

## In short

- The dealing range goes from the protected low to the high (or vice versa), chosen with a written rule.
- Premium above 50%, discount below: buys in discount, sells in premium, as a filter.
- The OTE is the 62-79% zone (centre 70.5%): entries with a short stop and good R:R, but less frequent.
- There's no evidence those levels are magic: measure the distribution of retracements on your data.
- Use it as a filter/penalty, not as an absolute ban.

## Practical exercise

1. On 100 historical retracements measure the depth in % and derive the distribution.
2. Calculate expectancy (stop below the protected low, target at the high) for entries at 38%, 50%, 62%, 70.5% and 79%.
3. Compare premium/discount of the H4 with that of the D1: is there a difference in results?

?? What is equilibrium? || The 50% of the dealing range | The day's high | The 100% level || 1 || It's the midpoint of the range, the watershed between premium and discount.
?? Where do you look for buys according to the premium/discount filter? || In discount | In premium | Anywhere || 1 || The filter favours buys below 50% of the range, that is in "cheap" territory.
?? What is the OTE? || The retracement zone between 62% and 79% of the move | The 100% level | The high of the range || 1 || It's a deep retracement area, used for entries with a short stop.
?? What can be said about the OTE levels? || There's no solid proof they're more predictive than nearby levels | They are infallible | They are banned || 1 || Their merit is to give a clear, repeatable criterion, not a magic power.`
    ),

    lesson(
      "breaker-e-mitigation-block",
      "Breaker block and mitigation block: order block variants",
      "What they are, how they form, how to define them verifiably and why it's better not to multiply concepts until the data justify it.",
      `Once you've understood order blocks, the next step in online courses is almost always a list of variants: *breaker*, *mitigation block*, *rejection block*, *propulsion block*, *vacuum block*... Lots of names for overlapping ideas. This lesson presents the two most common and, above all, gives you a **method to decide whether they deserve a place in your plan**.

## The breaker block

A **breaker block** is an order block that **fails**: price crosses it decisively (closing beyond the opposite extreme) and, once broken, the zone changes role. If price returns to test it **from the other side**, it behaves the opposite way: a broken bullish OB becomes a **resistance** area (bearish breaker); a broken bearish OB becomes **support** (bullish breaker).

It's this language's equivalent of the classic **role reversal** principle: broken support that turns into resistance. Nothing new conceptually, but with a more precise marking rule.

### The typical sequence of a breaker

1. An uptrend forms a bullish OB (the last bearish candle before an impulse).
2. Price makes a new high, then falls and **sweeps** a low (liquidity grab).
3. Price **breaks the OB** on a close and forms a **bearish MSS**.
4. Price rises and **retests the broken OB zone from below**: that's the breaker, a candidate to act as resistance.
5. Short entry with LTF confirmation, stop above the breaker.

:::example Bearish breaker with numbers
H1 EUR/USD. Bullish OB at 1.0940-1.0955 originating from an impulse to 1.1000. Price rises to 1.1015, then collapses, sweeps the internal low 1.0930, **closes below the OB at 1.0925** and forms a bearish MSS. It retraces upward to 1.0948 (inside the former OB, now a breaker), where on M5 a bearish CHoCH appears. Sell at 1.0945, **stop 1.0962** (above the OB, 17 pips), target the previous low 1.0900 (45 pips) and the liquidity below 1.0870: R:R 1:2.6.
:::

## The mitigation block

The **mitigation block** has a subtler and less standardised definition: it comes from a move that **fails to create a new extreme** (for example, after a decline price rises but doesn't exceed the previous high, making a lower high) and then breaks structure. The last candle of the failed attempt is the mitigation block: the zone where losing positions concentrate, which price might return to "mitigate" (close at breakeven).

The distinction from the breaker is **often subjective**: both are return zones after a change of structure. Many traders don't distinguish them in practice.

## A method to decide whether a concept deserves a place in your plan

Instead of adding every concept you meet, use a **parsimony** rule:

1. **Define it in writing** so that two people mark it identically.
2. **Test it on at least 100 cases** (replay or code).
3. **Compare it with the simplest version** you already use (for example the OB or the support/resistance level): does the new concept give a better expectancy, after costs?
4. **Keep it only if** the improvement is consistent across different periods and pairs.

In practice, for many traders the answer is that **structure + liquidity + OB + FVG** are enough to build a complete system, and variants add complexity with no measurable benefit.

:::warning The illusion of complexity
A system with ten concepts has dozens of combinations; among them you always find an example in which "everything worked". The more elements you add, the more degrees of freedom you have to fit the model to the past (overfitting). Complexity isn't skill: skill is knowing how to measure what works.
:::

## How to (possibly) integrate breaker and mitigation into your plan

If you decide to test them:

- Define the **breaker** as "OB (with quality criteria) broken on a close + MSS + prior sweep" and the entry zone as "the body of the broken OB".
- Measure how often price **returns** to the zone and how often it reacts.
- Compare with the simpler rule "retest of the broken level" (role reversal) without all the terminology.

If the breaker doesn't beat the simple retest, you have a clear answer and can drop it.

@@chart FX:GBPUSD | 60 | | GBP/USD on 1 hour. Look for 10 cases where a support or OB is broken and then retested from the other side: how many times did it reject price?

## Common mistakes

- Distinguishing breaker and mitigation by name but not by rules.
- Applying them **without sweep and MSS**: without a change of structure there is no "breaker".
- Ignoring the **high timeframe**: an M5 breaker against a strong H4 trend is fragile.
- Multiplying concepts in the hope of finding the "right" one.

## In short

- The breaker is a failed OB that, retested from the other side, can act as support/resistance: it's role reversal with a marking rule.
- The mitigation block comes from a failed attempt at a new extreme; the distinction from the breaker is often subjective.
- Use parsimony: add a concept only if, tested on 100+ cases, it beats the simpler version.
- Structure, liquidity, OB and FVG are enough for a complete system.
- Complexity increases the risk of overfitting.

## Practical exercise

1. Define breaker and mitigation block in writing.
2. Find 30 historical cases and record how often price returns to the zone and reacts.
3. Compare them with a simple retest of the broken level: are there differences in expectancy?

?? What is a breaker block? || A failed order block, broken on a close, that can act as support or resistance on the return | A confirmation candle | An indicator || 1 || It's a crossed OB that changes role (role reversal) with a marking rule.
?? What is needed to consider a breaker valid? || A sweep, an MSS and the OB's break on a close | Nothing | Just the colour of the candle || 1 || Without a change of structure, the broken zone doesn't have the same meaning.
?? Why is it better not to multiply concepts? || Because more elements increase the risk of overfitting | Because it's forbidden | Because it costs money || 1 || With too many degrees of freedom you always find a winning example in the past.
?? When to keep a concept in the plan? || If, tested on many cases, it beats the simpler version consistently | If you like it | If an influencer uses it || 1 || The criterion is measurable: better expectancy, after costs, across different periods and pairs.`
    ),
  ],
};
