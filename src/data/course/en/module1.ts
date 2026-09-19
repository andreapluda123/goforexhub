import type { CourseModule } from "../types";

export const module1: CourseModule = {
  title: "Module 1 — Market structure",
  summary: "The foundations: how to read a chart objectively, with no indicators, before talking about ICT or SMC.",
  lessons: [
    {
      slug: "market-structure",
      title: "Market structure: swings, highs and lows",
      summary: "What swing highs and swing lows are, and how to read a trend by looking at price alone.",
      minutes: 8,
      blocks: [
        { h: "Why we start with structure", p: [
          "Every ICT/SMC concept (order blocks, fair value gaps, liquidity) only makes sense inside a correct reading of structure. If you can't say what phase price is in, no setup will save you: it will just be a drawing on a chart.",
          "Structure is the sequence of price turning points. It is an objective method: you look at what price has done, not at what it 'should' do."] },
        { h: "Swing highs and swing lows", p: [
          "A swing high is a high with lower highs on both its left and right. A swing low is a low with higher lows on both sides. In practice: the middle candle of a group (often 3 or 5 candles) has the highest high, or the lowest low, of its neighbours.",
          "How many candles you consider changes the sensitivity: with 2 candles per side you get many swings (noise), with 5-10 you get few but significant ones. There is no right value: choose it per timeframe and use it consistently."] },
        { h: "Uptrend, downtrend and range", ul: [
          "Uptrend: a sequence of higher highs (HH) and higher lows (HL)",
          "Downtrend: a sequence of lower highs (LH) and lower lows (LL)",
          "Range: price oscillates between a high and a low without making lasting new extremes"] },
        { h: "Internal and external structure", p: [
          "In SMC practice we distinguish the major structure (the important swings of the higher timeframe) from the internal one (the smaller moves inside the leg). A pullback in the major uptrend can be, on a lower timeframe, a small downtrend. Knowing which level you are looking at avoids a lot of confusion."] },
        { h: "Exercise", ul: [
          "Open an H4 chart of a major pair and mark the swings by hand, using 5 candles per side",
          "Write next to each one: HH, HL, LH or LL",
          "State the current structure (bullish, bearish or range) and the level that, if broken, would invalidate it",
          "Repeat on 10 other historical points and check whether your reading 'in hindsight' was consistent"] },
      ],
    },
    {
      slug: "bos-and-choch",
      title: "Break of Structure and Change of Character",
      summary: "When structure continues (BOS) and when it changes (CHoCH or MSS): operational definitions without ambiguity.",
      minutes: 9,
      blocks: [
        { h: "Break of Structure (BOS)", p: [
          "A BOS is the break of the previous swing in the direction of the trend. In an uptrend, when price closes above the last swing high, you have a bullish BOS: structure is confirmed and a new higher high is forming.",
          "A BOS tells you the trend continues. It is not an entry signal on its own: it is information about context."] },
        { h: "Change of Character (CHoCH) and Market Structure Shift (MSS)", p: [
          "A CHoCH is the first break in the direction opposite to the current trend: in an uptrend, the break of the last higher low. In ICT language this is called a Market Structure Shift (MSS), with the same underlying meaning.",
          "A CHoCH does not mean the trend is over: it means the uptrend has lost its main feature (higher lows). What follows can be a range, a correction or a real reversal."] },
        { h: "Body or wick?", p: [
          "A rule to choose and never change: does a break count only if a candle closes beyond the level (close break), or is it enough for the wick to pierce it? With a close break you get fewer false signals but enter later. When in doubt, to begin with, use the close of the body."] },
        { h: "Common mistakes", ul: [
          "Calling every small internal break a CHoCH without looking at the higher timeframe",
          "Confusing a liquidity sweep (wick beyond the level and a return) with a real break",
          "Trading a CHoCH against the higher-timeframe trend without further confirmation"] },
        { h: "Exercise", ul: [
          "On an H1 chart mark 10 BOS and 10 CHoCH according to your written rule",
          "For each CHoCH note what happened in the following 20 candles: reversal, range or trend resumption?",
          "Count how often the CHoCH led to a real reversal. The number will surprise you and teach you caution"] },
      ],
    },
    {
      slug: "multi-timeframe-analysis",
      title: "Multi-timeframe analysis: top-down",
      summary: "How to use different timeframes for direction, area and entry without getting confused.",
      minutes: 8,
      blocks: [
        { h: "The top-down idea", p: [
          "Each timeframe tells a different part of the story. The higher timeframe shows context and direction; the middle one the area of interest; the lower one the precise entry moment. The principle is simple: big picture first, detail after."] },
        { h: "An example ladder", ul: [
          "Context: Daily or H4, for the major structure and the bias",
          "Area: H1 or M30, to find the zone where you would like to trade",
          "Entry: M15, M5 or M1, for confirmation and a tight stop loss"] },
        { h: "The ratio rule", p: [
          "A ratio of about 4 to 1 (or at most 6 to 1) between one timeframe and the next keeps the charts coherent. Jumping from Daily to M1 gives too much contradictory information."] },
        { h: "What happens when timeframes conflict", p: [
          "If the Daily is bearish and M15 is making a bullish CHoCH, the lower-timeframe signal goes against the context. You can decide not to trade, to reduce size, or to treat it as just a pullback. What matters is knowing it before you enter."] },
        { h: "Exercise", ul: [
          "Pick a pair and write in three lines: Daily structure, H1 area of interest, M15 entry condition",
          "Review the chart after 24 hours and judge whether your read was correct",
          "Repeat for 20 consecutive days: it is the fastest way to learn to read context"] },
      ],
    },
    {
      slug: "trend-range-market-phases",
      title: "Trend, range and market phases",
      summary: "Recognising which phase you are in completely changes which kind of setup makes sense.",
      minutes: 7,
      blocks: [
        { h: "The market alternates phases", p: [
          "Price moves from expansion phases (fast directional moves) to consolidation (range) and retracement. Many mistakes come from applying a trend setup in a range, or a range setup in a trend."] },
        { h: "How to recognise a range", ul: [
          "Price bounces several times between two levels without a clean break",
          "Candles have long wicks and small bodies",
          "Volatility (ATR) is falling compared with previous weeks"] },
        { h: "Expansion, retracement, continuation", p: [
          "A typical cycle: strong expansion, retracement of part of the move, then continuation or reversal. ICT/SMC approaches try to identify the retracement in which to enter with the previous move."] },
        { h: "When not to trade", p: [
          "Deciding to do nothing is a trade in its own right. If structure is confusing, context is unclear, or a major announcement is coming up in the economic calendar, staying out protects your capital."] },
        { h: "Exercise", ul: [
          "Classify the last 60 days of a pair as trend days, range days and retracement days",
          "Compare the classification with the average size of moves (in pips) of each day type",
          "Note how many 'textbook' setups there would have been in each phase"] },
      ],
    },
  ],
};
