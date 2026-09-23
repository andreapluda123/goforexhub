//+------------------------------------------------------------------+
//|                                    GoForexHub_SMC_XAUUSD_EA.mq5  |
//|                                                                  |
//| Porting 1:1 in MQL5 delle regole del generatore SMC di           |
//| goforexhub.com (src/lib/smc/engine.ts): struttura di mercato     |
//| (BOS/CHoCH), liquidita (PDH/PDL, range asiatico), sweep, aree     |
//| FVG/order block/OTE, premium/discount e piano di trade 1:2.      |
//| Nessuna intelligenza artificiale: ogni numero segue una regola   |
//| scritta, esattamente come sul sito. Pensato per XAUUSD, H1.      |
//|                                                                  |
//| AVVISO DI RISCHIO: questo EA apre posizioni reali con soldi      |
//| veri se collegato a un conto live. Il trading comporta un       |
//| rischio elevato di perdita. Testa sempre prima su conto demo,    |
//| verifica che il tuo broker permetta il trading algoritmico e     |
//| che AutoTrading sia attivo nel terminale. Nessun risultato       |
//| passato garantisce risultati futuri. Vedi mql5/README.md per     |
//| l'elenco delle scelte di esecuzione aggiunte oltre alle regole   |
//| pure del sito (dimensionamento, filtri, gestione ordini).        |
//+------------------------------------------------------------------+
#property copyright "GoForexHub"
#property link      "https://www.goforexhub.com"
#property version   "1.00"
#property strict
#property description "Porting 1:1 del generatore SMC XAUUSD di goforexhub.com. Vedi README nella cartella mql5."

#include <Trade/Trade.mqh>

//================================================================
// INPUT
//================================================================
input group "=== Fedelta al motore del sito (non toccare senza motivo) ==="
input int    InpServerGmtOffsetHours = 2;     // Ore server broker rispetto a UTC (chiedi al broker: es. GMT+2 inverno / GMT+3 estate)
input int    InpAtrPeriod            = 14;    // Periodo ATR, media semplice come sul sito (non Wilder)
input int    InpSwingBars            = 5;     // n per la struttura esterna (swing highs/lows)
input int    InpInnerSwingBars       = 2;     // n per la struttura interna (fallback zona OTE)
input int    InpLookbackCandles      = 300;   // Candele H1 chiuse analizzate (come cs = all.slice(-300) sul sito)
input int    InpMinAtrDollars        = 2;     // Come sul sito: ATR < 2$ = volatilita anomala, nessun segnale

input group "=== Esecuzione (scelte aggiunte per un EA live, vedi README) ==="
input bool   InpEnableLongs          = true;
input bool   InpEnableShorts         = true;
input double InpRiskPercent          = 1.0;   // % di equity rischiata per trade (il sito non fa position sizing: e' una scelta necessaria per un EA reale)
input double InpMinLots              = 0.0;   // 0 = usa il minimo del simbolo
input double InpMaxLots              = 0.0;   // 0 = nessun tetto oltre al massimo del simbolo
input int    InpMinQuality           = 0;     // 0 = qualsiasi segnale (fedele al sito) 1 = medium o high 2 = solo high
input double InpMaxSpreadPoints      = 0;     // 0 = nessun filtro; altrimenti salta il trade se lo spread e' piu largo
input int    InpSlippagePoints       = 30;
input ulong  InpMagicNumber          = 20260920;
input bool   InpDryRun               = false; // true = calcola e logga il piano ma non invia ordini reali

//================================================================
// STRUTTURE DATI (equivalenti ai tipi di engine.ts)
//================================================================
struct SmcCandle    { datetime t; double o,h,l,c; };
struct SwingPt       { int i; double p; };
struct StructEventT  { bool has; string kind; string dir; double level; };
struct SweepT        { bool has; string side; double level; int barsAgo; };
struct ZoneT         { double lo; double hi; string kind; };
struct TargetT       { bool has; string label; double level; };
struct CandidateT    { ZoneT zone; int idx; double score; };
struct LevelT        { string side; double level; };

struct SmcResultT
{
   bool         ok;
   string       err;
   string       dir;          // "long" / "short"
   string       quality;      // "high" / "medium" / "low"
   int          score;
   bool         checks[6];
   double       price;
   double       atr;
   string       structTrend;  // "up" / "down" / "range"
   StructEventT lastEvent;
   bool         hasProtected; double protectedLevel;
   bool         hasPdh;   double pdh;
   bool         hasPdl;   double pdl;
   bool         hasAsiaH; double asiaH;
   bool         hasAsiaL; double asiaL;
   SweepT       sweep;
   double       rangeLo, rangeHi, rangeEq;
   string       rangeZone;    // premium / discount
   ZoneT        zone;
   string       planType;     // limit / market
   double       entry, sl, tp, risk;
   datetime     validUntilUtc;
   TargetT      target;
};

CTrade   trade;
datetime g_lastBarTime   = 0;
ulong    g_pendingTicket = 0;
double   g_pendingSL     = 0;
string   g_pendingDir    = "";

//================================================================
// UTILITA' TEMPO (UTC come sul sito; il server del broker spesso non lo e')
//================================================================
datetime ServerToUtc(datetime s) { return s - InpServerGmtOffsetHours * 3600; }
datetime UtcToServer(datetime u) { return u + InpServerGmtOffsetHours * 3600; }
long     DayKey(datetime utcT)   { return (long)MathFloor(utcT / 86400.0); }
int      HourUtc(datetime utcT)  { MqlDateTime tm; TimeToStruct(utcT, tm); return tm.hour; }

