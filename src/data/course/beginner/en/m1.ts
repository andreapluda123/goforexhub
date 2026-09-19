import { lesson, type CourseModule } from "../../types";

export const m1: CourseModule = {
  title: "Module 1 — Understanding the market",
  summary: "What forex really is, who moves it, how to read quotes, what trading actually costs, and how pips, lots, leverage and orders work. The foundations everything else stands on.",
  lessons: [
    lesson(
      "come-funziona-il-forex",
      "How the forex market really works",
      "What forex is, who takes part, why currencies move, and what you are actually doing when you \"buy\" a pair.",
      `Before you open a chart, hear about "winning strategies", or watch some trader on YouTube standing next to a sports car, let's stop for a moment and get one simple thing straight: **what forex is and how it really works**. People who skip this step almost always end up trading the way you play a slot machine: clicking around and hoping. We'll do the opposite. This first lesson is long on purpose: it gives you the mental map on which the rest of the course is built.

## What forex is (and what it isn't)

Forex is short for *foreign exchange*: the **currency market**, where the world's currencies are traded. Whenever you travel outside the eurozone and swap euros for pounds, you've made a currency exchange. Forex is the same thing on a gigantic scale: banks, companies, governments, investment funds and millions of ordinary people buying and selling currencies every second.

To give you a sense of size: according to the periodic surveys of the Bank for International Settlements (BIS), **trillions of dollars** of currencies change hands every day. It is by far the largest and most liquid market on the planet, much bigger than the New York or London stock exchanges. "Liquid" means that at any moment someone is ready to buy or sell, and that you can get in and out in seconds without noticeably moving the price (at least on the main pairs).

What forex is **not**: it's not a quick way to get rich, it's not a casino (though it can become one if you treat it like one) and it's not a market "rigged against you", as some people claim after losing. It's a real market with precise rules, in which **those who manage risk well and are patient win**, and those who improvise lose. It will take the whole course to explain what that means in practice.

## A market with no home: OTC

The London Stock Exchange has a building and opening hours. Forex doesn't. It's an **OTC** market (*over the counter*): there is no single place where everyone meets, just a network of banks and intermediaries connected electronically, trading currencies directly with one another.

This has two practical consequences you'll notice right away:

- **The price can differ slightly from broker to broker.** There is no single official price the way there is for a share: each intermediary shows the price it gets from its liquidity providers. The differences are tiny on the main pairs, but they exist.
- **The market is open almost all the time.** It follows the sun: when it's evening in Tokyo it's morning in London, and when London closes New York is in full swing. It only rests at the weekend.

## Who moves the price

Picture the market as a pyramid. At the bottom there's us, the "retail" traders (private individuals). Going up:

1. **Retail traders (us).** We're a small fraction of the volume. Our job is not to move the market but to *read* it and ride it.
2. **Companies.** A company that sells machinery in the United States receives dollars and has to convert them. They aren't speculating: they're covering a real need.
3. **Investment funds and hedge funds.** They move large amounts of capital looking for returns. They are often behind the strongest trends.
4. **Commercial and investment banks.** They are the heart of the so-called interbank market: they intermediate for everyone and trade huge volumes for themselves and their clients.
5. **Central banks.** The true "queens" of the market. They set interest rates and, in some cases, intervene directly by buying or selling their own currency. One sentence at a press conference can move the price by hundreds of pips within minutes.

:::key The point to remember
You won't beat the banks on their own ground (speed, size, information). But you don't need to: you just need to learn to recognise *what the market is doing* and to act with a plan and controlled risk. It's a contest of discipline, not of strength.
:::

## Why a currency goes up or down

The price of one currency against another is, in the end, a matter of **supply and demand**: if many people want to buy dollars, the dollar strengthens. But why would they want to? The main reasons are five:

- **Interest rates.** The most important factor. If the US central bank raises rates, holding dollars becomes more rewarding: capital flows into the US and the dollar tends to strengthen. If it cuts, the opposite happens.
- **Inflation.** A currency that quickly loses purchasing power tends to depreciate. But careful: high inflation often pushes the central bank to raise rates, and that can *support* the currency. You'll see that in forex relationships always work on several levels.
- **Economic growth and employment.** A strong economy attracts investment; a struggling one pushes it away.
- **Trade and capital flows.** Exporters receive foreign currency and convert it; investors abroad do the opposite.
- **Sentiment and geopolitical risk.** In times of fear investors run to so-called "safe-haven" currencies (the dollar, the Swiss franc, the yen). In times of confidence they prefer riskier but higher-yielding currencies (the Australian and New Zealand dollars).

:::example A concrete example
Imagine the European Central Bank (ECB) announces, to everyone's surprise, that it will cut rates by more than expected. Investors who used to earn a certain return holding euros now earn less. Some sell euros to buy currencies with higher yields. Typical result: **the euro weakens**, and EUR/USD falls. You don't have to guess everything: understanding the mechanism is enough to avoid feeling lost in front of a sudden move.
:::

## What you're actually buying when you "buy" EUR/USD

Here's something almost nobody explains to beginners. When you open a EUR/USD position with your broker **you are not physically buying euros**, and they will never arrive in your account as banknotes. In most cases you're trading a **CFD** (*Contract for Difference*): an agreement with the broker in which you win or lose the difference between the opening and closing price, multiplied by the size of the position.

Advantages: you can start with little capital thanks to leverage, you can profit both when price rises (*long*) and when it falls (*short*), and there's nothing physical to manage. Drawbacks: leverage amplifies losses too, and you're exposed to **broker risk** (which is why, as we'll see, choosing a regulated one is essential).

- **Long position (buy):** you bet the base currency will strengthen. Buy EUR/USD at 1.1000 and close at 1.1050: you've made 50 pips.
- **Short position (sell):** you bet the base currency will weaken. Sell EUR/USD at 1.1000 and close at 1.0950: you've made 50 pips.

Being able to trade "down" as easily as up is one of the big differences from traditional saving.

## Trading hours: when it really moves

The market is open from Sunday evening to Friday evening, but **it isn't equally alive all the time**. The four big sessions are Sydney, Tokyo, London and New York. The moments with the most volume (and therefore more movement and lower spreads) are when London and New York overlap, roughly the early afternoon in Europe. We'll dedicate a whole lesson to sessions, but for now remember that *trading at random hours is one of the fastest ways to pay pointless spreads and catch moves that make no sense*.

## The uncomfortable truth about the numbers

Someone will tell you that in forex "you make thousands a day". Someone else that "95% lose". The reality is that **the vast majority of retail traders lose money**: European and UK brokers are required by regulation to say so on their pages, and the share of losing accounts is generally around 70-80%.

We're not telling you this to discourage you, but because it's the most important piece of information in the whole course. The vast majority lose for three very specific, entirely avoidable reasons: they risk too much per trade, they trade without a written plan, and they let emotions drive. In the next modules we'll give you the tools not to end up in that majority. But start out knowing it.

:::warning A golden rule for beginners
Don't trade with money you need to live on, pay rent or bills. The capital you use must be money you can afford to lose without your life changing. Start on a demo, then with a small amount. In the beginning the highest return is learning.
:::

## In short

- Forex is the currency market: decentralised (OTC), huge, liquid, open 24 hours a day from Monday to Friday.
- A currency's price depends mainly on interest rates, inflation, growth, capital flows and sentiment.
- As a private trader you almost always trade CFDs: you don't own the currencies, you bet on the price difference, up or down.
- Most retail traders lose: not out of bad luck, but from excessive risk, no plan and emotion.
- Your initial goal is not to profit: it is to learn and protect your capital.

## Practical exercise

1. Open a EUR/USD chart (on TradingView or your broker's demo platform) and find the hours when price moves most during the day.
2. Open the site's [economic calendar](page:calendario) and pick a high-impact announcement from this week. After the event, look at the chart and write two lines on what happened to price.
3. Write in your own words, without copying, why a currency can strengthen. If you can explain it to a friend, you've understood.

?? How do you trade forex as a private individual, in most cases? || You physically buy currencies and receive them in your account | You trade CFDs, winning or losing the price difference | You buy shares of a central bank || 2 || The retail trader almost always trades CFDs: there is no physical delivery of currency, you bet on the price change, up or down.
?? Which factor usually moves a currency the most? || The colour of the chart | Interest rates set by the central bank | The number of retail traders connected || 2 || Interest rates determine a currency's yield and therefore capital flows. They are the first factor to watch.
?? What does it mean that forex is an OTC market? || That it is open only at night | That it has no single venue: it's a network of banks and intermediaries | That it's banned for individuals || 2 || OTC means "over the counter": trading happens on an electronic network rather than on a centralised exchange.
?? What is the real goal of a beginner? || Doubling the account in a month | Learning and protecting capital | Finding the perfect signal || 2 || At the start the priority is to learn and survive: those who protect capital have time to get good.`
    ),

    lesson(
      "coppie-di-valute-e-quotazioni",
      "Currency pairs, bid, ask and spread: how to read a quote",
      "How pairs work, what base and quote currencies are, where the spread comes from and what all the hidden costs of a trade are.",
      `Opening a trading platform you'll see a list of symbols like EUR/USD, GBP/JPY, AUD/CAD, with two numbers next to each. It looks like a secret code but it's much simpler than it seems. In this lesson you learn to read a quote without hesitation and to understand **how much each trade really costs you**, something beginners always underestimate and that, in the long run, decides who stays afloat.

## Why currencies trade in pairs

A currency has no absolute value: it has a value *relative to another*. It makes no sense to say "the euro is worth 1", but it makes sense to say "one euro is worth 1.10 dollars". That's why in forex you always trade **pairs**: buying one currency means simultaneously selling another.

Each pair is written with two three-letter codes separated by a slash:

- **EUR/USD**: euro against the US dollar
- **GBP/USD**: British pound against the dollar
- **USD/JPY**: dollar against the Japanese yen

The first currency is the **base currency**, the second is the **quote currency** (or counter currency). The quote tells you **how many units of the quote currency you need to buy one unit of the base currency**.

:::example Let's read one together
EUR/USD = 1.1000 means: 1 euro costs 1.10 dollars. If on the chart the price rises to 1.1050, the euro *has strengthened* (it costs more) or, put another way, the dollar has weakened. If you buy EUR/USD you profit when it rises; if you sell, you profit when it falls.
:::

## The pair families

Not all pairs are alike: they differ in volume, spread and behaviour.

| Category | What they are | Examples | Features |
|---|---|---|---|
| Majors | All against the US dollar, the most traded | EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD, NZD/USD | Low spreads, lots of liquidity, ideal to start |
| Minors (crosses) | Without the dollar, among the other main currencies | EUR/GBP, EUR/JPY, GBP/JPY, AUD/JPY | Slightly wider spreads, sometimes large moves |
| Exotics | A major against an emerging-market currency | USD/TRY, USD/ZAR, USD/MXN | High spreads, big swings, high risk |

For a beginner the rule is simple: **start with one or two majors** (EUR/USD is the most studied and has the lowest spread) and get to know them well instead of jumping from pair to pair.

## Bid, ask and spread: where the cost comes from

Looking at your broker you'll see two prices for each pair, for example **1.10000 / 1.10012**. They're not a mistake.

- **Bid:** the price at which *you can sell*. It's the lower of the two.
- **Ask:** the price at which *you can buy*. It's the higher.
- **Spread:** the difference between the two. Here 0.00012, that is 1.2 pips.

Think of a currency exchange booth at the airport: it buys your euros at one price and sells them back at a slightly higher one. The difference is its profit. The broker does the same, and the spread is **the entry cost of every trade**.

That's why as soon as you open a position at market you are slightly in loss: if you buy at the ask 1.10012 but could only sell at the bid 1.10000, you're 1.2 pips under. Price must move at least that far in your favour before you break even.

:::warning A beginner's mistake
Many look only at the "middle" price on the chart and forget the spread. If you make many short trades (scalping) on a pair with a high spread, costs can eat a good part of your profit. Before choosing a strategy always calculate how much the spread weighs on your target.
:::

### Why the spread changes

It isn't fixed (unless the broker offers fixed spreads). It tends to **widen** when liquidity is thin (night, weekly close, holidays) or uncertainty is high (high-impact economic announcements). You'll often see it double or quintuple for a few seconds. It's one of the reasons trading right around an important announcement is risky for a beginner.

## The other costs you'll pay

Besides the spread, a trade can carry other costs:

- **Commissions.** Some accounts (called *Raw* or *ECN*) have very low spreads but charge a fixed commission per lot traded. Always compare the *total* cost: spread + commission.
- **Swap (or rollover).** If you hold a position beyond the daily close (usually 5 pm New York), you pay or earn interest linked to the rate difference between the two currencies. It can be positive or negative, and matters more for trades lasting days or weeks.
- **Slippage.** The difference between the price you wanted and the one you were filled at, typical of very fast moments. It can go against or in your favour, but on big news it tends to hurt.

## How to read the decimals

Almost all pairs are quoted with **four decimals** (1.1000), except yen pairs, which use two (150.25). Many brokers add a fifth (or third) decimal, called a **pipette**, worth a tenth of a pip. So 1.10012 is a price with a pipette. In the next lesson we'll see what pips are and how they turn into money.

## Cross rates: how crosses come about

Wondering how the price of a pair like EUR/GBP, with no dollar in it, is formed? It's derived by crossing two majors. If EUR/USD = 1.1000 and GBP/USD = 1.2500, then EUR/GBP = 1.1000 / 1.2500 = 0.8800. You don't have to calculate it by hand (the platform does), but understanding that every cross comes from two majors helps you see why, for example, when the dollar makes a strong move many crosses move in a correlated way.

## Watch the rates live

This table (from TradingView) shows real exchange rates between the main currencies, updated in real time. Read it as a matrix: the currency in the row against the one in the column. Find EUR/USD, GBP/USD and USD/JPY and compare with what you've just learned about base and quote.

@@crossrates | Real exchange rates between the main currencies.

## In short

- You always trade in pairs: the base currency is the first, the quote the second.
- The price says how many units of the quote currency you need for one unit of the base.
- Bid is the selling price, ask the buying price: the difference is the spread, the entry cost.
- Besides the spread there are commissions, swap and slippage. Always assess total cost.
- To start, concentrate on one or two majors.

## Practical exercise

1. On your broker's demo account compare the spread of EUR/USD, GBP/JPY and USD/TRY at 9:00, 15:00 and 23:00 (your time). Write down the numbers.
2. Work out how much it costs in money to open 0.10 lots on each pair, using the [pip value calculator](tool:pip-value).
3. Write which pair you'd pick to start with and why.

?? In EUR/USD, which is the base currency? || USD | EUR | Neither || 2 || The first currency in the pair is the base: the price says how many dollars you need for one euro.
?? What is the spread? || The broker's fixed commission | The difference between ask and bid | A day's movement in pips || 2 || The spread is the difference between the buying price (ask) and the selling price (bid) and is an implicit cost.
?? When does the spread tend to widen? || With plenty of liquidity | When liquidity is thin or during major announcements | Only on Mondays || 2 || With little liquidity or high uncertainty, price providers widen their margins.
?? Which category is recommended for beginners? || Exotics | Majors | High-leverage crosses || 2 || Majors have low spreads and plenty of liquidity: they are the best suited for learning.`
    ),

    lesson(
      "pip-lotti-e-leva",
      "Pips, lots, leverage and margin: the numbers that save your account",
      "How a move is measured in pips, what it is worth in money, and how lots, leverage and margin work, with step-by-step calculations.",
      `If there's one lesson not to skip, it's this one. Pips, lots, leverage and margin are the **four numbers** that decide how much you win or lose on every trade. People who don't understand them well open positions that are too big, get a *margin call* and tell you "forex is a scam". The truth is they hadn't understood the units of measurement. Let's learn them properly, with real calculations.

## The pip: the unit of movement

The **pip** (*percentage in point*) is the smallest "standard" price change of a pair. In most cases it's the **fourth decimal place**:

- EUR/USD goes from 1.1000 to 1.1001 → it moved **1 pip**.
- From 1.1000 to 1.1025 → **25 pips**.

For yen pairs the pip is the **second decimal place**: USD/JPY from 150.00 to 150.01 is 1 pip.

Many brokers show one more decimal, the **pipette** (a tenth of a pip). So 1.10005 means half a pip above 1.1000. Don't get confused: always count from the fourth decimal (the second for yen).

:::key Why we need pips
The pip lets you talk about moves in a comparable way: "I took 30 pips" means the same thing regardless of how much you invested. Then, depending on position size, pips turn into money.
:::

## The lot: how big your position is

The lot is the unit of **size** of a position:

| Type | Lots | Units of base currency |
|---|---|---|
| Standard | 1.00 | 100,000 |
| Mini | 0.10 | 10,000 |
| Micro | 0.01 | 1,000 |

The bigger the lot, the more the pips are worth. For a pair where the dollar is the quote currency (like EUR/USD) and a dollar account, this rule of thumb holds:

| Size | Value of 1 pip |
|---|---|
| 1.00 lot | $10 |
| 0.10 lots | $1 |
| 0.01 lots | $0.10 |

:::example A real calculation
You buy 0.20 lots of EUR/USD at 1.1000 and close at 1.1030 (+30 pips). One pip at 0.20 lots is worth $2 ($10 × 0.20). Profit: 30 × 2 = **$60**. If instead price fell to 1.0970 (-30 pips), you'd lose $60. The risk is symmetric: it depends only on how many pips and how many lots.
:::

To calculate pip value for any pair and your account currency use the [pip value calculator](tool:pip-value): it also accounts for the exchange rate.

## Leverage: a double-edged multiplier

**Leverage** lets you control a position larger than the capital you have. With 1:30 leverage and a 1,000 deposit, you can open positions up to **30,000** in nominal value.

It sounds like a gift, and it attracts everyone. But leverage doesn't create money: it **amplifies results**, positive and negative. With high leverage a small move against you produces a large loss relative to your capital.

In the European Union and UK, for retail clients, regulators limit leverage: **1:30 on major pairs**, 1:20 on minors and gold, 1:10 on commodities and 1:2 on cryptocurrencies. Offshore brokers may offer 1:500 or more: that's a warning sign, not an advantage.

:::warning Leverage is not risk
This concept needs to be carved in stone: **the real risk of a trade doesn't depend on leverage, but on position size and the distance of the stop loss**. With 1:30 leverage you can risk 0.5% of the account or 30%: it depends on how many lots you open. Leverage is only the maximum the broker allows you.
:::

## Margin: the deposit set aside

**Margin** is the amount the broker "freezes" in your account to keep a position open. It's not a cost: it becomes available again when you close. It's calculated like this:

**Margin = (lots × 100,000 × price) ÷ leverage**

:::example Margin, step by step
You want to open 0.50 lots of EUR/USD at 1.1000 with 1:30 leverage on a dollar account.
Nominal value: 0.50 × 100,000 × 1.1000 = $55,000.
Required margin: 55,000 ÷ 30 = **$1,833**.
If your account is $3,000, you have $1,167 of **free margin** left to absorb losses. Not much: if price goes against you, it shrinks fast.
:::

You can check the numbers with the [margin calculator](tool:margin).

## Margin call and stop out

Each broker sets two thresholds based on the **margin level** (equity ÷ used margin × 100):

- **Margin call:** a warning (usually at 100%): your free margin is gone, you can't open new positions.
- **Stop out:** the forced closing of positions, usually when the level drops to 50% (for European retail clients the regulator requires closing at 50% of margin).

That's why you should never use all the available margin: a small swing would throw you out of the market, often at the worst point.

## How much to risk really: a preview

You've seen how pips, lots and leverage connect. In the risk management lesson we'll learn to choose position size **starting from how much you're willing to lose** and not from how much leverage lets you open. Here's the formula, which you'll use on every single trade:

**Lots = (balance × risk %) ÷ (stop loss in pips × pip value per lot)**

With 5,000, 1% risk (50), a 25-pip stop and a pip worth 10 per lot: 50 ÷ (25 × 10) = 0.20 lots. Try it now with the [lot size calculator](tool:position-size).

## In short

- The pip is the fourth decimal (the second for yen): it measures the move.
- The lot measures size: 1 lot = 100,000 units. A pip's value depends on the lot.
- Leverage amplifies results and losses: the limit is set by the broker, real risk by your size.
- Margin is the deposit set aside; too much exposure brings margin calls and stop outs.
- Size is calculated from the stop, not from leverage.

## Practical exercise

1. Calculate the value of 1 pip for 0.30 lots of EUR/USD and 0.30 lots of USD/JPY (use the calculator).
2. Calculate the margin required for 1 lot of EUR/USD with 1:30 and with 1:10 leverage. What changes? And the risk?
3. With a 2,000 account you decide to risk 1%: how many lots do you open with a 20-pip stop?

?? A EUR/USD move from 1.1000 to 1.1040 is how many pips? || 4 | 40 | 400 || 2 || You count from the fourth decimal: from 1.1000 to 1.1040 is 40 pips.
?? With 0.10 lots on EUR/USD (dollar account) 1 pip is worth about: || $0.10 | $1 | $10 || 2 || 1 lot is worth about $10 a pip, so 0.10 lots is worth about $1 a pip.
?? What does the real risk of a trade depend on? || The broker's maximum leverage | Position size and stop loss | The time of day || 2 || Leverage is only a limit: actual risk depends on how many lots you open and where you place the stop.
?? What happens at stop out? || The broker gives you margin | Positions are closed automatically | The account doubles || 2 || If the margin level falls below the set threshold, the broker closes positions to limit losses.`
    ),

    lesson(
      "broker-conti-e-piattaforme",
      "Brokers, accounts and platforms: how to choose without being fleeced",
      "Regulation, account types, real costs, execution types, client protections and how to recognise a broker to stay away from.",
      `The broker is your **operating partner**, but also your main risk unrelated to the market: it's to them that you entrust your money. Choosing well means sleeping soundly; choosing badly means risking not seeing your money again. This lesson gives you concrete criteria to evaluate one, without slogans and without bonuses to chase.

## What a broker does

The broker gives you access to the market: it provides the platform, the prices and the ability to open and close positions. In return it earns from spreads and commissions. There are two main models:

- **Market maker (dealing desk).** The broker acts as the counterparty to your trades: when you buy, it's as if it sold to you. It has a potential conflict of interest (if you lose, it wins) but, if regulated, must guarantee fair execution.
- **ECN / STP (no dealing desk).** The broker routes your orders to external liquidity providers. Often lower spreads with a fixed commission, more transparent execution.

Neither model is "good" in absolute terms: what matters is seriousness, regulation and execution quality.

## Regulation: criterion number one

A serious broker is **authorised and supervised by an authority**. The main ones include:

- **FCA** (United Kingdom) and **ASIC** (Australia): among the most rigorous worldwide.
- **CySEC** (Cyprus): many European brokers are authorised here and operate in the EU under the European "passport".
- **BaFin** (Germany), **AMF** (France), **Consob** (Italy): national authorities.

How to check:

1. On the broker's website look for the licence number at the bottom of the page.
2. **Check that number on the authority's official website**, don't trust what's written on the broker's site. Scams often use cloned names of real brokers.
3. Verify that the entity you open the account with (company and country) is the regulated one, not a linked offshore company.

:::warning Warning signs
Be wary of anyone promising guaranteed returns, of anyone who contacts you by phone or social media without you asking, of anyone offering 1:1000 leverage or huge bonuses in return for a deposit, of anyone who won't let you withdraw unless you "pay a fee". If something sounds too good, it is.
:::

## The protections to look for

A regulated European or UK broker must guarantee you, by law:

- **Client fund segregation:** your money is held separately from the broker's.
- **Negative balance protection:** you can't lose more than you deposited.
- **Compensation scheme:** many countries have compensation schemes (for example up to 20,000 € at the Cypriot fund for CySEC clients, £85,000 in the UK with the FSCS), useful only if the broker becomes insolvent.
- **Risk warning** with the percentage of clients who lose money.

## Account types

- **Demo:** virtual money, real prices. Essential for learning.
- **Standard:** slightly wider spreads, no commission. Simple to start.
- **Raw / ECN:** very low spreads with a per-lot commission. Worth it if you trade a lot.
- **Cent / micro:** let you trade with very small amounts.

## How to assess costs

Don't compare just the advertised spread ("from 0.0 pips!"). Calculate the **total cost per lot** on a typical trade:

:::example A real comparison
Account A (standard): average EUR/USD spread 1.2 pips, no commission. Cost for 1 lot = 1.2 pips × $10 = $12.
Account B (raw): spread 0.2 pips + $7 commission per lot (round trip). Cost = 0.2 × 10 + 7 = $9.
Account B costs less... but only if you trade a lot and the real spread is what's advertised. Always check in volatile moments.
:::

Also look at deposits and withdrawals (costs, times, methods), the quality of support and reviews on independent sources (with judgement: many reviews are sponsored).

## Platforms

- **MetaTrader 4 / 5 (MT4, MT5):** the retail standard. Charts, indicators, automation with Expert Advisors. MT5 is more modern and complete.
- **cTrader:** more polished interface, widely used on ECN accounts.
- **TradingView:** not a broker but the best charting platform; many brokers let you trade from it.
- **Mobile apps:** useful for monitoring, less suited to precise trading.

Try the demo of at least two brokers and choose the one you feel best on. Learn the basics: how to change timeframe, place an order, set stop and target, read the history.

## Before depositing

1. Verify the licence and company name on the authority's website.
2. Open a demo and test execution and spread at different hours.
3. Read the terms on withdrawals, inactivity and commissions.
4. Deposit a minimum amount and make a test withdrawal. A serious broker pays out without problems.
5. Enable two-factor authentication on your profile.

:::key Remember
The broker is a service, not a friend. It doesn't owe you anything and must not promise anything. Choose it as you'd choose a bank: for reliability, transparency and costs.
:::

## A note on this site

GoForexHub may contain affiliate links to partner brokers: if you open an account through our links we receive a commission, at no extra cost to you. We never tell you a broker is "the best for everyone": assess with the criteria above, which apply to any intermediary, including ones that aren't our partners.

## In short

- Choose a broker first of all for regulation, verified on the authority's website.
- Look for fund segregation, negative balance protection and transparency.
- Compare total cost (spread + commissions), not the slogan.
- Start with a demo, then deposit a little and make a test withdrawal.
- Be wary of bonuses, profit guarantees and sales pressure.

## Practical exercise

1. Pick two brokers, find both licence numbers and verify them on the authority's website.
2. Open two demo accounts and compare the EUR/USD spread at three different times.
3. Fill in a table with costs, protections, platforms and support. At the end write which you'd choose and why.

?? Where should you check a broker's licence? || Only on the broker's website | On the supervisory authority's official website | In social media comments || 2 || Fraudulent firms clone licences and names: verification must be done at the source, on the authority's site.
?? What does negative balance protection mean? || The broker covers further losses: you can't lose more than you deposited | The broker guarantees your profits | The broker closes your account every evening || 1 || It's a mandatory protection in the EU and UK for retail clients: the maximum loss is the deposited capital.
?? Which of these is a warning sign? || A verifiable licence | A promise of guaranteed returns | Clear withdrawal times || 2 || No one can guarantee returns in the markets: whoever does is trying to deceive you.
?? Before depositing significant sums, what is it wise to do? || Withdraw the minimum straight away | Deposit a little and make a test withdrawal | Accept the biggest bonus || 2 || A small deposit with a test withdrawal shows you the broker's timing and reliability before exposing yourself.`
    ),

    lesson(
      "tipi-di-ordine",
      "Order types: how to enter, exit and protect yourself",
      "Market, limit and stop orders, stop loss, take profit, trailing stop and OCO: what they do, when to use them and the most common mistakes.",
      `You already know what pairs, pips and lots are. Now the practical step: **how you enter and exit a position**. On the platform you'll see lots of options with odd names (buy limit, sell stop, trailing...). In reality they boil down to a few ideas. Understanding them well saves you from wrong orders that, in moments of haste, cost dearly.

## The starting point: what you want to achieve

Every order answers two questions: **at what price do I want to enter?** and **what do I do if it goes wrong / if it goes right?** Two families follow from this: *entry* orders and *protection and exit* orders.

## Market orders

A **market order** executes immediately at the current price. You buy at the ask, you sell at the bid. It's the simplest and quickest. It suits you when you want in now and a fraction of a pip doesn't matter.

Risk: in very fast moments (economic announcements, opens) the executed price may differ from what you saw. That's **slippage**.

## Pending orders

A **pending** order is an instruction to execute *when price reaches a certain level*. There are four, and it's better to reason by logic than to memorise:

| Order | When it triggers | Logic |
|---|---|---|
| Buy limit | Price falls to the level | You buy at a better (lower) price, waiting for a pullback |
| Sell limit | Price rises to the level | You sell at a better (higher) price, waiting for a pullback |
| Buy stop | Price rises breaking the level | You buy when it "confirms" strength (breakout) |
| Sell stop | Price falls breaking the level | You sell when it "confirms" weakness (breakdown) |

:::example How to reason
EUR/USD is at 1.1000 and you see a resistance at 1.1050. If you think that, breaking it, price will continue up, you place a **buy stop** at 1.1052. If instead you think price will bounce down at 1.1050, you place a **sell limit** at 1.1048. Same level, two opposite ideas, two different orders.
:::

The advantage of pending orders: you don't have to sit in front of the screen, and you choose the entry price calmly. The drawback: price may never arrive, or may fill you at a moment when the scenario has changed. Remember to cancel those that no longer make sense.

## Stop loss: the order that saves your life

The **stop loss (SL)** automatically closes the position if price moves against you to a preset level. It's the tool that makes risk *defined and calculable*: you know in advance the most you'll lose.

Fundamental rules:

1. **Always set it**, at the moment you open the trade. Not "later, if needed".
2. **Put it where your idea is invalidated**, not where it suits you. If you buy because price bounced off a support, the stop goes below that support (with a small margin), not at random.
3. **Don't move it away** when price gets close. It's the most devastating mistake: it turns a small, planned loss into a big one.
4. Consider the **spread** and volatility: a stop that's too tight gets hit by normal noise.

:::warning The mistake that burns accounts
"I won't set a stop, if it falls more I'll stay in until it comes back." Many accounts ended this way: a small unmanaged loss becomes an enormous one, and with leverage it can reach stop out. The stop isn't a failure: it's the cost of doing this job.
:::

## Take profit

The **take profit (TP)** closes the position when the target is reached. It saves you from watching the chart every second and from being taken over by greed (or fear) at the moment of exiting. The TP comes from analysis: for example an area where you expect resistance, or a distance equal to 2 times the stop (a 1:2 risk/reward ratio).

## Trailing stop

A **trailing stop** is a stop that follows price at a fixed distance as the position moves into profit. If you buy at 1.1000 with a 30-pip trailing and price rises to 1.1100, the stop rises to 1.1070; if price then turns back, you exit at 1.1070.

Pros: it protects profits and lets winners run. Cons: a normal pullback can stop you out right before the move resumes. It works well in strong trends, less so in sideways markets.

## Other useful tools

- **Break even:** moving the stop to the entry price once the position is in profit, removing the risk. Careful not to do it too early: price often returns to the level before moving on.
- **Partial close:** closing a part (say half) at the first target and leaving the rest. It reduces stress and locks in a gain.
- **OCO (One Cancels the Other):** two linked orders: when one triggers, the other is cancelled. Useful for handling a breakout in either direction.

## One order, step by step

A complete example of a market buy with protections:

1. The account is $5,000 and you decide to risk 1%: **$50**.
2. You buy EUR/USD at 1.1000. You see a support at 1.0980: the stop goes at 1.0975 (a 25-pip stop).
3. You calculate the lots: 50 ÷ (25 × 10) = **0.20 lots**.
4. You set the take profit at 1.1050, that is 75 pips (a 1:3 ratio).
5. If price goes to 1.1050 you make $150; if it falls to 1.0975 you lose $50. Everything decided *beforehand*, with a cool head.

:::key The "3 numbers" rule
Before pressing the button you must know three numbers: **where I enter, where I exit if I'm wrong, where I exit if I'm right**. If you don't have them, you're not trading: you're gambling.
:::

## The most common mistakes

- Confusing limit and stop (getting the order's direction wrong).
- Entering stop or take profit the wrong way round (on a buy the stop must be *below* the entry).
- Forgetting open pending orders.
- Trading on the fly without calculating size.
- Moving the stop to "give the position room".

## In short

- Market order: immediately, at the current price. Pending: when a level is reached.
- Buy limit/sell limit enter on a pullback; buy stop/sell stop enter on a break.
- The stop loss must always be set, where the idea is invalidated, and not moved away.
- Take profit and trailing stop manage the exit; break even and partials reduce risk.
- Before every order: where do I enter, where do I exit if wrong, where do I exit if right.

## Practical exercise

1. On the demo account open a market order with SL and TP, then a buy limit and a sell stop.
2. Try deliberately placing a stop on the wrong side to see how the platform reacts.
3. Calculate the size of a practice order with the [lot size calculator](tool:position-size).

?? You want to buy if price breaks a resistance upwards. Which order do you use? || Buy limit | Buy stop | Sell stop || 2 || The buy stop triggers when price rises to the level: it's the bullish breakout order.
?? Where should the stop loss go? || Where it suits you not to lose | Where your idea is invalidated | Always 5 pips away || 2 || The stop must sit beyond the point where the scenario is no longer valid, not at a random distance.
?? What does a trailing stop do? || Moves the stop behind price as it moves into profit | Always closes at breakeven | Doubles the position || 1 || It follows price at a fixed distance to protect gains.
?? What is slippage? || A monthly fee | The difference between requested and executed price | A type of order || 2 || In fast moments execution can happen at a price different from the one you saw.`
    ),
  ],
};
