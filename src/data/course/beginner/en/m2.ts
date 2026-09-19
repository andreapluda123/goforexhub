import { lesson, type CourseModule } from "../../types";

export const m2: CourseModule = {
  title: "Module 2 — Reading the market",
  summary: "Candlestick charts, trends, support and resistance, patterns, indicators, fundamental analysis, correlations and sessions. The tools to understand what price is doing and why.",
  lessons: [
    lesson(
      "leggere-i-grafici-e-le-candele",
      "Reading charts: candles, timeframes and keeping them clean",
      "How a Japanese candlestick is built, what it really tells you, how to choose a timeframe and how to set up a readable chart.",
      `The chart is your daily working tool. If you can't read it, every later concept (trend, support, patterns, indicators) becomes a meaningless drawing. In this lesson you learn the alphabet: how a candle is built, what it tells you, how to change perspective with timeframes and how to set up a **clean** chart, which is the first difference between an orderly trader and a confused one.

## Three ways of showing price

- **Line chart:** connects the closes. Clean, but loses a lot of information.
- **Bar chart (OHLC):** for each period shows open, high, low and close.
- **Japanese candlestick chart:** the same information as bars, but easier to read at a glance. It's the standard for almost all traders, and the one we'll use.

## Anatomy of a candle

Each candle summarises what happened to price over a time interval (a minute, an hour, a day...). It has four data points, called **OHLC**:

- **Open:** the opening price
- **High:** the highest price reached
- **Low:** the lowest price reached
- **Close:** the closing price

The **body** is the wide part: it goes from open to close. The **wicks** (or shadows) are the thin lines reaching the highs and lows. The colour shows direction:

| Type | Body | Meaning |
|---|---|---|
| Bullish candle | Closes above the open (usually green or white) | Buyers prevailed during the period |
| Bearish candle | Closes below the open (usually red or black) | Sellers prevailed during the period |

## What a candle really tells you

Candles aren't "trading cards" to collect: they're the story of a battle between buyers and sellers. Learn to read it:

- **Long body:** one side dominated decisively. A long bullish candle with no wicks says "buyers controlled the whole period".
- **Short body:** indecision, balance.
- **Long upper wick:** price rose but was rejected: sellers stepped in. It can signal rejection of high prices.
- **Long lower wick:** price fell but was rejected: buyers stepped in.
- **Long wicks on both sides:** big volatility and indecision.

:::example Let's read a candle
An hourly EUR/USD candle opens at 1.1000, drops to 1.0960, then recovers and closes at 1.1030, with a high at 1.1035. A 30-pip bullish body, a long lower wick (40 pips) and a minimal upper wick. The story: sellers tried to push down, were absorbed, and buyers took control, closing almost at the high. A candle like this, in a support area, is more interesting than one with a tiny body.
:::

## The timeframe: your magnifying glass

The **timeframe** is the duration of each candle. Each timeframe tells a different scale of the same story:

| Timeframe | Typical use |
|---|---|
| M1, M5, M15 | Very fast trading (scalping). A lot of noise, many costs |
| M30, H1, H4 | Intraday and short swings. A good balance to start |
| D1 (daily) | Context, main trend, key levels |
| W1, MN | Long-term view |

A typical mistake is staying glued to a low timeframe. On the one-minute chart every wiggle looks like an event, but it's often **noise**: random moves of little consequence. A clear trend on the daily can look like chaos on the minute, and vice versa. That's why we use the *top-down* approach: first the high timeframe to understand context, then the low one to choose the entry.

:::key Practical rule
Choose **two or three timeframes** you need and always use them: for example D1 for context, H1 for the area, M15 for entry. Switching timeframes searching for the signal you like is a way of making the chart tell you what you want to hear.
:::

## Volume in forex

In stocks, volume is the number of shares traded. In forex, being a decentralised market, there is no official volume. Platforms show the **tick volume**: the number of price changes in the period. It's an approximation, useful to understand when there's activity, not for precise assessments.

## How to set up a clean chart

A chart full of indicators, lines, arrows and colours is unreadable. Follow these principles:

1. **Neutral background and sober colours** (green/red or blue/red), no intrusive grids.
2. **Few elements:** candles, a few levels, at most two or three indicators.
3. **Enough history:** look back far enough to see the important levels.
4. **A saved template:** once set up, reuse it on every pair to stay consistent.
5. **No notifications or needless windows** while you concentrate on analysis.

## Try it yourself on a real chart

Below is a real, interactive EUR/USD 1-hour chart. Scroll back by dragging, zoom with the wheel and read the candles one by one: where is a long body? Where do you see rejection wicks? You can change timeframe from the top menu and change pair by clicking the symbol.

@@chart FX:EURUSD | 60 | | EUR/USD on the 1-hour timeframe, real data. Find a candle with a long body and one with a long wick, and try to tell what happened.

## Common mistakes

- Being hypnotised by the movement of the latest candle on low timeframes.
- Confusing colour with a guarantee of future direction: a bullish candle doesn't predict the next.
- Analysing a chart "in hindsight" thinking "it was obvious". To the right of the chart there is always the future, which you can't see.
- Filling the chart with indicators to feel safer.

## In short

- A candle summarises open, high, low and close of a period.
- Body and wicks tell the balance of power between buyers and sellers.
- The timeframe changes the scale: use top-down (high for context, low for entry).
- In forex the volume shown is tick volume, indicative only.
- Keep the chart clean: few elements, consistent.

## Practical exercise

1. Open EUR/USD on H1 and scroll through the last 20 candles: for each, write in one word what it "said" (buyers dominating, rejection, indecision...).
2. Switch to D1 and repeat on 20 daily candles. What changes in the story?
3. Set up a clean template and save it.

?? What does a very long lower wick indicate? || Price fell but was rejected by buyers | Price didn't move | The broker closed the platform || 1 || The long lower wick shows a rejected attempt to fall: buyers stepped in.
?? What does OHLC stand for? || Open, High, Low, Close | Order, Hold, Leverage, Close | Only High Low Chart || 1 || They're the four data points of each candle: open, high, low, close.
?? What is the top-down approach? || Looking at the high timeframe first for context and then the low one for entry | Looking only at the minute chart | Using as many indicators as possible || 1 || You start from the big picture so you don't lose sight of the main direction.
?? In forex, the volume you see is: || The official exchange volume | Tick volume, an approximation | Always zero || 2 || There is no centralised volume: platforms count price changes.`
    ),

    lesson(
      "analisi-tecnica-di-base",
      "Trend, support and resistance: the structure of price",
      "How to recognise a trend, draw support and resistance zones, use trendlines and channels, and tell a real breakout from a false one.",
      `Technical analysis studies price to understand what it might do next. No method predicts the future, but **price structure** (trend, support, resistance) gives you an objective context to decide *whether* to trade and *where* to put stop and target. This is the most important lesson of the module: everything else will use it.

## The trend: the prevailing direction

Price doesn't move in a straight line: it rises and falls in waves. By looking at the turning points, called **swings**, you can see direction:

- **Uptrend:** a sequence of **higher highs (HH)** and **higher lows (HL)**. Each pullback stops higher than the previous.
- **Downtrend:** **lower highs (LH)** and **lower lows (LL)**.
- **Sideways (range):** price oscillates between a high and a low without making lasting new extremes.

:::key The oldest and most useful principle
"The trend is your friend": trading in the direction of the prevailing trend tends to have a better probability than trading against it. It's not a law, but it's a good starting point for not swimming against the current.
:::

### How to recognise a change of trend

An uptrend is in question when price **breaks the last higher low** (that is, makes a lower low than the previous). It doesn't mean it becomes bearish, but that it has lost its main feature: a range or a reversal may begin. The rule: as long as the HH-HL sequence holds, the trend is healthy.

## Support and resistance

A **support** is an area where price, falling, stopped and bounced. A **resistance** is an area where price, rising, was rejected. Why do they work? Because many market participants remember those levels: who bought at the low, who sold at the high, who placed orders. Price "returns" where there has been activity.

### They're zones, not lines

The beginner draws a very thin line and is surprised when price crosses it by a few pips. In reality supports and resistances are **areas**: bands of price. Here's how to draw them well:

1. On the high timeframe find the points where price has turned several times.
2. Draw a rectangle that includes the extremes (wicks included) of those points.
3. The more times the area has been respected, the more "important" it is (but also the more likely to break).

### Role reversal

When a support is broken decisively, it usually becomes **resistance**, and vice versa. Price falls below a support, then rises, retests it from below and is rejected: the old floor has become a ceiling. It's one of the most reliable and widely used behaviours.

## Trendlines and channels

- **Rising trendline:** a line joining at least two rising lows. It acts as dynamic support.
- **Falling trendline:** joins two falling highs. It acts as dynamic resistance.
- **Channel:** two parallel lines enclosing the movement; price bounces between the upper and lower.

Common-sense rules: you need at least **three touch points** for the line to be meaningful; don't force the points to make it fit; remember that a broken trendline is information, not an automatic reversal signal.

## True and false breakouts

A **breakout** happens when price leaves a support or resistance area. But many breakouts are **false**: price exits, draws in the latecomers' entries and then returns. How to tell them apart?

- **Close beyond the level:** a candle that *closes* beyond the area counts more than a mere wick.
- **Candle strength:** a large body and a close near the extreme = a convincing breakout.
- **Retest:** after the breakout, price returns to test the level from the other side (now with the role reversed). If it holds, the breakout is more solid.
- **Context:** a breakout in favour of the major trend is more credible than one against it.

:::warning The breakout trap
Entering at the first touch of the level, "so as not to miss the move", is one of the most common ways to end up in a false breakout. Waiting for the close and, if possible, the retest, reduces false signals (at the cost of entering a bit later and with a wider stop). It's the classic trade-off between safety and entry price.
:::

## Putting it together: a reasoned example

:::example Setup in a trend, bouncing off support
On the daily chart EUR/USD is in an uptrend (HH and HL). Price pulls back to a support area at 1.0900-1.0920, which had already stopped the decline twice. On the H1 a candle appears with a long lower wick and a high close, inside that area. The idea: buy the bounce, stop below 1.0890 (below the area, with margin), target the previous high at 1.1050. Risk 30 pips, objective 130 pips: a ratio of about 1:4. If price closes below 1.0890 the idea is invalidated and the stop protects it.
:::

Notice how everything needed to decide (context, area, confirmation, stop, target) comes from structure, with no indicators.

## Draw support and resistance yourself

Here's EUR/USD on the daily timeframe. Use the drawing tools on the left (rectangle or horizontal line) to mark the two most obvious support and resistance areas, then mark the swings and state the trend. It isn't saved, so take a screenshot if you want to keep it.

@@chart FX:EURUSD | D | | EUR/USD daily, real data. Find the last 6 swings and at least one false and one true breakout.

## What technical analysis doesn't do

It guarantees nothing. Every level can give way, every trend can end. It serves to build **scenarios with defined risk**: if X happens, I enter; if Y happens, I exit. The real strength lies in combining structure and risk management.

## In short

- The trend is read from swings: HH/HL bullish, LH/LL bearish, otherwise range.
- Support and resistance are areas where price has already reacted; draw them as zones.
- A broken support often becomes resistance (and vice versa).
- Trendlines and channels give dynamic support/resistance, with at least three touches.
- For breakouts, what counts is the close, the strength of the candle and the retest.

## Practical exercise

1. On a daily EUR/USD and a daily GBP/USD chart mark the last 6 swings and say whether the trend is up, down or sideways.
2. Draw the two most important support/resistance zones as rectangles.
3. Find a false breakout from the past and a true one: what distinguished them?

?? An uptrend is made of: || Lower highs and lows | Higher highs and higher lows | Only equal highs || 2 || HH and HL: every high and every low is higher than the previous.
?? What typically happens to a broken support? || It disappears | It becomes resistance | It always doubles in strength || 2 || Role reversal is a frequent behaviour: the old floor becomes a ceiling.
?? How are support and resistance best drawn? || As a very thin line | As price zones | Only with moving averages || 2 || They are areas: wicks and swings make the exact level imprecise.
?? What makes a breakout more credible? || A mere wick beyond the level | A close beyond the level, a strong candle and a retest | Price being near the weekend || 2 || Close, strength and retest reduce the probability of a false breakout.`
    ),

    lesson(
      "pattern-di-candele-e-di-prezzo",
      "Candlestick and price patterns: what they're really worth",
      "Pin bar, engulfing, doji, inside bar, double tops/bottoms, head and shoulders, triangles and flags: how to recognise them and, above all, how to use them honestly.",
      `Patterns are the recurring "words" of the chart: configurations of candles or price that repeat and that traders have learned to recognise. They're useful, but must be handled honestly: **a pattern on its own is not a signal**. It becomes interesting when it appears *in the right place* and in the right context. Let's see the most important ones and, above all, how to use them without illusions.

## The principle: context before pattern

If you draw a pin bar in the middle of nowhere, it's just a candle with a long wick. If it appears **on an important support, in an uptrend, after a pullback**, it means something different. Remember this formula:

**Pattern + level + trend/context = an idea; the pattern alone = noise.**

## Candlestick patterns

### Pin bar (hammer / shooting star)

A candle with a **small body** and a **long wick** (at least two or three times the body) on one side. The *hammer* has the wick below: price fell and rejected the lows. The *shooting star* has the wick above: price rose and rejected the highs. It tells of a price rejection.

### Engulfing

A candle whose **body entirely engulfs that of the previous one**, of the opposite colour. A bullish engulfing (after a decline) says buyers took control with force; a bearish one the opposite. It's more significant at an important level.

### Doji

Open and close almost equal: a tiny body. It means **indecision**. After a strong move it can signal a pause; on its own it doesn't tell direction.

### Inside bar

A candle entirely contained within the range of the previous: **compression**. It often precedes an expansion; you can trade the break of the mother candle's high or low.

| Pattern | What it tells | Where it makes sense |
|---|---|---|
| Pin bar | Rejection of a price | At supports/resistances |
| Engulfing | Change of strength | After a pullback, at a level |
| Doji | Indecision | After an extended move |
| Inside bar | Compression, energy building up | Before breakouts |

## Price patterns (chart formations)

### Double top / double bottom

Price touches the same level twice and is rejected: it forms an "M" (double top) or a "W" (double bottom). The formation is confirmed when price breaks the "neckline" (the middle low of the M or the middle high of the W). The theoretical target equals the height of the formation projected from the breakout.

### Head and shoulders

Three highs, with the middle one (the head) higher than the two on the sides (the shoulders). It's confirmed by the break of the neckline, which joins the two lows. It signals a possible exhaustion of a rally. There is also the **inverse** version, which signals a possible low.

### Triangles

- **Symmetrical:** lower highs and higher lows, price compresses. It usually continues in the direction of the previous trend, but can also break the other way.
- **Ascending:** equal highs (horizontal resistance) and rising lows. A tendency to break up.
- **Descending:** equal lows and falling highs. A tendency to break down.

### Flags

After a strong move (the pole) price consolidates in a small channel sloping against the trend (the flag), then resumes in the direction of the pole. It's a **continuation** pattern.

## How reliable are they

The honest truth: **no pattern always works**, and the success rates circulating online are often inflated by selection (the nice cases are remembered, the others forgotten). Some academic studies on technical analysis give mixed results. So:

- Don't enter *only* because "there's the pattern".
- Always ask: is there an important level? is it consistent with the trend? can I place a short, sensible stop?
- Test the pattern on lots of historical cases (we'll see how in module 4) before trusting it.

:::warning Chart pareidolia
The human eye sees shapes everywhere, like in clouds. In hindsight any chart fills up with "heads and shoulders" and "flags". Rule: define the criteria **beforehand** (how many candles, what proportions, where) and apply them mechanically.
:::

## A full example with numbers

:::example Bullish engulfing at support, in an uptrend
GBP/USD on the daily is in an uptrend. Price pulls back to 1.2600, a support already respected twice. On the H4 a bullish engulfing appears, closing at 1.2640 and engulfing the previous bearish candle.
Entry at market after the close: 1.2640. Stop below the engulfing low and below the support: 1.2575 (a 65-pip stop). Target: the previous high at 1.2830 (190 pips). Risk/reward about 1:2.9.
With a 5,000 account and 1% risk (50): lots = 50 ÷ (65 × 10) ≈ 0.07 lots. If the pattern fails, you lose about 50 (1%); if it works, you gain about 145. Note that *the value lies in the ratio*, not in the "magic" of the pattern: even with 40% winning trades you'd have a positive result.
:::

## Look for patterns on a real chart

Look at GBP/USD on H4: scroll back and look for pin bars and engulfings. For each, check the lesson's three questions: is there an important level? is it consistent with the trend? could I have placed a short stop? Mark how many really worked.

@@chart FX:GBPUSD | 240 | | GBP/USD on 4 hours, real data. Don't trust the first nice example: count all the cases.

## How to study them well

1. Pick **two or three patterns** and ignore the rest. Better to know a few in depth.
2. Collect at least 30 historical examples of each and mark how many worked.
3. Record where they appeared (level, trend, timeframe) to understand in which conditions they work best.
4. Only then try on demo.

## In short

- A pattern is information, not a signal: context (level, trend) matters.
- Pin bar, engulfing, doji and inside bar describe rejection, strength, indecision and compression.
- Double tops/bottoms, head and shoulders, triangles and flags are reversal or continuation formations.
- No pattern is always reliable: define the rules beforehand and test them.
- The value lies in the risk/reward ratio and the short stop.

## Practical exercise

1. On the EUR/USD H4 chart find 10 pin bars and 10 engulfings. For each note whether it was at a level and what happened next.
2. Calculate in how many cases price went at least equal to the stop in the expected direction before touching it.
3. Write your written rules for recognising a valid pin bar (proportions, position).

?? A pin bar makes most sense when: || It appears in the middle of a range with no levels | It appears at an important level in the right context | It always appears on Fridays || 2 || A pattern has value when a level and a context support it.
?? What does a doji usually indicate? || Strong direction | Indecision | Confirmed breakout || 2 || The tiny body shows balance: it doesn't say direction, it signals a pause.
?? The "neckline" is used to: || Confirm formations like double top or head and shoulders | Calculate the spread | Always open market orders || 1 || The break of the neckline confirms the formation.
?? Why is it wise to test patterns on many cases? || Because memory selects the nice cases and hides the failures | Because brokers require it | Because it isn't needed || 1 || Only a large sample, recorded with fixed rules, shows whether the pattern really has an edge.`
    ),

    lesson(
      "indicatori-tecnici",
      "Technical indicators: moving averages, RSI, MACD, Bollinger and ATR",
      "How the most used indicators work, what they measure, their limits and how to combine them without duplicating information.",
      `Indicators are mathematical formulas applied to price. They don't add new information: they **reprocess** what price has already done to show you trend, momentum or volatility in a more readable way. They're useful if you know what they measure; they're dangerous if you use them as magic traffic lights ("RSI below 30 = buy!"). In this lesson you learn the main ones and, above all, when *not* to trust them.

## Golden rule: indicators lag

Almost all indicators **lag**: they're calculated from past price, so they confirm what has already happened. They don't predict the future. They can help you decide, but they don't replace reading the structure (trend, support, resistance) you saw in the earlier lessons.

They fall into three families, and **one per family is enough**:

- **Trend:** tell you direction (moving averages).
- **Momentum:** measure the strength of the move (RSI, MACD, stochastic).
- **Volatility:** measure the size of the moves (ATR, Bollinger Bands).

Using three indicators from the same family means seeing the same thing three times.

## Moving averages (MA)

A **moving average** is the average price of the last *n* periods: it smooths oscillations and shows direction.

- **SMA (simple):** arithmetic average. Slower.
- **EMA (exponential):** gives more weight to recent prices. More reactive.

The most used periods: **20, 50, 100, 200**. The 200-period average is considered the "long-term" boundary.

How they're used:

1. **Trend filter:** price above the 50/200 average = bullish context; below = bearish.
2. **Dynamic support/resistance:** in trends price often pulls back toward the average (for example the 20 or 50 EMA) and moves on from it.
3. **Crossovers:** when the fast average crosses above the slow one (for example EMA 20 above EMA 50) it's called a bullish crossover. It works in trends, but in ranges it produces lots of false signals.

## RSI (Relative Strength Index)

The RSI oscillates between **0 and 100** and measures the speed and size of recent gains relative to losses (usually over 14 periods). The classic convention:

- **Above 70:** overbought (price has risen very fast).
- **Below 30:** oversold (it has fallen very fast).

The big mistake is reading them as "sell above 70, buy below 30". In a **strong trend** the RSI can stay above 70 for days while price keeps rising. Overbought doesn't mean "about to fall": it means "rising with force".

More sensible uses:

- **In ranges:** the 70/30 levels can signal real exhaustion.
- **In trends:** the 40-50 area in an uptrend (or 50-60 in a downtrend) often works as a pullback zone where to look for entries in the trend's direction.
- **Divergences:** if price makes a new high but the RSI doesn't, momentum is weakening. It's a warning, not a signal.

## MACD

The **MACD** compares two exponential moving averages (usually 12 and 26 periods) and shows: the MACD line (the difference between the two), the signal line (an average of the MACD, usually 9 periods) and the histogram (the difference between the two lines).

- MACD line above zero: bullish momentum; below: bearish.
- MACD/signal crossover: indicates a change of momentum, with the same limits as other crossovers.
- Like the RSI, it's useful for **divergences**.

## Bollinger Bands

They're a moving average (usually 20 periods) with two bands at **2 standard deviations** above and below. They widen with volatility and narrow in calm moments.

- **Squeeze:** calm before the storm; it often precedes an expansion, without indicating direction.
- **Price at the upper band:** in ranges it can signal an extreme; in a strong trend price can "walk" along the band.

## ATR (Average True Range)

The **ATR** measures the **average volatility** of candles (usually over 14 periods), in pips. It doesn't give direction: it tells *how much price moves*. It's probably the most useful indicator for risk management:

- **Stop distance:** a stop of 1.5-2 times the ATR avoids being hit by normal noise.
- **Comparing instruments:** GBP/JPY has a much higher ATR than EUR/USD, so it requires wider stops and smaller sizes.
- **Filter:** if the ATR is very low, the market is standing still and may not be worth trading.

:::example Stop calculated with the ATR
EUR/USD on H1 has an ATR(14) of 12 pips. You want a stop of 1.5 × ATR = 18 pips. A 4,000 account, 1% risk (40): lots = 40 ÷ (18 × 10) ≈ 0.22. If tomorrow the ATR rises to 24 pips, with the same risk the stop becomes 36 pips and lots fall to about 0.11: volatility decides the size, the money at risk stays the same.
:::

## How to combine indicators

An example of an **orderly** combination, one per family:

1. **Trend:** 50 EMA (or 200). Price above = I look only for buys.
2. **Momentum:** 14 RSI. I wait for it to drop toward 40-50 in a pullback and turn back up.
3. **Volatility:** ATR for stop and target.

All together with **support/resistance levels** read on the chart. Note the order: first structure, then indicators as confirmation.

:::warning The over-optimisation problem
Changing the parameters (RSI 9, 11, 14...) until the backtest looks good is a classic way to fool yourself: the system fits the past and fails on the future. Use standard values and few parameters.
:::

## See the indicators at work

The chart below already has an exponential moving average, the RSI and the ATR. You can change their parameters with the gear icon on the indicator (for example EMA 50 and RSI 14). Observe: in trends does price pull back toward the average? Where is the RSI when price moves off? What is the ATR in the quietest hours?

@@chart FX:EURUSD | 60 | STD;EMA,STD;RSI,STD;Average_True_Range | EUR/USD on 1 hour with EMA, RSI and ATR. Set EMA 50 and RSI 14 from the settings.

## Which indicators to avoid (at first)

- Ones you don't understand: if you don't know how it's calculated and what it measures, don't use it.
- "Miraculous" paid indicators with suspicious win rates.
- Overlaps: three oscillators together say the same thing.

## In short

- Indicators reprocess past price: they lag and don't predict.
- One per family is enough: trend (moving averages), momentum (RSI/MACD), volatility (ATR/Bollinger).
- RSI overbought/oversold doesn't mean "reversal" in strong trends.
- The ATR is precious for choosing stop distance and comparing instruments.
- First price structure, then indicators as confirmation.

## Practical exercise

1. Put a 50 EMA and a 14 RSI on EUR/USD H1. For a week note how many times price pulled back to the EMA and what happened.
2. Calculate the ATR of three pairs and compare stop and size for the same risk.
3. Look for an RSI divergence and check what price did next.

?? Which family measures the size of moves? || Trend indicators | Volatility indicators | None || 2 || ATR and Bollinger Bands measure how much price moves, not its direction.
?? RSI above 70 in a very strong trend means: || Price will surely fall | The move is strong and may continue | The broker is closed || 2 || In a strong trend the RSI can stay overbought for a long time: it's not an automatic sell signal.
?? What is the ATR mainly used for? || Predicting direction | Estimating volatility and choosing stop distance | Calculating the spread || 2 || The ATR says how much price moves on average: it's useful for sizing stop and position.
?? Using three oscillators together: || Greatly increases information | Often duplicates the same information | Is mandatory || 2 || Indicators from the same family rely on the same data and repeat each other.`
    ),

    lesson(
      "analisi-fondamentale-e-calendario",
      "Fundamental analysis and the economic calendar: what moves currencies",
      "Central banks, rates, inflation, jobs, GDP: what really matters, how to read the calendar and how to behave during news.",
      `Technical analysis tells you **what** price is doing; fundamental analysis helps you understand **why**. You don't need an economics degree: a few clear ideas are enough. And you need to know how to use the **economic calendar**, because news are the moments when the market makes its fastest moves (and carries the highest risks) for a beginner.

## At the centre of everything: central banks and rates

Every major currency has a central bank that governs its monetary policy: the **Fed** (dollar), the **ECB** (euro), the **Bank of England** (pound), the **Bank of Japan** (yen), the **RBA** (Australian dollar), the **SNB** (Swiss franc) and others. Their main tool is the **interest rate**.

The mechanism, simplified:

- **Rising rates:** attract capital (higher yields) → the currency tends to strengthen.
- **Falling rates:** make the currency less rewarding → it tends to weaken.

What really matters, though, are **expectations**, not only decisions. Markets anticipate: if everyone expects a rate hike and the bank does it, price may not move at all (it was already *priced in*). It moves when there's a **surprise**: a bigger hike than expected, or a more aggressive tone than usual in the statement.

:::key Key concept: surprises matter
Price reacts to the difference between the actual figure and what the market expected, not to the figure itself. Inflation at 3% can push a currency up if 2.8% was expected, and push it down if 3.3% was expected.
:::

### The rate differential and the carry trade

If one country has high rates and another low ones, many investors borrow in the low-rate currency (for example the yen) to invest in the high-rate one: the **carry trade**. The capital flow supports the high-yielding currency while the climate is calm. When fear arrives, these trades close suddenly and can cause abrupt moves (typically the yen strengthens).

## The economic data that matter

| Data | What it measures | Why it moves price |
|---|---|---|
| Inflation (CPI, PCE) | Rising prices | Drives rate decisions |
| Employment (US Non-Farm Payrolls, unemployment) | Health of the labour market | Strong jobs support the economy and rates |
| GDP | Economic growth | Shows the state of the economy |
| PMI | Business confidence (index above 50 = expansion) | Anticipates the economic cycle |
| Retail sales | Consumption | Signals domestic demand |
| Central bank decisions and minutes | Monetary policy | Rate expectations |

Among all, in a normal week the ones that count most are: **rate decisions, inflation and the US labour market**.

## How to read the economic calendar

The calendar (you'll find it in the [Calendar](page:calendario) section of the site) lists events with: **time**, the **currency** involved, expected **impact** (low, medium, high), and three numbers:

- **Forecast:** the value expected by analysts.
- **Previous:** the figure from the earlier period (it may be revised).
- **Actual:** the value just released.

:::example An NFP read step by step
The US employment data: forecast +180,000 jobs, previous +150,000. The release shows +250,000: well above forecast. The market reads "strong economy, the Fed won't cut soon": the dollar tends to rise, gold (which pays no interest) to fall. If +90,000 had come out, you'd see the opposite. And if +185,000 came out (close to the forecast) price would probably move little.
:::

Note that times on the site are shown in the time zone of the chosen language (Italian time on the Italian site, UTC on the English one): always check the label.

## How price behaves during news

During a high-impact announcement, things often happen that surprise beginners:

- **The spread widens** considerably for a few seconds.
- **Price jumps** in one direction and then often **reverses** (*whipsaw*), because algorithms and pending orders react in the first instant, then the market "digests" the meaning.
- **Slippage** can make your stop execute at a worse price.
- **Stops can be "collected"** by short, violent moves.

## How to behave (as a beginner)

1. **Check the calendar every morning** and note the high-impact events for the currency you trade.
2. **Don't keep risky positions open** ahead of an announcement, or reduce size.
3. **Don't place pending orders "straddling"** the news hoping for a direction.
4. **Wait 15-30 minutes** after the announcement: when the first move has calmed down, structure becomes readable again.
5. **Look at the context:** does the figure confirm or contradict the current trend?

:::warning "Buying the news" is not a plan
Many beginners try to guess the direction before the announcement, or chase the first jump. It is, in effect, a coin-toss bet with a huge spread. If you don't have a strategy tested on news, the best trade is often not to trade.
:::

## Sentiment: risk-on and risk-off

Markets swing between phases of **risk appetite** (*risk-on*: people buy stocks and "risky" currencies like AUD and NZD) and phases of **aversion** (*risk-off*: they look for havens like the dollar, yen, Swiss franc and gold). Understanding which phase we're in gives an excellent compass: for example in risk-off a rise in AUD/JPY is less likely.

## Combining fundamental and technical

A sensible approach for a beginner: use **fundamentals as context** (which of the two currencies is stronger? are there events coming?) and **technicals for timing** (levels, entry, stop). For example: ECB more restrictive than the Fed → context favourable to the euro; I look for buys on EUR/USD on pullbacks toward supports, avoiding the hours before key events.

## In short

- Central banks and interest rates are the main engine of currencies.
- What counts is the surprise relative to expectations, not the figure itself.
- In the calendar look at forecast, previous and actual, as well as impact.
- During news, spread, slippage and lightning reversals increase: lots of risk, little advantage for the beginner.
- Fundamentals for context, technicals for timing.

## Practical exercise

1. Every morning for a week note in your journal the high-impact events for USD and EUR.
2. After the most important announcement write: forecast, actual, price reaction in the first 5 minutes and after 1 hour.
3. Explain in three lines why price moved that way.

?? What moves price on an economic data release? || The number itself, always | The difference between the actual figure and expectations | The time of publication || 2 || The market prices expectations: the surprise generates the move.
?? A rate hike already expected by the market: || Always makes the currency rise a lot | May not move price because it's already priced in | Is impossible || 2 || If everyone expects it, it's already in the price: surprises matter.
?? What often happens to the spread during high-impact news? || It goes to zero | It widens | It never changes || 2 || Liquidity drops and providers widen their margins for a few seconds.
?? In risk-off, which currencies tend to be sought? || AUD and NZD | The dollar, yen and Swiss franc | Only exotic currencies || 2 || They are the classic safe-haven currencies in moments of fear.`
    ),

    lesson(
      "correlazioni-e-sessioni-di-mercato",
      "Sessions and correlations: when to trade and what not to duplicate",
      "The hours when forex really moves, the best pairs for each session, and how correlations can double your risk without you noticing.",
      `Two concepts that beginners neglect and that make an enormous difference: **when** to trade (sessions) and **what** to trade together (correlations). The first helps you choose the moments with more movement and lower costs. The second stops you doubling your risk without noticing, by opening three trades that are, in fact, the same one.

## The four sessions

The market "passes the baton" through the world's financial centres. The times are indicative (London time) and shift a little with daylight saving:

| Session | Time (London time, indicative) | Characteristics |
|---|---|---|
| Sydney | 22:00 – 07:00 | Low volume, higher spreads, contained moves |
| Tokyo (Asia) | 00:00 – 09:00 | Medium volatility; pairs with JPY, AUD, NZD more active |
| London | 08:00 – 17:00 | The most important session: most of the volume, often the first directional move of the day |
| New York | 13:00 – 22:00 | High volatility, US data releases, strong activity on USD pairs |

### The overlaps

The best moments are the **overlaps**, when two sessions are open together:

- **London + New York (about 13:00-17:00 London time):** the period with the most volume and liquidity: low spreads, wide moves. It's the favourite moment of many traders.
- **Tokyo + London (about 08:00-09:00):** short, but often with interesting moves.

:::key Practical rule
If you're starting out, concentrate trading in **a single window** (for example between 8 and 11, or between 13 and 16). You get better at reading the market's behaviour at that hour and you reduce hours in front of the screen, which is also a protection against stress and overtrading.
:::

## The best pairs per session

| Session | Typically most suitable pairs |
|---|---|
| Asia | USD/JPY, AUD/USD, NZD/USD, AUD/JPY |
| London | EUR/USD, GBP/USD, EUR/GBP, USD/CHF |
| New York | EUR/USD, GBP/USD, USD/CAD, USD/JPY |

It's not a rigid rule: it serves to choose the pairs that at that hour have **more movement and lower spreads**. Trading EUR/GBP at three in the morning, for example, means waiting for a move that will probably only arrive in the morning.

## The moments to avoid

- **Friday close and Monday open:** wide spreads and "gaps".
- **The rollover hours (around 22:00 London time):** abnormal spreads for a few minutes.
- **Holidays** of the big centres (Christmas, New Year, US or UK holidays): thin liquidity.
- **Right before and after high-impact announcements,** as seen in the previous lesson.

## Correlations

**Correlation** measures how similarly two instruments move. It ranges from **+1** (always move in the same direction) to **-1** (always in opposite directions); near 0 there's no relationship.

Classic examples:

- **EUR/USD and GBP/USD:** high positive correlation. They often rise and fall together, because both are "against the dollar".
- **EUR/USD and USD/CHF:** high negative correlation. When the euro rises against the dollar, the dollar tends to fall against the franc.
- **AUD/USD and NZD/USD:** high positive correlation (similar economies and commodities).
- **USD/CAD and the oil price:** Canada is a big exporter; rising oil tends to strengthen the CAD, so push USD/CAD down.
- **Gold (XAU/USD) and the dollar:** often an inverse relationship: strong dollar, weak gold.

### Why it concerns you: doubled risk

:::example The trap of the "different" positions
You buy EUR/USD, you buy GBP/USD and you buy AUD/USD, each risking 1%. It feels like you're diversifying across three trades. In reality all three are, in large part, **the same bet: a weak dollar**. If the dollar suddenly strengthens, you could lose 3% of the account in one go, not 1%.
:::

How to protect yourself:

1. **Before opening a second trade**, ask yourself: "is it the same idea as the first, on another symbol?"
2. **Count the total correlated risk**: if two trades are highly correlated, treat them as one and halve the risk of each.
3. **Look for real diversification**: trades on currencies not tied to the same idea (for example one on the dollar, another on the yen against the euro).
4. **Remember that correlations change** over time and in moments of stress tend to rise (everything moves together).

:::warning Beware of crosses
In crosses like EUR/JPY or GBP/JPY you're exposed to two currencies. If at the same time you're long EUR/USD and long USD/JPY, you're partly repeating the same idea or cancelling one side with the other. Draw on paper the currencies you buy and the ones you sell: it helps you see net exposure.
:::

## The dollar as "glue": the DXY

The **Dollar Index (DXY)** measures the dollar against a basket of currencies (mainly euro, yen, pound). It's a good indicator of sentiment on the dollar: if the DXY rises strongly, almost all pairs with USD as the quote currency (EUR/USD, GBP/USD, AUD/USD) tend to fall. Looking at it gives you the "temperature" of the dollar before deciding.

## Compare two correlated pairs

Open two charts side by side: EUR/USD and USD/CHF. Over the same time interval, when one rises the other tends to fall. Then try changing the symbol on the first chart to GBP/USD and watch how it moves together with EUR/USD.

@@chart FX:EURUSD | 60 | | EUR/USD on 1 hour.

@@chart FX:USDCHF | 60 | | USD/CHF on 1 hour, correlated in the opposite direction to EUR/USD.

## A small operating protocol

Before trading each day, in five minutes:

1. Which session is it and which pair do I choose?
2. Are there important announcements in the next few hours?
3. How is the dollar (DXY) and the general sentiment (risk-on or risk-off)?
4. Do I already have correlated open positions?
5. Is the total risk, adding up the correlated ones, within my limit?

## In short

- The main sessions are Sydney, Tokyo, London and New York; the London-New York overlap is the most liquid moment.
- Choose a time window and pairs suited to that hour.
- Correlation ranges from +1 to -1: EUR/USD and GBP/USD often move together, EUR/USD and USD/CHF in opposite directions.
- Correlated positions double risk: treat them as one.
- The DXY gives the temperature of the dollar; correlations change over time.

## Practical exercise

1. For a week note at what time, within your window, EUR/USD moves most and with what spread.
2. Compare the EUR/USD, GBP/USD and USD/CHF charts on H1 for a day: how many times did they move the same way (or opposite)?
3. Build a table of your favourite pairs with the currencies they buy and sell: spot the overlaps.

?? When is there usually the most liquidity in forex? || During the London-New York overlap | At 3 in the morning | At the weekend || 1 || With two major sessions open volume is at its maximum and spreads at their minimum.
?? EUR/USD and GBP/USD are generally: || Strongly positively correlated | Strongly negatively correlated | Completely independent || 1 || Both are "against the dollar", so they often move in the same direction.
?? Why do three correlated trades double the risk? || Because they are the same idea on different symbols | Because they cost more | Because brokers ban them || 1 || If the idea is wrong, all three lose together.
?? What does the DXY measure? || The dollar against a basket of currencies | Gold | The volatility of the euro || 1 || It's an index of dollar strength against a basket of major currencies.`
    ),
  ],
};