bool MarketClosedNow()
{
   datetime utcNow = TimeGMT();
   MqlDateTime tm; TimeToStruct(utcNow, tm);
   int d = tm.day_of_week; // 0=domenica .. 6=sabato, come getUTCDay() in JS
   int h = tm.hour;
   return (d == 6) || (d == 5 && h >= 21) || (d == 0 && h < 22);
}

//================================================================
// MIN/MAX di comodo su un intervallo di candele [from,to] inclusi
//================================================================
double MaxHigh(const SmcCandle &cs[], int from, int to)
{
   double m = -1.0e18;
   for(int i = from; i <= to; i++) if(cs[i].h > m) m = cs[i].h;
   return m;
}
double MinLow(const SmcCandle &cs[], int from, int to)
{
   double m = 1.0e18;
   for(int i = from; i <= to; i++) if(cs[i].l < m) m = cs[i].l;
   return m;
}

//================================================================
// ATR: media semplice del True Range (NON Wilder/RMA, per fedelta al sito)
// -1.0 = non disponibile (equivalente al NaN di JS)
//================================================================
void ComputeAtrSeries(const SmcCandle &cs[], int period, double &atrs[])
{
   int n = ArraySize(cs);
   double tr[]; ArrayResize(tr, n);
   for(int i = 0; i < n; i++)
   {
      if(i == 0) tr[i] = cs[i].h - cs[i].l;
      else
      {
         double a = cs[i].h - cs[i].l;
         double b = MathAbs(cs[i].h - cs[i-1].c);
         double c = MathAbs(cs[i].l - cs[i-1].c);
         tr[i] = MathMax(a, MathMax(b, c));
      }
   }
   ArrayResize(atrs, n);
   for(int i = 0; i < n; i++)
   {
      if(i < period) { atrs[i] = -1.0; continue; }
      double s = 0;
      for(int k = i - period + 1; k <= i; k++) s += tr[k];
      atrs[i] = s / period;
   }
}

//================================================================
// SWING: fractal a n barre, regola asimmetrica come sul sito
// (lato sinistro rottura stretta, lato destro tolleranza sul pareggio)
//================================================================
void FindSwings(const SmcCandle &cs[], int n, SwingPt &highsOut[], SwingPt &lowsOut[])
{
   ArrayResize(highsOut, 0);
   ArrayResize(lowsOut, 0);
   int total = ArraySize(cs);
   for(int i = n; i < total - n; i++)
   {
      bool isH = true, isL = true;
      for(int k = 1; k <= n; k++)
      {
         if(cs[i].h <= cs[i-k].h || cs[i].h < cs[i+k].h) isH = false;
         if(cs[i].l >= cs[i-k].l || cs[i].l > cs[i+k].l) isL = false;
      }
      if(isH) { int m = ArraySize(highsOut); ArrayResize(highsOut, m+1); highsOut[m].i = i; highsOut[m].p = cs[i].h; }
      if(isL) { int m = ArraySize(lowsOut);  ArrayResize(lowsOut,  m+1); lowsOut[m].i  = i; lowsOut[m].p  = cs[i].l; }
   }
}

//================================================================
// STRUTTURA: ultima rottura BOS/CHoCH percorrendo le chiusure
//================================================================
void ComputeStructure(const SmcCandle &cs[], int n, int &trendOut, StructEventT &lastOut, int &lastIdxOut,
                       SwingPt &highsOut[], SwingPt &lowsOut[])
{
   FindSwings(cs, n, highsOut, lowsOut);
   int nh = ArraySize(highsOut), nl = ArraySize(lowsOut);
   bool brokenH[]; ArrayResize(brokenH, nh); ArrayInitialize(brokenH, false);
   bool brokenL[]; ArrayResize(brokenL, nl); ArrayInitialize(brokenL, false);

   int trend = 0;
   StructEventT last; last.has = false; last.kind = ""; last.dir = ""; last.level = 0;
   int lastEventIdx = -1;
   int total = ArraySize(cs);

   for(int j = n * 2; j < total; j++)
   {
      int lhIdx = -1;
      for(int h = 0; h < nh; h++) if(highsOut[h].i + n <= j && !brokenH[h]) lhIdx = h;
      int llIdx = -1;
      for(int l = 0; l < nl; l++) if(lowsOut[l].i + n <= j && !brokenL[l]) llIdx = l;

      if(lhIdx != -1 && cs[j].c > highsOut[lhIdx].p)
      {
         last.has = true; last.kind = (trend == -1 ? "CHoCH" : "BOS"); last.dir = "up"; last.level = highsOut[lhIdx].p;
         lastEventIdx = j; trend = 1;
         for(int h = 0; h < nh; h++) if(highsOut[h].i + n <= j && !brokenH[h]) brokenH[h] = true;
      }
      else if(llIdx != -1 && cs[j].c < lowsOut[llIdx].p)
      {
         last.has = true; last.kind = (trend == 1 ? "CHoCH" : "BOS"); last.dir = "down"; last.level = lowsOut[llIdx].p;
         lastEventIdx = j; trend = -1;
         for(int l = 0; l < nl; l++) if(lowsOut[l].i + n <= j && !brokenL[l]) brokenL[l] = true;
      }
   }
   trendOut = trend; lastOut = last; lastIdxOut = lastEventIdx;
}

