import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Module 1 — Market structure",
  summary: "The foundations of the whole SMC/ICT approach: how to read price objectively, without indicators, recognising swings, breaks, changes of character, timeframes and market phases.",
  lessons: [
    lesson(
      "struttura-di-mercato",
      "Market structure: swings, highs and lows read objectively",
      "What swing highs and swing lows are, how to mark them without subjectivity, the difference between internal and external structure and how to read a trend by looking at price alone.",
      `Before talking about order blocks, liquidity or fair value gaps, one thing has to be put in order: **reading structure**. Every concept in the SMC/ICT approach (*Smart Money Concepts* and *Inner Circle Trader*) only makes sense inside a correct reading of what price is doing. If you can't say precisely what phase the market is in, every "setup" you draw will be an ornament on the chart. In this lesson you learn to mark structure in an **objective, repeatable** way, which is also the first step towards being able to test and automate it later.

:::tip Before you start
This is the advanced course. If concepts such as trend, support/resistance, stop loss and risk management aren't clear yet, start with the [beginner course](course:beginner): here we take them for granted.
:::

## Why we start from structure

Structure is the **sequence of price turning points**. It's an objective method because it describes what price *has done*, not what it "should" do. A trader working on structure asks three questions, always in the same order:

1. What is the prevailing direction on the timeframe I'm looking at?
2. Where are the points that, if broken, would change this reading?
3. Is price moving *with* or *against* the structure?

The answers aren't forecasts: they're the **context** in which to evaluate any signal.

## Swing high and swing low: the precise definition

A **swing high** is a high with lower highs on both its left and right. A **swing low** is a low with higher lows on both sides. In practical terms, the middle candle of a group (of 3, 5, 7 candles...) has the highest high (or lowest low) of them all.

This is also called a *fractal* (Bill Williams' indicator is a particular case with 2 candles per side). The number of candles per side, *n*, determines the **sensitivity**:

| Candles per side (n) | Swings detected | Typical use |
|---|---|---|
| 1-2 | Many, even small (noise) | Internal structure, very low timeframes |
| 3-5 | Balance between detail and significance | General use, a good starting point |
| 7-10 | Few but important | External structure, high timeframes |

There is no "right" value: what matters is choosing one rule per timeframe and **always applying it the same way**. The subjectivity that makes so much analysis unreliable comes precisely from changing criteria from one chart to another.

:::warning A swing is only known after n candles
A swing high with *n* = 3 can be recognised only when 3 candles have passed after the high. If you use it as a "real-time" signal on the candle of the high, you're looking into the future. You'll find this exactly the same when we program the function in Python.
:::

## Uptrend, downtrend and range

Looking at swings you read three situations:

- **Uptrend:** a sequence of **higher highs (HH)** and **higher lows (HL)**. Each pullback stops above the previous low.
- **Downtrend:** **lower highs (LH)** and **lower lows (LL)**.
- **Range (sideways):** price oscillates between a high and a low without producing lasting new extremes.

A trend is "healthy" as long as the sequence holds. The point that, if broken, invalidates it is, in an uptrend, **the last HL** (the last low that originated the last high).

## External structure and internal structure

Price is **fractal**: the same structure repeats at every scale. In SMC language we distinguish:

- **External structure (swing structure):** the main swings of the timeframe you're using (for example those with *n* = 7-10). It defines the "major" trend.
- **Internal structure:** the smaller moves *inside* a wave of the external structure (for example with *n* = 2-3).

A pullback in the major uptrend can be, at a lower scale, a small downtrend with its own falling highs and lows. **Knowing which level you're looking at** avoids enormous confusion: many "contrary signals" are simply internal structure inside a bigger move.

## Which swings really matter

Not all swings weigh the same. A swing is **significant** when:

- it originated a break of structure (the move after the swing exceeded the previous swing);
- it was preceded by a large move (measurable in ATR multiples);
- it coincides with an already important area (an old high or low).

A simple, objective way: treat as a "major swing" one that, after forming, was followed by a move of at least **2 times the ATR(14)** on the timeframe considered.

## A numerical example

:::example Let's mark a structure
On the EUR/USD H4 chart, with *n* = 5, you have these swings in sequence: low 1.0820 → high 1.0940 → low 1.0880 → high 1.1010 → low 1.0950 → (current price 1.0990).
Highs: 1.0940 → 1.1010 (HH). Lows: 1.0820 → 1.0880 → 1.0950 (HL, HL). The structure is **bullish**. The level that invalidates it is the last HL: **1.0950**. As long as price doesn't close below 1.0950, the reading doesn't change. Note how concrete it is: there's no "I think", there's a level and a rule.
:::

Now try it on a real chart: use the drawing tools on the left to mark the swings with your rule (for example 5 candles per side) and write HH, HL, LH or LL next to each.

@@chart FX:EURUSD | 240 | | EUR/USD on 4 hours, real data. Mark the last 8 swings with the same rule and state the current structure and the level that would invalidate it.

## The most common mistakes

- **Changing the marking rule** from one chart to another.
- **Treating every small zigzag** as structure: without a filter, every chart looks full of trends and breaks.
- **Marking in hindsight** with the full chart: the "it was obvious" reading isn't replicable in real time.
- **Ignoring the higher timeframe:** an H1 rally inside a daily downtrend is often just a pullback.
- **Mixing wicks and bodies:** decide whether you work on absolute highs/lows (with wicks) or on bodies, and stay consistent.

## The ATR filter method: separating important swings from noise

The fractal with *n* candles per side is simple but has a flaw: it treats a 5-pip zigzag and a 150-pip wave alike. A widely used method to make it "smarter" is the **amplitude filter**: a swing is considered only if it lies at least ***k* times the ATR** from the previous opposite swing (for example *k* = 1.5 or 2). It's a simplified version of the so-called *ZigZag*.

:::example Effect of the filter
On EUR/USD M15 (ATR(14) = 6 pips) you have these consecutive swings: 1.1000 → 1.1004 → 1.0998 → 1.1015 → 1.1008 → 1.1030. Without a filter each one is a swing (six points). With filter *k* = 2 (threshold = 12 pips): the first valid move is 1.0998 → 1.1015 (17 pips); 1.1015 → 1.1008 (7 pips) is discarded; 1.1008 → 1.1030 (22 pips) is valid. The structure simplifies: low 1.0998 → high 1.1030 → a single move. The chart "cleans up" and the reading becomes more stable.
:::

There are two advantages: your rules become less sensitive to noise and **adapt to volatility** (on quiet days the threshold drops, on lively days it rises). The drawback: you introduce one more parameter (*k*). As always, use "round" values (1.5 or 2) and don't optimise them.

## "Protected" and "unprotected" swings

In many SMC descriptions you'll hear of *strong high / strong low* and *weak high / weak low*. Behind the names there's a simple, useful idea, which you can state objectively:

- In an **uptrend**, the **protected swing low** (*strong low*) is the low that originated the last higher high: if price breaks it on a close, the uptrend loses its structure. It's the invalidation point.
- The **most recent high** in an uptrend is instead a "weak" high in the sense that, by definition, it's the candidate to be exceeded (BOS) or to mark the end of the wave.

In other words: **the level protecting the trend is on the opposite side to where price is heading**. Knowing which one it is gives you two things: the point where to place a stop consistent with the reading, and the point where to change your mind.

## The complete sequence of a wave

An uptrend is made of waves that we can name, to think in an orderly way:

1. **Impulse** (expansion leg): from the protected low to the new high.
2. **Retracement** (correction): from the high to the new low that, if it holds, will be the next HL.
3. **New impulse**: exceeds the previous high (BOS).

When you record swings, note for each retracement **how far it retraced** as a percentage of the previous impulse (for example 38%, 50%, 62%). After fifty cases you'll have *your own* statistic on the average behaviour of retracements on the pair and timeframe you trade. This statistic is far more useful than any number read in a book.

## How to assess the "quality" of a trend

Not all trends are equal. Some objective criteria:

- **Impulse/retracement ratio:** in a healthy trend impulses are wider and faster than retracements.
- **Number of candles:** long, laborious retracements with short impulses indicate weakness.
- **Clean breaks:** BOS occur with full-body candles or with *displacement* (see the next lesson).
- **Persistence:** how many consecutive HH/HL swings? A trend with 3-4 consecutive swings is more mature (and closer to a possible exhaustion) than a newly born one.

## Three ways to mark wrongly

1. **Marking on wick or on body inconsistently.** Choose and stick to it.
2. **Skipping a swing because it "doesn't look right".** If it fits the rule, it's a swing.
3. **Adding swings in hindsight** because the chart "should have" had a low there.

A good objectivity test: have a friend mark the same chart using your written rules. If the two results don't match, the rules aren't yet precise enough.

## In short

- Structure is the sequence of swings: HH/HL = uptrend, LH/LL = downtrend, otherwise range.
- A swing is defined with *n* candles per side: choose one rule per timeframe and don't change it.
- A swing is only known after *n* candles: beware of look-ahead.
- Structure is fractal: distinguish external (major) and internal (minor) structure.
- The level that invalidates a trend is the last "protected" swing (in an uptrend, the last HL).

## Practical exercise

1. On an EUR/USD H4 mark the swings with *n* = 5 for the last 3 months. Write HH/HL/LH/LL on each.
2. State the current structure and the level that invalidates it. Repeat on GBP/USD.
3. Repeat the marking with *n* = 3 and with *n* = 8: what changes? Which gives you the most useful reading?

?? How is a swing high defined with n = 3? || The highest high compared with the 3 candles on the left and the 3 on the right | The longest candle | Any high || 1 || It's a high with lower highs on the 3 candles to the left and right; it's only recognised after 3 candles.
?? An uptrend is defined by: || HH and HL | LH and LL | Only equal highs || 1 || Higher highs and higher lows: the sequence holds until the last HL is broken.
?? What is internal structure? || The smaller moves inside a wave of the external structure | Volume | The daily trend || 1 || Structure is fractal: inside every major wave there are minor waves with their own swings.
?? Why use a fixed rule for swings? || To make the reading objective and repeatable | To earn more | Because the broker requires it || 1 || Changing criteria from chart to chart introduces subjectivity and makes testing the method impossible.`
    ),

    lesson(
      "bos-e-choch",
      "Break of Structure, Change of Character and Market Structure Shift",
      "How to define BOS, CHoCH and MSS without ambiguity, the role of the close and of displacement, false signals and the rules for using them as context.",
      `The previous lesson gave you swings. Now let's see what happens when price **breaks them**. There are three words (BOS, CHoCH, MSS) and on social media they're used confusingly, even contradicting each other. Here we define them precisely, so you can write them as **verifiable rules**, the only way to be able to test them.

## Break of Structure (BOS): structure continues

A **BOS** is the break of the previous swing **in the direction of the trend**. In an uptrend, when price **closes above the last swing high**, you have a bullish BOS: the trend is confirmed and a new higher high forms. In a downtrend, the BOS is the close below the last swing low.

The BOS says: **the trend continues**. It's not an entry signal: it's information about context. Entering at market *after* the BOS often means buying at the top; the operational interest is in the **subsequent retracement**, where price returns toward areas of value (we'll see them in the next modules).

## Change of Character (CHoCH): the trend loses its defining feature

A **CHoCH** is the **first break in the opposite direction** to the current trend. In an uptrend, it's the close **below the last higher low** (the low that originated the last high). In a downtrend, the close above the last lower high.

What it means and what it does **not** mean:

- It means the trend has lost its essential feature (in an uptrend, the rising lows).
- It does **not** mean the trend is over. After a CHoCH can come: a range, a deeper correction, a resumption of the original trend or a true reversal.
- It's an **alarm**, not an order to flip your position.

## Market Structure Shift (MSS): the ICT variant

In ICT language people talk of **MSS**, with the same underlying concept as the CHoCH: the break of structure in the opposite sense. Some educators distinguish the two terms (for example, MSS = a break accompanied by strong displacement; CHoCH = a simple break), others use them as synonyms. **It doesn't matter which name you use: what matters is that you write the rule down.** In this course we'll use:

- **CHoCH/MSS:** a close beyond the last "protected" swing in the opposite direction.
- **Displacement:** one or more strong candles accompanying the break (for example a body greater than 1.5 times the ATR). If there's displacement, the break carries more weight.

## Body or wick? Close or touch?

Decide once and for all and stay consistent. The two options:

| Rule | Advantages | Drawbacks |
|---|---|---|
| Break on the **close** (the body closes beyond the level) | Fewer false signals, more objective | Later entry, wider stop |
| Break with the **wick** (touching beyond is enough) | Faster signal | Many false signals, often liquidity sweeps |

When in doubt, to begin with use the **body close**. In the liquidity lesson you'll see why a wick beyond the level with a subsequent return is a phenomenon of its own (the *sweep*), often more interesting as a *contrary signal*.

## A reasoned example

:::example BOS, then CHoCH
On H1, EUR/USD is rising with these swings: low 1.0900 → high 1.0960 → low (HL) 1.0925 → high 1.1000.
- Price closes at 1.1004: **bullish BOS** (close beyond 1.1000). Trend confirmed.
- It retraces to 1.0960 and restarts: new HL at 1.0960 (above 1.0925: it holds).
- Then it rises to 1.1030 and collapses, closing at 1.0955, that is **below the last HL (1.0960)**: **bearish CHoCH**.
From this point the rise has lost its rising lows. What happens next? You don't know: you can hypothesise three scenarios (range, resumption, reversal) and decide based on where price sits relative to the higher timeframe.
:::

## False signals and how to reduce them

Many breaks lead nowhere. Here are the most frequent reasons and how to defend yourself:

- **Break against the higher-timeframe trend:** a bearish CHoCH on H1 inside a strong D1 uptrend is often just a pullback. Rule: always assess the major timeframe.
- **Break without displacement:** small, uncertain candles beyond the level are weak.
- **Breaks in low-liquidity moments** (Asian hours, holidays): they can be artefacts.
- **Breaks near news:** the move can reverse violently.
- **Sweep mistaken for a break:** wick beyond the level and immediate return (next lesson).

A useful statistic to collect yourself: **how often a CHoCH leads to a true reversal** (new opposite lows/highs) versus how often price resumes the original trend. It will surprise you, and teach you caution.

## How to use BOS and CHoCH in practice

1. **Direction filter:** look for buys only if the last relevant break on your timeframe is a bullish BOS (or a bullish CHoCH from a downtrend).
2. **Sequence of confirmations:** a CHoCH on the high timeframe is strong information; a CHoCH on a low timeframe is a possible entry *trigger* when it sits in an area of interest of the high timeframe.
3. **Invalidation level:** every reading has a level that refutes it. It must be written *before* entry and is where the stop goes.

:::key Remember
BOS = continuation, CHoCH/MSS = alarm of change. Neither is an entry signal by itself. You need a context, an area and a confirmation.
:::

Now look at a real chart and look for BOS and CHoCH:

@@chart FX:GBPUSD | 60 | | GBP/USD on 1 hour. Mark 5 BOS and 5 CHoCH according to your rule (close beyond the swing) and note what happened in the next 20 candles.

## Anatomy of a complete reversal

The transition from a downtrend to an uptrend (or vice versa) doesn't happen with a single candle. Observing many cases, you see a **recurring sequence**, useful to keep in mind as a scheme:

1. **Established downtrend** (LH and LL).
2. **Sweep or exhaustion:** price pushes below an old low (often with a wick) and doesn't continue.
3. **Bullish CHoCH:** the close above the last lower high. For the first time, the bearish structure breaks.
4. **Retracement of the nascent uptrend:** price falls but **doesn't make a new low** beyond the sweep low: a possible HL forms.
5. **Bullish BOS:** price exceeds the retracement's high and confirms the new direction.

Note that the **first signal (CHoCH)** is the riskiest to trade (it could be a simple bounce), while the **second (BOS after the HL)** is later but often more reliable. Each trader chooses a compromise between speed and confirmation, and the choice must be written and tested.

## Minor structure and "inducement"

Before an important move, many SMC traders speak of **inducement**: a *minor* (internal) break of structure that "lures" orders in the wrong direction before price makes the real move. Beyond the name, the observable phenomenon is this: **the first internal breaks after a retracement are often false**, because the retracement isn't over yet.

A practical, verifiable rule: don't treat a low-timeframe CHoCH as valid unless it happened **inside an area of interest of the high timeframe** and after price has "taken" (swept) a nearby liquidity level. In the liquidity lessons you'll understand why.

## How to write BOS and CHoCH as rules

An objective trading system requires pseudocode, not opinions. Here's how to translate the concepts into verifiable conditions (we'll use the same scheme in Python in module 5):

~~~
Given: list of confirmed swings (with n candles per side)
Uptrend if:   last swing high > previous swing high
          AND last swing low  > previous swing low

Bullish BOS:  close > last confirmed swing high
Bearish CHoCH (in an uptrend):
              close < last protected swing low (the HL that originated the last HH)
Displacement: body of the breaking candle > 1.5 x ATR(14)
~~~

Notice two details: only **already confirmed** swings are used (to avoid look-ahead) and the break is on the **close**. The rules are written so that two different people, applying them, arrive at the same label.

## Edge cases that cause confusion

- **Monday gap:** price opens beyond the level. Recommended convention: if it opens beyond the swing, the break occurred at the open; note it but treat it with caution.
- **Breaks over several candles:** if the body doesn't close beyond but price "pushes" for several candles, the written rule decides (close required or not).
- **Breaks during news:** often cancelled within minutes; ignore breaks in the news window.
- **Nearly equal swings:** two highs at 1.1000 and 1.1002. Define a **tolerance** (for example 2 pips or 0.1 × ATR) within which they're considered "equal": you'll see they're liquidity areas (equal highs).

## What you should measure

Build a table with at least 30 CHoCH and for each note:

| Item | What to note |
|---|---|
| Timeframe and pair | H1 EUR/USD |
| Position relative to the high timeframe | with / against the D1 trend |
| Displacement | yes / no |
| Preceded by a liquidity sweep | yes / no |
| Outcome in the next 20 candles | reversal / range / resumption |

After 30-50 cases look for patterns: do CHoCH "with the high timeframe and preceded by a sweep" have a different outcome from those "against the high timeframe with no sweep"? This is the difference between **believing** a concept and **verifying** it.

## In short

- BOS: break of the swing in the direction of the trend = continuation.
- CHoCH/MSS: first break in the opposite direction = the trend loses its defining feature, it doesn't necessarily end.
- Write down whether you use close or wick; to begin with use the body close.
- Displacement (strong candles) gives the break more weight.
- Breaks against the higher timeframe, without strength or in low liquidity are the most fragile.

## Practical exercise

1. On an H1 mark 10 BOS and 10 CHoCH with the rule "close beyond the swing".
2. For each CHoCH note what happened in the next 20 candles: reversal, range or resumption.
3. Calculate the percentage of true reversals. How does it change if you consider only CHoCH with displacement?

?? What does a bullish BOS in an uptrend indicate? || That the trend continues | That the trend is over | That you should sell immediately || 1 || It's the break of the swing high in the direction of the trend: it confirms continuation.
?? Does a CHoCH necessarily mean a trend reversal? || Yes, always | No, it's an alarm: a range, a correction or a resumption may follow | Only on H1 || 2 || The trend loses its defining feature, but the outcome is uncertain and must be assessed in context.
?? What is displacement? || Strong candles accompanying a break | A type of order | A spread loss || 1 || A wide, fast move beyond the level gives the break more weight.
?? Why is it useful to filter with the higher timeframe? || Because a low-timeframe CHoCH may be just a pullback inside a major trend | Because it isn't needed | To get more signals || 1 || Breaks against the high-timeframe trend are often fragile.`
    ),

    lesson(
      "analisi-multi-timeframe",
      "Multi-timeframe analysis: top-down without confusion",
      "How to use different timeframes for direction, area and entry, how to manage conflicts between scales and how to build a repeatable top-down procedure.",
      `Each timeframe tells a different part of the same story. The daily shows where the market "wants to go", the hourly shows where it's working, the fifteen-minute shows the precise moment. **Multi-timeframe (MTF) analysis** consists of combining these scales in an orderly way. Done well, it's what stops you from selling at the bottom of a move or buying against a trend that was blindingly obvious on the bigger chart.

## The top-down idea

The principle is simple and must be followed in order: **big picture first, then detail**.

1. **Context (HTF, High Time Frame):** direction and key levels.
2. **Area (MTF, Medium):** where you expect a reaction.
3. **Execution (LTF, Low Time Frame):** the precise entry moment and a tight stop.

An example ladder, depending on style:

| Style | Context | Area | Execution |
|---|---|---|---|
| Swing (days) | Weekly / D1 | H4 | H1 |
| Intraday | D1 / H4 | H1 | M15 / M5 |
| Scalping | H4 / H1 | M15 | M5 / M1 |

## The ratio rule

Between one timeframe and the next keep a ratio of about **4 to 1** (at most 6 to 1): D1 → H4/H6 → H1 → M15. Jumping from D1 to M1 produces an enormous amount of contradictory information, because the scales are too far apart to be compared.

## A repeatable procedure in five steps

Here's a routine you can follow every day before trading:

1. **HTF (D1/H4):** structure (bullish, bearish, range), last "protected" swing, important levels (yesterday's/week's highs and lows).
2. **Position in the range:** is price in the *premium* (expensive) or *discount* (cheap) zone relative to the last big move? (We'll cover this in a dedicated module.)
3. **MTF (H1):** where is there an area of interest consistent with the HTF direction?
4. **LTF (M15/M5):** wait for price to *arrive* in that area and for a confirmation to appear (for example a CHoCH on the low timeframe).
5. **Plan:** where I enter, where I exit if wrong, where I exit if right. All written beforehand.

## When timeframes conflict

It happens constantly: the D1 is bearish and on M15 there's a bullish CHoCH. There are three options, and all are legitimate as long as they're **decided beforehand**:

1. **Stay out:** the LTF signal is against the context. It's the most prudent choice.
2. **Reduce size** and treat the move as a pullback with a near target (for example up to the first important HTF area).
3. **Wait for the LTF to realign** with the HTF direction, that is trade only in the direction of the context.

:::warning The dirty "timeframe switch" trick
One of the most common mistakes: the chart you're using doesn't give you the signal you want, so you switch to another timeframe until you find it. That way the chart tells you what you want to hear. Decide your three timeframes beforehand and use only those.
:::

## Fractal structure in practice

A single bullish H4 leg contains on the M15 dozens of mini-sequences of HH/HL and retracements. If you want to buy at an H4 retracement, entry occurs when, on the M15, **the internal bearish structure of the retracement breaks** (a bullish CHoCH): it means the H4 retracement may be over. This is the link between the scales.

:::example A complete top-down analysis
**D1:** EUR/USD rising (HH and HL), last HL at 1.0850; price at 1.0980, below the last high 1.1040.
**H4:** retracement in progress from the high 1.1040 toward an area 1.0930-1.0950 (where the previous breakout was).
**H1:** price enters the area at 1.0945.
**M15:** a bullish CHoCH appears (close above the last lower high at 1.0958).
**Plan:** buy at 1.0960, stop below the retracement low (1.0935 − 3 pips = 1.0932, that is 28 pips), target 1.1040 (80 pips). R:R ≈ 1:2.9.
Note: each timeframe has a role. If the D1 had been bearish, this same M15 signal wouldn't have been considered.
:::

## Alignment as a score

To make "how aligned are the timeframes" objective you can assign a simple score. For each timeframe on the ladder assign +1 if structure is bullish, −1 if bearish, 0 if range:

| Timeframe | Structure | Score |
|---|---|---|
| D1 | Bullish | +1 |
| H4 | Bullish | +1 |
| H1 | Bearish (pullback) | −1 |
| M15 | Bullish (CHoCH) | +1 |

Sum = +2 out of 4. One possible rule: trade only if D1 and H4 are aligned and the entry is a CHoCH on the LTF **in the direction** of the HTF. Here the condition is met (D1 and H4 bullish, the H1 pullback is precisely the "area" phase, the M15 gives the trigger). Turning judgement into a score or a yes/no rule is what then lets you test it.

## Fractal nesting: how the scales fit together

A frequent conceptual error is to think timeframes are independent. In reality **a candle on the high timeframe is the synthesis of many on the low**: an H4 candle is made of four H1s, sixteen M15s. This implies that:

- The **high of a forming H4 candle** coincides with the high of one of its M15 candles.
- The **close** of an HTF candle is an important event: at the close, information is "frozen". Many traders wait for the H4 or D1 close before giving value to a break.
- **Open levels** (for example the daily, weekly, monthly open) are references shared by all scales.

## The role of sessions in multi-timeframe

The M15 at 3 in the morning doesn't carry the same weight as the one at 3 in the afternoon. When you choose an entry on the LTF check that it happens in a **time slot with liquidity** (see the module on timing). An M15 CHoCH in London inside an H1 area has more meaning than an M15 CHoCH in the Asian session inside the same area, because the first is backed by real flows.

## News and timeframes

A high-impact announcement can "rewrite" the LTF structure in seconds. Prudent rules:

- Don't use as a trigger a break that occurred **in the news window** (±15 minutes).
- If important news falls between analysis and entry, redo the analysis after the initial move.
- The HTF context remains valid, but **volatility** changes: recalculate stops with the ATR.

## A second case: the conflict resolved correctly

:::example When the LTF contradicts the HTF
D1 bearish (last LL 1.0780; price at 1.0810). H1 rising in a correction. On M15 a bullish CHoCH with displacement at 10:30.
A beginner buys. A trader with written rules notes that (1) the HTF is bearish, (2) the M15 CHoCH is inside an H1 correction and hasn't exceeded any important HTF high. He picks one of two prudent options: stay out, or treat the rise as a **corrective move** and look, after a retracement, for a *short* entry consistent with the HTF.
Hours later: price rises to 1.0850 (H4 resistance area), then reverses. The trader who waited sells with a stop above 1.0855 and a target at the 1.0780 low: R:R 1:3 in favour of the context. He predicted nothing: he applied an alignment rule.
:::

## Top-down checklist (to print)

1. D1 structure: ______ (bullish/bearish/range). Invalidating level: ______.
2. H4 structure: ______. Area of interest: ______ – ______.
3. Position in the range: premium / equilibrium / discount.
4. High-impact events today: ______ (time).
5. Session and time of the possible entry: ______.
6. Trigger required on the LTF: ______.
7. Plan: entry ______, stop ______, target ______, R:R ______.

If you can't fill in every line, **there isn't a trade yet**.

## Typical mistakes

- **Too many timeframes:** five open charts produce five opinions. Better three, always the same.
- **Looking at the LTF without the context.**
- **Overlapping levels from different scales** until you "fill" the chart: use only the significant HTF levels.
- **Expecting the three scales to always be aligned:** sometimes they aren't, and the answer is "don't trade".

## In short

- Top-down is an order: context (HTF), area (MTF), execution (LTF).
- Keep a ratio of about 4:1 between timeframes and always use the same three.
- In case of conflict: stay out, reduce size or wait for alignment; decide beforehand.
- An HTF retracement "closes" when the opposite internal structure breaks on the LTF.
- Don't change timeframe to find the signal you like.

## Practical exercise

1. Choose your three timeframes and write the role of each.
2. For 20 consecutive days, before the London open, write in three lines: D1 structure, H1 area, M15 entry condition.
3. The next day verify the reading: was it correct? Record the percentages.

?? In top-down, which timeframe do you look at first? || The highest, for context | The lowest | It doesn't matter || 1 || You start from the big picture so you don't lose sight of the main direction.
?? With a bearish D1 and a bullish CHoCH on M15, what's most prudent? || Buy with maximum leverage | Stay out or reduce size, treating the move as a possible pullback | Double the position || 2 || The LTF signal is against the context: it must be assessed with caution.
?? Why is it unwise to change timeframe until you find the signal? || Because the chart tells you what you want to hear | Because it costs money | Because it's forbidden || 1 || Searching until you find one produces false signals and confirmation bias.
?? What ratio is advisable between one timeframe and the next? || About 4:1 | 100:1 | 1:1 || 1 || Scales too close are redundant, too far produce contradictory information.`
    ),

    lesson(
      "trend-range-e-fasi-di-mercato",
      "Trend, range and market phases: which setup, when",
      "How to recognise expansion, retracement, consolidation and reversal, how to measure volatility and why deciding not to trade is a decision in its own right.",
      `Price doesn't always do the same thing. Sometimes it runs in one direction, sometimes it oscillates inside a range, sometimes it compresses before exploding. Many mistakes come from applying **a trend setup in a range** (or vice versa), or from expecting the same volatility at all times. In this lesson you learn to recognise the phases and to choose whether and how to trade.

## The market cycle

Simplifying, price goes through four phases that repeat at every scale:

1. **Expansion:** directional movement, with wide candles and breaks of structure.
2. **Retracement:** partial correction of the previous move, often in lower gear (smaller candles, falling volume/volatility).
3. **Consolidation (range):** price oscillates in a band; energy accumulating or distributing.
4. **Reversal or continuation:** the range resolves, or the retracement ends and the trend restarts (continuation), or the structure reverses.

SMC/ICT and Wyckoff methodologies in a broad sense describe these phases with different names (accumulation, distribution, manipulation...). We stick to what is **observable and measurable** on the chart.

## How to recognise a range

A range has recurring characteristics:

- Price bounces several times between two levels **with no clean breaks** and with closes that come back inside.
- Candles have long wicks and small bodies.
- The ATR is **falling** compared with previous weeks.
- Trend indicators (such as the ADX below 20) show no direction.

A range has three useful zones: the **high** (liquidity above), the **low** (liquidity below) and the **middle** (equilibrium). In the next module you'll see why traders' stops concentrate above and below ranges.

## How to measure volatility

Volatility isn't constant, and **every strategy works in a regime**. Measure it objectively with the ATR:

- **High ATR(14)** relative to the average of the last 50-100 candles: expansion phase, wide moves (wider stops, smaller sizes).
- **Low ATR(14)**: a "sleepy" market, short moves: tight stops work, but wide targets are unrealistic.

:::example Volatility and size
EUR/USD on H1 has an average ATR(14) of 10 pips in the Asian session and 18 pips in London. With 1% risk on a 5,000 account (50) and a stop equal to 1.5 × ATR: in Asia a 15-pip stop → 50 ÷ (15 × 10) = 0.33 lots. In London a 27-pip stop → 50 ÷ (27 × 10) = 0.18 lots. Same money at risk, different sizes: volatility decides size, not the other way round.
:::

## Which setup in which phase

| Phase | What works | What to avoid |
|---|---|---|
| Trend (expansion) | Pullbacks in the trend's direction, continuation after BOS | Looking for reversals at every overbought reading |
| Retracement | Wait for completion and look for entries in the major trend's direction | Anticipating the resumption without a signal |
| Range | Trade the edges with tight stops, or wait for the break | Applying breakout to every touch of the edge |
| Compression | Wait for expansion, prepare scenarios on both sides | Entering "before" the break without confirmation |

## The signal that a range is about to end

A range has no exit sign, but there are some clues:

- Volatility (ATR) starts rising.
- **Sweeps** of liquidity appear above the highs or below the lows followed by a violent return (a potential false breakout, we'll see it).
- A strong candle closes clearly outside the range, with displacement.
- The retest of the broken edge holds (the old high becomes support, or vice versa).

## Measuring the phase: objective tools

Besides the eye, you have tools to classify the phase with written rules:

- **ADX (Average Directional Index):** measures trend *strength*, not direction. Convention: below 20 no trend (range), above 25 a trend in progress. It isn't perfect (it lags), but it's an objective filter.
- **Ratio of current ATR to the 50-period average ATR:** above 1.3 = expansion; below 0.8 = compression.
- **Price efficiency (Kaufman):** the ratio between the net distance travelled by price in *n* candles and the sum of candle-by-candle movements. Near 1 = clean trend; near 0 = oscillation without direction.
- **Range amplitude in ATR:** if the session's range is less than 1.5-2 times the daily ATR, it's compressed.

:::example Classifying a day with rules
Rule: **trend** day if the closing price is in the top (or bottom) 25% of the day's range and the range is ≥ 1 × ATR(14) D1; **range** if the range is < 0.7 × ATR and the close is in the central 40-60%; **other** in all other cases. With this criterion you can label 100 days in a few minutes and know the percentages for your pair, with no opinions.
:::

## Compression: when the market loads up

Before an expansion you often see a **compression**: candles shorten, the ATR falls, highs and lows narrow. Known patterns:

- **Inside day/bar:** the range of a day (or candle) is contained within the previous one.
- **NR7 (Narrow Range 7):** the day with the narrowest range of the last seven.
- **Triangles and wedges:** compression of highs and lows.

Compression **does not indicate the direction** of the following expansion: it only indicates that a low-volatility phase tends to be followed by high volatility (volatility is "clustered"). Operationally: prepare **scenarios on both sides** and don't anticipate entry.

## Two numerical examples of management by phase

:::example In a trend: pullback
H4 uptrend on EUR/USD (HH/HL). Price retraces 50% of the last impulse (from 1.0900 to 1.1000, retracement to 1.0950). ATR(14) H1 = 12 pips. Long entry at 1.0955 after a CHoCH on M15, stop below 1.0940 (15 pips + margin = 18 pips), target 1.1000 and beyond (45+ pips): R:R ≥ 1:2.5. The trend context justifies a wide target.
:::

:::example In a range: the edge
Range from 1.0950 to 1.1000 for two days (ATR H1 = 6 pips). Price touches 1.0998 with a long wick and returns. Sell at 1.0995, stop 1.1006 (11 pips), target 1.0975 (equilibrium, 20 pips): R:R ≈ 1:1.8. Target at the *centre* of the range, not at the opposite edge: in ranges wide targets work less.
:::

## The calendar effect: week and month

Volatility has recurring rhythms you can measure on your data:

- **Monday:** often slower; the market "gets its bearings" after the weekend.
- **Tuesday-Thursday:** the days with the most directional movement.
- **Friday afternoon:** position reduction, erratic moves, wider spreads.
- **Start and end of month, quarter:** rebalancing flows can create anomalous moves.

Don't take them as laws: **measure them**. Calculate the average ATR by day of the week on your pair over the last 6 months.

## When not to trade

Deciding to do nothing is a **trade in its own right**, and very often the best one. You won't trade when:

- Structure is confusing and you can't write in two lines what price is doing.
- The market is in a tight range with no declared edge.
- Important news is about to be released (economic calendar).
- You're in a low-liquidity time.
- You've already hit the daily loss limit or aren't in a good mental state.

:::key The value of waiting
Traders who last make very few trades but **of quality**, and spend most of their time observing. Someone who opens twenty trades a day pays spreads and makes mistakes. If your setup doesn't appear on a given day, the "good" day is the one in which you didn't trade.
:::

Look at the chart and classify the phases yourself:

@@chart FX:EURUSD | 240 | STD;Average_True_Range | EUR/USD on 4 hours with ATR. Classify the last 60 days into trend, range and retracement days and compare them with the ATR.

## The hidden risk: adapting the strategy to the wrong phase

A system with an edge in trends loses systematically in ranges (and vice versa): it isn't a flaw, it's its nature. Two ways of handling it:

1. **Regime filter:** trade only when the regime is favourable (for example ADX > 25 for a trend strategy).
2. **Diversification across strategies** with complementary edges (one in trends, one in ranges) and clear rules on which to activate.

In both cases the regime classification must be **objective**, otherwise it becomes an excuse to change strategy after a loss.

## In short

- The market alternates expansion, retracement, consolidation and reversal/continuation.
- A range shows as bounces without clean breaks, long wicks, falling ATR.
- Volatility must be measured (ATR) and decides stop and size, not the other way round.
- Each setup has its phase: pullbacks in trends, edges or waiting in ranges.
- Not trading is a decision: when structure is confusing or context unfavourable, staying out is the best trade.

## Practical exercise

1. Classify the last 60 days of EUR/USD into trend, range and retracement days.
2. Measure the average amplitude (in pips) of each day type and the ATR.
3. Count how many "textbook" setups (BOS + retracement) there would have been in each phase and how many would have worked.

?? Which characteristic usually indicates a range? || Falling ATR and bounces between two levels without clean breaks | Huge candles | No wicks || 1 || Consolidation shows as reduced volatility and no lasting new extremes.
?? With a high ATR, size generally: || Grows | Shrinks, because the stop is wider | Never changes || 2 || To keep the same money at risk with wider stops you need fewer lots.
?? What to do when structure is confusing? || Open more trades | Stay out and wait for clarity | Raise leverage || 2 || Not trading is a valid decision; the market will offer other opportunities.
?? What suggests a range is ending? || ATR rising and a strong candle outside the range with a retest that holds | A single touch of the edge | The weekend || 1 || Volatility expansion and displacement are clues that the range is resolving.`
    ),
  ],
};
