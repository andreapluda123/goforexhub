// Codice sorgente venduto dopo il pagamento. Importato SOLO da route/pagine server
// (mai da un componente "use client"): non deve finire nel bundle JS pubblico.
// Il codice Pine e' quello fornito da Andrea, invariato (qui solo con l'escape per la stringa TypeScript).
// v2 (2026-10-08): modalita' take profit (Fixed RR / Zone-to-zone / Zone-to-zone or RR); TP1 e TP2 a 1/3 e 2/3 del percorso verso TP3.
// v3 (2026-10-09): il piano di trade si chiude (e le linee spariscono) anche quando viene colpito lo stop, non solo il TP3.
// v4 (2026-10-10): "Clean Indicator": zone calcolate su un timeframe sorgente (H4), filtri direzione e sessione, segnale al contatto con la zona.
// v5 (2026-10-11): filtro opzionale Volume profile (HVN/POC) sulle zone, con linea e etichetta "SUPPORT + POC" / "RESISTANCE + POC".
// v6 (2026-10-12): il segnale e il piano di trade nascono solo a candela chiusa (barstate.isconfirmed), quindi non cambiano piu' dopo il ricaricamento del grafico.
// v1.0 (2026-10-12): versione di rilascio "Zone Trader XAU v1.0": nome e titolo aggiornati, linee del piano estese verso destra (extend.right).
// 2026-10-14: sostituito su richiesta con "VIDYA XAU M30 - EA Port" (incrocio prezzo/VIDYA, SL 9,2 e TP 27,6 in prezzo). I testi di pagina e guida descrivono ancora Zone Trader XAU.
export const ZONE_TRADER_XAU_PINE = `// © GoForexHub (goforexhub.com)

//@version=6
// VIDYA XAU M30 - EA Port to Pine (fixed: no global modification in function)
indicator("VIDYA XAU M30 - EA Port", "VIDYA XAU M30", overlay=true, max_lines_count=500, max_labels_count=500)

//------------------------------------------------------------------------------
// INPUTS
//------------------------------------------------------------------------------
groupVidya = "VIDYA"
vidyaPeriod = input.int(20, "VIDYA period", minval=2, group=groupVidya)
vidyaShift  = input.int(0, "VIDYA shift", minval=0, maxval=100, group=groupVidya)
vidyaColor  = input.color(#ffb74d, "VIDYA color", group=groupVidya)
vidyaWidth  = input.int(2, "VIDYA width", minval=1, maxval=5, group=groupVidya)

groupTrade = "Trade (from EA)"
slDist = input.float(9.2, "Stop loss distance (price)", minval=0.0, step=0.1, group=groupTrade, tooltip="92 pips XAU = 9.2 di prezzo")
tpDist = input.float(27.6, "Take profit distance (price)", minval=0.0, step=0.1, group=groupTrade, tooltip="276 pips XAU = 27.6 di prezzo")

groupFilters = "Filters (from EA)"
useHours = input.bool(false, "Use hours filter", group=groupFilters)
hourSession = input.session("0800-2000", "Trading session (server)", group=groupFilters)
tradeMon = input.bool(true,  "Monday",    group=groupFilters)
tradeTue = input.bool(true,  "Tuesday",   group=groupFilters)
tradeWed = input.bool(true,  "Wednesday", group=groupFilters)
tradeThu = input.bool(true,  "Thursday",  group=groupFilters)
tradeFri = input.bool(true,  "Friday",    group=groupFilters)
tradeSat = input.bool(false, "Saturday",  group=groupFilters)
tradeSun = input.bool(false, "Sunday",    group=groupFilters)
allowBuy  = input.bool(true, "Allow BUY",  group=groupFilters)
allowSell = input.bool(true, "Allow SELL", group=groupFilters)

groupVis = "Visual"
showArrows = input.bool(true, "Show BUY / SELL arrows", group=groupVis)
showSlTp   = input.bool(true, "Show SL / TP lines", group=groupVis)
showBg     = input.bool(true, "Background in trade", group=groupVis)
showDash   = input.bool(true, "Show dashboard", group=groupVis)
buyColor   = input.color(#26a69a, "Buy color", group=groupVis)
sellColor  = input.color(#ef5350, "Sell color", group=groupVis)
slColor    = input.color(#ef5350, "SL color", group=groupVis)
tpColor    = input.color(#26a69a, "TP color", group=groupVis)
dashText   = input.color(#d1d4dc, "Dashboard text", group=groupVis)
dashBg     = input.color(color.new(#131722, 20), "Dashboard bg", group=groupVis)

//------------------------------------------------------------------------------
// VIDYA (Variable Index Dynamic Average) - same formula as EA
//------------------------------------------------------------------------------
src = close
change_ = ta.change(src)
up = change_ > 0 ? change_ : 0.0
dn = change_ < 0 ? -change_ : 0.0
upSum = math.sum(up, vidyaPeriod)
dnSum = math.sum(dn, vidyaPeriod)
cmo = (upSum + dnSum) == 0 ? 0.0 : 100.0 * (upSum - dnSum) / (upSum + dnSum)
k = 2.0 / (vidyaPeriod + 1.0)
var float vidyaRaw = na
vidyaRaw := na(vidyaRaw[1]) ? src : vidyaRaw[1] + k * math.abs(cmo / 100.0) * (src - vidyaRaw[1])
vidya = vidyaShift > 0 ? vidyaRaw[vidyaShift] : vidyaRaw

plot(vidya, "VIDYA", color=vidyaColor, linewidth=vidyaWidth)

//------------------------------------------------------------------------------
// FILTERS
//------------------------------------------------------------------------------
inSession = not useHours or not na(time(timeframe.period, hourSession))
dayOk = switch dayofweek
    dayofweek.monday    => tradeMon
    dayofweek.tuesday   => tradeTue
    dayofweek.wednesday => tradeWed
    dayofweek.thursday  => tradeThu
    dayofweek.friday    => tradeFri
    dayofweek.saturday  => tradeSat
    dayofweek.sunday    => tradeSun
    => false
filtersOk = inSession and dayOk and barstate.isconfirmed

//------------------------------------------------------------------------------
// SIGNALS
//------------------------------------------------------------------------------
crossUp   = ta.crossover(close, vidya)
crossDown = ta.crossunder(close, vidya)

//------------------------------------------------------------------------------
// INTERNAL TRADE SIMULATION (stats only, no real orders)
//------------------------------------------------------------------------------
var float entryPrice = na
var float slPrice = na
var float tpPrice = na
var bool  isBuyTrade = false
var bool  inTrade = false
var int   entryBar = -1
var int   wins = 0
var int   losses = 0
var int   totalTrades = 0
var float lastWin = 0.0
var float lastLoss = 0.0

// Line handles stored globally
var line slLine = na
var line tpLine = na
var line entryLine = na

// --- Exit check (only if trade was opened on a previous bar)
if inTrade and bar_index > entryBar
    if isBuyTrade
        slHit = slDist > 0 and low <= slPrice
        tpHit = tpDist > 0 and high >= tpPrice
        if slHit
            losses += 1
            lastLoss := slDist
            inTrade := false
        else if tpHit
            wins += 1
            lastWin := tpDist
            inTrade := false
    else
        slHit = slDist > 0 and high >= slPrice
        tpHit = tpDist > 0 and low <= tpPrice
        if slHit
            losses += 1
            lastLoss := slDist
            inTrade := false
        else if tpHit
            wins += 1
            lastWin := tpDist
            inTrade := false

// --- Entry check
buySignal  = crossUp   and filtersOk and not inTrade and allowBuy
sellSignal = crossDown and filtersOk and not inTrade and allowSell

// --- Draw lines on entry (inline, no function)
if buySignal
    entryPrice := close
    slPrice := entryPrice - slDist
    tpPrice := entryPrice + tpDist
    isBuyTrade := true
    inTrade := true
    entryBar := bar_index
    totalTrades += 1
    if showSlTp
        line.delete(slLine)
        line.delete(tpLine)
        line.delete(entryLine)
        slLine := line.new(bar_index, slPrice, bar_index + 30, slPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(slColor, 30), width=1, style=line.style_dashed)
        tpLine := line.new(bar_index, tpPrice, bar_index + 30, tpPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(tpColor, 30), width=1, style=line.style_dashed)
        entryLine := line.new(bar_index, entryPrice, bar_index + 30, entryPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(#2962ff, 20), width=1)

if sellSignal
    entryPrice := close
    slPrice := entryPrice + slDist
    tpPrice := entryPrice - tpDist
    isBuyTrade := false
    inTrade := true
    entryBar := bar_index
    totalTrades += 1
    if showSlTp
        line.delete(slLine)
        line.delete(tpLine)
        line.delete(entryLine)
        slLine := line.new(bar_index, slPrice, bar_index + 30, slPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(slColor, 30), width=1, style=line.style_dashed)
        tpLine := line.new(bar_index, tpPrice, bar_index + 30, tpPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(tpColor, 30), width=1, style=line.style_dashed)
        entryLine := line.new(bar_index, entryPrice, bar_index + 30, entryPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(#2962ff, 20), width=1)

// --- Clear lines when trade exits
if not inTrade and inTrade[1]
    line.delete(slLine)
    line.delete(tpLine)
    line.delete(entryLine)
    slLine := na
    tpLine := na
    entryLine := na

//------------------------------------------------------------------------------
// VISUALS
//------------------------------------------------------------------------------
plotshape(showArrows and buySignal,  title="BUY",  style=shape.triangleup,   location=location.belowbar, color=buyColor,  size=size.small, text="BUY",  textcolor=color.white)
plotshape(showArrows and sellSignal, title="SELL", style=shape.triangledown, location=location.abovebar, color=sellColor, size=size.small, text="SELL", textcolor=color.white)

bgcolor(showBg and inTrade and isBuyTrade  ? color.new(buyColor, 92)  : na, title="Buy trade bg")
bgcolor(showBg and inTrade and not isBuyTrade ? color.new(sellColor, 92) : na, title="Sell trade bg")

//------------------------------------------------------------------------------
// ALERTS
//------------------------------------------------------------------------------
alertcondition(buySignal,  title="BUY signal",  message="VIDYA XAU M30 BUY signal")
alertcondition(sellSignal, title="SELL signal", message="VIDYA XAU M30 SELL signal")

buildAlertJson(string side, float entry, float sl, float tp) =>
    '{"symbol":"' + syminfo.ticker + '","tf":"' + timeframe.period + '","strategy":"VIDYA-XAU-M30","side":"' + side + '","entry":' + str.tostring(entry, format.mintick) + ',"sl":' + str.tostring(sl, format.mintick) + ',"tp":' + str.tostring(tp, format.mintick) + ',"rr":"1:3"}'

if buySignal
    alert(buildAlertJson("BUY", entryPrice, slPrice, tpPrice), alert.freq_once_per_bar_close)
if sellSignal
    alert(buildAlertJson("SELL", entryPrice, slPrice, tpPrice), alert.freq_once_per_bar_close)

//------------------------------------------------------------------------------
// DASHBOARD (bottom-left)
//------------------------------------------------------------------------------
var table dash = table.new(position.bottom_left, 2, 12, border_width=1, border_color=color.new(#363a45, 0), frame_color=color.new(#363a45, 0), frame_width=1, bgcolor=dashBg)

ct(int c, int r, string t) => table.cell(dash, c, r, t, text_color=dashText, text_size=size.small, bgcolor=dashBg)
cv(int c, int r, string t, color col) => table.cell(dash, c, r, t, text_color=col, text_size=size.small, bgcolor=dashBg)

if showDash and barstate.islast
    total = wins + losses
    winRate = total > 0 ? wins * 100.0 / total : 0.0
    grossWin = wins * tpDist
    grossLoss = losses * slDist
    profitFactor = grossLoss > 0 ? grossWin / grossLoss : na
    expectancy = total > 0 ? (grossWin - grossLoss) / total : 0.0

    stateText = inTrade ? (isBuyTrade ? "BUY ACTIVE" : "SELL ACTIVE") : "flat"
    stateCol  = inTrade ? (isBuyTrade ? buyColor : sellColor) : #787b86

    ct(0, 0, "VIDYA XAU M30")
    cv(1, 0, "EA port · " + timeframe.period, #b2b5be)

    ct(0, 1, "State")
    cv(1, 1, stateText, stateCol)

    ct(0, 2, "VIDYA")
    cv(1, 2, str.tostring(vidya, format.mintick), vidyaColor)

    ct(0, 3, "Close")
    cv(1, 3, str.tostring(close, format.mintick), close > vidya ? buyColor : sellColor)

    ct(0, 4, "Trades")
    cv(1, 4, str.tostring(totalTrades), #b2b5be)

    ct(0, 5, "Wins / Losses")
    cv(1, 5, str.tostring(wins) + " / " + str.tostring(losses), wins >= losses ? buyColor : sellColor)

    ct(0, 6, "Win rate")
    cv(1, 6, str.tostring(winRate, "#.#") + "%", winRate >= 50 ? buyColor : #ffb74d)

    ct(0, 7, "Profit factor")
    cv(1, 7, na(profitFactor) ? "-" : str.tostring(profitFactor, "#.##"), na(profitFactor) ? #787b86 : profitFactor >= 1 ? buyColor : sellColor)

    ct(0, 8, "Expectancy")
    cv(1, 8, str.tostring(expectancy, "#.##") + " / trade", expectancy > 0 ? buyColor : sellColor)

    ct(0, 9, "SL / TP")
    cv(1, 9, str.tostring(slDist, "#.#") + " / " + str.tostring(tpDist, "#.#") + " (1:3)", #b2b5be)

    ct(0, 10, "Session")
    cv(1, 10, inSession ? "OPEN" : "CLOSED", inSession ? buyColor : sellColor)

    ct(0, 11, "Day")
    cv(1, 11, dayOk ? "OK" : "filtered", dayOk ? buyColor : sellColor)

if not showDash and barstate.islast
    table.clear(dash, 0, 0, 1, 11)
`;