//================================================================
// Trova l'indice-candela del PRIMO swing con quel prezzo esatto
// (equivalente a Array.prototype.find sull'array di swing, stesso ordine)
//================================================================
int FindHighIdxByPrice(const SwingPt &arr[], double price)
{
   int n = ArraySize(arr);
   for(int i = 0; i < n; i++) if(arr[i].p == price) return arr[i].i;
   return -1;
}
int FindLowIdxByPrice(const SwingPt &arr[], double price)
{
   int n = ArraySize(arr);
   for(int i = 0; i < n; i++) if(arr[i].p == price) return arr[i].i;
   return -1;
}

//================================================================
// SWEEP: presa di liquidita su PDH/PDL, range asiatico o ultimi 3 swing
//================================================================
void DetectSweep(const SmcCandle &cs[], const double &atrs[], double atrCur,
                  const SwingPt &highs[], const SwingPt &lows[],
                  bool hasPdh, double pdh, bool hasPdl, double pdl,
                  bool hasAsiaH, double asiaH, bool hasAsiaL, double asiaL,
                  SweepT &sweepOut)
{
   sweepOut.has = false; sweepOut.side = ""; sweepOut.level = 0; sweepOut.barsAgo = 0;
   int N = ArraySize(cs);

   LevelT levels[]; ArrayResize(levels, 0);
   if(hasPdh)   { int m = ArraySize(levels); ArrayResize(levels, m+1); levels[m].side = "buy-side";  levels[m].level = pdh; }
   if(hasPdl)   { int m = ArraySize(levels); ArrayResize(levels, m+1); levels[m].side = "sell-side"; levels[m].level = pdl; }
   if(hasAsiaH) { int m = ArraySize(levels); ArrayResize(levels, m+1); levels[m].side = "buy-side";  levels[m].level = asiaH; }
   if(hasAsiaL) { int m = ArraySize(levels); ArrayResize(levels, m+1); levels[m].side = "sell-side"; levels[m].level = asiaL; }
   int nh = ArraySize(highs);
   for(int k = MathMax(0, nh - 3); k < nh; k++) { int m = ArraySize(levels); ArrayResize(levels, m+1); levels[m].side = "buy-side";  levels[m].level = highs[k].p; }
   int nl = ArraySize(lows);
   for(int k = MathMax(0, nl - 3); k < nl; k++) { int m = ArraySize(levels); ArrayResize(levels, m+1); levels[m].side = "sell-side"; levels[m].level = lows[k].p; }

   int endJ = MathMax(N - 24, 1);
   for(int j = N - 1; j >= endJ; j--)
   {
      double a = (atrs[j] > 0 ? atrs[j] : atrCur);
      int nlv = ArraySize(levels);
      for(int li = 0; li < nlv; li++)
      {
         if(levels[li].side == "buy-side" && cs[j].h > levels[li].level && cs[j].c < levels[li].level &&
            (cs[j].h - levels[li].level) >= 0.15 * a)
         {
            int originIdx = FindHighIdxByPrice(highs, levels[li].level);
            if(j > originIdx)
            {
               sweepOut.has = true; sweepOut.side = "buy-side"; sweepOut.level = levels[li].level; sweepOut.barsAgo = N - 1 - j;
               break;
            }
         }
         if(levels[li].side == "sell-side" && cs[j].l < levels[li].level && cs[j].c > levels[li].level &&
            (levels[li].level - cs[j].l) >= 0.15 * a)
         {
            int originIdx = FindLowIdxByPrice(lows, levels[li].level);
            if(j > originIdx)
            {
               sweepOut.has = true; sweepOut.side = "sell-side"; sweepOut.level = levels[li].level; sweepOut.barsAgo = N - 1 - j;
               break;
            }
         }
      }
      if(sweepOut.has) break;
   }
}

