//+------------------------------------------------------------------+
//|                                          EA_TWAP_Executor_v2.mq5 |
//|  Esegue UN ordine a blocchi nel tempo (stile TWAP) in direzione   |
//|  fissa scelta dall'utente. NON ha logica d'ingresso: non decide   |
//|  quando o se conviene entrare, divide solo l'esecuzione.          |
//|  NON COMPILATO NE' PROVATO dall'autore: compilare in MetaEditor   |
//|  e provare PRIMA su conto demo.                                   |
//+------------------------------------------------------------------+
#property copyright "2026"
#property version   "2.00"
#property description "Esecutore a blocchi (TWAP) con controlli di rischio. Nessuna logica d'ingresso."

#include <Trade\Trade.mqh>

CTrade trade;

enum ENUM_TWAP_DIR
{
   TWAP_BUY  = 0,   // Acquisto (BUY)
   TWAP_SELL = 1    // Vendita (SELL)
};

//--- Ordine
input group "--- ORDINE ---"
input ENUM_TWAP_DIR InpDirection   = TWAP_BUY;  // Direzione
input double   InpTotalVolume      = 1.0;       // Volume totale (lotti)
input double   InpSliceVolume      = 0.1;       // Volume di ogni blocco (lotti)
input int      InpIntervalSec      = 30;        // Secondi tra un blocco e l'altro
input ulong    InpMagic            = 123456;    // Magic number (identifica gli ordini di questo EA)

//--- Protezione
input group "--- PROTEZIONE ---"
input int      InpStopLossPoints   = 500;       // Stop loss in PUNTI del broker (0 = nessuno, sconsigliato)
input int      InpTakeProfitPoints = 1000;      // Take profit in punti (0 = nessuno)
input double   InpMaxLossMoney     = 0.0;       // Perdita massima ammessa se TUTTI i blocchi vanno a stop, in valuta del conto (0 = non controllare)
input bool     InpStopOnFirstLoss  = true;      // Interrompe i blocchi rimanenti se un blocco chiude in perdita
input int      InpMaxSpreadPoints  = 0;         // Non apre se lo spread supera questi punti (0 = non controllare)
input int      InpDeviationPoints  = 20;        // Slippage massimo accettato (punti)

//--- Gestione errori
input group "--- ERRORI E RIPRESA ---"
input int      InpRetrySec         = 10;        // Pausa prima di ritentare dopo un rifiuto
input int      InpMaxFailures      = 5;         // Dopo questi rifiuti consecutivi l'EA si ferma
input bool     InpResetState       = false;     // true = ignora lo stato salvato e inizia un NUOVO ordine (poi rimettilo a false)

//--- Stato (salvato nelle variabili globali del terminale: sopravvive a riavvii e cambi di timeframe)
string   gvRemaining, gvNext, gvDone, gvStart;
double   glRemaining   = 0.0;
datetime glNextExec    = 0;
datetime glStartTime   = 0;
bool     glDone        = false;
int      glFailures    = 0;
int      glEffSL       = 0;      // stop effettivo in punti (può essere alzato al minimo del broker)
int      glEffTP       = 0;
string   glStatus      = "";
datetime glLastSpreadMsg = 0;

//+------------------------------------------------------------------+
//| Utilità                                                           |
//+------------------------------------------------------------------+
double VolStep() { return SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_STEP); }
double VolMin()  { return SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_MIN); }
double VolMax()  { return SymbolInfoDouble(_Symbol, SYMBOL_VOLUME_MAX); }

// Porta il volume a un multiplo valido dello step (senza errori di virgola mobile) e nei limiti del broker.
double NormalizeVolume(double v)
{
   double step = VolStep();
   if(step <= 0.0) return 0.0;
   v = MathRound(v / step) * step;
   if(v > VolMax()) v = VolMax();
   int d = (int)MathRound(-MathLog10(step));
   if(d < 0) d = 0;
   return NormalizeDouble(v, d);
}

void SaveState()
{
   GlobalVariableSet(gvRemaining, glRemaining);
   GlobalVariableSet(gvNext,      (double)glNextExec);
   GlobalVariableSet(gvDone,      glDone ? 1.0 : 0.0);
   GlobalVariableSet(gvStart,     (double)glStartTime);
}

void Finish(string why)
{
   glDone = true;
   glStatus = why;
   SaveState();
   Print("[TWAP] ", why);
   Comment("TWAP Executor\n", why);
}

