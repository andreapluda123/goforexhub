import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Module 1 — Understanding gold",
  summary: "What XAUUSD is and how to size a position, what moves gold, the hours it moves in and the news that shift it.",
  lessons: [
    lesson(
      "what-xauusd-is-and-how-to-size-it",
      "What XAUUSD is and how to size a position",
      "What you're actually trading, contract size, the value of a move, margin and sizing the lot on gold.",
      `**XAUUSD** is the price of one troy ounce of gold in US dollars ("XAU" is gold's code, "USD" is the dollar). On most retail platforms you don't buy physical gold: you trade a **CFD**, a contract that tracks the price and makes or loses you the difference between your entry and your exit. You trade it with leverage, and gold is a lot more volatile than most currency pairs. So the first thing to learn is **what each move is worth on your account.**

## Contract size

At most brokers, **1 standard lot of XAUUSD is 100 ounces.** That means:

- if the price moves **$1**, a 1-lot position gains or loses **$100**;
- with 0.10 lots, a $1 move is worth $10;
- with 0.01 lots, a $1 move is worth $1.

Always check the contract specification on your platform (the "contract size" field): not every broker is the same.

## Think in dollars of movement, not "pips"

Gold is usually quoted with two decimals (for example 3984.25). What a "pip" or "point" means on gold **isn't uniform**: at some brokers a pip is $0.10, at others $0.01. To avoid confusion, think in **dollars of price movement**: "the stop is $10 from my entry". Everything else follows from there.

## Sizing the lot

The formula is the one you already know: **lots = money at risk ÷ (stop distance in dollars × 100).**

:::example Balance $10,000, risk 1% = $100
Stop at $10: lots = 100 ÷ (10 × 100) = **0.10 lots**.
Stop at $6: 100 ÷ (6 × 100) = 0.166 → **0.16 lots** (rounding down: actual risk $96).
Stop at $25: 100 ÷ (25 × 100) = **0.04 lots**.
The wider the stop, the smaller the lot: on gold wide stops are common, so lot sizes are small.
:::

If your account is in euros, convert the result (the value of a $1 move is in dollars): use the [position size calculator](tool:position-size) and check the answer.

## Margin: how much capital a position ties up

Gold is a "big" contract. With the price at 3,984, one lot has a notional value of 3,984 × 100 = **$398,400**; at 0.10 lots it's $39,840.

| Leverage | Margin for 0.10 lots |
|---|---|
| 1:20 (a typical limit for European retail clients on gold) | $1,992 |
| 1:100 | $398 |

These numbers show the other side of leverage: a 0.10-lot position is small in terms of risk (with a $10 stop, a $100 loss), but it has a notional value of almost $40,000, and a 5% move (about $200 of price) equals $2,000 of profit or loss. That's why on gold the lot size has to be worked out **from the stop**, never by feel.

## Costs: spread and swap

- **Spread:** on gold it's wider than on the main currency pairs and changes through the day (it widens at session opens, during news and around the broker's daily rollover). Check it before you enter.
- **Swap:** if you hold a position overnight, the broker applies a charge or a credit (often negative on buys). Look it up in your account conditions if you plan to hold trades for more than a day.

## How to "read" the gold price

Gold is quoted in dollars: when the dollar strengthens, gold normally costs more for people using other currencies and tends to fall, and vice versa; we'll come back to that in the next lesson. For now remember that XAUUSD moves are often **big**: on a normal day price can move tens of dollars. If a $10 stop looks wide to you, compare it with gold's average range for the period (you'll measure it with the ATR, in the volatility lesson).

## In short

- XAUUSD is the price of an ounce of gold in dollars; on retail accounts you trade a CFD.
- Usually 1 lot = 100 ounces: a $1 move = $100 per lot. Check your broker's specifications.
- Think in dollars of price movement: the definition of a "pip" on gold isn't uniform.
- Lots = risk ÷ (stop in dollars × 100); wide stops mean small lots.

## Practice

1. Check your platform for the contract size and the margin required for 0.10 lots of XAUUSD.
2. Work out the lot size for an $8, $15 and $30 stop with your own balance and risk.
3. Watch the XAUUSD spread at three points in the day and write it down.

?? What's a $1 move worth on 0.10 lots of XAUUSD (100 ounces per lot)? || $1 | $10 | $100 || 2 || 0.10 × 100 ounces = 10 ounces: $1 per ounce = $10.
?? Balance 10,000, risk 1%, $10 stop: lots? || 0.01 | 0.10 | 1.00 || 2 || 100 ÷ (10 × 100) = 0.10 lots.
?? Why think in dollars of movement? || Because a pip on gold isn't defined the same way at every broker | Because pips don't exist | Because it's compulsory || 1 || At brokers a pip can be $0.10 or $0.01: dollars of price are unambiguous.
?? What happens to the lot size when the stop gets wider? || It goes up | It goes down, for the same risk | It stays the same || 2 || At constant risk, a wider stop means fewer lots.`
    ),

    lesson(
      "what-moves-gold",
      "What moves gold: the factors to know (and their limits)",
      "The dollar, real yields, inflation, central banks, geopolitical risk and flows: how they affect gold, and why no single factor works all the time.",
      `Understanding what moves gold doesn't let you predict it (nobody does that consistently), but it keeps you from being caught off guard and helps you read the backdrop. One honest warning first: **the relationships between gold and its drivers are tendencies, not laws.** They work for a while and then stop working, and sometimes several drivers pull in opposite directions.

## The dollar

Gold is priced in dollars. When the dollar strengthens, gold costs more for people using other currencies and demand tends to soften: historically there's an inverse relationship between the **dollar index (DXY)** and gold. Watching the DXY next to gold is a useful check. But the relationship breaks down often: in times of heavy stress gold and the dollar can rise together, because they're both havens.

## Interest rates, especially real ones

Gold pays no interest or dividends. When yields are high, holding gold has a bigger **opportunity cost**: that's why gold tends to struggle when yields rise and benefit when they fall. What matters most is the **real rate** (the nominal yield minus expected inflation): when real yields fall, gold is usually better supported. That's why gold reacts so strongly to the US central bank's (the Fed's) decisions and statements.

## Inflation

Gold is seen as an inflation hedge, but the link is less straight-line than the story makes out. A higher-than-expected inflation figure can lift gold (worries about purchasing power) or push it down (if it suggests the Fed will raise rates). What matters is what the market expects from **monetary policy**, more than the figure itself.

## Geopolitical risk and safe-haven demand

In times of fear (wars, financial crises, political uncertainty) investors look for havens and gold often rises. The move can be fast and, when the tension eases, just as fast to unwind. Trading geopolitical "news" is hard: it arrives with no schedule and spreads widen.

## Central banks and physical demand

Central banks buy gold for their reserves: it's long-term demand that can support prices. Physical demand (jewellery, investment in bars and coins) matters too, particularly in some big markets. These factors work over **months and years**, not hours: for an intraday trade they're context, not a signal.

## Flows and positioning

Funds, gold ETFs and large traders' futures positions influence prices, and positioning data is published with a delay. Very crowded positions in one direction leave gold vulnerable to sudden reversals.

## How to use all this in practice

1. **As context, not as a signal.** Before the session ask yourself: are the dollar and yields rising or falling? Are there events (Fed, data) today?
2. **Confirm on the chart.** A fundamental story doesn't replace the entry level, the stop and the risk.
3. **Expect the drivers to clash.** A strengthening dollar and geopolitical tension can pull gold in opposite directions; then the chart decides.
4. **Don't fall in love with a thesis.** "Gold has to rise because of inflation" is an opinion, and the stop is there to remind you of it.

## A morning checklist

| Question | Where to look |
|---|---|
| How's the dollar moving? | The dollar index, EUR/USD |
| How are yields moving? | US government bond yields |
| Any events today? | The economic calendar |
| Is price near an important level? | H4/D1 chart |

It takes no more than five minutes and tells you whether the day is "quiet" or at high risk of sudden moves.

## In short

- The dollar, real yields, inflation, geopolitical risk, central banks and flows all influence gold.
- They're tendencies that come and go, not laws: sometimes they pull in opposite directions.
- Background drivers are context; the entry and the stop are decided on the chart.
- A five-minute checklist before the session saves you from surprises.

## Practice

1. For a week, every morning note the direction of the dollar, yields and gold: when does the relationship hold and when doesn't it?
2. Write down three calendar events that are "do not trade" for gold, and why.
3. Prepare your morning checklist with the four questions.

?? What's the usual relationship between the dollar and gold? || Inverse, but it's a tendency that often breaks down | Always direct | None || 1 || In times of stress they can rise together: they're both havens.
?? Why do real rates matter for gold? || Because gold pays no interest: with high yields, holding it has an opportunity cost | Because gold pays dividends | They don't matter || 1 || When real yields fall, gold is usually better supported.
?? Are fundamental drivers entry signals? || Yes | No: they're context, and the entry and stop are decided on the chart | Only the geopolitical ones || 2 || Fundamental stories don't replace levels, stops and risk.
?? Does an above-expectations inflation figure make gold rise? || Always | Not necessarily: it depends on what it implies for the Fed's policy | Never || 2 || It can be read as a worry about prices or as a signal of higher rates.`
    ),

    lesson(
      "gold-sessions-and-hours",
      "Gold's sessions and hours: when it moves and when to trade",
      "Asia, London, New York and the overlap, how volatility and spread change, and how to pick your hours without turning trading into a night job.",
      `Gold trades almost twenty-four hours a day, five days a week, but **it doesn't move the same way at every hour.** Volatility and liquidity change with the Asian, London and New York sessions. Knowing the rhythm of the day lets you choose when to trade, and when to sit still.

## The three sessions

| Session | What tends to happen |
|---|---|
| **Asia** (Tokyo, Sydney, and China and India for physical gold) | Usually quieter, with smaller moves and ranges that often get broken in London |
| **London** | Many participants come in: volume and volatility rise, and the day's direction is often set. London is a historic centre of the physical gold market |
| **New York** | Overlaps with London in its early part, when US data comes out; many of the biggest moves happen here |

The **London-New York overlap** is normally the busiest part of the day: more liquidity, but also fast moves.

## The times where you are

Exact times depend on daylight saving (which changes in different weeks in Europe and the US), so treat these as rough guides and check your own calendar. Times below are in Central European time:

- London opens around 9:00;
- US economic data typically comes out at **14:30** (8:30 in New York);
- the London-New York overlap runs from roughly 14:30 to 17:30;
- the gold market closes on Friday evening and reopens on Sunday evening; the broker's daily rollover is often around 23:00 (5pm New York), when spreads can widen.

For trading, the **logic** matters more than the exact time: the most volatile moments are session opens and news releases.

## What to do with this

1. **Choose two or three hours a day** when you're alert and can follow the market: trading gold "all the time" isn't a strategy, it's a way to wear yourself out.
2. **Outside your hours, hold no market positions** you can't follow. Limit or stop orders with an expiry are fine; but don't leave trades running unattended.
3. **Watch for regime changes:** London's moves can reverse Asia's; don't assume the overnight direction will continue.
4. **Spread in dead hours:** in low-liquidity hours spreads widen, and your tight stops cost more.

## A useful observation: "stop hunts"

In many methods (including the structure and liquidity ideas in the advanced course) it's observed that price often **takes liquidity** above the previous session's highs or below its lows, especially near the opens, and then goes the other way. It's a hypothesis for reading the market, not a law: you need to test it on your own data. But it's a good reason not to put your stop exactly on the obvious high or low, and not to enter in the first minutes after a session opens.

## Building your session calendar

| Window | What you do |
|---|---|
| Before London | Preparation: levels, calendar, context |
| London open (first 15-30 minutes) | Watch, don't trade: spread and noise |
| Morning | Main trading window, if the setup is there |
| Break | No trades, review the morning |
| Pre-data and overlap | Only if you have a news plan (next lesson) |
| Evening | Close out, journal, no new trades |

## In short

- Gold moves differently in each session: Asia calmer, London and New York (and their overlap) busier.
- Local times depend on daylight saving: use them as a guide and check them.
- Choose two or three hours a day when you're alert; don't trade gold "all the time".
- Avoid the first minutes of the opens, and don't leave market positions you can't follow.

## Practice

1. For five days, note for each hour of your day how far gold moved (high minus low): where are the busiest hours?
2. Choose your trading hours and write them into your rulebook.
3. Record the XAUUSD spread at 9:00, 14:30 and 23:00 and compare them.

?? What's normally the busiest part of the day on gold? || The Asian session | The London-New York overlap | The weekend || 2 || More liquidity and US data: the moves are bigger.
?? When does US data typically come out, Central European time? || 9:00 | 14:30 | 23:00 || 2 || 8:30 in New York is normally 14:30 in Central Europe.
?? How do you choose your trading hours? || All of them, so you miss nothing | Two or three hours when you're alert and can follow the market | Only at night || 2 || Trading all the time isn't a strategy: it's exhaustion.
?? Why avoid entering in the first minutes after an open? || Because the market's closed | Because spread and noise are higher and price often makes liquidity-grabbing moves | Because it's banned || 2 || The signal-to-noise ratio is worse.`
    ),

    lesson(
      "the-news-that-move-gold",
      "The news that move gold: how to behave",
      "The data and events that move XAUUSD most, how a typical reaction unfolds, and the practical rules for not getting hurt.",
      `Some news items move gold by tens of dollars in seconds. That's when spreads widen, stops fill worse than planned, and anyone without a plan loses much more than they meant to. Knowing the calendar and having a clear rule is the best protection you have.

## The events that matter most for gold

| Event | Why it matters | How often |
|---|---|---|
| **Fed rate decision (FOMC)** and press conference | Changes expectations for rates and the dollar | About eight times a year |
| **Fed minutes** | Reveal the internal discussion | After each meeting |
| **US inflation (CPI) and producer prices** | Shape expectations for monetary policy | Monthly |
| **PCE (the Fed's preferred inflation gauge)** | As above | Monthly |
| **Jobs report (Non-Farm Payrolls)** | Measures labour-market health, closely watched | Usually the first Friday of the month |
| **Weekly jobless claims** | A quick read on the labour market | Weekly |
| **Fed officials' speeches** | Can shift expectations | Irregular |
| **Geopolitical events** | Safe-haven demand | Unpredictable |

Check the site's economic calendar every morning: high-impact events are flagged, in your time zone.

## How gold typically reacts

There's no single reaction. A frequent pattern: when the number lands, price makes a **sharp first move** (often one way, then the other), with wide spreads; then, over the following minutes and hours, the market "digests" the data and may settle into a different move from the first. The first impulse misleads: many traders enter the wrong way and get taken out by their stop.

## The three possible choices (and the one recommended for beginners)

1. **Stay out.** No new positions in the 15-30 minutes before and after the event; it's the simplest choice and usually the best for someone learning.
2. **Reduce exposure.** If you already have a trade open, think about closing part, moving the stop to breakeven if it's already in profit, or cutting the lot size.
3. **Trade the news.** It takes experience, a precise plan and accepting very wide slippage and spreads. It's not for beginners, and even then with reduced risk.

If a room signal arrives close to a high-impact release, your checklist (the spread and news check) must win: **skipping is a valid answer.**

## What can go wrong

- **Slippage:** a $10 stop can fill at $14 or worse.
- **Spread:** it can multiply several times in a few seconds, and a limit order doesn't always fill the way you expect.
- **Requotes or rejected orders** on some platforms at the peak.
- **Double move:** price hits your stop, then goes the way you'd predicted. It's a classic and you can't eliminate it; you can only avoid the exposure.

## Prepare your day

The evening before, or in the morning, write down the day's events and two things:

- **A no-trade window** (for example: no trades from half an hour before to half an hour after).
- **What you do with any open positions** (leave, reduce, close).

If an event isn't on the calendar (breaking news), the rule is the same: if the spread explodes or price accelerates abnormally, you don't enter and you don't chase.

## After the news

There's no rush to get in straight away: let the market show the direction it chooses, and let the spread return to normal. Often the best well-defined opportunities come **after** the chaos, with a clearer picture, not during it.

## In short

- FOMC, CPI, PCE, jobs data, jobless claims and Fed speeches are the events that move gold most.
- The first move after a release often misleads; spread and slippage blow out.
- The simplest choice is to stay out: no new positions in a window around the event.
- Write down in advance your no-trade window and how you'll handle open positions.

## Practice

1. Look at the week's calendar and mark the events you think matter most for gold, with your no-trade window.
2. Take a chart of the last high-impact event and watch: what did price do in the first 5 minutes and in the half hour after?
3. Write what you do with an already-open position when half an hour remains before an event.

?? What's the simplest choice for someone learning, in the minutes around high-impact news? || Trade with a bigger lot | Stay out | Put the stop tighter || 2 || Spread and slippage blow out: the best protection is not being exposed.
?? What's the "double move"? || An order type | Price hits your stop and then goes the way you predicted | Twice the spread || 2 || It's a classic of news moments and can't be eliminated: you avoid the exposure.
?? When do the clearest opportunities often appear after a release? || In the first seconds | After the chaos, when spread is normal and the picture is clearer | Never || 2 || Better to let the market show its direction.
?? A signal arrives close to major news. What do you do? || Enter immediately | Apply the checklist: skipping is a valid answer | Double the lot || 2 || Spread and news are two checklist items.`
    ),
  ],
};