//================================================================
// ANALISI PRINCIPALE: porting di analyze() da engine.ts
//================================================================
bool Analyze(const SmcCandle &all[], SmcResultT &r)
{
   r.ok = false; r.err = "";

   int allN = ArraySize(all);
   int take = MathMin(allN, InpLookbackCandles);
   SmcCandle cs[]; ArrayResize(cs, take);
   for(int i = 0; i < take; i++) cs[i] = all[allN - take + i];

   int N = ArraySize(cs);
   if(N < 80) { r.err = "not enough data"; return false; }

   double atrs[];
   ComputeAtrSeries(cs, InpAtrPeriod, atrs);
   double atr = atrs[N-1];
   if(atr <= 0) { r.err = "atr unavailable"; return false; }
   double price = cs[N-1].c;

   // struttura esterna (n=5)
   SwingPt highs[]; SwingPt lows[];
   int extTrend; StructEventT extLast; int extLastIdx;
   ComputeStructure(cs, InpSwingBars, extTrend, extLast, extLastIdx, highs, lows);
   int nh = ArraySize(highs), nl = ArraySize(lows);

   string trend = "range";
   if(nh >= 2 && nl >= 2)
   {
      SwingPt h0 = highs[nh-2], h1 = highs[nh-1];
      SwingPt l0 = lows[nl-2],  l1 = lows[nl-1];
      if(h1.p > h0.p && l1.p > l0.p) trend = "up";
      else if(h1.p < h0.p && l1.p < l0.p) trend = "down";
   }

   int biasDir = (extTrend == 1) ? 1 : (extTrend == -1 ? -1 : 1);
   if(trend == "up") biasDir = 1;
   else if(trend == "down") biasDir = -1;
   else if(extTrend == 0)
   {
      int from = MathMax(0, N - 100);
      double mid100 = (MaxHigh(cs, from, N-1) + MinLow(cs, from, N-1)) / 2.0;
      biasDir = (price >= mid100) ? 1 : -1;
   }

   // liquidita': PDH/PDL e range asiatico, in UTC (non in ora del server broker)
   datetime cUtc[]; ArrayResize(cUtc, N);
   for(int i = 0; i < N; i++) cUtc[i] = ServerToUtc(cs[i].t);
   long lastDayKey = DayKey(cUtc[N-1]);
   long prevDayKey = -1;
   for(int i = N-1; i >= 0; i--) { long dk = DayKey(cUtc[i]); if(dk != lastDayKey) { prevDayKey = dk; break; } }

   bool hasPdh = false, hasPdl = false; double pdh = 0, pdl = 0;
   if(prevDayKey != -1)
   {
      double mhv = -1.0e18, mlv = 1.0e18; bool any = false;
      for(int i = 0; i < N; i++) if(DayKey(cUtc[i]) == prevDayKey) { any = true; if(cs[i].h > mhv) mhv = cs[i].h; if(cs[i].l < mlv) mlv = cs[i].l; }
      if(any) { hasPdh = true; pdh = mhv; hasPdl = true; pdl = mlv; }
   }

   long asiaDayKey = (HourUtc(cUtc[N-1]) >= 6) ? lastDayKey : prevDayKey;
   bool hasAsiaH = false, hasAsiaL = false; double asiaH = 0, asiaL = 0;
   if(asiaDayKey != -1)
   {
      double mhv = -1.0e18, mlv = 1.0e18; bool any = false;
      for(int i = 0; i < N; i++) if(DayKey(cUtc[i]) == asiaDayKey && HourUtc(cUtc[i]) < 6) { any = true; if(cs[i].h > mhv) mhv = cs[i].h; if(cs[i].l < mlv) mlv = cs[i].l; }
      if(any) { hasAsiaH = true; asiaH = mhv; hasAsiaL = true; asiaL = mlv; }
   }

   // sweep
   SweepT sweep;
   DetectSweep(cs, atrs, atr, highs, lows, hasPdh, pdh, hasPdl, pdl, hasAsiaH, asiaH, hasAsiaL, asiaL, sweep);

   // dealing range
   double rLo, rHi;
   if(biasDir == 1)
   {
      if(nl > 0) { SwingPt l = lows[nl-1]; rLo = l.p; rHi = MaxHigh(cs, l.i, N-1); }
      else       { int from = MathMax(0, N-60); rLo = MinLow(cs, from, N-1); rHi = MaxHigh(cs, from, N-1); }
   }
   else
   {
      if(nh > 0) { SwingPt h = highs[nh-1]; rHi = h.p; rLo = MinLow(cs, h.i, N-1); }
      else       { int from = MathMax(0, N-60); rHi = MaxHigh(cs, from, N-1); rLo = MinLow(cs, from, N-1); }
   }
   if(rHi - rLo < 1.5 * atr)
   {
      int from = MathMax(0, N-60);
      rHi = MaxHigh(cs, from, N-1); rLo = MinLow(cs, from, N-1);
   }
   double eq = (rHi + rLo) / 2.0;

   // candidati FVG / order block, dal lato giusto e non invalidati
   CandidateT cands[]; ArrayResize(cands, 0);
   int iEndC = MathMax(2, N - 90);
   for(int i = N - 1; i >= iEndC; i--)
   {
      double a = (atrs[i] > 0 ? atrs[i] : atr);

      if(biasDir == 1)
      {
         double gapLo = cs[i-2].h;
         double gapHi = cs[i].l;
         if(gapHi - gapLo >= 0.3 * a)
         {
            bool invalid = false;
            for(int k = i+1; k < N; k++) if(cs[k].c < gapLo) { invalid = true; break; }
            if(!invalid)
            {
               int m = ArraySize(cands); ArrayResize(cands, m+1);
               cands[m].zone.lo = gapLo; cands[m].zone.hi = gapHi; cands[m].zone.kind = "FVG";
               cands[m].idx = i; cands[m].score = 0;
            }
         }
      }
      else
      {
         double gapHi = cs[i-2].l;
         double gapLo = cs[i].h;
         if(gapHi - gapLo >= 0.3 * a)
         {
            bool invalid = false;
            for(int k = i+1; k < N; k++) if(cs[k].c > gapHi) { invalid = true; break; }
            if(!invalid)
            {
               int m = ArraySize(cands); ArrayResize(cands, m+1);
               cands[m].zone.lo = gapLo; cands[m].zone.hi = gapHi; cands[m].zone.kind = "FVG";
               cands[m].idx = i; cands[m].score = 0;
            }
         }
      }

      double body = MathAbs(cs[i].c - cs[i].o);
      if(body > 1.4 * a && i >= 2)
      {
         if(biasDir == 1 && cs[i].c > cs[i].o)
         {
            int kEnd = MathMax(0, i-4);
            for(int k = i-1; k >= kEnd; k--)
            {
               if(cs[k].c < cs[k].o)
               {
                  double zlo = cs[k].l, zhi = cs[k].h;
                  bool invalid = false;
                  for(int q = i+1; q < N; q++) if(cs[q].c < zlo) { invalid = true; break; }
                  if(!invalid)
                  {
                     int m = ArraySize(cands); ArrayResize(cands, m+1);
                     cands[m].zone.lo = zlo; cands[m].zone.hi = zhi; cands[m].zone.kind = "OB";
                     cands[m].idx = k; cands[m].score = 0;
                  }
                  break;
               }
            }
         }
         if(biasDir == -1 && cs[i].c < cs[i].o)
         {
            int kEnd = MathMax(0, i-4);
            for(int k = i-1; k >= kEnd; k--)
            {
               if(cs[k].c > cs[k].o)
               {
                  double zlo = cs[k].l, zhi = cs[k].h;
                  bool invalid = false;
                  for(int q = i+1; q < N; q++) if(cs[q].c > zhi) { invalid = true; break; }
                  if(!invalid)
                  {
                     int m = ArraySize(cands); ArrayResize(cands, m+1);
                     cands[m].zone.lo = zlo; cands[m].zone.hi = zhi; cands[m].zone.kind = "OB";
                     cands[m].idx = k; cands[m].score = 0;
                  }
                  break;
               }
            }
         }
      }
   }

   // solo aree dal lato giusto del prezzo e raggiungibili (entro 5 ATR)
   int ncands = ArraySize(cands);
   CandidateT usable[]; ArrayResize(usable, 0);
   for(int c = 0; c < ncands; c++)
   {
      double mid = (cands[c].zone.lo + cands[c].zone.hi) / 2.0;
      bool sideOk = (biasDir == 1) ? (cands[c].zone.lo < price) : (cands[c].zone.hi > price);
      bool nearOk = MathAbs(price - mid) <= 5 * atr;
      if(sideOk && nearOk) { int m = ArraySize(usable); ArrayResize(usable, m+1); usable[m] = cands[c]; }
   }

   // punteggio; l'ordine di elaborazione conta perche' una zona puo' diventare "FVG+OB"
   // e questo influenza il controllo di sovrapposizione delle zone successive (fedele al sito)
   int nu = ArraySize(usable);
   for(int u = 0; u < nu; u++)
   {
      double mid = (usable[u].zone.lo + usable[u].zone.hi) / 2.0;
      bool overlap = false;
      for(int v = 0; v < nu; v++)
      {
         if(v == u) continue;
         if(usable[v].zone.kind != usable[u].zone.kind &&
            usable[v].zone.lo <= usable[u].zone.hi && usable[v].zone.hi >= usable[u].zone.lo)
         { overlap = true; break; }
      }
      bool proper = (biasDir == 1) ? (mid < eq) : (mid > eq);
      double dist = MathAbs(price - mid) / atr;
      double score = (overlap ? 2 : 0) + (proper ? 2 : 0) + (dist <= 3 ? 1 : 0) - (dist > 6 ? 2 : 0) + ((N - usable[u].idx <= 30) ? 1 : 0);
      usable[u].score = score;
      if(overlap) usable[u].zone.kind = "FVG+OB";
   }

   // ordina per punteggio decrescente, poi per distanza crescente (selection sort, stabile sui pareggi)
   for(int a = 0; a < nu; a++)
   {
      int best = a;
      for(int b = a+1; b < nu; b++)
      {
         double distBest = MathAbs(price - (usable[best].zone.lo + usable[best].zone.hi) / 2.0);
         double distB    = MathAbs(price - (usable[b].zone.lo    + usable[b].zone.hi)    / 2.0);
         bool better = (usable[b].score > usable[best].score) ||
                       (usable[b].score == usable[best].score && distB < distBest);
         if(better) best = b;
      }
      if(best != a) { CandidateT tmp = usable[a]; usable[a] = usable[best]; usable[best] = tmp; }
   }

   ZoneT zone;
   if(nu > 0) { zone = usable[0].zone; }
   else
   {
      // nessuna area pulita e vicina: zona OTE (62-79%) dell'ultimo impulso interno (n=2)
      SwingPt innerHighs[]; SwingPt innerLows[];
      FindSwings(cs, InpInnerSwingBars, innerHighs, innerLows);
      int inh = ArraySize(innerHighs), inl = ArraySize(innerLows);
      double a0, b0;
      if(biasDir == 1)
      {
         if(inl > 0) { SwingPt l = innerLows[inl-1]; a0 = l.p; b0 = MaxHigh(cs, l.i, N-1); }
         else        { int from = MathMax(0, N-24); a0 = MinLow(cs, from, N-1); b0 = MaxHigh(cs, from, N-1); }
      }
      else
      {
         if(inh > 0) { SwingPt h = innerHighs[inh-1]; b0 = h.p; a0 = MinLow(cs, h.i, N-1); }
         else        { int from = MathMax(0, N-24); b0 = MaxHigh(cs, from, N-1); a0 = MinLow(cs, from, N-1); }
      }
      if(b0 - a0 < 1.2 * atr)
      {
         int from = MathMax(0, N-24);
         a0 = MinLow(cs, from, N-1); b0 = MaxHigh(cs, from, N-1);
      }
      double p1 = (biasDir == 1) ? (b0 - 0.79 * (b0 - a0)) : (a0 + 0.62 * (b0 - a0));
      double p2 = (biasDir == 1) ? (b0 - 0.62 * (b0 - a0)) : (a0 + 0.79 * (b0 - a0));
      zone.lo = MathMin(p1, p2); zone.hi = MathMax(p1, p2); zone.kind = "OTE";
   }

   // piano di trade 1:2
   double zmid = (zone.lo + zone.hi) / 2.0;
   bool inside = (price >= zone.lo && price <= zone.hi);
   string planType = inside ? "market" : "limit";
   double entry = inside ? price : (biasDir == 1 ? MathMin(zmid, price) : MathMax(zmid, price));

   bool swLowHas = false; double swLow = 0;
   if(sweep.has && sweep.side == "sell-side" && biasDir == 1)
   {
      int from = MathMax(0, N-24);
      swLow = MinLow(cs, from, N-1); swLowHas = true;
   }
   bool swHighHas = false; double swHigh = 0;
   if(sweep.has && sweep.side == "buy-side" && biasDir == -1)
   {
      int from = MathMax(0, N-24);
      swHigh = MaxHigh(cs, from, N-1); swHighHas = true;
   }

   double sl;
   if(biasDir == 1)
   {
      double base = zone.lo;
      if(swLowHas && swLow < zone.lo && (zone.lo - swLow) < 2.5 * atr) base = swLow;
      sl = base - 0.25 * atr;
      if(entry - sl < 0.8 * atr) sl = entry - 0.8 * atr;
   }
   else
   {
      double base = zone.hi;
      if(swHighHas && swHigh > zone.hi && (swHigh - zone.hi) < 2.5 * atr) base = swHigh;
      sl = base + 0.25 * atr;
      if(sl - entry < 0.8 * atr) sl = entry + 0.8 * atr;
   }
   double risk = MathAbs(entry - sl);
   double tp = (biasDir == 1) ? (entry + 2 * risk) : (entry - 2 * risk);

   // obiettivo di liquidita' piu' vicino oltre l'ingresso (solo informativo/per il check qualita')
   TargetT targets[]; ArrayResize(targets, 0);
   if(biasDir == 1)
   {
      if(hasPdh)   { int m = ArraySize(targets); ArrayResize(targets, m+1); targets[m].has = true; targets[m].label = "PDH";        targets[m].level = pdh; }
      if(hasAsiaH) { int m = ArraySize(targets); ArrayResize(targets, m+1); targets[m].has = true; targets[m].label = "Asia high";  targets[m].level = asiaH; }
      if(nh > 0)   { int m = ArraySize(targets); ArrayResize(targets, m+1); targets[m].has = true; targets[m].label = "swing high"; targets[m].level = highs[nh-1].p; }
   }
   else
   {
      if(hasPdl)   { int m = ArraySize(targets); ArrayResize(targets, m+1); targets[m].has = true; targets[m].label = "PDL";        targets[m].level = pdl; }
      if(hasAsiaL) { int m = ArraySize(targets); ArrayResize(targets, m+1); targets[m].has = true; targets[m].label = "Asia low";   targets[m].level = asiaL; }
      if(nl > 0)   { int m = ArraySize(targets); ArrayResize(targets, m+1); targets[m].has = true; targets[m].label = "swing low";  targets[m].level = lows[nl-1].p; }
   }
   int nt = ArraySize(targets);
   TargetT ahead[]; ArrayResize(ahead, 0);
   for(int t = 0; t < nt; t++)
   {
      bool isAhead = (biasDir == 1) ? (targets[t].level > entry) : (targets[t].level < entry);
      if(isAhead) { int m = ArraySize(ahead); ArrayResize(ahead, m+1); ahead[m] = targets[t]; }
   }
   int na = ArraySize(ahead);
   for(int a = 0; a < na; a++)
   {
      int best = a;
      for(int b = a+1; b < na; b++)
         if(MathAbs(ahead[b].level - entry) < MathAbs(ahead[best].level - entry)) best = b;
      if(best != a) { TargetT tmp = ahead[a]; ahead[a] = ahead[best]; ahead[best] = tmp; }
   }
   TargetT target; target.has = false; target.label = ""; target.level = 0;
   if(na > 0) target = ahead[0];

   // sei controlli oggettivi di qualita'
   bool evtAligned = extLast.has &&
      (((biasDir == 1) && extLast.dir == "up") || ((biasDir == -1) && extLast.dir == "down")) &&
      ((N - 1 - extLastIdx) <= 60);
   bool sweepAligned = sweep.has &&
      (((biasDir == 1) && sweep.side == "sell-side") || ((biasDir == -1) && sweep.side == "buy-side"));
   bool properZone = (biasDir == 1) ? (zmid < eq) : (zmid > eq);
   bool tpInLiquidity = target.has ?
      ((biasDir == 1) ? (target.level >= tp - 0.5 * atr) : (target.level <= tp + 0.5 * atr)) : false;

   bool checks[6];
   checks[0] = (trend != "range");
   checks[1] = evtAligned;
   checks[2] = sweepAligned;
   checks[3] = (zone.kind == "FVG+OB");
   checks[4] = properZone;
   checks[5] = tpInLiquidity;
   int score = 0; for(int i = 0; i < 6; i++) if(checks[i]) score++;
   string quality = (score >= 5) ? "high" : (score >= 3 ? "medium" : "low");

   datetime validUntilUtc = cUtc[N-1] + 9 * 3600;

   r.ok = true;
   r.dir = (biasDir == 1) ? "long" : "short";
   r.quality = quality; r.score = score;
   for(int i = 0; i < 6; i++) r.checks[i] = checks[i];
   r.price = price; r.atr = atr;
   r.structTrend = trend;
   r.lastEvent = extLast;
   r.hasProtected = (biasDir == 1) ? (nl > 0) : (nh > 0);
   r.protectedLevel = (biasDir == 1) ? (nl > 0 ? lows[nl-1].p : 0) : (nh > 0 ? highs[nh-1].p : 0);
   r.hasPdh = hasPdh; r.pdh = pdh; r.hasPdl = hasPdl; r.pdl = pdl;
   r.hasAsiaH = hasAsiaH; r.asiaH = asiaH; r.hasAsiaL = hasAsiaL; r.asiaL = asiaL;
   r.sweep = sweep;
   r.rangeLo = rLo; r.rangeHi = rHi; r.rangeEq = eq;
   r.rangeZone = (price > eq) ? "premium" : "discount";
   r.zone = zone;
   r.planType = planType; r.entry = entry; r.sl = sl; r.tp = tp; r.risk = risk;
   r.validUntilUtc = validUntilUtc;
   r.target = target;
   return true;
}

