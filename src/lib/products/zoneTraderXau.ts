// Codice sorgente venduto dopo il pagamento. Importato SOLO da route/pagine server
// (mai da un componente "use client"): non deve finire nel bundle JS pubblico.
// Il codice Pine e' quello fornito da Andrea, invariato (qui solo con l'escape per la stringa TypeScript).
// v2 (2026-10-08): modalita' take profit (Fixed RR / Zone-to-zone / Zone-to-zone or RR); TP1 e TP2 a 1/3 e 2/3 del percorso verso TP3.
// v3 (2026-10-09): il piano di trade si chiude (e le linee spariscono) anche quando viene colpito lo stop, non solo il TP3.
export const ZONE_TRADER_XAU_PINE = `// © GoForexHub (goforexhub.com)

//@version=6
indicator("Zone Trader XAU - Zone Map", "ZT XAU Zones", overlay=true, max_boxes_count=500, max_lines_count=500, max_labels_count=500)

//------------------------------------------------------------------------------
// Inputs
//------------------------------------------------------------------------------
groupRisk = "Risk / Target"
pipSize = input.float(0.10, "Pip size", minval=0.00001, step=0.01, group=groupRisk)
stopLossPips = input.int(150, "Reference stop loss in pips", minval=1, group=groupRisk)
rewardRatio = input.float(3.0, "Fallback RR", minval=0.1, step=0.1, group=groupRisk)
takeProfitMode = input.string("Zone-to-zone or RR", "Take profit mode", options=["Fixed RR", "Zone-to-zone", "Zone-to-zone or RR"], group=groupRisk)
minZoneTargetRR = input.float(1.0, "Minimum zone-to-zone RR", minval=0.0, step=0.1, group=groupRisk)
zoneTargetBufferPips = input.int(5, "Zone target buffer in pips", minval=0, group=groupRisk)

groupZones = "Zone detection"
minDisplacementPips = input.int(150, "Minimum impulse body in pips", minval=1, group=groupZones)
baseSearchBars = input.int(5, "Base candle search bars", minval=1, maxval=20, group=groupZones)
maxZoneAge = input.int(50, "Maximum zone age in bars", minval=1, maxval=500, group=groupZones)
maxZonesPerSide = input.int(4, "Maximum zones per side", minval=1, maxval=100, group=groupZones)
invalidationMode = input.string("Close", "Invalidation mode", options=["Close", "Wick"], group=groupZones)
invalidationBufferPips = input.int(0, "Invalidation buffer in pips", minval=0, group=groupZones)
oneAlertPerZone = input.bool(true, "One retest alert per zone", group=groupZones)

groupVisual = "Visual"
buyZoneColor = input.color(color.new(color.green, 82), "Buy zone fill", group=groupVisual)
buyBorderColor = input.color(color.green, "Buy zone border", group=groupVisual)
sellZoneColor = input.color(color.new(color.red, 82), "Sell zone fill", group=groupVisual)
sellBorderColor = input.color(color.red, "Sell zone border", group=groupVisual)
mitigatedZoneColor = input.color(color.new(color.gray, 88), "Mitigated zone fill", group=groupVisual)
mitigatedBorderColor = input.color(color.gray, "Mitigated zone border", group=groupVisual)
zoneBorderWidth = input.int(1, "Zone border width", minval=1, maxval=5, group=groupVisual)
showSignalLabels = input.bool(false, "Show retest labels", group=groupVisual)
showDashboard = input.bool(true, "Show dashboard", group=groupVisual)

groupPlan = "Trade plan"
showTradePlan = input.bool(true, "Show entry / SL / TP lines", group=groupPlan)
entryMode = input.string("Close", "Entry price", options=["Close", "Zone midpoint", "Zone edge"], group=groupPlan)
slMode = input.string("Fixed pips", "Stop loss mode", options=["Fixed pips", "Beyond zone"], group=groupPlan)
slBufferPips = input.int(5, "Beyond-zone SL buffer in pips", minval=0, group=groupPlan)
planExtendBars = input.int(28, "Plan line length in bars", minval=5, maxval=300, group=groupPlan)
maxTradePlans = input.int(1, "Maximum visible trade plans", minval=1, maxval=20, group=groupPlan)
showPlanPriceLabels = input.bool(true, "Show compact price labels", group=groupPlan)

//------------------------------------------------------------------------------
// Zone arrays
//------------------------------------------------------------------------------
var array<box> buyBoxes = array.new<box>()
var array<float> buyTops = array.new<float>()
var array<float> buyBottoms = array.new<float>()
var array<int> buySetupBars = array.new<int>()
var array<bool> buyTouched = array.new<bool>()
var array<bool> buyMitigated = array.new<bool>()
var array<int> buyIds = array.new<int>()

var array<box> sellBoxes = array.new<box>()
var array<float> sellTops = array.new<float>()
var array<float> sellBottoms = array.new<float>()
var array<int> sellSetupBars = array.new<int>()
var array<bool> sellTouched = array.new<bool>()
var array<bool> sellMitigated = array.new<bool>()
var array<int> sellIds = array.new<int>()

var int nextZoneId = 1
var array<line> planLines = array.new<line>()
var array<label> planLabels = array.new<label>()
var bool activePlan = false
var bool activePlanIsBuy = false
var float activePlanTp3 = na
var float activePlanSl = na
var int activePlanStartBar = 0
var int activePlanTargetZoneId = 0
var bool activePlanTargetIsBuy = false

//------------------------------------------------------------------------------
// Helpers
//------------------------------------------------------------------------------
priceFromPips(float pips) =>
    pips * pipSize

zoneOverlapsBar(float top, float bottom) =>
    low <= top and high >= bottom

zoneBroken(float top, float bottom, bool isBuyZone) =>
    buffer = priceFromPips(invalidationBufferPips)
    if isBuyZone
        invalidationMode == "Wick" ? low < bottom - buffer : close < bottom - buffer
    else
        invalidationMode == "Wick" ? high > top + buffer : close > top + buffer

findBaseOffset(bool forBuy) =>
    int offset = 1
    bool found = false
    for i = 1 to baseSearchBars
        if not found
            if forBuy and close[i] < open[i]
                offset := i
                found := true
            if not forBuy and close[i] > open[i]
                offset := i
                found := true
    offset

zoneExists(array<int> setupBars, int setupBar) =>
    bool exists = false
    if array.size(setupBars) > 0
        for i = 0 to array.size(setupBars) - 1
            if array.get(setupBars, i) == setupBar
                exists := true
    exists

removeZone(array<box> boxes, array<float> tops, array<float> bottoms, array<int> setupBars, array<bool> touched, array<bool> mitigated, array<int> ids, int idx) =>
    if idx >= 0 and idx < array.size(boxes)
        box.delete(array.get(boxes, idx))
        array.remove(boxes, idx)
        array.remove(tops, idx)
        array.remove(bottoms, idx)
        array.remove(setupBars, idx)
        array.remove(touched, idx)
        array.remove(mitigated, idx)
        array.remove(ids, idx)

addZone(array<box> boxes, array<float> tops, array<float> bottoms, array<int> setupBars, array<bool> touched, array<bool> mitigated, array<int> ids, int zoneId, float top, float bottom, int leftBar, int setupBar, bool isBuyZone) =>
    if not zoneExists(setupBars, setupBar) and top > bottom
        zoneBox = box.new(left=leftBar, top=top, right=setupBar + maxZoneAge, bottom=bottom, xloc=xloc.bar_index, bgcolor=isBuyZone ? buyZoneColor : sellZoneColor, border_color=isBuyZone ? buyBorderColor : sellBorderColor, border_width=zoneBorderWidth)
        array.push(boxes, zoneBox)
        array.push(tops, top)
        array.push(bottoms, bottom)
        array.push(setupBars, setupBar)
        array.push(touched, false)
        array.push(mitigated, false)
        array.push(ids, zoneId)
        while array.size(boxes) > maxZonesPerSide
            removeZone(boxes, tops, bottoms, setupBars, touched, mitigated, ids, 0)

nearestSellTarget(float entry, float risk) =>
    float target = na
    buffer = priceFromPips(zoneTargetBufferPips)
    if array.size(sellBoxes) > 0
        for i = 0 to array.size(sellBoxes) - 1
            if array.get(sellMitigated, i)
                continue
            candidate = array.get(sellBottoms, i) - buffer
            rr = (candidate - entry) / risk
            if candidate > entry and rr >= minZoneTargetRR
                target := na(target) or candidate < target ? candidate : target
    target

nearestBuyTarget(float entry, float risk) =>
    float target = na
    buffer = priceFromPips(zoneTargetBufferPips)
    if array.size(buyBoxes) > 0
        for i = 0 to array.size(buyBoxes) - 1
            if array.get(buyMitigated, i)
                continue
            candidate = array.get(buyTops, i) + buffer
            rr = (entry - candidate) / risk
            if candidate < entry and rr >= minZoneTargetRR
                target := na(target) or candidate > target ? candidate : target
    target

activeCount(array<bool> mitigated) =>
    int count = 0
    if array.size(mitigated) > 0
        for i = 0 to array.size(mitigated) - 1
            if not array.get(mitigated, i)
                count += 1
    count

mitigatedCount(array<bool> mitigated) =>
    int count = 0
    if array.size(mitigated) > 0
        for i = 0 to array.size(mitigated) - 1
            if array.get(mitigated, i)
                count += 1
    count

tradeEntryPrice(bool isBuy, float top, float bottom) =>
    if entryMode == "Zone midpoint"
        (top + bottom) / 2.0
    else if entryMode == "Zone edge"
        isBuy ? top : bottom
    else
        close

tradeStopPrice(bool isBuy, float entry, float top, float bottom) =>
    fixedStop = isBuy ? entry - priceFromPips(stopLossPips) : entry + priceFromPips(stopLossPips)
    zoneStop = isBuy ? bottom - priceFromPips(slBufferPips) : top + priceFromPips(slBufferPips)
    candidate = slMode == "Beyond zone" ? zoneStop : fixedStop
    valid = isBuy ? candidate < entry : candidate > entry
    valid ? candidate : fixedStop

tradeTpPrice(bool isBuy, float entry, float risk, float rr) =>
    isBuy ? entry + risk * rr : entry - risk * rr

resolveFinalTp(bool isBuy, float entry, float risk, float zoneTarget) =>
    rrTarget = tradeTpPrice(isBuy, entry, risk, rewardRatio)
    if takeProfitMode == "Fixed RR"
        rrTarget
    else if not na(zoneTarget)
        zoneTarget
    else
        takeProfitMode == "Zone-to-zone or RR" ? rrTarget : na

splitTp(float entry, float finalTp, int part) =>
    entry + (finalTp - entry) * part / 3.0

clearOldTradePlans() =>
    maxObjects = maxTradePlans * 5
    while array.size(planLines) > maxObjects
        line.delete(array.shift(planLines))
    while array.size(planLabels) > maxObjects
        label.delete(array.shift(planLabels))

clearAllTradePlans() =>
    while array.size(planLines) > 0
        line.delete(array.shift(planLines))
    while array.size(planLabels) > 0
        label.delete(array.shift(planLabels))

drawPlanLine(string title, float price, color lineColor, int width) =>
    if not na(price)
        ln = line.new(bar_index, price, bar_index + planExtendBars, price, xloc=xloc.bar_index, extend=extend.none, color=lineColor, width=width)
        array.push(planLines, ln)
        if showPlanPriceLabels
            lb = label.new(bar_index + planExtendBars, price, title + " " + str.tostring(price, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=lineColor, size=size.small)
            array.push(planLabels, lb)

drawTradePlan(bool isBuy, int zoneId, float entry, float sl, float tp1, float tp2, float tp3) =>
    if showTradePlan
        if maxTradePlans <= 1
            clearAllTradePlans()
        side = isBuy ? "BUY" : "SELL"
        drawPlanLine(side + " ENTRY", entry, color.new(color.blue, 0), 2)
        drawPlanLine("SL", sl, color.new(color.red, 0), 2)
        drawPlanLine("TP1", tp1, color.new(color.green, 0), 1)
        drawPlanLine("TP2", tp2, color.new(color.green, 0), 1)
        drawPlanLine("TP3", tp3, color.new(color.lime, 0), 2)
        clearOldTradePlans()

targetZoneId(bool targetIsBuy, float targetPrice) =>
    int zoneId = 0
    if not na(targetPrice)
        if targetIsBuy and array.size(buyBoxes) > 0
            for i = 0 to array.size(buyBoxes) - 1
                candidate = array.get(buyTops, i) + priceFromPips(zoneTargetBufferPips)
                if not array.get(buyMitigated, i) and math.abs(candidate - targetPrice) <= syminfo.mintick * 2
                    zoneId := array.get(buyIds, i)
        if not targetIsBuy and array.size(sellBoxes) > 0
            for i = 0 to array.size(sellBoxes) - 1
                candidate = array.get(sellBottoms, i) - priceFromPips(zoneTargetBufferPips)
                if not array.get(sellMitigated, i) and math.abs(candidate - targetPrice) <= syminfo.mintick * 2
                    zoneId := array.get(sellIds, i)
    zoneId

markZoneMitigated(bool isBuyZone, int zoneId) =>
    if zoneId > 0
        if isBuyZone and array.size(buyBoxes) > 0
            for i = 0 to array.size(buyBoxes) - 1
                if array.get(buyIds, i) == zoneId
                    array.set(buyMitigated, i, true)
                    bx = array.get(buyBoxes, i)
                    box.set_bgcolor(bx, mitigatedZoneColor)
                    box.set_border_color(bx, mitigatedBorderColor)
        if not isBuyZone and array.size(sellBoxes) > 0
            for i = 0 to array.size(sellBoxes) - 1
                if array.get(sellIds, i) == zoneId
                    array.set(sellMitigated, i, true)
                    bx = array.get(sellBoxes, i)
                    box.set_bgcolor(bx, mitigatedZoneColor)
                    box.set_border_color(bx, mitigatedBorderColor)

//------------------------------------------------------------------------------
// Zone invalidation and ageing
//------------------------------------------------------------------------------
if array.size(buyBoxes) > 0
    for i = array.size(buyBoxes) - 1 to 0
        top = array.get(buyTops, i)
        bottom = array.get(buyBottoms, i)
        setupBar = array.get(buySetupBars, i)
        expired = bar_index - setupBar > maxZoneAge
        if expired or zoneBroken(top, bottom, true)
            removeZone(buyBoxes, buyTops, buyBottoms, buySetupBars, buyTouched, buyMitigated, buyIds, i)

if array.size(sellBoxes) > 0
    for i = array.size(sellBoxes) - 1 to 0
        top = array.get(sellTops, i)
        bottom = array.get(sellBottoms, i)
        setupBar = array.get(sellSetupBars, i)
        expired = bar_index - setupBar > maxZoneAge
        if expired or zoneBroken(top, bottom, false)
            removeZone(sellBoxes, sellTops, sellBottoms, sellSetupBars, sellTouched, sellMitigated, sellIds, i)

if activePlan and bar_index > activePlanStartBar and not na(activePlanTp3) and not na(activePlanSl)
    tpHit = activePlanIsBuy ? high >= activePlanTp3 : low <= activePlanTp3
    slHit = activePlanIsBuy ? low <= activePlanSl : high >= activePlanSl
    if tpHit or slHit
        if tpHit
            markZoneMitigated(activePlanTargetIsBuy, activePlanTargetZoneId)
        clearAllTradePlans()
        activePlan := false
        activePlanTp3 := na
        activePlanSl := na
        activePlanStartBar := 0
        activePlanTargetZoneId := 0

//------------------------------------------------------------------------------
// New zone detection
//------------------------------------------------------------------------------
bodySize = math.abs(close - open)
minBodySize = priceFromPips(minDisplacementPips)
canCreateZone = barstate.isconfirmed and bar_index > baseSearchBars and bodySize >= minBodySize

if canCreateZone and close > open
    baseOffset = findBaseOffset(true)
    top = math.max(open[baseOffset], close[baseOffset])
    bottom = low[baseOffset]
    setupBar = bar_index
    leftBar = bar_index - baseOffset
    if top > bottom
        addZone(buyBoxes, buyTops, buyBottoms, buySetupBars, buyTouched, buyMitigated, buyIds, nextZoneId, top, bottom, leftBar, setupBar, true)
        nextZoneId += 1

if canCreateZone and close < open
    baseOffset = findBaseOffset(false)
    top = high[baseOffset]
    bottom = math.min(open[baseOffset], close[baseOffset])
    setupBar = bar_index
    leftBar = bar_index - baseOffset
    if top > bottom
        addZone(sellBoxes, sellTops, sellBottoms, sellSetupBars, sellTouched, sellMitigated, sellIds, nextZoneId, top, bottom, leftBar, setupBar, false)
        nextZoneId += 1

//------------------------------------------------------------------------------
// Retest signals
//------------------------------------------------------------------------------
bool buyRetest = false
bool sellRetest = false
float buyTarget = na
float sellTarget = na

if array.size(buyBoxes) > 0
    for i = array.size(buyBoxes) - 1 to 0
        top = array.get(buyTops, i)
        bottom = array.get(buyBottoms, i)
        setupBar = array.get(buySetupBars, i)
        alreadyTouched = array.get(buyTouched, i)
        isMitigated = array.get(buyMitigated, i)
        if not isMitigated and bar_index > setupBar and zoneOverlapsBar(top, bottom) and (not oneAlertPerZone or not alreadyTouched)
            buyRetest := true
            zoneId = array.get(buyIds, i)
            entry = tradeEntryPrice(true, top, bottom)
            sl = tradeStopPrice(true, entry, top, bottom)
            risk = math.abs(entry - sl)
            if risk > 0
                zoneTarget = nearestSellTarget(entry, risk)
                tp3 = resolveFinalTp(true, entry, risk, zoneTarget)
                if not na(tp3)
                    tp1 = splitTp(entry, tp3, 1)
                    tp2 = splitTp(entry, tp3, 2)
                    zoneTargetUsed = not na(zoneTarget) and math.abs(tp3 - zoneTarget) <= syminfo.mintick * 2
                    buyTarget := tp3
                    array.set(buyTouched, i, true)
                    activePlan := true
                    activePlanIsBuy := true
                    activePlanTp3 := tp3
                    activePlanSl := sl
                    activePlanStartBar := bar_index
                    activePlanTargetZoneId := zoneTargetUsed ? targetZoneId(false, zoneTarget) : 0
                    activePlanTargetIsBuy := false
                    drawTradePlan(true, zoneId, entry, sl, tp1, tp2, tp3)
                    if showSignalLabels
                        labelText = "BUY zone #" + str.tostring(zoneId) + "\\nE " + str.tostring(entry, format.mintick) + "\\nSL " + str.tostring(sl, format.mintick) + "\\nTP3 " + str.tostring(tp3, format.mintick)
                        label.new(bar_index, low, labelText, style=label.style_label_up, textcolor=color.white, color=color.new(color.green, 0))
                    break

if array.size(sellBoxes) > 0
    for i = array.size(sellBoxes) - 1 to 0
        top = array.get(sellTops, i)
        bottom = array.get(sellBottoms, i)
        setupBar = array.get(sellSetupBars, i)
        alreadyTouched = array.get(sellTouched, i)
        isMitigated = array.get(sellMitigated, i)
        if not isMitigated and bar_index > setupBar and zoneOverlapsBar(top, bottom) and (not oneAlertPerZone or not alreadyTouched)
            sellRetest := true
            zoneId = array.get(sellIds, i)
            entry = tradeEntryPrice(false, top, bottom)
            sl = tradeStopPrice(false, entry, top, bottom)
            risk = math.abs(entry - sl)
            if risk > 0
                zoneTarget = nearestBuyTarget(entry, risk)
                tp3 = resolveFinalTp(false, entry, risk, zoneTarget)
                if not na(tp3)
                    tp1 = splitTp(entry, tp3, 1)
                    tp2 = splitTp(entry, tp3, 2)
                    zoneTargetUsed = not na(zoneTarget) and math.abs(tp3 - zoneTarget) <= syminfo.mintick * 2
                    sellTarget := tp3
                    array.set(sellTouched, i, true)
                    activePlan := true
                    activePlanIsBuy := false
                    activePlanTp3 := tp3
                    activePlanSl := sl
                    activePlanStartBar := bar_index
                    activePlanTargetZoneId := zoneTargetUsed ? targetZoneId(true, zoneTarget) : 0
                    activePlanTargetIsBuy := true
                    drawTradePlan(false, zoneId, entry, sl, tp1, tp2, tp3)
                    if showSignalLabels
                        labelText = "SELL zone #" + str.tostring(zoneId) + "\\nE " + str.tostring(entry, format.mintick) + "\\nSL " + str.tostring(sl, format.mintick) + "\\nTP3 " + str.tostring(tp3, format.mintick)
                        label.new(bar_index, high, labelText, style=label.style_label_down, textcolor=color.white, color=color.new(color.red, 0))
                    break

if activePlan and bar_index > activePlanStartBar and not na(activePlanTp3) and not na(activePlanSl)
    tpHit = activePlanIsBuy ? high >= activePlanTp3 : low <= activePlanTp3
    slHit = activePlanIsBuy ? low <= activePlanSl : high >= activePlanSl
    if tpHit or slHit
        if tpHit
            markZoneMitigated(activePlanTargetIsBuy, activePlanTargetZoneId)
        clearAllTradePlans()
        activePlan := false
        activePlanTp3 := na
        activePlanSl := na
        activePlanStartBar := 0
        activePlanTargetZoneId := 0

plotshape(buyRetest, title="Buy zone retest", style=shape.triangleup, location=location.belowbar, color=color.green, size=size.tiny)
plotshape(sellRetest, title="Sell zone retest", style=shape.triangledown, location=location.abovebar, color=color.red, size=size.tiny)

alertcondition(buyRetest, title="Zone Trader BUY retest", message="Price retested a valid BUY zone.")
alertcondition(sellRetest, title="Zone Trader SELL retest", message="Price retested a valid SELL zone.")

//------------------------------------------------------------------------------
// Dashboard
//------------------------------------------------------------------------------
var table dash = table.new(position.top_right, 2, 9, border_width=1)

if showDashboard and barstate.islast
    table.cell(dash, 0, 0, "Zone Trader XAU", text_color=color.white, bgcolor=color.new(color.black, 0))
    table.cell(dash, 1, 0, "Pine v6", text_color=color.white, bgcolor=color.new(color.black, 0))
    table.cell(dash, 0, 1, "Buy zones", text_color=color.white)
    table.cell(dash, 1, 1, str.tostring(activeCount(buyMitigated)) + " fresh / " + str.tostring(mitigatedCount(buyMitigated)) + " mit", text_color=color.green)
    table.cell(dash, 0, 2, "Sell zones", text_color=color.white)
    table.cell(dash, 1, 2, str.tostring(activeCount(sellMitigated)) + " fresh / " + str.tostring(mitigatedCount(sellMitigated)) + " mit", text_color=color.red)
    table.cell(dash, 0, 3, "Min impulse", text_color=color.white)
    table.cell(dash, 1, 3, str.tostring(minDisplacementPips) + " pips", text_color=color.silver)
    table.cell(dash, 0, 4, "Invalidation", text_color=color.white)
    table.cell(dash, 1, 4, invalidationMode + " +" + str.tostring(invalidationBufferPips), text_color=color.silver)
    table.cell(dash, 0, 5, "Max age", text_color=color.white)
    table.cell(dash, 1, 5, str.tostring(maxZoneAge) + " bars", text_color=color.silver)
    table.cell(dash, 0, 6, "Z2Z min RR", text_color=color.white)
    table.cell(dash, 1, 6, str.tostring(minZoneTargetRR), text_color=color.silver)
    table.cell(dash, 0, 7, "Entry / SL", text_color=color.white)
    table.cell(dash, 1, 7, entryMode + " / " + slMode, text_color=color.silver)
    table.cell(dash, 0, 8, "TP mode", text_color=color.white)
    table.cell(dash, 1, 8, takeProfitMode, text_color=color.silver)

if not showDashboard and barstate.islast
    table.clear(dash, 0, 0, 1, 8)

if not showTradePlan and barstate.islast
    clearAllTradePlans()
`;
