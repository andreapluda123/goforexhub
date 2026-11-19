// Codice sorgente venduto dopo il pagamento: "Infinity SMC Liquidity Model · 3 TP" (v2). Importato SOLO da route/pagine server
// (mai da un componente "use client"): non deve finire nel bundle JS pubblico.
// Il codice Pine e' quello fornito da Andrea il 2026-11-19, invariato (compresa l'intestazione di licenza MPL 2.0 e il copyright).
// String.raw: le barre rovesciate dei messaggi JSON dentro il Pine restano com'erano.
export const INFINITY_SMC_3TP_PINE = String.raw`// This source code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/
// © Infinity Trading
//
// Infinity SMC Liquidity Model · 3 TP  (v2 · grafica position-tool)
// Modello: sweep di liquidità -> CHoCH con displacement -> ritorno su FVG / Order Block / OTE.
// Filtri: bias del timeframe superiore, premium/discount, volume profile (POC/VA), S/R, killzone.
// Stop oltre lo sweep, tre target sulla liquidità opposta (RR dinamico) e gestione a breakeven.
// Multitimeframe: in modalità Auto il contesto si adatta al grafico, da M1 (scalping) a D/W (swing).
// Nessun segnale ridisegnato: si usano solo swing confermati e dati HTF della candela chiusa.
//
// v2: il trade si disegna come il "position tool" di TradingView (box rischio rosso, box profitto verde),
//     entry / SL / TP1-2-3 con etichette chiare a destra, e il disegno si cancella quando il trade chiude
//     (TP3 pieno, stop a breakeven/protetto, stop loss o ordine annullato).
//
// Avviso: strumento di analisi, non è un consiglio finanziario. I risultati passati non garantiscono quelli futuri.

//@version=6
indicator("Infinity SMC Liquidity Model · 3 TP", shorttitle = "Infinity SMC 3TP", overlay = true, max_bars_back = 600, max_lines_count = 500, max_labels_count = 500, max_boxes_count = 100)

// ═════════════════════════════ INPUT ═════════════════════════════
const string G_STR  = "1 · Struttura e liquidità"
const string G_HTF  = "2 · Multitimeframe"
const string G_ENT  = "3 · Entry"
const string G_RISK = "4 · Stop e target"
const string G_VP   = "5 · Volume profile"
const string G_KZ   = "6 · Killzone (UTC)"
const string G_VIS  = "7 · Grafica"
const string G_ALR  = "8 · Alert"
const string TP_LIQ = "Liquidità (RR dinamico)"
const string TP_FIX = "Multipli di R"
const string CL_DEL  = "Cancella tutto"
const string CL_RES  = "Cancella, lascia l'esito"
const string CL_KEEP = "Lascia sul grafico"

int   swingLen   = input.int(5, "Swing di liquidità (pivot)", minval = 2, maxval = 20, group = G_STR, tooltip = "Barre a sinistra e a destra per confermare uno swing high/low. Gli swing non ancora presi sono la liquidità (buy side / sell side).")
int   intLen     = input.int(2, "Swing interni per il CHoCH", minval = 1, maxval = 10, group = G_STR, tooltip = "Lo swing interno da rompere dopo lo sweep per confermare il cambio di struttura.")
int   mssWindow  = input.int(15, "Barre max tra sweep e CHoCH", minval = 3, maxval = 60, group = G_STR)
float dispMult   = input.float(1.0, "Displacement: corpo minimo (x ATR)", minval = 0.3, step = 0.1, group = G_STR, tooltip = "La candela del CHoCH deve avere un corpo di almeno questo multiplo di ATR, oppure deve lasciare un FVG.")
bool  usePrevLvl = input.bool(true, "Usa il massimo/minimo del periodo precedente come liquidità", group = G_STR, tooltip = "Giorno precedente sotto H4, settimana precedente su H4, mese precedente da D in su.")
int   atrLen     = input.int(14, "ATR", minval = 5, group = G_STR)

string htfMode     = input.string("Auto", "Timeframe di contesto", options = ["Auto", "Manuale"], group = G_HTF, tooltip = "Auto: M1→M15, M3/M5→H1, M15→H4, M30/H1→H4, H2/H4→D, D→W, W→M. Così lo stesso indicatore va bene dallo scalping allo swing.")
string htfManual   = input.timeframe("240", "Timeframe manuale", group = G_HTF)
bool   useHtf      = input.bool(true, "Segui il bias del timeframe di contesto", group = G_HTF)
int    htfSwing    = input.int(3, "Swing HTF (pivot)", minval = 2, maxval = 10, group = G_HTF)
bool   usePD       = input.bool(true, "Long solo in discount, short solo in premium", group = G_HTF)
int    htfRangeLen = input.int(30, "Barre HTF del dealing range", minval = 10, maxval = 200, group = G_HTF)

string entryMode  = input.string("FVG 50%", "Tipo di entry", options = ["FVG 50%", "Order Block", "OTE", "Mercato (chiusura CHoCH)"], group = G_ENT, tooltip = "Dove mettere l'ordine limit dopo il CHoCH. Se manca il FVG o l'OB si usa l'OTE.")
float  oteLevel   = input.float(0.618, "Livello OTE", minval = 0.5, maxval = 0.79, step = 0.01, group = G_ENT)
int    expiryBars = input.int(20, "Validità dell'ordine limit (barre)", minval = 1, maxval = 300, group = G_ENT)
int    minScore   = input.int(3, "Punteggio minimo di confluenza (0-7)", minval = 0, maxval = 7, group = G_ENT, tooltip = "Un punto ciascuno: bias HTF, premium/discount, displacement, FVG, volume profile, S/R, killzone. Più alto = meno segnali ma più selezionati.")

float  slBuffer   = input.float(0.2, "Buffer dello stop oltre lo sweep (x ATR)", minval = 0, step = 0.05, group = G_RISK)
float  minStopAtr = input.float(0.5, "Stop minimo (x ATR)", minval = 0.1, step = 0.1, group = G_RISK)
string tpMode     = input.string(TP_LIQ, "Target", options = [TP_LIQ, TP_FIX], group = G_RISK, tooltip = "Liquidità: TP1 sulla prima liquidità utile, TP3 sul draw on liquidity più lontano entro il RR massimo, TP2 in mezzo.")
float  tp1R       = input.float(1.0, "TP1 minimo / fisso (R)", minval = 0.3, step = 0.1, group = G_RISK)
float  tp2R       = input.float(2.0, "TP2 fisso (R)", minval = 0.5, step = 0.1, group = G_RISK)
float  tp3R       = input.float(3.0, "TP3 fisso (R)", minval = 1.0, step = 0.1, group = G_RISK)
float  minRR      = input.float(2.0, "RR minimo sul TP3", minval = 1.0, step = 0.1, group = G_RISK, tooltip = "Se la liquidità più lontana non vale almeno questo RR il setup viene scartato (o si usano i multipli fissi, vedi sotto).")
float  maxRR      = input.float(6.0, "RR massimo sul TP3", minval = 2.0, step = 0.5, group = G_RISK)
bool   rFallback  = input.bool(false, "Se manca liquidità usa i multipli fissi", group = G_RISK)
float  frontRun   = input.float(0.05, "Anticipo sui target (x ATR)", minval = 0, step = 0.05, group = G_RISK, tooltip = "Il target si mette poco prima del livello di liquidità, per farsi eseguire.")
bool   beAfterTp1 = input.bool(true, "Stop a breakeven dopo TP1", group = G_RISK)
bool   slToTp1    = input.bool(true, "Stop su TP1 dopo TP2", group = G_RISK)

bool  useVP  = input.bool(true, "Usa il volume profile come confluenza e target", group = G_VP)
int   vpLen  = input.int(150, "Barre del profilo", minval = 50, maxval = 500, group = G_VP)
int   vpRows = input.int(40, "Righe del profilo", minval = 10, maxval = 100, group = G_VP)
float vaPct  = input.float(70.0, "Value area %", minval = 50, maxval = 90, group = G_VP)
bool  showVP = input.bool(true, "Mostra POC, VAH e VAL", group = G_VP)

bool   kzOnly   = input.bool(false, "Segnali solo in killzone", group = G_KZ, tooltip = "Consigliato in scalping/intraday su XAUUSD, EURUSD e indici. Ignorato da H4 in su e utile da lasciare spento su BTC.")
string kzLondon = input.session("0700-1000", "Londra", group = G_KZ)
string kzNY     = input.session("1200-1500", "New York", group = G_KZ)

color  colLong   = input.color(#089981, "Long", group = G_VIS)
color  colShort  = input.color(#f23645, "Short", group = G_VIS)
color  colEntry  = input.color(#2962ff, "Entry", group = G_VIS)
color  colStop   = input.color(#f23645, "Stop loss", group = G_VIS)
color  colTarget = input.color(#089981, "Target", group = G_VIS)
color  colVP     = input.color(#ff9800, "Volume profile", group = G_VIS)
string onClose   = input.string(CL_DEL, "Quando il trade chiude", options = [CL_DEL, CL_RES, CL_KEEP], group = G_VIS, tooltip = "Cosa fare del disegno quando il trade finisce: TP3 pieno, stop a breakeven/protetto, stop loss o ordine limit annullato. 'Cancella, lascia l'esito' toglie il box e lascia solo una piccola etichetta col risultato in R.")
int    boxExt    = input.int(15, "Larghezza del box a destra (barre)", minval = 3, maxval = 100, group = G_VIS)
string lblSize   = input.string("Normale", "Dimensione etichette", options = ["Piccola", "Normale", "Grande"], group = G_VIS)
bool   showMarks = input.bool(true, "Segna sweep e CHoCH", group = G_VIS)
bool   showDash  = input.bool(true, "Pannello statistiche", group = G_VIS)
string dashPos   = input.string("In alto a destra", "Posizione del pannello", options = ["In alto a destra", "In basso a destra", "In alto a sinistra", "In basso a sinistra"], group = G_VIS)

bool jsonAlerts = input.bool(false, "Messaggi degli alert in JSON (webhook)", group = G_ALR, tooltip = "Per collegare un bot (es. Telegram) via webhook. Crea l'alert con la condizione 'Qualsiasi chiamata alert()'.")

// ═════════════════════════════ MULTITIMEFRAME ═════════════════════════════
int chartSec = timeframe.in_seconds(timeframe.period)

autoHtf(int s) =>
    s <= 60 ? "15" : s <= 300 ? "60" : s <= 3600 ? "240" : s <= 14400 ? "D" : s <= 86400 ? "W" : "M"

prevLevelTf(int s) =>
    s < 14400 ? "D" : s < 86400 ? "W" : "M"

string htfTf = htfMode == "Auto" ? autoHtf(chartSec) : htfManual
string lvlTf = prevLevelTf(chartSec)
bool   kzActive = chartSec < 14400

if barstate.isfirst and timeframe.in_seconds(htfTf) < chartSec
    runtime.error("Il timeframe di contesto deve essere uguale o più alto di quello del grafico. Usa la modalità Auto.")

htfContext(int len, int n) =>
    var int   trend = 0
    var float hsh = na
    var float hsl = na
    float hpH = ta.pivothigh(high, len, len)
    float hpL = ta.pivotlow(low, len, len)
    if not na(hpH)
        hsh := hpH
    if not na(hpL)
        hsl := hpL
    if not na(hsh) and close > hsh
        trend := 1
    if not na(hsl) and close < hsl
        trend := -1
    [trend[1], ta.highest(high, n)[1], ta.lowest(low, n)[1], hsh[1], hsl[1]]

// lookahead_on + [1]: solo candele HTF chiuse, niente repaint
[htfTrend, htfHi, htfLo, htfSH, htfSL] = request.security(syminfo.tickerid, htfTf, htfContext(htfSwing, htfRangeLen), lookahead = barmerge.lookahead_on)
[pdh, pdl] = request.security(syminfo.tickerid, lvlTf, [high[1], low[1]], lookahead = barmerge.lookahead_on)
float htfMid = (htfHi + htfLo) / 2
float atr = ta.atr(atrLen)
bool  inKZ = kzActive and (not na(time(timeframe.period, kzLondon, "UTC")) or not na(time(timeframe.period, kzNY, "UTC")))

// ═════════════════════════════ FUNZIONI ═════════════════════════════
fmt(float p) =>
    str.tostring(p, format.mintick)

fmtR(float r) =>
    (r >= 0 ? "+" : "") + str.tostring(r, "#.##") + "R"

dirTxt(int d) =>
    d == 1 ? "LONG" : "SHORT"

gradeOf(int sc) =>
    sc >= 6 ? "A+" : sc == 5 ? "A" : sc == 4 ? "B" : "C"

near(float a, float b, float tol) =>
    not na(a) and not na(b) and math.abs(a - b) <= tol

// Toglie dalla lista la liquidità presa in questa barra. Ritorna il livello preso con rifiuto (sweep), altrimenti na.
sweepPool(array<float> pool, int side) =>
    float swept = na
    int n = pool.size()
    if n > 0
        for i = n - 1 to 0
            float lvl = pool.get(i)
            bool taken = side == 1 ? high > lvl : low < lvl
            if taken
                bool rejected = side == 1 ? close < lvl : close > lvl
                if rejected
                    swept := na(swept) ? lvl : side == 1 ? math.max(swept, lvl) : math.min(swept, lvl)
                pool.remove(i)
    swept

// Volume profile delle ultime ${"`"}len${"`"} barre: POC, VAH, VAL
vpCalc(int len, int rows, float va) =>
    float top = high
    float bot = low
    for i = 0 to len - 1
        top := math.max(top, high[i])
        bot := math.min(bot, low[i])
    float step = (top - bot) / rows
    float poc = na
    float vah = na
    float val = na
    if step > 0
        array<float> vols = array.new<float>(rows, 0.0)
        for i = 0 to len - 1
            float v = na(volume[i]) or volume[i] <= 0 ? 1.0 : volume[i]
            int r0 = math.min(rows - 1, int((low[i] - bot) / step))
            int r1 = math.min(rows - 1, int((high[i] - bot) / step))
            float share = v / (r1 - r0 + 1)
            for r = r0 to r1
                vols.set(r, vols.get(r) + share)
        float total = vols.sum()
        if total > 0
            int pocRow = vols.indexof(vols.max())
            float acc = vols.get(pocRow)
            int up = pocRow
            int dn = pocRow
            while acc < total * va / 100 and (up < rows - 1 or dn > 0)
                float vUp = up < rows - 1 ? vols.get(up + 1) : -1.0
                float vDn = dn > 0 ? vols.get(dn - 1) : -1.0
                if vUp >= vDn
                    up += 1
                    acc += vUp
                else
                    dn -= 1
                    acc += vDn
            poc := bot + step * (pocRow + 0.5)
            vah := bot + step * (up + 1)
            val := bot + step * dn
    [poc, vah, val]

// Target in multipli di R scelti sulla liquidità
pickTargets(int dir, float entry, float risk, array<float> cands) =>
    array<float> rs = array.new<float>()
    if risk > 0
        for lvl in cands
            if not na(lvl)
                float rv = (lvl - dir * frontRun * atr - entry) * dir / risk
                if rv > 0
                    rs.push(rv)
    rs.sort(order.ascending)
    float best3 = na
    for r in rs
        if r >= minRR and r <= maxRR
            best3 := r
    bool dyn = tpMode == TP_LIQ and not na(best3)
    float o1 = tp1R
    float o2 = tp2R
    float o3 = tp3R
    bool ok = true
    if dyn
        o3 := best3
        o1 := math.min(tp1R, best3 / 2)
        for r in rs
            if r >= tp1R and r < best3
                o1 := r
                break
        float mid = (o1 + o3) / 2
        o2 := mid
        float best2 = na
        for r in rs
            if r > o1 and r < o3
                if na(best2) or math.abs(r - mid) < math.abs(best2 - mid)
                    best2 := r
        if not na(best2)
            o2 := best2
    else if tpMode == TP_LIQ and not rFallback
        ok := false
    [ok, o1, o2, o3, dyn]

// ═════════════════════════════ LIQUIDITÀ E STRUTTURA ═════════════════════════════
float swH = ta.pivothigh(high, swingLen, swingLen)
float swL = ta.pivotlow(low, swingLen, swingLen)
float inH = ta.pivothigh(high, intLen, intLen)
float inL = ta.pivotlow(low, intLen, intLen)
float hi5 = ta.highest(high, 5)
float lo5 = ta.lowest(low, 5)

var array<float> liqHighs = array.new<float>()
var array<float> liqLows  = array.new<float>()
var float lastInH = na
var float lastInL = na

if not na(swH)
    liqHighs.push(swH)
    if liqHighs.size() > 40
        liqHighs.shift()
if not na(swL)
    liqLows.push(swL)
    if liqLows.size() > 40
        liqLows.shift()
if not na(inH)
    lastInH := inH
if not na(inL)
    lastInL := inL

float sweptLow  = sweepPool(liqLows, -1)
float sweptHigh = sweepPool(liqHighs, 1)

var float pdlDone = na
var float pdhDone = na
bool pdlSweep = false
bool pdhSweep = false
if usePrevLvl and not na(pdl) and low < pdl and (na(pdlDone) or pdl != pdlDone)
    pdlSweep := close > pdl
    pdlDone := pdl
if usePrevLvl and not na(pdh) and high > pdh and (na(pdhDone) or pdh != pdhDone)
    pdhSweep := close < pdh
    pdhDone := pdh

bool bullSweep = not na(sweptLow) or pdlSweep
bool bearSweep = not na(sweptHigh) or pdhSweep

// Sweep in attesa del CHoCH. b = rialzista (sweep sotto, poi long), s = ribassista
var int   bSweepBar = na
var float bSweepExt = na
var float bMss      = na
var bool  bMajor    = false
var int   sSweepBar = na
var float sSweepExt = na
var float sMss      = na
var bool  sMajor    = false

if bullSweep
    bMajor := na(bSweepBar) ? pdlSweep : (bMajor or pdlSweep)
    bSweepExt := na(bSweepBar) ? low : math.min(bSweepExt, low)
    bSweepBar := bar_index
    bMss := not na(lastInH) and lastInH > close ? lastInH : hi5
else if not na(bSweepBar)
    if close < bSweepExt or bar_index - bSweepBar > mssWindow
        bSweepBar := na
    else if low < bSweepExt
        bSweepExt := low

if bearSweep
    sMajor := na(sSweepBar) ? pdhSweep : (sMajor or pdhSweep)
    sSweepExt := na(sSweepBar) ? high : math.max(sSweepExt, high)
    sSweepBar := bar_index
    sMss := not na(lastInL) and lastInL < close ? lastInL : lo5
else if not na(sSweepBar)
    if close > sSweepExt or bar_index - sSweepBar > mssWindow
        sSweepBar := na
    else if high > sSweepExt
        sSweepExt := high

bool bullMSS = barstate.isconfirmed and not na(bSweepBar) and close > bMss
bool bearMSS = barstate.isconfirmed and not na(sSweepBar) and close < sMss

// ═════════════════════════════ VOLUME PROFILE ═════════════════════════════
var float vpPoc = na
var float vpVah = na
var float vpVal = na
if bar_index >= vpLen and ((useVP and (bullMSS or bearMSS)) or (showVP and barstate.islast))
    [p_, h_, l_] = vpCalc(vpLen, vpRows, vaPct)
    vpPoc := p_
    vpVah := h_
    vpVal := l_

// Costruisce il setup dopo il CHoCH
makeSetup(int dir, int sweepBar, float sweepExt, bool major) =>
    int n = math.min(bar_index - sweepBar, 100)
    float legExt = dir == 1 ? high : low
    for i = 0 to n
        legExt := dir == 1 ? math.max(legExt, high[i]) : math.min(legExt, low[i])
    float fTop = na
    float fBot = na
    for i = 0 to math.max(n - 1, 0)
        if dir == 1 and low[i] > high[i + 2]
            fTop := low[i]
            fBot := high[i + 2]
            break
        if dir == -1 and high[i] < low[i + 2]
            fTop := low[i + 2]
            fBot := high[i]
            break
    float obLvl = na
    for i = 0 to n
        if dir == 1 ? close[i] < open[i] : close[i] > open[i]
            obLvl := dir == 1 ? high[i] : low[i]
            break
    float ote = legExt - oteLevel * (legExt - sweepExt)
    float entry = switch entryMode
        "FVG 50%"     => na(fTop) ? ote : (fTop + fBot) / 2
        "Order Block" => na(obLvl) ? ote : obLvl
        "OTE"         => ote
        => close
    bool market = entryMode == "Mercato (chiusura CHoCH)" or (dir == 1 ? entry >= close : entry <= close)
    if market
        entry := close
    float stop = sweepExt - dir * slBuffer * atr
    if (entry - stop) * dir < minStopAtr * atr
        stop := entry - dir * minStopAtr * atr
    float risk = (entry - stop) * dir
    array<float> cands = array.new<float>()
    array<float> pool = dir == 1 ? liqHighs : liqLows
    for lvl in pool
        cands.push(lvl)
    if usePrevLvl
        cands.push(dir == 1 ? pdh : pdl)
    cands.push(dir == 1 ? htfSH : htfSL)
    cands.push(dir == 1 ? htfHi : htfLo)
    if useVP
        cands.push(vpPoc)
        cands.push(dir == 1 ? vpVah : vpVal)
    [tOk, r1, r2, r3, dyn] = pickTargets(dir, entry, risk, cands)
    float tp1 = entry + dir * r1 * risk
    float tp2 = entry + dir * r2 * risk
    float tp3 = entry + dir * r3 * risk
    bool fvg = not na(fTop)
    bool disp = math.abs(close - open) >= dispMult * atr
    bool htfAligned = htfTrend == dir
    bool pdOk = dir == 1 ? entry < htfMid : entry > htfMid
    bool vpOk = useVP and not na(vpPoc) and ((dir == 1 ? entry <= vpPoc : entry >= vpPoc) or near(entry, vpPoc, 0.5 * atr) or near(entry, dir == 1 ? vpVal : vpVah, 0.5 * atr))
    float tol = 0.5 * atr
    bool srOk = major or near(sweepExt, htfSH, tol) or near(sweepExt, htfSL, tol) or near(sweepExt, pdh, tol) or near(sweepExt, pdl, tol) or near(entry, htfSH, tol) or near(entry, htfSL, tol) or near(entry, pdh, tol) or near(entry, pdl, tol)
    int score = (htfAligned ? 1 : 0) + (pdOk ? 1 : 0) + (disp ? 1 : 0) + (fvg ? 1 : 0) + (vpOk ? 1 : 0) + (srOk ? 1 : 0) + (inKZ ? 1 : 0)
    bool notLate = dir == 1 ? (tp1 - close) > (close - entry) : (close - tp1) > (entry - close)
    bool ok = tOk and risk > 0 and (disp or fvg) and score >= minScore and (not useHtf or htfTrend != -dir) and (not usePD or pdOk) and (not kzOnly or not kzActive or inKZ) and notLate
    [ok, entry, stop, tp1, tp2, tp3, score, market, dyn]

// ═════════════════════════════ STATO DEL SETUP ═════════════════════════════
var int    tState  = 0      // 0 nessuno, 1 ordine limit in attesa, 2 in posizione
var int    tDir    = 0
var float  tEntry  = na
var float  tSL     = na
var float  tSL0    = na
var float  tTP1    = na
var float  tTP2    = na
var float  tTP3    = na
var int    tHits   = 0
var int    tBar    = na
var int    tScore  = 0
var bool   tMarket = false
var float  tLastR  = 0.0

var int   stSetups = 0
var int   stFilled = 0
var int   stTP1    = 0
var int   stTP2    = 0
var int   stTP3    = 0
var int   stSL     = 0
var int   stBE     = 0
var int   stCancel = 0
var float stR      = 0.0

bool evNew    = false
bool evFill   = false
bool evTP1    = false
bool evTP2    = false
bool evTP3    = false
bool evSL     = false
bool evCancel = false

// Ordine in attesa: attivazione, scadenza o prezzo partito senza entry
if tState == 1 and bar_index > tBar
    bool touched = tDir == 1 ? low <= tEntry : high >= tEntry
    bool ranAway = tDir == 1 ? high >= tTP1 : low <= tTP1
    if touched
        tState := 2
        stFilled += 1
        evFill := true
    else if ranAway or bar_index - tBar >= expiryBars
        tState := 0
        stCancel += 1
        evCancel := true

// Posizione aperta: lo stop si controlla per primo (ipotesi prudente se stop e target sono nella stessa candela)
if tState == 2
    float rk = math.abs(tEntry - tSL0)
    float R1 = (tTP1 - tEntry) * tDir / rk
    float R2 = (tTP2 - tEntry) * tDir / rk
    float R3 = (tTP3 - tEntry) * tDir / rk
    bool stopHit = tDir == 1 ? low <= tSL : high >= tSL
    if stopHit
        float exitR = (tSL - tEntry) * tDir / rk
        float lockedR = (tHits >= 1 ? 0.33 * R1 : 0.0) + (tHits >= 2 ? 0.33 * R2 : 0.0)
        float remW = tHits == 0 ? 1.0 : tHits == 1 ? 0.67 : 0.34
        tLastR := lockedR + remW * exitR
        stR += tLastR
        if tHits == 0
            stSL += 1
        else
            stBE += 1
        evSL := true
        tState := 0
    else
        if tHits < 1 and (tDir == 1 ? high >= tTP1 : low <= tTP1)
            tHits := 1
            stTP1 += 1
            evTP1 := true
            if beAfterTp1
                tSL := tEntry
        if tHits == 1 and (tDir == 1 ? high >= tTP2 : low <= tTP2)
            tHits := 2
            stTP2 += 1
            evTP2 := true
            if slToTp1
                tSL := tTP1
        if tHits == 2 and (tDir == 1 ? high >= tTP3 : low <= tTP3)
            tHits := 3
            stTP3 += 1
            evTP3 := true
            tLastR := 0.33 * R1 + 0.33 * R2 + 0.34 * R3
            stR += tLastR
            tState := 0

// ═════════════════════════════ GRAFICA DEL TRADE ═════════════════════════════
// Oggetti del trade in corso: linee 0 entry · 1 SL · 2 TP1 · 3 TP2 · 4 TP3, etichette idem + 5 intestazione,
// box 0 rischio (entry↔SL) · 1 profitto (entry↔TP3), più i segni di sweep/CHoCH. Tutto si cancella insieme.
var array<line>  gLines  = array.new<line>()
var array<label> gLabels = array.new<label>()
var array<box>   gBoxes  = array.new<box>()
var array<line>  gMarkL  = array.new<line>()
var array<label> gMarkLb = array.new<label>()

lblSz() =>
    lblSize == "Piccola" ? size.tiny : lblSize == "Grande" ? size.normal : size.small

lvlPrice(int i) =>
    i == 0 ? tEntry : i == 1 ? tSL : i == 2 ? tTP1 : i == 3 ? tTP2 : tTP3

lvlHit(int i) =>
    i == 2 ? tHits >= 1 : i == 3 ? tHits >= 2 : i == 4 ? tHits >= 3 : false

entryStatus() =>
    tState == 1 ? "LIMIT · scade in " + str.tostring(math.max(expiryBars - (bar_index - tBar), 0)) + " barre" : tMarket ? "A MERCATO" : "ATTIVO"

tagText(int i, string st) =>
    float rk = math.abs(tEntry - tSL0)
    float p = lvlPrice(i)
    string rTxt = rk > 0 ? str.tostring((p - tEntry) * tDir / rk, "#.0#") + "R" : ""
    string txt = switch i
        0 => "ENTRY  " + fmt(tEntry) + "  ·  " + st
        1 => tSL == tSL0 ? "SL  " + fmt(tSL) + "  ·  -1R" : tSL == tEntry ? "SL → BE  " + fmt(tSL) : "SL → TP1  " + fmt(tSL)
        => "TP" + str.tostring(i - 1) + "  " + fmt(p) + "  ·  " + rTxt + (lvlHit(i) ? "  ✓" : "")
    txt

lvlColor(int i) =>
    i == 0 ? colEntry : i == 1 ? colStop : colTarget

// Aggiorna posizione, stile e testi del trade in corso
refreshTrade(int x2, string st) =>
    bool pend = tState == 1
    bool protectedSL = tSL != tSL0
    for i = 0 to 4
        float p = lvlPrice(i)
        bool hit = lvlHit(i)
        color c = lvlColor(i)
        line ln = gLines.get(i)
        ln.set_xy1(tBar, p)
        ln.set_xy2(x2, p)
        if i == 0
            ln.set_style(pend ? line.style_dashed : line.style_solid)
            ln.set_width(pend ? 1 : 2)
        else if i == 1
            ln.set_color(protectedSL ? color.gray : colStop)
        else
            ln.set_color(color.new(c, hit ? 60 : 0))
            ln.set_style(hit ? line.style_solid : line.style_dashed)
        label lb = gLabels.get(i)
        lb.set_xy(x2, p)
        lb.set_text(tagText(i, st))
        color bg = i == 1 and protectedSL ? color.gray : c
        lb.set_color(color.new(bg, hit ? 65 : pend and i == 0 ? 35 : 5))
    box rb = gBoxes.get(0)
    rb.set_right(x2)
    rb.set_bgcolor(color.new(colStop, pend ? 93 : protectedSL ? 95 : 85))
    box gb = gBoxes.get(1)
    gb.set_right(x2)
    gb.set_bgcolor(color.new(colTarget, pend ? 94 : 86))

// Svuota le liste del trade; con del = true cancella anche i disegni dal grafico
resetTrade(bool del) =>
    if del
        for ln in gLines
            ln.delete()
        for lb in gLabels
            lb.delete()
        for bx in gBoxes
            bx.delete()
        for ln in gMarkL
            ln.delete()
        for lb in gMarkLb
            lb.delete()
    gLines.clear()
    gLabels.clear()
    gBoxes.clear()
    gMarkL.clear()
    gMarkLb.clear()

// Trade in corso: il box segue il prezzo. Trade chiuso: si cancella (o si congela, a scelta)
bool hasDraw   = gLines.size() == 5
bool closedNow = (evSL or evTP3 or evCancel) and hasDraw
if hasDraw and tState > 0
    refreshTrade(bar_index + boxExt, entryStatus())
if closedNow
    if onClose == CL_KEEP
        refreshTrade(bar_index, evCancel ? "ANNULLATO" : "CHIUSO")
    else
        resetTrade(true)
    if onClose != CL_DEL
        string outTxt = evCancel ? "Annullato" : evTP3 ? "TP3 ✓ " + fmtR(tLastR) : tHits == 0 ? "SL " + fmtR(tLastR) : "Stop protetto " + fmtR(tLastR)
        color outCol = evCancel ? color.gray : tLastR > 0 ? colTarget : tLastR < 0 ? colStop : color.gray
        float outY = evCancel ? tEntry : evTP3 ? tTP3 : tSL
        label.new(bar_index, outY, outTxt, color = color.new(outCol, 10), textcolor = color.white, style = label.style_label_left, size = size.tiny)

// Nuovo setup (uno alla volta per grafico)
bool  cOk  = false
int   cDir = 0
float cE   = na
float cS   = na
float c1   = na
float c2   = na
float c3   = na
int   cSc  = 0
bool  cMk  = false
bool  cDyn = false
int   cSwB = na
float cMss = na
if tState == 0 and (bullMSS or bearMSS) and not (evSL or evTP3 or evCancel)
    int d = bullMSS ? 1 : -1
    [ok, e, s, t1, t2, t3, sc, mk, dy] = makeSetup(d, d == 1 ? bSweepBar : sSweepBar, d == 1 ? bSweepExt : sSweepExt, d == 1 ? bMajor : sMajor)
    cOk := ok
    cDir := d
    cE := e
    cS := s
    c1 := t1
    c2 := t2
    c3 := t3
    cSc := sc
    cMk := mk
    cDyn := dy
    cSwB := d == 1 ? bSweepBar : sSweepBar
    cMss := d == 1 ? bMss : sMss
if bullMSS
    bSweepBar := na
if bearMSS
    sSweepBar := na

if cOk
    tDir := cDir
    tEntry := cE
    tSL := cS
    tSL0 := cS
    tTP1 := c1
    tTP2 := c2
    tTP3 := c3
    tHits := 0
    tBar := bar_index
    tScore := cSc
    tMarket := cMk
    tState := cMk ? 2 : 1
    stSetups += 1
    evNew := true
    if cMk
        stFilled += 1

// Disegna il nuovo setup come un position tool
if evNew
    resetTrade(onClose != CL_KEEP)
    color dc = tDir == 1 ? colLong : colShort
    int   x2 = bar_index + boxExt
    gBoxes.push(box.new(tBar, math.max(tEntry, tSL0), x2, math.min(tEntry, tSL0), border_color = color.new(colStop, 75), border_width = 1, bgcolor = color.new(colStop, 85)))
    gBoxes.push(box.new(tBar, math.max(tEntry, tTP3), x2, math.min(tEntry, tTP3), border_color = color.new(colTarget, 75), border_width = 1, bgcolor = color.new(colTarget, 86)))
    for i = 0 to 4
        float p = lvlPrice(i)
        color c = lvlColor(i)
        gLines.push(line.new(tBar, p, x2, p, color = c, width = i <= 1 ? 2 : 1, style = i <= 1 ? line.style_solid : line.style_dashed))
        gLabels.push(label.new(x2, p, "", color = c, textcolor = color.white, style = label.style_label_left, size = lblSz(), text_font_family = font.family_monospace))
    float rk0 = math.abs(tEntry - tSL0)
    string tip = dirTxt(tDir) + " · grado " + gradeOf(tScore) + " (" + str.tostring(tScore) + "/7)" + "\nEntry " + fmt(tEntry) + (tMarket ? " a mercato" : " limit") + "\nSL " + fmt(tSL0) + "\nTP1 " + fmt(tTP1) + " · " + str.tostring((tTP1 - tEntry) * tDir / rk0, "#.#") + "R" + "\nTP2 " + fmt(tTP2) + " · " + str.tostring((tTP2 - tEntry) * tDir / rk0, "#.#") + "R" + "\nTP3 " + fmt(tTP3) + " · " + str.tostring((tTP3 - tEntry) * tDir / rk0, "#.#") + "R" + (cDyn ? "\nTarget sulla liquidità" : "\nTarget a multipli di R")
    string hdr = (tDir == 1 ? "▲ LONG  " : "▼ SHORT  ") + gradeOf(tScore) + " · " + str.tostring(tScore) + "/7"
    gLabels.push(label.new(tBar, tEntry, hdr,color = dc, textcolor = color.white, style = label.style_label_right, size = lblSz(), tooltip = tip))
    refreshTrade(x2, entryStatus())
    if showMarks and not na(cSwB)
        gMarkL.push(line.new(cSwB, cMss, bar_index, cMss, color = dc, style = line.style_dotted, width = 1))
        gMarkLb.push(label.new(cSwB, tDir == 1 ? low[bar_index - cSwB] : high[bar_index - cSwB], "$ sweep", color = color.new(dc, 100), textcolor = dc, style = tDir == 1 ? label.style_label_up : label.style_label_down, size = size.tiny))
        gMarkLb.push(label.new(bar_index, cMss, "CHoCH", color = color.new(dc, 100), textcolor = dc, style = label.style_label_left, size = size.tiny))

plotshape(showMarks and bullSweep and barstate.isconfirmed, title = "Sweep liquidità sotto", style = shape.triangleup, location = location.belowbar, color = color.new(colLong, 40), size = size.tiny)
plotshape(showMarks and bearSweep and barstate.isconfirmed, title = "Sweep liquidità sopra", style = shape.triangledown, location = location.abovebar, color = color.new(colShort, 40), size = size.tiny)

// Volume profile: POC, VAH, VAL sulle ultime barre
var line  lPoc = na
var line  lVah = na
var line  lVal = na
var label tPoc = na
if showVP and barstate.islast and not na(vpPoc)
    int x1 = bar_index - vpLen + 1
    if na(lPoc)
        lPoc := line.new(x1, vpPoc, bar_index + 10, vpPoc, color = colVP, width = 2)
        lVah := line.new(x1, vpVah, bar_index + 10, vpVah, color = color.new(colVP, 40), style = line.style_dotted)
        lVal := line.new(x1, vpVal, bar_index + 10, vpVal, color = color.new(colVP, 40), style = line.style_dotted)
        tPoc := label.new(bar_index + 10, vpPoc, "POC", color = color.new(colVP, 100), textcolor = colVP, style = label.style_label_left, size = size.tiny)
    else
        lPoc.set_xy1(x1, vpPoc)
        lPoc.set_xy2(bar_index + 10, vpPoc)
        lVah.set_xy1(x1, vpVah)
        lVah.set_xy2(bar_index + 10, vpVah)
        lVal.set_xy1(x1, vpVal)
        lVal.set_xy2(bar_index + 10, vpVal)
        tPoc.set_xy(bar_index + 10, vpPoc)

// ═════════════════════════════ PANNELLO ═════════════════════════════
pct(int a, int b) =>
    b > 0 ? str.tostring(100.0 * a / b, "#") + "%" : "–"

var table dash = table.new(dashPos == "In alto a destra" ? position.top_right : dashPos == "In basso a destra" ? position.bottom_right : dashPos == "In alto a sinistra" ? position.top_left : position.bottom_left, 2, 12, bgcolor = color.new(#131722, 8), frame_color = color.new(#363a45, 0), frame_width = 1, border_color = color.new(#363a45, 0), border_width = 1)

dashRow(int r, string k, string v, color vc) =>
    table.cell(dash, 0, r, k, text_color = color.new(color.white, 30), text_size = size.small, text_halign = text.align_left)
    table.cell(dash, 1, r, v, text_color = vc, text_size = size.small, text_halign = text.align_right)

if showDash and barstate.islast
    int closedT = stTP3 + stSL + stBE
    string biasTxt = htfTrend == 1 ? "Rialzista" : htfTrend == -1 ? "Ribassista" : "Neutro"
    color biasCol = htfTrend == 1 ? colLong : htfTrend == -1 ? colShort : color.gray
    string zoneTxt = na(htfMid) ? "–" : close < htfMid ? "Discount" : "Premium"
    string stateTxt = tState == 0 ? "Nessun setup" : dirTxt(tDir) + (tState == 1 ? " in attesa" : tHits == 0 ? " attivo" : " attivo · TP" + str.tostring(tHits))
    dashRow(0, "Infinity SMC 3TP", syminfo.ticker + " · ctx " + htfTf, color.white)
    dashRow(1, "Bias contesto", biasTxt, biasCol)
    dashRow(2, "Zona", zoneTxt, color.white)
    dashRow(3, "POC", na(vpPoc) ? "–" : fmt(vpPoc), colVP)
    dashRow(4, "Killzone", not kzActive ? "n/d su questo TF" : inKZ ? "Attiva" : "Fuori", inKZ ? colLong : color.gray)
    dashRow(5, "Setup ora", stateTxt, tState == 0 ? color.gray : tDir == 1 ? colLong : colShort)
    dashRow(6, "Setup / attivati", str.tostring(stSetups) + " / " + str.tostring(stFilled), color.white)
    dashRow(7, "TP1 raggiunto", pct(stTP1, stFilled), colTarget)
    dashRow(8, "TP3 raggiunto", pct(stTP3, stFilled), colTarget)
    dashRow(9, "Stop pieni", pct(stSL, stFilled), colStop)
    dashRow(10, "R totale", fmtR(stR), stR >= 0 ? colTarget : colStop)
    dashRow(11, "R medio a trade", closedT > 0 ? fmtR(stR / closedT) : "–", color.white)

// ═════════════════════════════ ALERT ═════════════════════════════
jsonMsg(string ev) =>
    "{\"event\":\"" + ev + "\",\"symbol\":\"" + syminfo.ticker + "\",\"tf\":\"" + timeframe.period + "\",\"side\":\"" + (tDir == 1 ? "long" : "short") + "\",\"entry\":" + str.tostring(tEntry) + ",\"sl\":" + str.tostring(tSL) + ",\"tp1\":" + str.tostring(tTP1) + ",\"tp2\":" + str.tostring(tTP2) + ",\"tp3\":" + str.tostring(tTP3) + ",\"grade\":\"" + gradeOf(tScore) + "\",\"r\":" + str.tostring(tLastR, "#.##") + "}"

string head = syminfo.ticker + " (" + timeframe.period + ") · " + dirTxt(tDir)
if evNew
    alert(jsonAlerts ? jsonMsg("new") : (tDir == 1 ? "🟢 " : "🔴 ") + head + " · grado " + gradeOf(tScore) + "\nEntry " + fmt(tEntry) + (tMarket ? " a mercato" : " limit") + "\nSL " + fmt(tSL) + "\nTP1 " + fmt(tTP1) + "\nTP2 " + fmt(tTP2) + "\nTP3 " + fmt(tTP3), alert.freq_once_per_bar_close)
if evFill and not evNew
    alert(jsonAlerts ? jsonMsg("filled") : "⚡ Ordine attivato · " + head + " @ " + fmt(tEntry), alert.freq_once_per_bar)
if evTP1
    alert(jsonAlerts ? jsonMsg("tp1") : "✅ TP1 preso · " + head + (beAfterTp1 ? " · stop a breakeven" : ""), alert.freq_once_per_bar)
if evTP2
    alert(jsonAlerts ? jsonMsg("tp2") : "✅ TP2 preso · " + head + (slToTp1 ? " · stop su TP1" : ""), alert.freq_once_per_bar)
if evTP3
    alert(jsonAlerts ? jsonMsg("tp3") : "🏁 TP3 preso · " + head + " · " + fmtR(tLastR), alert.freq_once_per_bar)
if evSL
    alert(jsonAlerts ? jsonMsg("sl") : (tHits == 0 ? "❌ Stop loss · " : "🛡 Stop protetto · ") + head + " · " + fmtR(tLastR), alert.freq_once_per_bar)
if evCancel
    alert(jsonAlerts ? jsonMsg("cancel") : "⏹ Ordine annullato · " + head + " (scaduto o prezzo partito senza entry)", alert.freq_once_per_bar)

alertcondition(evNew and tDir == 1, "Nuovo setup LONG", "Infinity SMC: nuovo setup LONG su {{ticker}} ({{interval}})")
alertcondition(evNew and tDir == -1, "Nuovo setup SHORT", "Infinity SMC: nuovo setup SHORT su {{ticker}} ({{interval}})")
alertcondition(evFill, "Ordine attivato", "Infinity SMC: ordine attivato su {{ticker}} ({{interval}})")
alertcondition(evTP1 or evTP2 or evTP3, "Target preso", "Infinity SMC: target preso su {{ticker}} ({{interval}})")
alertcondition(evSL, "Stop loss", "Infinity SMC: stop su {{ticker}} ({{interval}})")
`;