//================================================================
// ESECUZIONE: dimensionamento, invio ordini, gestione ordine pendente
//================================================================
double NormalizeLots(double lots)
{
   double minLot = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_MIN);
   double maxLot = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_MAX);
   double step   = SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_STEP);
   if(InpMinLots > 0) minLot = MathMax(minLot, InpMinLots);
   if(InpMaxLots > 0) maxLot = MathMin(maxLot, InpMaxLots);
   if(step <= 0) step = minLot;
   double n = MathFloor(lots / step + 1e-9) * step;
   if(n < minLot) n = minLot;
   if(n > maxLot) n = maxLot;
   return NormalizeDouble(n, 2);
}

double ComputeLots(double slDistancePrice)
{
   double equity = AccountInfoDouble(ACCOUNT_EQUITY);
   double riskMoney = equity * InpRiskPercent / 100.0;
   double tickSize  = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_SIZE);
   double tickValue = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_VALUE);
   if(tickSize <= 0 || tickValue <= 0 || slDistancePrice <= 0) return 0;
   double lossPerLot = (slDistancePrice / tickSize) * tickValue;
   if(lossPerLot <= 0) return 0;
   return NormalizeLots(riskMoney / lossPerLot);
}

bool HasOpenPositionMine()
{
   for(int i = PositionsTotal() - 1; i >= 0; i--)
   {
      ulong ticket = PositionGetTicket(i);
      if(ticket == 0) continue;
      if(PositionGetString(POSITION_SYMBOL) == _Symbol && PositionGetInteger(POSITION_MAGIC) == (long)InpMagicNumber)
         return true;
   }
   return false;
}

