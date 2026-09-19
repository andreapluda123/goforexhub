import type { CourseModule } from "../types";

export const module4: CourseModule = {
  title: "Module 4 — Validating what you learn",
  summary: "Backtesting, statistics and an honest lesson on the evidence for (and against) ICT and SMC. This is the module that separates people who learn from people who fool themselves.",
  lessons: [
    {
      slug: "manual-backtesting",
      title: "Manual backtesting without fooling yourself",
      summary: "How to test a setup by hand on historical charts while avoiding the biases that make any method look like a winner.",
      minutes: 9,
      blocks: [
        { h: "Why test", p: [
          "On social media every method seems to work, because only the successful examples get shown. The only way to know whether a setup has an edge is to measure it over many cases, recorded with rules fixed in advance."] },
        { h: "Procedure", ul: [
          "Write the entry, stop and target rules before looking at the data",
          "Scroll the historical chart candle by candle hiding the future (with the replay function or by covering the screen)",
          "When the conditions occur, record the trade: entry, stop, target, result in R",
          "Don't skip the uncomfortable cases and don't change the rules while testing",
          "Collect at least 100 trades over different periods (trend, range, high and low volatility)"] },
        { h: "Biases to avoid", ul: [
          "Look-ahead: seeing what follows and 'recognising' the setup in hindsight",
          "Selection: recording only the good-looking setups",
          "Overfitting: tweaking the rules until the past fits, then discovering it doesn't work on the future",
          "Ignored costs: spread, commissions and slippage reduce every trade, especially on low timeframes",
          "Small sample: 20 trades tell you nothing"] },
        { h: "Splitting the data", p: [
          "Use one part of the data to develop the rules and another, never looked at, to verify them. If the result collapses on the second sample, the rules were fitted to noise."] },
        { h: "Exercise", ul: [
          "Test the module 3 model on 100 historical trades of one pair",
          "Subtract 1 pip of cost from every trade and recalculate the result",
          "Repeat on another period and another pair, without changing the rules"] },
      ],
    },
    {
      slug: "trader-statistics",
      title: "The statistics that matter: R, expectancy and drawdown",
      summary: "How to read a system's results: R multiples, expectancy, profit factor, drawdown and sample uncertainty.",
      minutes: 10,
      blocks: [
        { h: "Measuring in R", p: [
          "R is the initial risk of a trade. If you risk 50 euros, a 100-euro win is +2R and a 50-euro loss is -1R. Measuring in R makes trades of different sizes, and different systems, comparable."] },
        { h: "Expectancy", p: [
          "Expectancy = (win rate x average win in R) - (loss rate x average loss in R). If it is positive, on average each trade earns that many R. Example: 40% wins with an average win of 2.5R and an average loss of 1R gives 0.4 x 2.5 - 0.6 x 1 = +0.4R per trade."] },
        { h: "Other measures", ul: [
          "Profit factor: sum of gains divided by the sum of losses (in absolute value). Above 1 it means it makes money, but very high values on little data are suspicious",
          "Maximum drawdown: the largest drop from the equity peak. It helps you understand whether you could endure it",
          "Losing streaks: longer than you imagine. With a 40% win rate, a run of 8-10 losses in a row is possible"] },
        { h: "Sample uncertainty", p: [
          "On 100 trades with an observed win rate of 50%, the standard error is about 5 points: the true rate could lie, with good probability, between 40% and 60%. Little data produces unstable numbers: don't celebrate or despair after 20 trades."] },
        { h: "Monte Carlo simulation (the idea)", p: [
          "Take your trades in R, shuffle their order many times and observe how many different drawdowns can arise from the same results. It shows the realistic range of what you might experience, not just the lucky or unlucky historical sequence."] },
        { h: "Exercise", ul: [
          "Calculate in a spreadsheet win rate, average R of wins, average R of losses and expectancy of your last 100 trades (even on demo)",
          "Calculate the maximum drawdown in R and the longest losing streak"] },
      ],
    },
    {
      slug: "ict-smc-evidence-and-limits",
      title: "What we really know about ICT and SMC: evidence and limits",
      summary: "A critical lesson: what is plausible, what is unproven, and how to use these concepts with a scientific attitude.",
      minutes: 8,
      blocks: [
        { h: "What the evidence says", p: [
          "ICT and SMC are sets of concepts spread mainly by educators and online communities. As far as is publicly known, there are no independent, rigorous studies showing a statistical edge for their setups, after costs and in samples outside the development period. Academic studies on technical analysis in general give mixed results and often an edge that shrinks or disappears with transaction costs."] },
        { h: "Why they can seem effective", ul: [
          "They are flexible concepts: almost every chart contains an order block or FVG that 'worked', if you look in hindsight",
          "Survivorship bias: those who succeed show it, those who lose stay quiet",
          "Many concepts are new versions of classic ideas (support and resistance, supply and demand, stop hunting), which often work as a description of the past",
          "Price reacts to obvious levels simply because many traders watch the same levels"] },
        { h: "What remains useful", ul: [
          "A precise vocabulary to describe structure and context",
          "Discipline: bias, hours, entry and stop rules defined in advance",
          "A way of thinking about risk: stops where the idea is invalidated, targets at liquidity",
          "Concepts that can be formalised and tested, as we'll see in module 5"] },
        { h: "How to use them honestly", ul: [
          "Treat them as hypotheses to verify, not truths",
          "Test every rule on your own data, with realistic costs",
          "Be wary of anyone promising high win rates or guaranteed returns",
          "Start with a demo account or a small size: the cost of learning must stay sustainable"] },
        { h: "Note", p: [
          "ICT is a term referring to the materials of Michael Huddleston (Inner Circle Trader). This course is an independent educational summary, in its own words and organisation, and is not affiliated with the author. Trading is risky and nothing here is financial advice."] },
      ],
    },
  ],
};
