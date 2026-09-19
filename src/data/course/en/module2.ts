import type { CourseModule } from "../types";

export const module2: CourseModule = {
  title: "Module 2 — SMC and ICT concepts",
  summary: "Liquidity, order blocks, fair value gaps, premium and discount: operational definitions, how to spot them and where they fail.",
  lessons: [
    {
      slug: "liquidity-and-stop-hunts",
      title: "Liquidity: buy-side, sell-side and sweeps",
      summary: "Why price tends to reach the levels where stops accumulate, and how to recognise a sweep.",
      minutes: 9,
      blocks: [
        { h: "What liquidity is", p: [
          "To buy or sell a large amount you need someone on the other side. Orders cluster in predictable places: traders' stop losses sit above recent highs (for those who are short) and below recent lows (for those who are long). These orders are 'liquidity': fuel for large participants who need to execute significant size.",
          "It is a plausible explanation of why price often 'goes to take' the obvious highs and lows. It is a hypothesis, not a law: always remember that."] },
        { h: "Buy-side and sell-side", ul: [
          "Buy-side liquidity: above the highs (sellers' stops and buyers' breakout orders)",
          "Sell-side liquidity: below the lows (buyers' stops and sellers' breakout orders)"] },
        { h: "Where it accumulates", ul: [
          "Equal highs and equal lows: two or more highs (or lows) at almost the same level",
          "Previous day, week and month highs and lows",
          "Session highs and lows (for example the Asian range)",
          "Round numbers and heavily touched trendlines"] },
        { h: "The sweep", p: [
          "A sweep (or 'stop hunt') happens when price pierces a liquidity level with its wick and then returns, closing on the opposite side. Unlike a real break, the candle closes back inside the range.",
          "A sweep alone is not a signal. It becomes interesting when followed by a market structure shift (MSS) in the opposite direction, as we will see in the trading model of module 3."] },
        { h: "Beware of false signals", p: [
          "Not every break is a sweep. Often price pierces a level and keeps going. A liquidity level is an area where you expect activity, not a guarantee of reversal."] },
        { h: "Exercise", ul: [
          "On M15 highlight the previous day's highs and lows and the Asian range for 20 days",
          "Count how many times price swept them during London or New York, and how many times it continued",
          "Write down the percentage: it is your statistical base, not a feeling"] },
      ],
    },
    {
      slug: "order-block",
      title: "Order block: definition, use and limits",
      summary: "What an order block is, how to identify it without too much subjectivity, and why it is not a guaranteed bounce.",
      minutes: 9,
      blocks: [
        { h: "Definition", p: [
          "An order block is, in its most common version, the last opposite candle before an impulsive move that broke structure. A bullish order block is the last bearish candle before a strong rally; a bearish order block is the last bullish candle before a strong drop.",
          "The idea is that many orders were placed in that zone, and that price, when it returns, may react."] },
        { h: "How to identify it in a repeatable way", ul: [
          "Find an impulsive move with large candles that breaks a swing (BOS or MSS)",
          "Go back to the opposite candle that originated it",
          "Mark the zone: from the high to the low of the candle, or from the body, decided in advance",
          "Check whether the move also left a fair value gap: many consider it a confirmation of strength"] },
        { h: "How it is used", p: [
          "You wait for price to return to the zone and look for confirmation on the lower timeframe (for example a small MSS) before entering, with the stop beyond the zone. The target is usually the next swing or a liquidity area."] },
        { h: "Honest limits", ul: [
          "The definition has many variants (body, wick, single candle or group): two traders draw different zones",
          "Every chart has dozens of past order blocks, and in hindsight you always find one that 'worked': it is selection bias",
          "Many zones are crossed with no reaction: a stop loss is indispensable"] },
        { h: "Exercise", ul: [
          "Write your precise definition of an order block in three lines",
          "Apply it mechanically to 50 historical cases, without picking the best ones",
          "Record: reaction, cross-through or partial mitigation. That is the real statistic"] },
      ],
    },
    {
      slug: "fair-value-gap",
      title: "Fair Value Gap (imbalance)",
      summary: "How a fair value gap forms, how to measure it and how to handle it in a trading plan.",
      minutes: 8,
      blocks: [
        { h: "Definition", p: [
          "A fair value gap (FVG), also called an imbalance, is an area of inefficiency in a three-candle sequence: the stretch of price that the second, very large candle crossed, leaving a 'void' between the first and the third.",
          "Bullish FVG: the high of candle 1 is lower than the low of candle 3. The zone between the two is the gap. Bearish FVG: the low of candle 1 is higher than the high of candle 3."] },
        { h: "Why it matters", p: [
          "The hypothesis is that such a fast move left unexecuted orders, and that price tends to come back to 'fill' at least part of that area. In practice a return is often observed, but not always and not all the way."] },
        { h: "Using the FVG", ul: [
          "As an entry area: wait for the return into the gap in the direction of the move (mitigation)",
          "As confirmation: an FVG created by the move that breaks structure strengthens the setup",
          "As a target: an unfilled opposite FVG is a possible magnet for price"] },
        { h: "Points of attention", ul: [
          "Ignore gaps that are too small relative to volatility (for example below a fraction of ATR)",
          "An FVG against the higher-timeframe trend carries less weight",
          "On some instruments spreads and broker differences change the shape of the candles: always use the same data"] },
        { h: "Exercise", ul: [
          "Using the three-candle rule, mark all the FVGs of the last week on M15",
          "Calculate how many were filled at least 50%, and how quickly",
          "Repeat on three different pairs: results vary a lot and show you how unstable every 'rule' is"] },
      ],
    },
    {
      slug: "premium-discount-ote",
      title: "Premium, discount and equilibrium",
      summary: "Splitting the range in half to see whether price is expensive or cheap, and the concept of optimal trade entry.",
      minutes: 7,
      blocks: [
        { h: "The reference range", p: [
          "Take the last significant move, from low to high (or vice versa), and split it in half with a tool such as Fibonacci. The midpoint is the equilibrium (50%)."] },
        { h: "Premium and discount", ul: [
          "Above 50%: premium, an 'expensive' zone where, with a bearish view, you look for sells",
          "Below 50%: discount, a 'cheap' zone where, with a bullish view, you look for buys"] },
        { h: "Optimal Trade Entry (OTE)", p: [
          "In the ICT approach the OTE is the retracement zone between 62% and 79% of the move (with 70.5% often given as the central level). These are Fibonacci levels chosen because they often coincide with a good risk/reward: short stop, long target.",
          "There is no evidence that these specific levels have more predictive power than others; their practical merit is giving a clear, repeatable entry criterion."] },
        { h: "Practical rule", p: [
          "Avoid buying in premium and selling in discount, unless you are deliberately trading a reversal. This filter removes many low-quality entries."] },
        { h: "Exercise", ul: [
          "For 30 historical setups note whether the entry was in premium or discount relative to the H4 range",
          "Compare the average result (in R) of the two groups: is there a difference?"] },
      ],
    },
    {
      slug: "breaker-and-mitigation-block",
      title: "Breaker block and mitigation block",
      summary: "Order block variants: what they are, when they appear and how not to overcomplicate things.",
      minutes: 6,
      blocks: [
        { h: "Breaker block", p: [
          "An order block that gets broken (price crosses it and closes beyond) can become a breaker: the zone changes role and, if retested from the other side, acts as resistance instead of support (or vice versa). It is the SMC-language equivalent of the classic 'broken support turns into resistance'."] },
        { h: "Mitigation block", p: [
          "It is similar, but it comes from a move that fails to create a new extreme: the zone where losing positions concentrate, which price may return to test in order to 'mitigate' the losses. In practice the distinction from a breaker is subtle and often subjective."] },
        { h: "Advice", p: [
          "Don't multiply concepts. Many beginners get lost distinguishing order block, breaker, mitigation, rejection block, propulsion block. Mastering structure, liquidity, order blocks and FVGs is enough to build a complete plan. Variants are added only if the data show they improve the result."] },
        { h: "Exercise", ul: [
          "Take the 50 order blocks from the previous test and mark how many were broken",
          "For the broken ones, check whether a return to the zone produced a reaction from the opposite side"] },
      ],
    },
  ],
};