ulong FindMyPendingOrder()
{
   for(int i = OrdersTotal() - 1; i >= 0; i--)
   {
      ulong ticket = OrderGetTicket(i);
      if(ticket == 0) continue;
      if(OrderGetString(ORDER_SYMBOL) == _Symbol && OrderGetInteger(ORDER_MAGIC) == (long)InpMagicNumber)
         return ticket;
   }
   return 0;
}

// Se il prezzo ha gia' rotto il livello di invalidazione prima che l'ordine limite venga eseguito,
// il piano non e' piu' valido: si annulla l'ordine pendente (il sito non gestisce questo caso perche'
// non tiene uno stato tra una richiesta e l'altra; per un EA live e' necessario).
void CheckPendingInvalidation()
{
   if(g_pendingTicket == 0) return;
   if(!OrderSelect(g_pendingTicket)) { g_pendingTicket = 0; return; }
   double bid = SymbolInfoDouble(_Symbol, SYMBOL_BID);
   double ask = SymbolInfoDouble(_Symbol, SYMBOL_ASK);
   bool invalid = false;
   if(g_pendingDir == "long"  && bid < g_pendingSL) invalid = true;
   if(g_pendingDir == "short" && ask > g_pendingSL) invalid = true;
   if(invalid)
   {
      trade.OrderDelete(g_pendingTicket);
      Print("GoForexHub SMC EA: piano invalidato prima dell'ingresso (prezzo oltre lo stop), ordine pendente annullato.");
      g_pendingTicket = 0;
   }
}