// True se, dall'inizio dell'ordine, un blocco di questo EA ha chiuso in perdita.
bool LossHappened()
{
   if(!HistorySelect(glStartTime, TimeCurrent() + 60)) return false;
   int n = HistoryDealsTotal();
   for(int i = 0; i < n; i++)
   {
      ulong tk = HistoryDealGetTicket(i);
      if(tk == 0) continue;
      if((ulong)HistoryDealGetInteger(tk, DEAL_MAGIC) != InpMagic) continue;
      if(HistoryDealGetString(tk, DEAL_SYMBOL) != _Symbol) continue;
      if(HistoryDealGetInteger(tk, DEAL_ENTRY) != DEAL_ENTRY_OUT) continue;
      double p = HistoryDealGetDouble(tk, DEAL_PROFIT) + HistoryDealGetDouble(tk, DEAL_SWAP) + HistoryDealGetDouble(tk, DEAL_COMMISSION);
      if(p < 0.0) return true;
   }
   return false;
}

//+------------------------------------------------------------------+
int OnInit()
{
   // --- parametri
   double step = VolStep();
   if(InpTotalVolume <= 0 || InpSliceVolume <= 0 || InpSliceVolume > InpTotalVolume)
   {
      Alert("TWAP: il volume del blocco deve essere > 0 e non superiore al totale.");
      return INIT_PARAMETERS_INCORRECT;
   }
   if(NormalizeVolume(InpSliceVolume) < VolMin() || step <= 0)
   {
      Alert("TWAP: volume del blocco sotto il minimo del broker (", DoubleToString(VolMin(), 2), ").");
      return INIT_PARAMETERS_INCORRECT;
   }
   if(InpIntervalSec < 1 || InpRetrySec < 1 || InpMaxFailures < 1)
   {
      Alert("TWAP: intervalli e numero di tentativi devono essere >= 1.");
      return INIT_PARAMETERS_INCORRECT;
   }
   if(InpStopLossPoints < 0 || InpTakeProfitPoints < 0)
   {
      Alert("TWAP: stop loss e take profit non possono essere negativi.");
      return INIT_PARAMETERS_INCORRECT;
   }
   if(!SymbolSelect(_Symbol, true))
   {
      Alert("TWAP: simbolo non disponibile.");
      return INIT_FAILED;
   }

   // --- stop e target: rispetto della distanza minima del broker
   int minPts = (int)SymbolInfoInteger(_Symbol, SYMBOL_TRADE_STOPS_LEVEL) + 2;
   glEffSL = InpStopLossPoints;
   glEffTP = InpTakeProfitPoints;
   if(glEffSL > 0 && glEffSL < minPts)
   {
      Print("[TWAP] Stop loss alzato da ", InpStopLossPoints, " a ", minPts, " punti (distanza minima del broker).");
      glEffSL = minPts;
   }
   if(glEffTP > 0 && glEffTP < minPts)
   {
      Print("[TWAP] Take profit alzato da ", InpTakeProfitPoints, " a ", minPts, " punti (distanza minima del broker).");
      glEffTP = minPts;
   }
   long spreadNow = SymbolInfoInteger(_Symbol, SYMBOL_SPREAD);
   if(glEffSL > 0 && glEffSL < 3 * spreadNow)
      Print("[TWAP] ATTENZIONE: lo stop (", glEffSL, " punti) e' meno di 3 volte lo spread attuale (", spreadNow, "). Verra' colpito molto spesso.");
   Print("[TWAP] 1 punto = ", DoubleToString(_Point, _Digits), " | Stop ", glEffSL, " punti = ", DoubleToString(glEffSL * _Point, _Digits), " in prezzo.");

   // --- perdita massima se tutti i blocchi vanno a stop
   if(glEffSL > 0 && InpMaxLossMoney > 0.0)
   {
      double tickSize  = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_SIZE);
      double tickValue = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_VALUE_LOSS);
      if(tickValue <= 0.0) tickValue = SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_VALUE);
      if(tickSize > 0.0 && tickValue > 0.0)
      {
         double worst = InpTotalVolume * (glEffSL * _Point / tickSize) * tickValue;
         Print("[TWAP] Perdita massima stimata se tutto va a stop: ", DoubleToString(worst, 2), " ", AccountInfoString(ACCOUNT_CURRENCY));
         if(worst > InpMaxLossMoney)
         {
            Alert("TWAP: perdita massima stimata ", DoubleToString(worst, 2), " supera il limite ", DoubleToString(InpMaxLossMoney, 2), ". EA non avviato.");
            return INIT_PARAMETERS_INCORRECT;
         }
      }
   }
   if(glEffSL == 0)
      Print("[TWAP] ATTENZIONE: nessuno stop loss impostato.");

   // --- tipo di conto
   if((ENUM_ACCOUNT_MARGIN_MODE)AccountInfoInteger(ACCOUNT_MARGIN_MODE) == ACCOUNT_MARGIN_MODE_RETAIL_NETTING)
      Print("[TWAP] ATTENZIONE: conto NETTING. I blocchi si fondono in un'unica posizione e lo SL/TP dell'ultimo sostituisce i precedenti.");

   // --- esecuzione
   trade.SetExpertMagicNumber(InpMagic);
   trade.SetDeviationInPoints((ulong)InpDeviationPoints);
   trade.SetTypeFillingBySymbol(_Symbol);
   trade.SetMarginMode();

   // --- stato persistente
   string key = "TWAPX_" + IntegerToString((long)InpMagic) + "_" + _Symbol + "_";
   gvRemaining = key + "REM";
   gvNext      = key + "NEXT";
   gvDone      = key + "DONE";
   gvStart     = key + "START";

   bool hasState = GlobalVariableCheck(gvRemaining) && GlobalVariableCheck(gvDone);
   if(InpResetState || !hasState)
   {
      glRemaining = NormalizeVolume(InpTotalVolume);
      glNextExec  = TimeCurrent();
      glStartTime = TimeCurrent();
      glDone      = false;
      glFailures  = 0;
      SaveState();
      Print("[TWAP] NUOVO ordine: ", DoubleToString(glRemaining, 2), " lotti in blocchi da ", DoubleToString(NormalizeVolume(InpSliceVolume), 2),
            ", uno ogni ", InpIntervalSec, " s, direzione ", (InpDirection == TWAP_BUY ? "BUY" : "SELL"), ".");
   }
   else
   {
      glRemaining = GlobalVariableGet(gvRemaining);
      glNextExec  = (datetime)GlobalVariableGet(gvNext);
      glDone      = GlobalVariableGet(gvDone) > 0.5;
      glStartTime = (datetime)GlobalVariableGet(gvStart);
      if(glDone)
         Print("[TWAP] Ordine precedente gia' completato o interrotto: l'EA non apre altro. Per iniziarne uno nuovo imposta InpResetState = true.");
      else
         Print("[TWAP] RIPRESA dello stato salvato: restano ", DoubleToString(glRemaining, 2), " lotti da piazzare.");
   }

   EventSetTimer(1);
   return INIT_SUCCEEDED;
}

