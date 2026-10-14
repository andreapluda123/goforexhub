// Codice sorgente venduto dopo il pagamento. Importato SOLO da route/pagine server
// (mai da un componente "use client"): non deve finire nel bundle JS pubblico.
// Il codice Pine e' quello fornito da Andrea, invariato (qui solo con l'escape per la stringa TypeScript).
// v2 (2026-10-08): modalita' take profit (Fixed RR / Zone-to-zone / Zone-to-zone or RR); TP1 e TP2 a 1/3 e 2/3 del percorso verso TP3.
// v3 (2026-10-09): il piano di trade si chiude (e le linee spariscono) anche quando viene colpito lo stop, non solo il TP3.
// v4 (2026-10-10): "Clean Indicator": zone calcolate su un timeframe sorgente (H4), filtri direzione e sessione, segnale al contatto con la zona.
// v5 (2026-10-11): filtro opzionale Volume profile (HVN/POC) sulle zone, con linea e etichetta "SUPPORT + POC" / "RESISTANCE + POC".
// v6 (2026-10-12): il segnale e il piano di trade nascono solo a candela chiusa (barstate.isconfirmed), quindi non cambiano piu' dopo il ricaricamento del grafico.
// v1.0 (2026-10-12): versione di rilascio "Zone Trader XAU v1.0": nome e titolo aggiornati, linee del piano estese verso destra (extend.right).
// 2026-10-14: il prodotto e' ora "VIDYA XAU M30 v4" (Position Box Edition): incrocio prezzo/VIDYA, SL 9,2 in prezzo, quattro modalita' di take profit.
export const ZONE_TRADER_XAU_PINE = `// © GoForexHub (goforexhub.com)

//@version=6
// VIDYA XAU M30 v4 - Position Box Edition
// Disegna il trade stile TradingView Long/Short Position Tool
indicator("VIDYA XAU M30 v4", "VIDYA XAU v4", overlay=true, max_lines_count=500, max_labels_count=500, max_boxes_count=500)

//------------------------------------------------------------------------------
// INPUTS
//------------------------------------------------------------------------------
groupVidya = "VIDYA"
vidyaPeriod = input.int(20, "VIDYA period", minval=2, group=groupVidya)
vidyaShift  = input.int(0, "VIDYA shift", minval=0, maxval=100, group=groupVidya)
vidyaColor  = input.color(#ffb74d, "VIDYA color", group=groupVidya)
vidyaWidth  = input.int(2, "VIDYA width", minval=1, maxval=5, group=groupVidya)

groupTrade = "Trade - Risk"
slDist = input.float(9.2, "Stop loss distance (price)", minval=0.0, step=0.1, group=groupTrade)

groupTP = "Take profit mode"
tpMode = input.string("Single TP", "TP mode", options=["Single TP", "3 TP symmetric", "3 TP asymmetric", "Single TP + trailing"], group=groupTP)
singleTPMult = input.float(3.0, "Single TP multiplier (x SL)", minval=0.5, step=0.1, group=groupTP)
tp1Mult = input.float(1.0, "TP1 multiplier", minval=0.5, step=0.1, group=groupTP)
tp2Mult = input.float(2.0, "TP2 multiplier", minval=0.5, step=0.1, group=groupTP)
tp3Mult = input.float(3.0, "TP3 multiplier", minval=0.5, step=0.1, group=groupTP)
tpA1Mult = input.float(2.0, "TP-A1 multiplier", minval=0.5, step=0.1, group=groupTP)
tpA2Mult = input.float(3.0, "TP-A2 multiplier", minval=0.5, step=0.1, group=groupTP)
tpA3Mult = input.float(5.0, "TP-A3 multiplier", minval=0.5, step=0.1, group=groupTP)
trailTriggerMult = input.float(1.5, "Trailing trigger (x SL)", minval=0.5, step=0.1, group=groupTP)
trailDistMult    = input.float(1.0, "Trailing distance (x SL)", minval=0.5, step=0.1, group=groupTP)

groupFilters = "Filters"
useHours = input.bool(false, "Use hours filter", group=groupFilters)
hourSession = input.session("0800-2000", "Trading session", group=groupFilters)
tradeMon = input.bool(true,  "Mon", group=groupFilters)
tradeTue = input.bool(true,  "Tue", group=groupFilters)
tradeWed = input.bool(true,  "Wed", group=groupFilters)
tradeThu = input.bool(true,  "Thu", group=groupFilters)
tradeFri = input.bool(true,  "Fri", group=groupFilters)
tradeSat = input.bool(false, "Sat", group=groupFilters)
tradeSun = input.bool(false, "Sun", group=groupFilters)
allowBuy  = input.bool(true, "Allow BUY",  group=groupFilters)
allowSell = input.bool(true, "Allow SELL", group=groupFilters)

groupVis = "Visual"
showPositionBox = input.bool(true, "Show position boxes (TV style)", group=groupVis)
showSlTpLines = input.bool(true, "Show SL / TP / Entry lines", group=groupVis)
showPriceLabels = input.bool(true, "Show price labels on right", group=groupVis)
showTradeCard = input.bool(true, "Show trade card label", group=groupVis)
showDash   = input.bool(true, "Show dashboard", group=groupVis)
profitColor = input.color(color.new(#26a69a, 85), "Profit zone fill", group=groupVis)
riskColor   = input.color(color.new(#ef5350, 85), "Risk zone fill", group=groupVis)
profitBorder = input.color(color.new(#26a69a, 40), "Profit zone border", group=groupVis)
riskBorder   = input.color(color.new(#ef5350, 40), "Risk zone border", group=groupVis)
slColor    = input.color(#ef5350, "SL line", group=groupVis)
tpColor    = input.color(#26a69a, "TP line", group=groupVis)
tp2Color   = input.color(#66bb6a, "TP2 line", group=groupVis)
tp3Color   = input.color(#a5d6a7, "TP3 line", group=groupVis)
entryColor = input.color(#2962ff, "Entry line", group=groupVis)
dashText   = input.color(#d1d4dc, "Dashboard text", group=groupVis)
dashBg     = input.color(color.new(#131722, 20), "Dashboard bg", group=groupVis)

//------------------------------------------------------------------------------
// VIDYA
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

crossUp   = ta.crossover(close, vidya)
crossDown = ta.crossunder(close, vidya)

//------------------------------------------------------------------------------
// RESOLVE TP DISTANCES
//------------------------------------------------------------------------------
isMultiTp = tpMode == "3 TP symmetric" or tpMode == "3 TP asymmetric"
useTrailing = tpMode == "Single TP + trailing"

tp1Dist = tpMode == "3 TP symmetric" ? slDist * tp1Mult : tpMode == "3 TP asymmetric" ? slDist * tpA1Mult : slDist * singleTPMult
tp2Dist = tpMode == "3 TP symmetric" ? slDist * tp2Mult : tpMode == "3 TP asymmetric" ? slDist * tpA2Mult : na
tp3Dist = tpMode == "3 TP symmetric" ? slDist * tp3Mult : tpMode == "3 TP asymmetric" ? slDist * tpA3Mult : na
finalTpDist = isMultiTp ? tp3Dist : tp1Dist

//------------------------------------------------------------------------------
// TRADE STATE
//------------------------------------------------------------------------------
var float entryPrice = na
var float slPrice = na
var float tp1Price = na
var float tp2Price = na
var float tp3Price = na
var bool  isBuyTrade = false
var bool  inTrade = false
var int   entryBar = -1
var int   exitBar = -1
var int   part1Filled = 0
var int   part2Filled = 0
var int   part3Filled = 0
var float trailStopPrice = na

// Stats
var int   wins = 0
var int   partialWins = 0
var int   losses = 0
var int   totalTrades = 0
var float totalR = 0.0

// Position box handles (boxes extend as long as trade is live)
var box profitBox = na
var box riskBox = na
// Line handles
var line slLine = na
var line entryLine = na
var line tp1Line = na
var line tp2Line = na
var line tp3Line = na
var line trailLine = na
// Label handles
var label slLabel = na
var label entryLabel = na
var label tp1Label = na
var label tp2Label = na
var label tp3Label = na
var label cardLabel = na

//------------------------------------------------------------------------------
// EXIT CHECK
//------------------------------------------------------------------------------
if inTrade and bar_index > entryBar
    if isBuyTrade
        if low <= slPrice
            // SL hit
            filledParts = (part1Filled + part2Filled + part3Filled) / 3.0
            if filledParts > 0
                realizedR = (part1Filled/3.0)*1.0 + (part2Filled/3.0)*2.0 + (part3Filled/3.0)*3.0
                remainingR = -(1.0 - filledParts) * 1.0
                totalR += realizedR + remainingR
                if realizedR + remainingR > 0
                    partialWins += 1
                else
                    losses += 1
            else
                totalR += -1.0
                losses += 1
            inTrade := false
            exitBar := bar_index
        else
            if part1Filled == 0 and high >= tp1Price
                part1Filled := 1
            if isMultiTp and part2Filled == 0 and not na(tp2Price) and high >= tp2Price
                part2Filled := 1
            if isMultiTp and part3Filled == 0 and not na(tp3Price) and high >= tp3Price
                part3Filled := 1
            if part1Filled == 1 and (not isMultiTp or (part2Filled == 1 and part3Filled == 1))
                wins += 1
                if isMultiTp
                    totalR += (1.0/3.0)*tp1Mult + (1.0/3.0)*tp2Mult + (1.0/3.0)*tp3Mult
                else
                    totalR += singleTPMult
                inTrade := false
                exitBar := bar_index
    else
        if high >= slPrice
            filledParts = (part1Filled + part2Filled + part3Filled) / 3.0
            if filledParts > 0
                realizedR = (part1Filled/3.0)*1.0 + (part2Filled/3.0)*2.0 + (part3Filled/3.0)*3.0
                remainingR = -(1.0 - filledParts) * 1.0
                totalR += realizedR + remainingR
                if realizedR + remainingR > 0
                    partialWins += 1
                else
                    losses += 1
            else
                totalR += -1.0
                losses += 1
            inTrade := false
            exitBar := bar_index
        else
            if part1Filled == 0 and low <= tp1Price
                part1Filled := 1
            if isMultiTp and part2Filled == 0 and not na(tp2Price) and low <= tp2Price
                part2Filled := 1
            if isMultiTp and part3Filled == 0 and not na(tp3Price) and low <= tp3Price
                part3Filled := 1
            if part1Filled == 1 and (not isMultiTp or (part2Filled == 1 and part3Filled == 1))
                wins += 1
                if isMultiTp
                    totalR += (1.0/3.0)*tp1Mult + (1.0/3.0)*tp2Mult + (1.0/3.0)*tp3Mult
                else
                    totalR += singleTPMult
                inTrade := false
                exitBar := bar_index

// Trailing
if inTrade and useTrailing and bar_index > entryBar
    if isBuyTrade
        profitR = (close - entryPrice) / slDist
        if profitR >= trailTriggerMult
            newTrail = close - slDist * trailDistMult
            if na(trailStopPrice) or newTrail > trailStopPrice
                trailStopPrice := newTrail
        if not na(trailStopPrice) and low <= trailStopPrice and inTrade
            wins += 1
            totalR += (trailStopPrice - entryPrice) / slDist
            inTrade := false
            exitBar := bar_index
    else
        profitR = (entryPrice - close) / slDist
        if profitR >= trailTriggerMult
            newTrail = close + slDist * trailDistMult
            if na(trailStopPrice) or newTrail < trailStopPrice
                trailStopPrice := newTrail
        if not na(trailStopPrice) and high >= trailStopPrice and inTrade
            wins += 1
            totalR += (entryPrice - trailStopPrice) / slDist
            inTrade := false
            exitBar := bar_index

//------------------------------------------------------------------------------
// ENTRY
//------------------------------------------------------------------------------
buySignal  = crossUp   and filtersOk and not inTrade and allowBuy
sellSignal = crossDown and filtersOk and not inTrade and allowSell

modeLabel = tpMode == "3 TP symmetric" ? "3TP sym" : tpMode == "3 TP asymmetric" ? "3TP asym" : tpMode == "Single TP + trailing" ? "1TP+trail" : "1TP"

buildCardText(bool isBuy, float entry, float sl, float tp1, float tp2, float tp3, string mode) =>
    side = isBuy ? "BUY" : "SELL"
    base = side + "  " + syminfo.ticker + "  " + timeframe.period + "  [" + mode + "]\\n" +
           "Entry  " + str.tostring(entry, format.mintick) + "\\n" +
           "SL     " + str.tostring(sl, format.mintick) + "\\n" +
           "TP1    " + str.tostring(tp1, format.mintick) + "  (1:" + str.tostring(tp1Dist / slDist, "#.#") + ")"
    base2 = isMultiTp and not na(tp2) ? base + "\\nTP2    " + str.tostring(tp2, format.mintick) + "  (1:" + str.tostring(tp2Dist / slDist, "#.#") + ")" : base
    base3 = isMultiTp and not na(tp3) ? base2 + "\\nTP3    " + str.tostring(tp3, format.mintick) + "  (1:" + str.tostring(tp3Dist / slDist, "#.#") + ")" : base2
    base3

// Clear previous draw
clearTradeDrawings() =>
    box.delete(profitBox)
    box.delete(riskBox)
    line.delete(slLine)
    line.delete(entryLine)
    line.delete(tp1Line)
    line.delete(tp2Line)
    line.delete(tp3Line)
    line.delete(trailLine)
    label.delete(slLabel)
    label.delete(entryLabel)
    label.delete(tp1Label)
    label.delete(tp2Label)
    label.delete(tp3Label)

if buySignal or sellSignal
    clearTradeDrawings()

// --- BUY ENTRY
if buySignal
    entryPrice := close
    slPrice := entryPrice - slDist
    tp1Price := entryPrice + tp1Dist
    tp2Price := isMultiTp ? entryPrice + tp2Dist : na
    tp3Price := isMultiTp ? entryPrice + tp3Dist : na
    isBuyTrade := true
    inTrade := true
    entryBar := bar_index
    exitBar := -1
    part1Filled := 0
    part2Filled := 0
    part3Filled := 0
    trailStopPrice := na
    totalTrades += 1

    if showPositionBox
        // Profit zone: from entry up to final TP
        profitBox := box.new(left=bar_index, top=entryPrice + finalTpDist, right=bar_index + 1, bottom=entryPrice, xloc=xloc.bar_index, bgcolor=profitColor, border_color=profitBorder, border_width=1)
        // Risk zone: from entry down to SL
        riskBox := box.new(left=bar_index, top=entryPrice, right=bar_index + 1, bottom=slPrice, xloc=xloc.bar_index, bgcolor=riskColor, border_color=riskBorder, border_width=1)

    if showSlTpLines
        entryLine := line.new(bar_index, entryPrice, bar_index + 25, entryPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(entryColor, 0), width=2, style=line.style_solid)
        slLine := line.new(bar_index, slPrice, bar_index + 25, slPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(slColor, 0), width=1, style=line.style_dashed)
        tp1Line := line.new(bar_index, tp1Price, bar_index + 25, tp1Price, xloc=xloc.bar_index, extend=extend.right, color=color.new(tpColor, 0), width=1, style=line.style_dashed)
        if isMultiTp
            tp2Line := line.new(bar_index, tp2Price, bar_index + 25, tp2Price, xloc=xloc.bar_index, extend=extend.right, color=color.new(tp2Color, 0), width=1, style=line.style_dashed)
            tp3Line := line.new(bar_index, tp3Price, bar_index + 25, tp3Price, xloc=xloc.bar_index, extend=extend.right, color=color.new(tp3Color, 0), width=1, style=line.style_dashed)

    if showPriceLabels
        entryLabel := label.new(bar_index + 25, entryPrice, "ENTRY  " + str.tostring(entryPrice, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(entryColor, 10), size=size.small)
        slLabel := label.new(bar_index + 25, slPrice, "SL  " + str.tostring(slPrice, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(slColor, 10), size=size.small)
        tp1Label := label.new(bar_index + 25, tp1Price, "TP1  " + str.tostring(tp1Price, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(tpColor, 10), size=size.small)
        if isMultiTp
            tp2Label := label.new(bar_index + 25, tp2Price, "TP2  " + str.tostring(tp2Price, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(tp2Color, 10), size=size.small)
            tp3Label := label.new(bar_index + 25, tp3Price, "TP3  " + str.tostring(tp3Price, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(tp3Color, 10), size=size.small)

    if showTradeCard
        cardLabel := label.new(bar_index, low, buildCardText(true, entryPrice, slPrice, tp1Price, tp2Price, tp3Price, modeLabel), xloc=xloc.bar_index, yloc=yloc.belowbar, style=label.style_label_up, textcolor=color.white, color=color.new(#26a69a, 10), size=size.normal, textalign=text.align_left)

// --- SELL ENTRY
if sellSignal
    entryPrice := close
    slPrice := entryPrice + slDist
    tp1Price := entryPrice - tp1Dist
    tp2Price := isMultiTp ? entryPrice - tp2Dist : na
    tp3Price := isMultiTp ? entryPrice - tp3Dist : na
    isBuyTrade := false
    inTrade := true
    entryBar := bar_index
    exitBar := -1
    part1Filled := 0
    part2Filled := 0
    part3Filled := 0
    trailStopPrice := na
    totalTrades += 1

    if showPositionBox
        // Profit zone: from entry down to final TP
        profitBox := box.new(left=bar_index, top=entryPrice, right=bar_index + 1, bottom=entryPrice - finalTpDist, xloc=xloc.bar_index, bgcolor=profitColor, border_color=profitBorder, border_width=1)
        // Risk zone: from entry up to SL
        riskBox := box.new(left=bar_index, top=slPrice, right=bar_index + 1, bottom=entryPrice, xloc=xloc.bar_index, bgcolor=riskColor, border_color=riskBorder, border_width=1)

    if showSlTpLines
        entryLine := line.new(bar_index, entryPrice, bar_index + 25, entryPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(entryColor, 0), width=2, style=line.style_solid)
        slLine := line.new(bar_index, slPrice, bar_index + 25, slPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(slColor, 0), width=1, style=line.style_dashed)
        tp1Line := line.new(bar_index, tp1Price, bar_index + 25, tp1Price, xloc=xloc.bar_index, extend=extend.right, color=color.new(tpColor, 0), width=1, style=line.style_dashed)
        if isMultiTp
            tp2Line := line.new(bar_index, tp2Price, bar_index + 25, tp2Price, xloc=xloc.bar_index, extend=extend.right, color=color.new(tp2Color, 0), width=1, style=line.style_dashed)
            tp3Line := line.new(bar_index, tp3Price, bar_index + 25, tp3Price, xloc=xloc.bar_index, extend=extend.right, color=color.new(tp3Color, 0), width=1, style=line.style_dashed)

    if showPriceLabels
        entryLabel := label.new(bar_index + 25, entryPrice, "ENTRY  " + str.tostring(entryPrice, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(entryColor, 10), size=size.small)
        slLabel := label.new(bar_index + 25, slPrice, "SL  " + str.tostring(slPrice, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(slColor, 10), size=size.small)
        tp1Label := label.new(bar_index + 25, tp1Price, "TP1  " + str.tostring(tp1Price, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(tpColor, 10), size=size.small)
        if isMultiTp
            tp2Label := label.new(bar_index + 25, tp2Price, "TP2  " + str.tostring(tp2Price, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(tp2Color, 10), size=size.small)
            tp3Label := label.new(bar_index + 25, tp3Price, "TP3  " + str.tostring(tp3Price, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=color.new(tp3Color, 10), size=size.small)

    if showTradeCard
        cardLabel := label.new(bar_index, high, buildCardText(false, entryPrice, slPrice, tp1Price, tp2Price, tp3Price, modeLabel), xloc=xloc.bar_index, yloc=yloc.abovebar, style=label.style_label_down, textcolor=color.white, color=color.new(#ef5350, 10), size=size.normal, textalign=text.align_left)

//------------------------------------------------------------------------------
// EXTEND BOXES & LINES WHILE TRADE IS LIVE
//------------------------------------------------------------------------------
if inTrade and bar_index > entryBar
    if showPositionBox
        if not na(profitBox)
            box.set_right(profitBox, bar_index + 1)
        if not na(riskBox)
            box.set_right(riskBox, bar_index + 1)
    if showSlTpLines
        if not na(entryLine)
            line.set_x2(entryLine, bar_index + 25)
        if not na(slLine)
            line.set_x2(slLine, bar_index + 25)
        if not na(tp1Line)
            line.set_x2(tp1Line, bar_index + 25)
        if not na(tp2Line)
            line.set_x2(tp2Line, bar_index + 25)
        if not na(tp3Line)
            line.set_x2(tp3Line, bar_index + 25)
    if showPriceLabels
        if not na(entryLabel)
            label.set_x(entryLabel, bar_index + 25)
        if not na(slLabel)
            label.set_x(slLabel, bar_index + 25)
        if not na(tp1Label)
            label.set_x(tp1Label, bar_index + 25)
        if not na(tp2Label)
            label.set_x(tp2Label, bar_index + 25)
        if not na(tp3Label)
            label.set_x(tp3Label, bar_index + 25)

// Update trailing line
if inTrade and useTrailing and not na(trailStopPrice)
    line.delete(trailLine)
    trailLine := line.new(bar_index, trailStopPrice, bar_index + 10, trailStopPrice, xloc=xloc.bar_index, extend=extend.right, color=color.new(#ffb74d, 0), width=2, style=line.style_dotted)

// Freeze boxes when trade closes
if not inTrade and inTrade[1]
    if showPositionBox and not na(profitBox)
        box.set_right(profitBox, bar_index)
    if showPositionBox and not na(riskBox)
        box.set_right(riskBox, bar_index)

//------------------------------------------------------------------------------
// ARROWS
//------------------------------------------------------------------------------
plotshape(buySignal,  title="BUY",  style=shape.triangleup,   location=location.belowbar, color=color.new(#26a69a, 0), size=size.small, text="BUY",  textcolor=color.white)
plotshape(sellSignal, title="SELL", style=shape.triangledown, location=location.abovebar, color=color.new(#ef5350, 0), size=size.small, text="SELL", textcolor=color.white)

//------------------------------------------------------------------------------
// ALERTS
//------------------------------------------------------------------------------
alertcondition(buySignal,  title="BUY signal",  message="VIDYA XAU BUY signal")
alertcondition(sellSignal, title="SELL signal", message="VIDYA XAU SELL signal")

buildAlertJson(string side, float entry, float sl, float tp1, float tp2, float tp3, string mode) =>
    base = '{"symbol":"' + syminfo.ticker + '","tf":"' + timeframe.period + '","strategy":"VIDYA-XAU","mode":"' + mode + '","side":"' + side + '","entry":' + str.tostring(entry, format.mintick) + ',"sl":' + str.tostring(sl, format.mintick) + ',"tp1":' + str.tostring(tp1, format.mintick)
    mid = isMultiTp and not na(tp2) ? ',"tp2":' + str.tostring(tp2, format.mintick) : ''
    end = isMultiTp and not na(tp3) ? ',"tp3":' + str.tostring(tp3, format.mintick) + '}' : '}'
    base + mid + end

if buySignal
    alert(buildAlertJson("BUY", entryPrice, slPrice, tp1Price, tp2Price, tp3Price, modeLabel), alert.freq_once_per_bar_close)
if sellSignal
    alert(buildAlertJson("SELL", entryPrice, slPrice, tp1Price, tp2Price, tp3Price, modeLabel), alert.freq_once_per_bar_close)

//------------------------------------------------------------------------------
// DASHBOARD
//------------------------------------------------------------------------------
var table dash = table.new(position.bottom_left, 2, 14, border_width=1, border_color=color.new(#363a45, 0), frame_color=color.new(#363a45, 0), frame_width=1, bgcolor=dashBg)

ct(int c, int r, string t) => table.cell(dash, c, r, t, text_color=dashText, text_size=size.small, bgcolor=dashBg)
cv(int c, int r, string t, color col) => table.cell(dash, c, r, t, text_color=col, text_size=size.small, bgcolor=dashBg)

if showDash and barstate.islast
    total = wins + partialWins + losses
    winRate = total > 0 ? (wins + partialWins) * 100.0 / total : 0.0
    cleanRate = total > 0 ? wins * 100.0 / total : 0.0
    expectancyR = total > 0 ? totalR / total : 0.0

    stateText = inTrade ? (isBuyTrade ? "BUY ACTIVE" : "SELL ACTIVE") : "flat"
    stateCol  = inTrade ? (isBuyTrade ? #26a69a : #ef5350) : #787b86

    ct(0, 0, "VIDYA XAU v4")
    cv(1, 0, timeframe.period + " · " + modeLabel, #b2b5be)

    ct(0, 1, "State")
    cv(1, 1, stateText, stateCol)

    ct(0, 2, "Entry")
    cv(1, 2, na(entryPrice) ? "-" : str.tostring(entryPrice, format.mintick), #2962ff)

    ct(0, 3, "SL")
    cv(1, 3, na(slPrice) ? "-" : str.tostring(slPrice, format.mintick), slColor)

    ct(0, 4, "TP1")
    cv(1, 4, na(tp1Price) ? "-" : str.tostring(tp1Price, format.mintick) + (part1Filled == 1 ? " OK" : ""), tpColor)

    ct(0, 5, "TP2")
    cv(1, 5, na(tp2Price) ? "-" : str.tostring(tp2Price, format.mintick) + (part2Filled == 1 ? " OK" : ""), tp2Color)

    ct(0, 6, "TP3")
    cv(1, 6, na(tp3Price) ? "-" : str.tostring(tp3Price, format.mintick) + (part3Filled == 1 ? " OK" : ""), tp3Color)

    ct(0, 7, "Trades")
    cv(1, 7, str.tostring(totalTrades), #b2b5be)

    ct(0, 8, "Full / Partial / Loss")
    cv(1, 8, str.tostring(wins) + " / " + str.tostring(partialWins) + " / " + str.tostring(losses), wins >= losses ? #26a69a : #ef5350)

    ct(0, 9, "Win rate")
    cv(1, 9, str.tostring(winRate, "#.#") + "% (" + str.tostring(cleanRate, "#.#") + "% clean)", winRate >= 50 ? #26a69a : #ffb74d)

    ct(0, 10, "Expectancy (R)")
    cv(1, 10, str.tostring(expectancyR, "#.##") + " R/trade", expectancyR > 0 ? #26a69a : #ef5350)

    ct(0, 11, "Total R")
    cv(1, 11, str.tostring(totalR, "#.##") + " R", totalR > 0 ? #26a69a : #ef5350)

    ct(0, 12, "Session")
    cv(1, 12, inSession ? "OPEN" : "CLOSED", inSession ? #26a69a : #ef5350)

    ct(0, 13, "Day")
    cv(1, 13, dayOk ? "OK" : "filtered", dayOk ? #26a69a : #787b86)

if not showDash and barstate.islast
    table.clear(dash, 0, 0, 1, 13)
`;