void LogSignal(const SmcResultT &r)
{
   PrintFormat("GoForexHub SMC EA | %s | qualita %s (%d/6) | prezzo %.2f ATR %.2f | zona %s [%.2f - %.2f] | piano %s entry %.2f SL %.2f TP %.2f",
      r.dir, r.quality, r.score, r.price, r.atr, r.zone.kind, r.zone.lo, r.zone.hi, r.planType, r.entry, r.sl, r.tp);
}

void ExecutePlan(const SmcResultT &r)
{
   double slDist = MathAbs(r.entry - r.sl);
   double lots = ComputeLots(slDist);
   if(lots <= 0)
   {
      Print("GoForexHub SMC EA: size calcolata non valida (controlla InpRiskPercent e i limiti di volume del simbolo), trade saltato.");
      return;
   }

   trade.SetExpertMagicNumber(InpMagicNumber);
   trade.SetDeviationInPoints(InpSlippagePoints);

   if(InpDryRun)
   {
      PrintFormat("GoForexHub SMC EA: [SIMULAZIONE, nessun ordine reale] %s %.2f lotti, entry %.2f SL %.2f TP %.2f",
         r.dir, lots, r.entry, r.sl, r.tp);
      return;
   }

   bool sent = false;
   if(r.planType == "market")
   {
      if(r.dir == "long") sent = trade.Buy(lots, _Symbol, 0.0, r.sl, r.tp, "GoForexHub SMC");
      else                 sent = trade.Sell(lots, _Symbol, 0.0, r.sl, r.tp, "GoForexHub SMC");
      if(!sent) Print("GoForexHub SMC EA: invio ordine a mercato fallito: ", trade.ResultRetcodeDescription());
   }
   else
   {
      datetime expServer = UtcToServer(r.validUntilUtc);
      if(r.dir == "long") sent = trade.BuyLimit(lots, r.entry, _Symbol, r.sl, r.tp, ORDER_TIME_SPECIFIED, expServer, "GoForexHub SMC");
      else                 sent = trade.SellLimit(lots, r.entry, _Symbol, r.sl, r.tp, ORDER_TIME_SPECIFIED, expServer, "GoForexHub SMC");
      if(sent)
      {
         g_pendingTicket = trade.ResultOrder();
         g_pendingSL = r.sl;
         g_pendingDir = r.dir;
      }
      else Print("GoForexHub SMC EA: invio ordine limite fallito: ", trade.ResultRetcodeDescription());
   }
}

