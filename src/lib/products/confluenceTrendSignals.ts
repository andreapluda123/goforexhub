// Codice sorgente venduto dopo il pagamento. Importato SOLO da route/pagine server
// (mai da un componente "use client"): non deve finire nel bundle JS pubblico.
export const CONFLUENCE_TREND_SIGNALS_PINE = `// This source code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/
// © andreapludamarketing

//@version=5
indicator("Confluence Trend Signals", shorttitle="CTS", overlay=true, max_labels_count=500, max_lines_count=500)

// ============================================================================
// PERCHE' QUESTA VERSIONE ESISTE
// Il modello di partenza aveva 3 problemi reali, non solo estetici:
// 1) Un Supertrend "fatto in casa" il cui parametro ATR non veniva mai usato
//    nel calcolo - cambiare l'input non cambiava il segnale.
// 2) Un SECONDO supertrend nativo, indipendente, usato solo per colorare le
//    candele -> due motori che possono dare letture opposte sullo stesso grafico.
// 3) Nessun filtro di conferma (trend di fondo, volume): un semplice incrocio
//    prezzo/banda genera segnali anche contro il trend principale, la causa
//    piu' comune di stop-loss ripetuti su questo tipo di indicatori.
// Qui c'e' UN SOLO motore (il Supertrend nativo di Pine, gia' verificato,
// nessuna reimplementazione), con filtro di trend su timeframe superiore e
// filtro volume opzionali, entrambi confermati a chiusura barra (nessun
// repaint), e disegno efficiente (gli oggetti si spostano, non si ricreano
// ad ogni barra).
// ============================================================================

// ---------------------------- MOTORE DI SEGNALE ----------------------------
gTrend = "Trend Engine"
atrPeriod = input.int(10, "ATR Length", minval=1, group=gTrend)
factor    = input.float(3.0, "ATR Multiplier (Sensitivity)", minval=0.5, step=0.1, group=gTrend,
     tooltip="Piu' alto = meno segnali ma piu' filtrati. Piu' basso = piu' segnali ma piu' rumore.")

[supertrendLine, direction] = ta.supertrend(factor, atrPeriod)

// direction: -1 = uptrend, 1 = downtrend (convenzione nativa di ta.supertrend).
// Il flip si legge SOLO a chiusura barra: niente segnali che appaiono e
// spariscono infrabar.
rawBull = ta.change(direction) and direction == -1
rawBear = ta.change(direction) and direction == 1

// ---------------------------- FILTRI DI CONFERMA ----------------------------
gFilters = "Confirmation Filters"
useHtfFilter = input.bool(true, "Require Higher-Timeframe Trend Alignment", group=gFilters,
     tooltip="Scarta i segnali contro il trend di fondo - la causa piu' comune di stop ripetuti su un semplice incrocio.")
htfTimeframe = input.timeframe("240", "Higher Timeframe", group=gFilters)
htfEmaLength = input.int(200, "Higher-Timeframe EMA Length", minval=1, group=gFilters)

useVolumeFilter = input.bool(true, "Require Above-Average Volume", group=gFilters,
     tooltip="Scarta i segnali su volume sotto la media - un incrocio senza partecipazione reale e' spesso rumore.")
volumeMaLength = input.int(20, "Volume MA Length", minval=1, group=gFilters)

// lookahead_off = legge SEMPRE il valore dell'ultima candela HTF gia' chiusa,
// mai quella corrente ancora in formazione: senza questo il filtro
// "ripitturerebbe" (il valore cambierebbe retroattivamente sulle barre passate).
htfClose = request.security(syminfo.tickerid, htfTimeframe, close, lookahead=barmerge.lookahead_off)
htfEma   = request.security(syminfo.tickerid, htfTimeframe, ta.ema(close, htfEmaLength), lookahead=barmerge.lookahead_off)
htfTrendUp   = htfClose > htfEma
htfTrendDown = htfClose < htfEma

volumeMa = ta.sma(volume, volumeMaLength)
volumeOk = not useVolumeFilter or volume > volumeMa

bullSignal = rawBull and (not useHtfFilter or htfTrendUp)   and volumeOk
bearSignal = rawBear and (not useHtfFilter or htfTrendDown) and volumeOk

// -------------------------- STOP / TARGET (RISCHIO) --------------------------
gRisk = "Risk & Targets"
atrRiskLength   = input.int(14, "ATR Length (Stop)", minval=1, group=gRisk)
atrStopMultiple = input.float(1.5, "ATR Multiplier (Stop)", minval=0.1, step=0.1, group=gRisk)
swingLookback   = input.int(10, "Swing Lookback (Stop Refinement)", minval=2, group=gRisk,
     tooltip="Lo stop usa il PIU' LARGO tra il buffer ATR e lo swing recente, mai il piu' stretto - riduce gli stop presi per rumore.")
tp1R = input.float(1.0, "TP1 (R multiple)", minval=0.1, step=0.1, group=gRisk)
tp2R = input.float(2.0, "TP2 (R multiple)", minval=0.1, step=0.1, group=gRisk)
tp3R = input.float(3.0, "TP3 (R multiple)", minval=0.1, step=0.1, group=gRisk)

riskAtr   = ta.atr(atrRiskLength)
swingLow  = ta.lowest(low, swingLookback)
swingHigh = ta.highest(high, swingLookback)

stopBuy  = math.min(close - riskAtr * atrStopMultiple, swingLow  - riskAtr * 0.25)
stopSell = math.max(close + riskAtr * atrStopMultiple, swingHigh + riskAtr * 0.25)

riskDistBuy  = close - stopBuy
riskDistSell = stopSell - close

// ------------------------------- VISUALIZZAZIONE -------------------------------
gDisplay = "Display"
showEmaFan   = input.bool(true, "Show EMA Fan (cosmetic only)", group=gDisplay,
     tooltip="Puramente visivo: NON influenza i segnali. Serie di EMA della close per dare un colpo d'occhio sul momentum.")
showLevels   = input.bool(true, "Show Entry/SL/TP Levels", group=gDisplay)
showDashboard = input.bool(true, "Show Status Dashboard", group=gDisplay)
lineLength   = input.int(15, "Level Line Length (bars)", minval=1, group=gDisplay)
footerText   = input.string("", "Custom Footer Text (optional)", group=gDisplay,
     tooltip="Testo libero mostrato nella dashboard - lascia vuoto per non mostrare nulla. Nessun canale esterno preimpostato.")

// --- EMA fan: dichiaratamente cosmetico, MAI usato nella logica dei segnali ---
emaColor(len) =>
    ma = ta.ema(close, len)
    close >= ma ? color.new(color.teal, 55) : color.new(color.maroon, 55)

plot(showEmaFan ? ta.ema(close, 9)  : na, "EMA 9",  emaColor(9),  1, editable=false)
plot(showEmaFan ? ta.ema(close, 18) : na, "EMA 18", emaColor(18), 1, editable=false)
plot(showEmaFan ? ta.ema(close, 27) : na, "EMA 27", emaColor(27), 1, editable=false)
plot(showEmaFan ? ta.ema(close, 36) : na, "EMA 36", emaColor(36), 1, editable=false)
plot(showEmaFan ? ta.ema(close, 45) : na, "EMA 45", emaColor(45), 1, editable=false)

// --- Supertrend line: un solo motore, coerente col segnale che genera i BUY/SELL ---
plot(direction == -1 ? supertrendLine : na, "Supertrend (Up)",   color.new(color.teal, 0),   2, plot.style_linebr)
plot(direction ==  1 ? supertrendLine : na, "Supertrend (Down)", color.new(color.maroon, 0), 2, plot.style_linebr)
barcolor(direction == -1 ? color.new(color.teal, 20) : color.new(color.maroon, 20))

plotshape(bullSignal, "Buy",  shape.labelup,   location.belowbar, color.teal,   text="BUY",  textcolor=color.white, size=size.small)
plotshape(bearSignal, "Sell", shape.labeldown, location.abovebar, color.maroon, text="SELL", textcolor=color.white, size=size.small)

alertcondition(bullSignal, "CTS Bullish Signal", "{{ticker}}: bullish confluence signal on {{interval}}")
alertcondition(bearSignal, "CTS Bearish Signal", "{{ticker}}: bearish confluence signal on {{interval}}")

// --- Livelli entry/SL/TP: oggetti PERSISTENTI, si spostano invece di essere
// ricreati - l'indicatore originale ricreava le stesse identiche linee/label
// ad ogni barra anche senza un nuovo segnale, inutile carico sul renderer. ---
var line  entryLine = na
var line  slLine    = na
var line  tp1Line   = na
var line  tp2Line   = na
var line  tp3Line   = na
var label entryLabel = na
var label slLabel    = na
var label tp1Label   = na
var label tp2Label   = na
var label tp3Label   = na
var float activeEntry = na
var float activeSl    = na
var float activeTp1   = na
var float activeTp2   = na
var float activeTp3   = na
var bool  levelsActive = false
var bool  activeIsBull = true

f_levelLine(y, col) =>
    line.new(bar_index, y, bar_index + lineLength, y, color=col, width=2, style=line.style_dashed)

f_levelLabel(y, txt, col) =>
    label.new(bar_index + lineLength, y, txt, style=label.style_label_left, color=col, textcolor=color.white, size=size.small)

if (bullSignal or bearSignal) and showLevels
    line.delete(entryLine)
    line.delete(slLine)
    line.delete(tp1Line)
    line.delete(tp2Line)
    line.delete(tp3Line)
    label.delete(entryLabel)
    label.delete(slLabel)
    label.delete(tp1Label)
    label.delete(tp2Label)
    label.delete(tp3Label)

    activeEntry := close
    activeIsBull := bullSignal
    if bullSignal
        activeSl  := stopBuy
        activeTp1 := close + riskDistBuy * tp1R
        activeTp2 := close + riskDistBuy * tp2R
        activeTp3 := close + riskDistBuy * tp3R
    else
        activeSl  := stopSell
        activeTp1 := close - riskDistSell * tp1R
        activeTp2 := close - riskDistSell * tp2R
        activeTp3 := close - riskDistSell * tp3R
    levelsActive := true

    entryLine := f_levelLine(activeEntry, color.orange)
    slLine    := f_levelLine(activeSl,    color.maroon)
    tp1Line   := f_levelLine(activeTp1,   color.teal)
    tp2Line   := f_levelLine(activeTp2,   color.teal)
    tp3Line   := f_levelLine(activeTp3,   color.teal)

    entryLabel := f_levelLabel(activeEntry, "ENTRY " + str.tostring(activeEntry, format.mintick), color.orange)
    slLabel    := f_levelLabel(activeSl,    "SL "    + str.tostring(activeSl,    format.mintick), color.maroon)
    tp1Label   := f_levelLabel(activeTp1,   "TP1 "   + str.tostring(activeTp1,   format.mintick), color.teal)
    tp2Label   := f_levelLabel(activeTp2,   "TP2 "   + str.tostring(activeTp2,   format.mintick), color.teal)
    tp3Label   := f_levelLabel(activeTp3,   "TP3 "   + str.tostring(activeTp3,   format.mintick), color.teal)

// Ogni barra successiva (nessun nuovo segnale su questa barra): controlla PRIMA
// se il trade si e' chiuso per davvero - stop toccato o TP3 (il "full TP"
// finale) toccato, guardando high/low come farebbe un ordine reale, non solo
// la chiusura. Se si e' chiuso, i livelli spariscono subito invece di restare
// disegnati fino al prossimo segnale opposto, che poteva arrivare molto dopo.
// TP1/TP2 (parziali) NON chiudono il trade - solo stop o TP3.
if levelsActive and showLevels and not (bullSignal or bearSignal)
    bool hitSl  = activeIsBull ? low  <= activeSl  : high >= activeSl
    bool hitTp3 = activeIsBull ? high >= activeTp3 : low  <= activeTp3

    if hitSl or hitTp3
        line.delete(entryLine)
        line.delete(slLine)
        line.delete(tp1Line)
        line.delete(tp2Line)
        line.delete(tp3Line)
        label.delete(entryLabel)
        label.delete(slLabel)
        label.delete(tp1Label)
        label.delete(tp2Label)
        label.delete(tp3Label)
        levelsActive := false
    else
        // ancora aperto: SPOSTA il bordo destro, non ricrea gli oggetti.
        line.set_x2(entryLine, bar_index + lineLength)
        line.set_x2(slLine,    bar_index + lineLength)
        line.set_x2(tp1Line,   bar_index + lineLength)
        line.set_x2(tp2Line,   bar_index + lineLength)
        line.set_x2(tp3Line,   bar_index + lineLength)
        label.set_x(entryLabel, bar_index + lineLength)
        label.set_x(slLabel,    bar_index + lineLength)
        label.set_x(tp1Label,   bar_index + lineLength)
        label.set_x(tp2Label,   bar_index + lineLength)
        label.set_x(tp3Label,   bar_index + lineLength)

// --------------------------------- DASHBOARD ---------------------------------
// Nessun canale esterno preimpostato: solo stato reale dell'indicatore piu'
// un campo di testo libero, cosi' chi lo compra puo' mettere il PROPRIO
// branding senza doverlo cercare nel codice.
if showDashboard and barstate.islast
    var table dash = table.new(position.top_right, 2, 5, border_width=1, frame_color=color.gray, bgcolor=color.new(color.black, 10))
    table.cell(dash, 0, 0, "Trend (LTF)", text_color=color.white, bgcolor=color.new(color.gray, 40))
    table.cell(dash, 1, 0, direction == -1 ? "BULLISH" : "BEARISH", text_color=direction == -1 ? color.teal : color.maroon)
    table.cell(dash, 0, 1, "HTF Filter", text_color=color.white, bgcolor=color.new(color.gray, 40))
    table.cell(dash, 1, 1, not useHtfFilter ? "OFF" : (htfTrendUp ? "UP" : htfTrendDown ? "DOWN" : "FLAT"),
         text_color=not useHtfFilter ? color.gray : (htfTrendUp ? color.teal : color.maroon))
    table.cell(dash, 0, 2, "Volume Filter", text_color=color.white, bgcolor=color.new(color.gray, 40))
    table.cell(dash, 1, 2, not useVolumeFilter ? "OFF" : (volumeOk ? "OK" : "BELOW AVG"),
         text_color=not useVolumeFilter ? color.gray : (volumeOk ? color.teal : color.maroon))
    table.cell(dash, 0, 3, "ATR (" + str.tostring(atrRiskLength) + ")", text_color=color.white, bgcolor=color.new(color.gray, 40))
    table.cell(dash, 1, 3, str.tostring(riskAtr, format.mintick), text_color=color.white)
    if footerText != ""
        table.cell(dash, 0, 4, footerText, text_color=color.gray, bgcolor=color.new(color.gray, 40))
        table.cell(dash, 1, 4, "", bgcolor=color.new(color.gray, 40))
`;