void OnDeinit(const int reason)
{
   EventKillTimer();
   Comment("");
   Print("[TWAP] EA fermato (motivo ", reason, "). Stato salvato: restano ", DoubleToString(glRemaining, 2), " lotti.");
}

//+------------------------------------------------------------------+
//| Un controllo al secondo (non dipende dai tick)                    |
//+------------------------------------------------------------------+
void OnTimer()
{
   if(glDone) return;

   if(TimeCurrent() < glNextExec)
   {
      Comment("TWAP Executor\nRestano ", DoubleToString(glRemaining, 2), " lotti\nProssimo blocco tra ", (int)(glNextExec - TimeCurrent()), " s", (glStatus != "" ? "\n" + glStatus : ""));
      return;
   }

   // permessi di trading
   if(!TerminalInfoInteger(TERMINAL_TRADE_ALLOWED) || !MQLInfoInteger(MQL_TRADE_ALLOWED) || !AccountInfoInteger(ACCOUNT_TRADE_ALLOWED))
   {
      glStatus = "Trading non consentito (controlla il pulsante Algo Trading e i permessi dell'EA).";
      glNextExec = TimeCurrent() + InpRetrySec;
      return;
   }
   if(SymbolInfoInteger(_Symbol, SYMBOL_TRADE_MODE) != SYMBOL_TRADE_MODE_FULL)
   {
      glStatus = "Mercato chiuso o trading non consentito sul simbolo: attendo.";
      glNextExec = TimeCurrent() + InpRetrySec;
      return;
   }

   // se un blocco e' andato in perdita, ferma il resto
   if(InpStopOnFirstLoss && LossHappened())
   {
      Finish("Interrotto: un blocco ha chiuso in perdita (InpStopOnFirstLoss). Restano " + DoubleToString(glRemaining, 2) + " lotti non piazzati.");
      return;
   }

   // spread
   if(InpMaxSpreadPoints > 0)
   {
      long sp = SymbolInfoInteger(_Symbol, SYMBOL_SPREAD);
      if(sp > InpMaxSpreadPoints)
      {
         glStatus = "Spread troppo alto (" + IntegerToString((int)sp) + " punti): attendo.";
         if(TimeCurrent() - glLastSpreadMsg > 60) { Print("[TWAP] ", glStatus); glLastSpreadMsg = TimeCurrent(); }
         glNextExec = TimeCurrent() + 2;
         return;
      }
   }

   ExecuteSlice();
}