//================================================================
// CICLO PRINCIPALE: una analisi per ogni nuova candela H1 chiusa
//================================================================
void RunAnalysisAndTrade()
{
   if(MarketClosedNow())
   {
      Print("GoForexHub SMC EA: mercato dell'oro chiuso (weekend), analisi saltata.");
      return;
   }
   if(HasOpenPositionMine())
   {
      Print("GoForexHub SMC EA: posizione già aperta, nessuna nuova analisi (un trade alla volta).");
      return;
   }
   if(FindMyPendingOrder() != 0)
   {
      Print("GoForexHub SMC EA: ordine pendente già in attesa, nessuna nuova analisi.");
      return;
   }
   if(InpMaxSpreadPoints > 0)
   {
      double spreadPoints = (SymbolInfoDouble(_Symbol, SYMBOL_ASK) - SymbolInfoDouble(_Symbol, SYMBOL_BID)) / _Point;
      if(spreadPoints > InpMaxSpreadPoints)
      {
         PrintFormat("GoForexHub SMC EA: spread troppo ampio (%.1f punti), analisi saltata.", spreadPoints);
         return;
      }
   }

   MqlRates rates[];
   ArraySetAsSeries(rates, false); // ordine cronologico crescente, indice 0 = piu' vecchia (come cs[] sul sito)
   int got = CopyRates(_Symbol, PERIOD_H1, 1, InpLookbackCandles, rates); // esclude la candela H1 in corso
   if(got < 80)
   {
      PrintFormat("GoForexHub SMC EA: dati storici insufficienti (%d candele H1), analisi saltata.", got);
      return;
   }

   SmcCandle cs[]; ArrayResize(cs, got);
   for(int i = 0; i < got; i++)
   {
      cs[i].t = rates[i].time; cs[i].o = rates[i].open; cs[i].h = rates[i].high; cs[i].l = rates[i].low; cs[i].c = rates[i].close;
   }

   SmcResultT r;
   if(!Analyze(cs, r))
   {
      Print("GoForexHub SMC EA: analisi non disponibile (", r.err, ").");
      return;
   }
   if(r.atr < InpMinAtrDollars)
   {
      PrintFormat("GoForexHub SMC EA: volatilita anomala (ATR=%.2f$), come sul sito nessun segnale.", r.atr);
      return;
   }
   if(r.dir == "long"  && !InpEnableLongs)  { Print("GoForexHub SMC EA: segnale long, ma i long sono disattivati da input."); return; }
   if(r.dir == "short" && !InpEnableShorts) { Print("GoForexHub SMC EA: segnale short, ma gli short sono disattivati da input."); return; }

   int qLevel = (r.quality == "high") ? 2 : (r.quality == "medium" ? 1 : 0);
   if(qLevel < InpMinQuality)
   {
      LogSignal(r);
      Print("GoForexHub SMC EA: qualita' sotto la soglia InpMinQuality impostata, nessun trade inviato.");
      return;
   }

   LogSignal(r);
   ExecutePlan(r);
}

//================================================================
// EVENTI MT5
//================================================================
int OnInit()
{
   if(Period() != PERIOD_H1)
   {
      Alert("GoForexHub SMC EA: applica questo EA su un grafico XAUUSD a 1 ora (H1). Timeframe attuale non supportato.");
      return(INIT_FAILED);
   }
   if(StringFind(_Symbol, "XAU") < 0)
      Print("GoForexHub SMC EA: attenzione, il simbolo '", _Symbol, "' non contiene 'XAU'. Le regole sono calibrate su XAUUSD.");

   trade.SetExpertMagicNumber(InpMagicNumber);
   g_lastBarTime = 0;
   g_pendingTicket = 0;
   Print("GoForexHub SMC EA: avviato. Vedi mql5/README.md per la spiegazione dei parametri.");
   return(INIT_SUCCEEDED);
}

void OnDeinit(const int reason)
{
   Print("GoForexHub SMC EA: arrestato.");
}

void OnTick()
{
   CheckPendingInvalidation();

   datetime barTime = iTime(_Symbol, PERIOD_H1, 0);
   if(barTime == g_lastBarTime) return; // stessa candela H1 in corso, niente da fare
   g_lastBarTime = barTime;

   RunAnalysisAndTrade();
}
//+------------------------------------------------------------------+
