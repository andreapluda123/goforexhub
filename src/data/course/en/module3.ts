import type { CourseModule } from "../types";

export const module3: CourseModule = {
  title: "Module 3 — Timing and trading models",
  summary: "Sessions, killzones, daily bias and a complete entry model with stop, target and a written plan.",
  lessons: [
    {
      slug: "sessions-and-killzones",
      title: "Sessions and killzones: when to trade",
      summary: "The time windows in which the ICT approach looks for setups, and how to translate them to your time zone.",
      minutes: 7,
      blocks: [
        { h: "Why time matters", p: [
          "Volatility is not evenly distributed: it concentrates at the London and New York opens. Trading when there is movement improves spreads and the chance of reaching your target; trading in a dead market produces entries that go nowhere."] },
        { h: "The killzones (indicative times, New York time, ET)", ul: [
          "Asia: about 20:00-00:00, a range phase that creates the highs and lows to be swept",
          "London: about 02:00-05:00, often the first directional move of the day",
          "New York: about 07:00-10:00, overlap with London and US macroeconomic data",
          "London close: about 10:00-12:00, possible retracements"] },
        { h: "Translating to your time zone", p: [
          "When the US and Europe are both on daylight saving time (or both on standard time), New York is 5 hours behind London: the London killzone is about 07:00-10:00 London time, and the New York one about 12:00-15:00 London time. For Central Europe add one hour. In the weeks when the clock changes don't coincide, the difference is 4 hours: always check."] },
        { h: "The economic calendar", p: [
          "Many killzones contain major announcements. Before trading check the site's economic calendar: if there is a high-impact event, decide in advance whether to stay out, reduce size or trade only after the initial reaction."] },
        { h: "Exercise", ul: [
          "Pick a single killzone and stick to it for 30 days",
          "Record how many valid setups appear per day: almost always fewer than one"] },
      ],
    },
    {
      slug: "power-of-3",
      title: "Power of 3: accumulation, manipulation, distribution",
      summary: "The conceptual model that describes a typical day in three phases, and how to use it without forcing it.",
      minutes: 7,
      blocks: [
        { h: "The three phases", ul: [
          "Accumulation: price consolidates in a range (typically in the Asian session)",
          "Manipulation: a false move in one direction, sweeping the liquidity on one side (often at the London open)",
          "Distribution: the real move, in the direction opposite to the manipulation, carrying price towards the target"] },
        { h: "How it reads on the chart", p: [
          "If price makes a false move up beyond the Asian high and then returns and breaks down, the model suggests the day's direction is bearish. In ICT language this move is also called a 'Judas swing'."] },
        { h: "The key limit", p: [
          "It is a descriptive model: many days don't follow it. Some days are pure trend from the open, others stay in a range all day. Before turning it into rules you must measure how often, on your instrument and in your period, the model shows up."] },
        { h: "Exercise", ul: [
          "For 40 days classify each day: full model, trend only, range only, other",
          "Calculate the percentage of days on which the model occurred: it is your basis for deciding whether to use it"] },
      ],
    },
    {
      slug: "daily-bias",
      title: "How to build the daily bias",
      summary: "A simple, repeatable method to decide whether to look for buys or sells before the open.",
      minutes: 8,
      blocks: [
        { h: "What bias is", p: [
          "Bias is the preferred direction you expect from price during the day. It is not a certain forecast: it is the filter that tells you to look only for buys, only for sells, or to stay out."] },
        { h: "A five-step procedure", ul: [
          "1. Structure on the Daily and H4: bullish trend, bearish trend or range?",
          "2. Is price in premium or discount relative to the last major range?",
          "3. Which liquidity levels are close (yesterday's high and low, the week's high and low)?",
          "4. Which areas of interest lie above and below (higher-timeframe order blocks and FVGs)?",
          "5. Are there important announcements today? If so, when?"] },
        { h: "How to turn it into a rule", p: [
          "Example: Daily bullish, price in discount relative to the weekly range, yesterday's high as liquidity above. Bullish bias: you look for buys after a sweep of the Asian low. If one of the conditions is missing, the bias becomes neutral and you don't trade."] },
        { h: "Typical mistake", p: [
          "Changing the bias mid-day after one contrary candle. If the conditions you wrote haven't changed, the bias stays. If the structure on the timeframe you chose changes, you redefine it, but you write it in your journal."] },
        { h: "Exercise", ul: [
          "Every evening write tomorrow's bias and the conditions behind it",
          "The following evening check: right, wrong or neutral. After 30 days you have a statistic on your bias"] },
      ],
    },
    {
      slug: "sweep-mss-fvg-model",
      title: "Trading model: sweep, MSS and FVG entry",
      summary: "A complete setup step by step, from conditions to exit plan, to be tested before use.",
      minutes: 11,
      blocks: [
        { h: "Overview", p: [
          "This model combines the concepts seen so far. Note: it is a teaching example to learn how to write precise rules. It is not a strategy proven to be profitable: it must be tested with the method in module 4."] },
        { h: "Conditions, in order", ul: [
          "1. Daily bias defined (for example bullish) and a killzone active",
          "2. Price sweeps a sell-side liquidity level (for example the low of the Asian range) and returns",
          "3. On the execution timeframe (M5 or M15) a market structure shift (MSS) appears in the direction of the bias, with strong candles",
          "4. The move leaves a fair value gap (or an order block)",
          "5. Wait for the retracement into the FVG, ideally in the discount zone or OTE",
          "6. Enter at market or with a limit order, with confirmation on the lower timeframe if you want fewer false signals"] },
        { h: "Stop loss and target", ul: [
          "Stop: below the low of the sweep (in the bullish case), with a small buffer for the spread",
          "First target: the last internal swing high or the equilibrium of the range",
          "Final target: the next buy-side liquidity (previous day's or week's high)",
          "Minimum ratio: don't enter if the risk/reward to the first target is below 1:2"] },
        { h: "When not to enter", ul: [
          "If the MSS happens without a real sweep first",
          "If the target is too close relative to the stop",
          "If less than half an hour remains before a high-impact announcement",
          "If you have already hit the maximum daily loss"] },
        { h: "Write it as a rule", p: [
          "Every item above must become a sentence you can verify with yes or no. 'A move with strong candles' is not one; 'a candle with a body larger than 1.5 times the ATR that closes beyond the swing' is. This precision is what lets you test the model and, in module 5, automate it."] },
      ],
    },
    {
      slug: "trade-management",
      title: "Trade management: stops, targets and partial exits",
      summary: "How to size, how to protect and when to exit, with rules decided before entering.",
      minutes: 8,
      blocks: [
        { h: "Size comes from risk", p: [
          "Decide how much you are willing to lose (for example 0.5-1% of the account), then calculate the lots from the stop distance. You will find the method and a calculator in the dedicated position size guide."] },
        { h: "Exits", ul: [
          "Partial exit at the first target (for example close 50%) to reduce emotional risk",
          "Stop to breakeven after the first target: you protect capital but risk being stopped out before the real move",
          "Trailing stop below subsequent swings: you let profits run but give back part of the gain"] },
        { h: "There is no perfect exit", p: [
          "Moving the stop to breakeven too early reduces the win rate. Never moving it increases breakevens that turn into losses. Choose a rule, test it on at least 50 trades and don't change it midway."] },
        { h: "Daily and weekly risk", ul: [
          "Maximum daily loss (for example 2%): once reached, you stop",
          "Maximum number of trades per day (for example 2 or 3)",
          "Maximum weekly loss, beyond which you take a break and review your journal"] },
        { h: "Exercise", ul: [
          "Write your management rules on a sheet: size, stop, target, partials and limits",
          "Print it and keep it in front of you while you trade"] },
      ],
    },
    {
      slug: "trading-plan-and-checklist",
      title: "Trading plan and pre-trade checklist",
      summary: "Turning everything into an operating document and a ten-second checklist to use before every entry.",
      minutes: 7,
      blocks: [
        { h: "What a plan contains", ul: [
          "Instruments traded and hours",
          "Entry conditions written in a verifiable way",
          "Risk management: percentage per trade, daily and weekly limits",
          "Exit and trade-management rules",
          "What to do after a losing streak"] },
        { h: "Pre-trade checklist (example)", ul: [
          "Is today's bias defined and is this entry consistent with it?",
          "Am I in a killzone with no imminent announcements?",
          "Was there a liquidity sweep and an MSS?",
          "Is the stop where it invalidates the idea, not where it suits me?",
          "Is the risk/reward at least 1:2?",
          "Do I still have daily risk budget left?"] },
        { h: "The journal", p: [
          "Every trade must be recorded with screenshots before and after, reason for entry, result in R and a note on your emotional state. Without data you can't know whether your approach works or whether you were just lucky (or unlucky)."] },
        { h: "Exercise", ul: [
          "Write your plan on one page and the checklist in ten lines at most",
          "For two weeks, for every trade, tick the checklist before entering"] },
      ],
    },
  ],
};