//+------------------------------------------------------------------+
void RegisterFailure(string why)
{
   glFailures++;
   glStatus = why + " (rifiuto " + IntegerToString(glFailures) + "/" + IntegerToString(InpMaxFailures) + ")";
   Print("[TWAP] ", glStatus);
   if(glFailures >= InpMaxFailures)
   {
      Alert("TWAP: troppi rifiuti consecutivi, EA fermato. Ultimo motivo: ", why);
      Finish("Fermato dopo " + IntegerToString(glFailures) + " rifiuti consecutivi. Restano " + DoubleToString(glRemaining, 2) + " lotti non piazzati.");
      return;
   }
   glNextExec = TimeCurrent() + InpRetrySec;
   SaveState();
}

void ExecuteSlice()
{
   // volume del blocco
   double slice = NormalizeVolume(MathMin(InpSliceVolume, glRemaining));
   if(slice < VolMin())
   {
      Finish("Completato (il residuo di " + DoubleToString(glRemaining, 4) + " lotti e' sotto il volume minimo del broker).");
      return;
   }

   MqlTick tick;
   if(!SymbolInfoTick(_Symbol, tick) || tick.ask <= 0.0 || tick.bid <= 0.0)
   {
      RegisterFailure("Prezzi non disponibili");
      return;
   }

   bool buy = (InpDirection == TWAP_BUY);
   double price = buy ? tick.ask : tick.bid;

   // margine disponibile
   double margin = 0.0;
   if(OrderCalcMargin(buy ? ORDER_TYPE_BUY : ORDER_TYPE_SELL, _Symbol, slice, price, margin))
   {
      if(margin > AccountInfoDouble(ACCOUNT_MARGIN_FREE) * 0.9)
      {
         RegisterFailure("Margine libero insufficiente per " + DoubleToString(slice, 2) + " lotti");
         return;
      }
   }

   // stop e target (rispettano la distanza minima gia' applicata in OnInit)
   double sl = 0.0, tp = 0.0;
   if(buy)
   {
      if(glEffSL > 0) sl = NormalizeDouble(tick.bid - glEffSL * _Point, _Digits);
      if(glEffTP > 0) tp = NormalizeDouble(tick.bid + glEffTP * _Point, _Digits);
   }
   else
   {
      if(glEffSL > 0) sl = NormalizeDouble(tick.ask + glEffSL * _Point, _Digits);
      if(glEffTP > 0) tp = NormalizeDouble(tick.ask - glEffTP * _Point, _Digits);
   }

   bool sent = buy ? trade.Buy(slice, _Symbol, 0.0, sl, tp, "TWAP")
                   : trade.Sell(slice, _Symbol, 0.0, sl, tp, "TWAP");
   uint rc = trade.ResultRetcode();
   bool ok = sent && (rc == TRADE_RETCODE_DONE || rc == TRADE_RETCODE_DONE_PARTIAL);

   if(!ok)
   {
      RegisterFailure("Ordine rifiutato: codice " + IntegerToString((int)rc) + " - " + trade.ResultRetcodeDescription());
      return;
   }

   // successo: aggiorna lo stato con il volume REALMENTE eseguito
   double done = trade.ResultVolume();
   if(done <= 0.0) done = slice;
   glRemaining = NormalizeDouble(glRemaining - done, 8);
   if(glRemaining < 0.0) glRemaining = 0.0;
   glFailures = 0;
   glNextExec = TimeCurrent() + InpIntervalSec;
   glStatus = "";
   SaveState();
   Print("[TWAP] Blocco eseguito: ", DoubleToString(done, 2), " lotti a ", DoubleToString(trade.ResultPrice(), _Digits),
         " | restano ", DoubleToString(glRemaining, 2), " lotti.");

   if(glRemaining < VolMin() - 1e-9)
      Finish("Ordine completato con successo.");
}
//+------------------------------------------------------------------+
