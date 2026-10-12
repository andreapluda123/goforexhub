// Codice sorgente venduto dopo il pagamento. Importato SOLO da route/pagine server
// (mai da un componente "use client"): non deve finire nel bundle JS pubblico.
// Il codice Pine e' quello fornito da Andrea, invariato (qui solo con l'escape per la stringa TypeScript).
// v2 (2026-10-08): modalita' take profit (Fixed RR / Zone-to-zone / Zone-to-zone or RR); TP1 e TP2 a 1/3 e 2/3 del percorso verso TP3.
// v3 (2026-10-09): il piano di trade si chiude (e le linee spariscono) anche quando viene colpito lo stop, non solo il TP3.
// v4 (2026-10-10): "Clean Indicator": zone calcolate su un timeframe sorgente (H4), filtri direzione e sessione, segnale al contatto con la zona.
// v5 (2026-10-11): filtro opzionale Volume profile (HVN/POC) sulle zone, con linea e etichetta "SUPPORT + POC" / "RESISTANCE + POC".
// v6 (2026-10-12): il segnale e il piano di trade nascono solo a candela chiusa (barstate.isconfirmed), quindi non cambiano piu' dopo il ricaricamento del grafico.
// v1.0 (2026-10-12): versione di rilascio "Zone Trader XAU v1.0": nome e titolo aggiornati, linee del piano estese verso destra (extend.right).
export const ZONE_TRADER_XAU_PINE = `// © GoForexHub (goforexhub.com)

//@version=6
// Zone Trader XAU v1.0
// Clean TradingView indicator release.
// Trade plans are created only on confirmed candles and stay fixed until TP3 or SL.
indicator("Zone Trader XAU v1.0 - Clean Indicator", "ZT XAU v1", overlay=true, max_boxes_count=500, max_lines_count=500, max_labels_count=500)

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
zoneSourceTimeframe = input.timeframe("240", "Zone source timeframe", group=groupZones)
minDisplacementPips = input.int(150, "Minimum impulse body in pips", minval=1, group=groupZones)
baseSearchBars = input.int(5, "Base candle search bars", minval=1, maxval=20, group=groupZones)
maxZoneAge = input.int(50, "Maximum zone age in bars", minval=1, maxval=500, group=groupZones)
maxZonesPerSide = input.int(4, "Maximum zones per side", minval=1, maxval=100, group=groupZones)
invalidationMode = input.string("Close", "Invalidation mode", options=["Close", "Wick"], group=groupZones)
invalidationBufferPips = input.int(0, "Invalidation buffer in pips", minval=0, group=groupZones)
oneTradePerZone = input.bool(true, "One trade signal per zone", group=groupZones)

groupVolume = "Volume profile filter"
useVolumeProfileFilter = input.bool(false, "Use volume profile filter", group=groupVolume)
vpLookbackBars = input.int(120, "Profile lookback bars", minval=20, maxval=500, group=groupVolume)
vpBins = input.int(24, "Profile bins", minval=8, maxval=100, group=groupVolume)
vpNodeThresholdPercent = input.float(70.0, "HVN threshold % of POC", minval=1.0, maxval=100.0, step=1.0, group=groupVolume)
vpMaxDistancePips = input.int(50, "Max zone distance from node in pips", minval=0, group=groupVolume)

groupSignals = "Signals"
tradeDirection = input.string("Both", "Trade direction", options=["Both", "Long only", "Short only"], group=groupSignals)
useSession = input.bool(false, "Use session filter", group=groupSignals)
sessionInput = input.session("0900-2200", "Trading session", group=groupSignals)

groupPlan = "Trade plan"
entryMode = input.string("Close", "Entry price model", options=["Close", "Zone midpoint", "Zone edge"], group=groupPlan)
slMode = input.string("Fixed pips", "Stop loss mode", options=["Fixed pips", "Beyond zone"], group=groupPlan)
slBufferPips = input.int(5, "Beyond-zone SL buffer in pips", minval=0, group=groupPlan)

groupVisual = "Visual"
showZones = input.bool(true, "Show zones", group=groupVisual)
showTradePlan = input.bool(true, "Show current trade plan", group=groupVisual)
showDashboard = input.bool(false, "Show dashboard", group=groupVisual)
buyZoneColor = input.color(color.new(color.green, 84), "Buy zone fill", group=groupVisual)
buyBorderColor = input.color(color.green, "Buy zone border", group=groupVisual)
sellZoneColor = input.color(color.new(color.red, 84), "Sell zone fill", group=groupVisual)
sellBorderColor = input.color(color.red, "Sell zone border", group=groupVisual)
mitigatedZoneColor = input.color(color.new(color.gray, 88), "Mitigated zone fill", group=groupVisual)
mitigatedBorderColor = input.color(color.gray, "Mitigated zone border", group=groupVisual)

//------------------------------------------------------------------------------
// Zone arrays
//------------------------------------------------------------------------------
var array<box> buyBoxes = array.new<box>()
var array<line> buyVpLines = array.new<line>()
var array<label> buyVpLabels = array.new<label>()
var array<float> buyTops = array.new<float>()
var array<float> buyBottoms = array.new<float>()
var array<int> buySetupBars = array.new<int>()
var array<bool> buyTouched = array.new<bool>()
var array<bool> buyMitigated = array.new<bool>()
var array<int> buyIds = array.new<int>()

var array<box> sellBoxes = array.new<box>()
var array<line> sellVpLines = array.new<line>()
var array<label> sellVpLabels = array.new<label>()
var array<float> sellTops = array.new<float>()
var array<float> sellBottoms = array.new<float>()
var array<int> sellSetupBars = array.new<int>()
var array<bool> sellTouched = array.new<bool>()
var array<bool> sellMitigated = array.new<bool>()
var array<int> sellIds = array.new<int>()

var int nextZoneId = 1
var array<line> planLines = array.new<line>()
var array<label> planLabels = array.new<label>()
var int sourceBarCounter = 0
var bool activePlan = false
var bool activePlanIsBuy = false
var float activePlanEntry = na
var float activePlanTp1 = na
var float activePlanTp2 = na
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

zoneTfSeconds = timeframe.in_seconds(zoneSourceTimeframe)
zoneTfMs = zoneTfSeconds * 1000

inTradingSession() =>
    not useSession or not na(time(timeframe.period, sessionInput))

canTradeLong() =>
    tradeDirection == "Both" or tradeDirection == "Long only"

canTradeShort() =>
    tradeDirection == "Both" or tradeDirection == "Short only"

zoneOverlapsBar(float top, float bottom) =>
    low <= top and high >= bottom

zoneBroken(float top, float bottom, bool isBuyZone, float testHigh, float testLow, float testClose) =>
    buffer = priceFromPips(invalidationBufferPips)
    if isBuyZone
        invalidationMode == "Wick" ? testLow < bottom - buffer : testClose < bottom - buffer
    else
        invalidationMode == "Wick" ? testHigh > top + buffer : testClose > top + buffer

distanceFromZone(float price, float top, float bottom) =>
    price < bottom ? bottom - price : price > top ? price - top : 0.0

volumeProfileNodePrice(float top, float bottom) =>
    if not useVolumeProfileFilter
        na
    else
        float profileLow = na
        float profileHigh = na
        int validBars = 0
        for i = 1 to vpLookbackBars
            if not na(high[i]) and not na(low[i])
                profileLow := na(profileLow) ? low[i] : math.min(profileLow, low[i])
                profileHigh := na(profileHigh) ? high[i] : math.max(profileHigh, high[i])
                validBars += 1

        if validBars < 20 or na(profileLow) or na(profileHigh) or profileHigh <= profileLow
            na
        else
            binSize = (profileHigh - profileLow) / vpBins
            array<float> binVolumes = array.new_float(vpBins, 0.0)
            for i = 1 to vpLookbackBars
                if not na(high[i]) and not na(low[i]) and not na(close[i])
                    typicalPrice = (high[i] + low[i] + close[i]) / 3.0
                    rawIndex = int(math.floor((typicalPrice - profileLow) / binSize))
                    binIndex = math.max(0, math.min(vpBins - 1, rawIndex))
                    barVolume = nz(volume[i], 0.0)
                    array.set(binVolumes, binIndex, array.get(binVolumes, binIndex) + barVolume)

            pocVolume = 0.0
            for b = 0 to vpBins - 1
                pocVolume := math.max(pocVolume, array.get(binVolumes, b))

            if pocVolume <= 0.0
                na
            else
                minNodeVolume = pocVolume * vpNodeThresholdPercent / 100.0
                maxDistance = priceFromPips(vpMaxDistancePips)
                float bestNode = na
                float bestDistance = na
                for b = 0 to vpBins - 1
                    nodeVolume = array.get(binVolumes, b)
                    if nodeVolume >= minNodeVolume
                        nodePrice = profileLow + binSize * (b + 0.5)
                        nodeDistance = distanceFromZone(nodePrice, top, bottom)
                        if nodeDistance <= maxDistance and (na(bestDistance) or nodeDistance < bestDistance)
                            bestDistance := nodeDistance
                            bestNode := nodePrice
                bestNode

volumeProfileAllowsZone(float top, float bottom) =>
    not useVolumeProfileFilter or not na(volumeProfileNodePrice(top, bottom))

findBaseOffsetFrom(int impulseOffset, bool forBuy) =>
    int offset = impulseOffset + 1
    bool found = false
    for i = 1 to baseSearchBars
        if not found
            idx = impulseOffset + i
            if forBuy and close[idx] < open[idx]
                offset := idx
                found := true
            if not forBuy and close[idx] > open[idx]
                offset := idx
                found := true
    offset

detectSourceZone() =>
    int direction = 0
    float top = na
    float bottom = na
    int baseTime = na
    int setupTime = na
    bool volumeOk = true
    float vpNode = na
    impulseOffset = 1
    bodySize = math.abs(close[impulseOffset] - open[impulseOffset])
    minBodySize = priceFromPips(minDisplacementPips)
    if bodySize >= minBodySize and not na(time[impulseOffset])
        if close[impulseOffset] > open[impulseOffset]
            baseOffset = findBaseOffsetFrom(impulseOffset, true)
            top := math.max(open[baseOffset], close[baseOffset])
            bottom := low[baseOffset]
            baseTime := time[baseOffset]
            setupTime := time[impulseOffset]
            direction := top > bottom ? 1 : 0
            vpNode := direction != 0 ? volumeProfileNodePrice(top, bottom) : na
            volumeOk := direction != 0 and (not useVolumeProfileFilter or not na(vpNode))
        else if close[impulseOffset] < open[impulseOffset]
            baseOffset = findBaseOffsetFrom(impulseOffset, false)
            top := high[baseOffset]
            bottom := math.min(open[baseOffset], close[baseOffset])
            baseTime := time[baseOffset]
            setupTime := time[impulseOffset]
            direction := top > bottom ? -1 : 0
            vpNode := direction != 0 ? volumeProfileNodePrice(top, bottom) : na
            volumeOk := direction != 0 and (not useVolumeProfileFilter or not na(vpNode))
    [direction, top, bottom, baseTime, setupTime, high[1], low[1], close[1], volumeOk, vpNode]

zoneExists(array<int> setupBars, int setupBar) =>
    bool exists = false
    if array.size(setupBars) > 0
        for i = 0 to array.size(setupBars) - 1
            if array.get(setupBars, i) == setupBar
                exists := true
    exists

removeZone(array<box> boxes, array<line> vpLines, array<label> vpLabels, array<float> tops, array<float> bottoms, array<int> setupBars, array<bool> touched, array<bool> mitigated, array<int> ids, int idx) =>
    if idx >= 0 and idx < array.size(boxes)
        bx = array.get(boxes, idx)
        if not na(bx)
            box.delete(bx)
        vpLine = array.get(vpLines, idx)
        if not na(vpLine)
            line.delete(vpLine)
        vpLabel = array.get(vpLabels, idx)
        if not na(vpLabel)
            label.delete(vpLabel)
        array.remove(boxes, idx)
        array.remove(vpLines, idx)
        array.remove(vpLabels, idx)
        array.remove(tops, idx)
        array.remove(bottoms, idx)
        array.remove(setupBars, idx)
        array.remove(touched, idx)
        array.remove(mitigated, idx)
        array.remove(ids, idx)

addZone(array<box> boxes, array<line> vpLines, array<label> vpLabels, array<float> tops, array<float> bottoms, array<int> setupBars, array<bool> touched, array<bool> mitigated, array<int> ids, int zoneId, float top, float bottom, int leftTime, int setupTime, int setupBar, bool isBuyZone, float vpNodePrice) =>
    if not zoneExists(setupBars, setupBar) and top > bottom
        rightTime = setupTime + maxZoneAge * zoneTfMs
        zoneBox = showZones ? box.new(left=leftTime, top=top, right=rightTime, bottom=bottom, xloc=xloc.bar_time, bgcolor=isBuyZone ? buyZoneColor : sellZoneColor, border_color=isBuyZone ? buyBorderColor : sellBorderColor, border_width=1) : na
        vpLine = showZones and useVolumeProfileFilter and not na(vpNodePrice) ? line.new(leftTime, vpNodePrice, rightTime, vpNodePrice, xloc=xloc.bar_time, extend=extend.none, color=color.new(color.yellow, 0), width=2) : na
        vpText = isBuyZone ? "SUPPORT + POC" : "RESISTANCE + POC"
        vpLabel = showZones and useVolumeProfileFilter and not na(vpNodePrice) ? label.new(rightTime, vpNodePrice, vpText, xloc=xloc.bar_time, style=label.style_label_left, textcolor=color.black, color=color.new(color.yellow, 0), size=size.small) : na
        array.push(boxes, zoneBox)
        array.push(vpLines, vpLine)
        array.push(vpLabels, vpLabel)
        array.push(tops, top)
        array.push(bottoms, bottom)
        array.push(setupBars, setupBar)
        array.push(touched, false)
        array.push(mitigated, false)
        array.push(ids, zoneId)
        while array.size(boxes) > maxZonesPerSide
            removeZone(boxes, vpLines, vpLabels, tops, bottoms, setupBars, touched, mitigated, ids, 0)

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
                    if not na(bx)
                        box.set_bgcolor(bx, mitigatedZoneColor)
                        box.set_border_color(bx, mitigatedBorderColor)
                    vpLine = array.get(buyVpLines, i)
                    if not na(vpLine)
                        line.set_color(vpLine, mitigatedBorderColor)
                    vpLabel = array.get(buyVpLabels, i)
                    if not na(vpLabel)
                        label.set_color(vpLabel, mitigatedBorderColor)
                        label.set_textcolor(vpLabel, color.white)
        if not isBuyZone and array.size(sellBoxes) > 0
            for i = 0 to array.size(sellBoxes) - 1
                if array.get(sellIds, i) == zoneId
                    array.set(sellMitigated, i, true)
                    bx = array.get(sellBoxes, i)
                    if not na(bx)
                        box.set_bgcolor(bx, mitigatedZoneColor)
                        box.set_border_color(bx, mitigatedBorderColor)
                    vpLine = array.get(sellVpLines, i)
                    if not na(vpLine)
                        line.set_color(vpLine, mitigatedBorderColor)
                    vpLabel = array.get(sellVpLabels, i)
                    if not na(vpLabel)
                        label.set_color(vpLabel, mitigatedBorderColor)
                        label.set_textcolor(vpLabel, color.white)

clearAllTradePlans() =>
    while array.size(planLines) > 0
        line.delete(array.shift(planLines))
    while array.size(planLabels) > 0
        label.delete(array.shift(planLabels))

drawPlanLine(string title, float price, color lineColor, int width) =>
    if showTradePlan and not na(price)
        ln = line.new(bar_index, price, bar_index + 28, price, xloc=xloc.bar_index, extend=extend.right, color=lineColor, width=width)
        array.push(planLines, ln)
        lb = label.new(bar_index + 28, price, title + " " + str.tostring(price, format.mintick), xloc=xloc.bar_index, style=label.style_label_left, textcolor=color.white, color=lineColor, size=size.small)
        array.push(planLabels, lb)

drawTradePlan(bool isBuy, float entry, float sl, float tp1, float tp2, float tp3) =>
    if showTradePlan
        clearAllTradePlans()
        side = isBuy ? "BUY" : "SELL"
        signalLabel = label.new(bar_index, entry, side, xloc=xloc.bar_index, style=isBuy ? label.style_label_up : label.style_label_down, textcolor=color.white, color=isBuy ? color.green : color.red, size=size.normal)
        array.push(planLabels, signalLabel)
        drawPlanLine(side + " ENTRY", entry, color.new(color.blue, 0), 2)
        drawPlanLine("SL", sl, color.new(color.red, 0), 2)
        drawPlanLine("TP1", tp1, color.new(color.green, 0), 1)
        drawPlanLine("TP2", tp2, color.new(color.green, 0), 1)
        drawPlanLine("TP3", tp3, color.new(color.lime, 0), 2)

drawSetupPlan(bool isBuy, float entry, float sl, float tp1, float tp2, float tp3) =>
    drawTradePlan(isBuy, entry, sl, tp1, tp2, tp3)

//------------------------------------------------------------------------------
// Zone invalidation and ageing
//------------------------------------------------------------------------------
sourceChanged = ta.change(time(zoneSourceTimeframe)) != 0
[sourceDirection, sourceTop, sourceBottom, sourceBaseTime, sourceSetupTime, sourceHigh, sourceLow, sourceClose, sourceVolumeOk, sourceVpNode] = request.security(syminfo.tickerid, zoneSourceTimeframe, detectSourceZone(), barmerge.gaps_off, barmerge.lookahead_off)

if sourceChanged
    sourceBarCounter += 1

    if array.size(buyBoxes) > 0
        for i = array.size(buyBoxes) - 1 to 0
            top = array.get(buyTops, i)
            bottom = array.get(buyBottoms, i)
            setupBar = array.get(buySetupBars, i)
            expired = sourceBarCounter - setupBar > maxZoneAge
            if expired or zoneBroken(top, bottom, true, sourceHigh, sourceLow, sourceClose)
                removeZone(buyBoxes, buyVpLines, buyVpLabels, buyTops, buyBottoms, buySetupBars, buyTouched, buyMitigated, buyIds, i)

    if array.size(sellBoxes) > 0
        for i = array.size(sellBoxes) - 1 to 0
            top = array.get(sellTops, i)
            bottom = array.get(sellBottoms, i)
            setupBar = array.get(sellSetupBars, i)
            expired = sourceBarCounter - setupBar > maxZoneAge
            if expired or zoneBroken(top, bottom, false, sourceHigh, sourceLow, sourceClose)
                removeZone(sellBoxes, sellVpLines, sellVpLabels, sellTops, sellBottoms, sellSetupBars, sellTouched, sellMitigated, sellIds, i)

    if sourceVolumeOk and sourceDirection == 1 and not na(sourceTop) and not na(sourceBottom) and not na(sourceBaseTime) and not na(sourceSetupTime)
        addZone(buyBoxes, buyVpLines, buyVpLabels, buyTops, buyBottoms, buySetupBars, buyTouched, buyMitigated, buyIds, nextZoneId, sourceTop, sourceBottom, sourceBaseTime, sourceSetupTime, sourceBarCounter, true, sourceVpNode)
        nextZoneId += 1

    if sourceVolumeOk and sourceDirection == -1 and not na(sourceTop) and not na(sourceBottom) and not na(sourceBaseTime) and not na(sourceSetupTime)
        addZone(sellBoxes, sellVpLines, sellVpLabels, sellTops, sellBottoms, sellSetupBars, sellTouched, sellMitigated, sellIds, nextZoneId, sourceTop, sourceBottom, sourceBaseTime, sourceSetupTime, sourceBarCounter, false, sourceVpNode)
        nextZoneId += 1

if activePlan and bar_index > activePlanStartBar and not na(activePlanTp3) and not na(activePlanSl)
    tpHit = activePlanIsBuy ? high >= activePlanTp3 : low <= activePlanTp3
    slHit = activePlanIsBuy ? low <= activePlanSl : high >= activePlanSl
    if tpHit or slHit
        if tpHit and activePlanTargetZoneId > 0
            markZoneMitigated(activePlanTargetIsBuy, activePlanTargetZoneId)
        clearAllTradePlans()
        activePlan := false
        activePlanEntry := na
        activePlanTp1 := na
        activePlanTp2 := na
        activePlanTp3 := na
        activePlanSl := na
        activePlanStartBar := 0
        activePlanTargetZoneId := 0

//------------------------------------------------------------------------------
// Entry signals
//------------------------------------------------------------------------------
bool buySignal = false
bool sellSignal = false
flat = not activePlan
sessionOk = inTradingSession()
// Freeze trade plans by creating them only after the signal candle is confirmed.
signalBarConfirmed = barstate.isconfirmed

if signalBarConfirmed and flat and sessionOk and canTradeLong() and array.size(buyBoxes) > 0
    for i = array.size(buyBoxes) - 1 to 0
        top = array.get(buyTops, i)
        bottom = array.get(buyBottoms, i)
        setupBar = array.get(buySetupBars, i)
        alreadyTouched = array.get(buyTouched, i)
        isMitigated = array.get(buyMitigated, i)
        if not isMitigated and sourceBarCounter > setupBar and zoneOverlapsBar(top, bottom) and (not oneTradePerZone or not alreadyTouched)
            entry = tradeEntryPrice(true, top, bottom)
            sl = tradeStopPrice(true, entry, top, bottom)
            risk = math.abs(entry - sl)
            if risk > 0
                zoneTarget = nearestSellTarget(entry, risk)
                tp3 = resolveFinalTp(true, entry, risk, zoneTarget)
                if not na(tp3)
                    tp1 = splitTp(entry, tp3, 1)
                    tp2 = splitTp(entry, tp3, 2)
                    targetUsed = not na(zoneTarget) and math.abs(tp3 - zoneTarget) <= syminfo.mintick * 2
                    targetId = targetUsed ? targetZoneId(false, zoneTarget) : 0
                    array.set(buyTouched, i, true)
                    buySignal := true
                    drawSetupPlan(true, entry, sl, tp1, tp2, tp3)
                    activePlan := true
                    activePlanIsBuy := true
                    activePlanEntry := entry
                    activePlanTp1 := tp1
                    activePlanTp2 := tp2
                    activePlanTp3 := tp3
                    activePlanSl := sl
                    activePlanStartBar := bar_index
                    activePlanTargetZoneId := targetId
                    activePlanTargetIsBuy := false
                    break

if signalBarConfirmed and flat and sessionOk and not buySignal and canTradeShort() and array.size(sellBoxes) > 0
    for i = array.size(sellBoxes) - 1 to 0
        top = array.get(sellTops, i)
        bottom = array.get(sellBottoms, i)
        setupBar = array.get(sellSetupBars, i)
        alreadyTouched = array.get(sellTouched, i)
        isMitigated = array.get(sellMitigated, i)
        if not isMitigated and sourceBarCounter > setupBar and zoneOverlapsBar(top, bottom) and (not oneTradePerZone or not alreadyTouched)
            entry = tradeEntryPrice(false, top, bottom)
            sl = tradeStopPrice(false, entry, top, bottom)
            risk = math.abs(entry - sl)
            if risk > 0
                zoneTarget = nearestBuyTarget(entry, risk)
                tp3 = resolveFinalTp(false, entry, risk, zoneTarget)
                if not na(tp3)
                    tp1 = splitTp(entry, tp3, 1)
                    tp2 = splitTp(entry, tp3, 2)
                    targetUsed = not na(zoneTarget) and math.abs(tp3 - zoneTarget) <= syminfo.mintick * 2
                    targetId = targetUsed ? targetZoneId(true, zoneTarget) : 0
                    array.set(sellTouched, i, true)
                    sellSignal := true
                    drawSetupPlan(false, entry, sl, tp1, tp2, tp3)
                    activePlan := true
                    activePlanIsBuy := false
                    activePlanEntry := entry
                    activePlanTp1 := tp1
                    activePlanTp2 := tp2
                    activePlanTp3 := tp3
                    activePlanSl := sl
                    activePlanStartBar := bar_index
                    activePlanTargetZoneId := targetId
                    activePlanTargetIsBuy := true
                    break

alertcondition(buySignal, title="BUY signal", message="Zone Trader XAU BUY signal")
alertcondition(sellSignal, title="SELL signal", message="Zone Trader XAU SELL signal")

//------------------------------------------------------------------------------
// Dashboard
//------------------------------------------------------------------------------
var table dash = table.new(position.top_right, 2, 8, border_width=1)

if showDashboard and barstate.islast
    planCellText = activePlan ? (activePlanIsBuy ? "BUY active" : "SELL active") : "None"
    planCellColor = activePlan ? color.lime : color.silver
    table.cell(dash, 0, 0, "Zone Trader XAU", text_color=color.white, bgcolor=color.new(color.black, 0))
    table.cell(dash, 1, 0, "Clean", text_color=color.white, bgcolor=color.new(color.black, 0))
    table.cell(dash, 0, 1, "Buy zones", text_color=color.white)
    table.cell(dash, 1, 1, str.tostring(activeCount(buyMitigated)) + " fresh / " + str.tostring(mitigatedCount(buyMitigated)) + " mit", text_color=color.green)
    table.cell(dash, 0, 2, "Sell zones", text_color=color.white)
    table.cell(dash, 1, 2, str.tostring(activeCount(sellMitigated)) + " fresh / " + str.tostring(mitigatedCount(sellMitigated)) + " mit", text_color=color.red)
    table.cell(dash, 0, 3, "Plan", text_color=color.white)
    table.cell(dash, 1, 3, planCellText, text_color=planCellColor)
    table.cell(dash, 0, 4, "Zone TF", text_color=color.white)
    table.cell(dash, 1, 4, zoneSourceTimeframe, text_color=color.silver)
    table.cell(dash, 0, 5, "Direction", text_color=color.white)
    table.cell(dash, 1, 5, tradeDirection, text_color=color.silver)
    table.cell(dash, 0, 6, "VP filter", text_color=color.white)
    table.cell(dash, 1, 6, useVolumeProfileFilter ? "ON" : "Off", text_color=useVolumeProfileFilter ? color.lime : color.silver)
    table.cell(dash, 0, 7, "TP mode", text_color=color.white)
    table.cell(dash, 1, 7, takeProfitMode, text_color=color.silver)

if not showDashboard and barstate.islast
    table.clear(dash, 0, 0, 1, 7)

if not showTradePlan and barstate.islast
    clearAllTradePlans()
`;
