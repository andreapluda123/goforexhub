import type { CourseModule } from "../types";

export const modules: CourseModule[] = [
  {
    title: "Module 1 — Forex basics",
    summary: "What the currency market is, how to read quotes and how pips, lots and leverage work.",
    lessons: [
      {
        slug: "come-funziona-il-forex",
        title: "How the forex market works",
        summary: "What forex is, who takes part, when it is open and why prices move.",
        minutes: 7,
        blocks: [
          { h: "What forex is", p: [
            "Forex (foreign exchange) is the market where currencies are traded. It has no single venue: it is a decentralised market, with banks, funds, companies, central banks and retail traders connected electronically. It is the most liquid market in the world, with daily volumes in the trillions of dollars."] },
          { h: "Why currencies move", ul: [
            "Interest rates and central bank policy",
            "Economic data: inflation, employment, growth",
            "Trade and capital flows",
            "Political events and risk sentiment"] },
          { h: "Market hours", p: [
            "Forex is open Monday to Friday, 24 hours a day, following the Sydney, Tokyo, London and New York sessions. Movement is greatest when London and New York overlap."] },
          { h: "What a retail trader does", p: [
            "By speculating on price changes, you buy a currency hoping it rises against another (long) or sell it hoping it falls (short). This is usually done through CFDs offered by a broker, with no physical delivery of currencies."] },
          { h: "Exercise", ul: [
            "Open an EUR/USD chart and identify the hours when price moves most during the day",
            "Write down what happened around a major announcement in the economic calendar"] },
        ],
      },
      {
        slug: "coppie-di-valute-e-quotazioni",
        title: "Currency pairs, bid, ask and spread",
        summary: "How to read a quote and where the cost of every trade comes from.",
        minutes: 7,
        blocks: [
          { h: "The pair", p: [
            "Currencies trade in pairs. In EUR/USD the euro is the base currency and the dollar the quote currency. If EUR/USD is 1.1000, one euro costs 1.10 dollars. Buying the pair means buying euros and selling dollars."] },
          { h: "Majors, minors and exotics", ul: [
            "Majors: pairs with the US dollar (EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD, NZD/USD)",
            "Minors or crosses: without the dollar (EUR/GBP, EUR/JPY, GBP/JPY)",
            "Exotics: a major with an emerging-market currency, with wider spreads"] },
          { h: "Bid, ask and spread", p: [
            "The bid is the price at which you can sell, the ask the price at which you can buy. The difference is the spread, the implicit cost of every trade: you start slightly in loss, and price must move at least the spread for you to break even."] },
          { h: "Other costs", ul: [
            "Commissions (on some accounts)",
            "Swap: interest for holding positions overnight",
            "Slippage: difference between the requested price and the executed price in volatile moments"] },
          { h: "Exercise", ul: [
            "Compare the spread of three pairs on your broker's demo platform at different hours",
            "Calculate how much it costs, in pips and in money, to open 0.10 lots on each"] },
        ],
      },
      {
        slug: "pip-lotti-e-leva",
        title: "Pips, lots and leverage",
        summary: "The three units of measurement to understand before opening a position.",
        minutes: 8,
        blocks: [
          { h: "The pip", p: [
            "The pip is the unit of movement: 0.0001 for almost all pairs and 0.01 for yen pairs. If EUR/USD moves from 1.1000 to 1.1025 it gained 25 pips."] },
          { h: "The lot", p: [
            "A standard lot is 100,000 units of the base currency; a mini lot 10,000 (0.1 lots); a micro lot 1,000 (0.01 lots). On EUR/USD, with a USD account, 1 pip is worth about 10 dollars per standard lot, 1 dollar per mini lot and 0.10 dollars per micro lot."] },
          { h: "Leverage", p: [
            "Leverage lets you control a position larger than your capital: with 1:30 leverage and 1,000 euros you can open a nominal position of 30,000. It amplifies gains and losses. Margin is the amount set aside by the broker to keep the position open."] },
          { h: "A typical beginner mistake", p: [
            "Opening the largest position leverage allows. Real risk depends on position size and stop loss, not on maximum leverage. In the risk management lesson you will see how to calculate it."] },
          { h: "Exercise", ul: [
            "Use the pip value calculator for a yen pair and a non-yen pair",
            "Calculate the margin required for 0.5 lots on EUR/USD with 1:30 leverage"] },
        ],
      },
      {
        slug: "broker-conti-e-piattaforme",
        title: "Brokers, accounts and platforms",
        summary: "How to choose a regulated broker, which account to open and which platform to use.",
        minutes: 7,
        blocks: [
          { h: "Regulation", p: [
            "Choose a broker regulated by a recognised authority (for example the FCA, CySEC, ASIC or BaFin) and verify the licence number on the authority's website, not the broker's. Client funds must be segregated."] },
          { h: "What to compare", ul: [
            "Spreads and commissions on the instruments you trade",
            "Execution quality and slippage",
            "Leverage and negative balance protection",
            "Deposits and withdrawals: timing, costs, methods",
            "Support and reputation"] },
          { h: "Account types", ul: [
            "Demo: virtual money, ideal for learning without risk",
            "Standard: wider spreads, no commission",
            "Raw/ECN: tight spreads with a per-lot commission"] },
          { h: "Platforms", p: [
            "The most common are MetaTrader 4 and 5, cTrader, and TradingView for charting. Try the broker's demo before depositing and don't be lured by bonuses or promises of guaranteed profits."] },
          { h: "Exercise", ul: [
            "Open a demo account and get familiar with chart, orders and history",
            "Write a comparison table of two brokers on costs and regulation"] },
        ],
      },
      {
        slug: "tipi-di-ordine",
        title: "Order types: market, limit, stop and protections",
        summary: "How you enter and exit a position, and how you limit risk.",
        minutes: 7,
        blocks: [
          { h: "Market orders", p: ["They execute immediately at the current price. They are instant but, in volatile moments, the execution price may differ from the one you saw (slippage)."] },
          { h: "Pending orders", ul: [
            "Buy limit / sell limit: you enter at a better price than the current one, waiting for a pullback",
            "Buy stop / sell stop: you enter when price breaks a level, in the direction of the move"] },
          { h: "Stop loss and take profit", p: [
            "A stop loss closes the position if price moves against you to a preset level, limiting the loss. A take profit closes it when the target is reached. Always set them when you enter."] },
          { h: "Trailing stop", p: ["The stop follows price at a fixed distance as the position moves into profit: it protects gains, but can close the position on a normal pullback."] },
          { h: "Exercise", ul: [
            "On the demo account open a market order, a limit and a stop, with stop loss and take profit",
            "Watch what happens when price reaches them"] },
        ],
      },
    ],
  },
  {
    title: "Module 2 — Trading with a method",
    summary: "Technical and fundamental analysis, risk management, psychology and your first trading plan.",
    lessons: [
      {
        slug: "analisi-tecnica-di-base",
        title: "Basic technical analysis",
        summary: "Candlestick charts, trends, support and resistance: the tools that are enough to start.",
        minutes: 9,
        blocks: [
          { h: "Japanese candlesticks", p: [
            "Each candle shows the open, high, low and close of a period. The body shows the difference between open and close; the wicks show the extremes reached."] },
          { h: "Trends", ul: [
            "Uptrend: progressively higher highs and lows",
            "Downtrend: progressively lower highs and lows",
            "Sideways: price oscillates between two levels"] },
          { h: "Support and resistance", p: [
            "A support is an area where price stopped falling in the past; a resistance is an area where it stopped rising. They are zones, not exact lines, and when broken they often switch roles."] },
          { h: "Timeframes", p: ["Look at several timeframes: the daily chart for context, the hourly for execution. Don't keep switching timeframe searching for the signal you like."] },
          { h: "Indicators, with judgement", p: ["Moving averages, RSI and other indicators derive from price: they are useful to summarise information but do not predict the future. Better a few indicators well understood than many stacked on top of each other."] },
          { h: "Exercise", ul: [
            "On an H4 chart draw the two most obvious supports and two resistances",
            "Describe in one sentence whether the trend is up, down or sideways, and why"] },
        ],
      },
      {
        slug: "analisi-fondamentale-e-calendario",
        title: "Fundamental analysis and the economic calendar",
        summary: "Which data move currencies and how to use the economic calendar without being run over.",
        minutes: 8,
        blocks: [
          { h: "The data that matter", ul: [
            "Central bank rate decisions and their press conferences",
            "Inflation (CPI)",
            "The labour market (for the US, Non-Farm Payrolls)",
            "GDP and PMI indices"] },
          { h: "How to read the calendar", p: [
            "For each event you find the expected impact (low, medium, high), the previous figure, the forecast and the actual figure. The market reacts to the difference between figure and forecast, not to the number itself."] },
          { h: "Trading during news", p: [
            "In the minutes around a major announcement spread and volatility rise. A beginner can choose to stay out, reduce size or wait for the initial move to calm down."] },
          { h: "Exercise", ul: [
            "Look at the three high-impact events of the week in the site's calendar",
            "After the event, look at the chart and write down how price reacted compared with the forecast"] },
        ],
      },
      {
        slug: "gestione-del-rischio-per-principianti",
        title: "Risk management: the most important lesson",
        summary: "How much to risk, how to calculate size and why it matters more than any strategy.",
        minutes: 9,
        blocks: [
          { h: "Why it comes first", p: [
            "No strategy wins all the time. What decides whether you survive is how much you lose when you are wrong. With a small risk per trade a losing streak is sustainable; with a large risk it is not."] },
          { h: "The basic rules", ul: [
            "Risk a small percentage of the account per trade (for example 0.5-1%)",
            "Always set the stop loss and never move it further away",
            "Calculate size from the stop, not by feel",
            "Look for a sensible risk/reward ratio (for example at least 1:1.5)",
            "Set a daily loss limit"] },
          { h: "Recovery is asymmetric", p: ["After a 50% loss you need a 100% gain to get back to even. Protecting capital matters more than chasing high returns."] },
          { h: "Tools on the site", p: ["Use the lot size calculator for size, the risk/reward calculator to check your levels and the drawdown calculator to see what a loss costs."] },
          { h: "Exercise", ul: [
            "Write your risk rules in five lines",
            "Calculate the size of three hypothetical trades with different stops while keeping the same money at risk"] },
        ],
      },
      {
        slug: "psicologia-del-trading",
        title: "Trading psychology",
        summary: "The most common mental traps and the habits that help you avoid them.",
        minutes: 7,
        blocks: [
          { h: "The classic traps", ul: [
            "FOMO: entering late for fear of missing the move",
            "Revenge trading: immediately opening a larger position to win back a loss",
            "Overtrading: trading out of boredom or habit",
            "Moving the stop loss when price gets close"] },
          { h: "The role of rules", p: ["Rules written in advance take decisions out of the hands of emotion. If you must tick a checklist before entering, it is harder to improvise."] },
          { h: "Helpful habits", ul: [
            "Keep a journal with the reason for entry, result and state of mind",
            "Take a break after two or three losses in a row",
            "Don't trade when tired, angry or distracted",
            "Judge results over many trades, not a single one"] },
          { h: "Realistic expectations", p: ["Be wary of anyone promising quick profits. Most retail traders lose money: survival and consistency come before returns."] },
          { h: "Exercise", ul: ["Write down which trap affects you most and the concrete rule you will use to handle it"] },
        ],
      },
      {
        slug: "primo-trade-in-demo-e-piano",
        title: "Your first demo trade and your trading plan",
        summary: "Putting it all together: a written plan, a checklist and your first 50 trades on a demo account.",
        minutes: 8,
        blocks: [
          { h: "Why demo", p: ["A demo lets you make mistakes without paying for them. Treat it like a real account: same size, same rules, same journal. Only then do the results mean anything."] },
          { h: "The one-page plan", ul: [
            "Instruments and hours you trade",
            "Entry conditions, written in a verifiable way",
            "Stop loss, take profit and management rules",
            "Risk per trade and daily limits",
            "What you do after a losing streak"] },
          { h: "Pre-trade checklist", ul: [
            "Does the setup meet all my rules?",
            "Are there major announcements soon?",
            "Did I calculate the size from the stop?",
            "Is the risk/reward acceptable?",
            "Am I respecting the daily loss limit?"] },
          { h: "When to go live", p: ["After at least 50-100 demo trades following the plan, with results and discipline documented in your journal. Start with minimum size and money you can afford to lose."] },
          { h: "Moving on", p: ["When you master these basics you can move to the advanced course on market structure, ICT, SMC and algorithmic trading. In the community you can share your plan and get feedback."] },
          { h: "Exercise", ul: ["Write your plan on one page and open your first demo trade following the checklist"] },
        ],
      },
    ],
  },
];
