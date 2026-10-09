//+------------------------------------------------------------------+
//| GoForexHub_Signals.mqh                                            |
//| Invia a goforexhub.com i setup dell'EA (solo XAUUSD) e il loro    |
//| esito: il sito pubblica sul canale Telegram il primo setup del    |
//| giorno come trade gratuito e ne tiene lo storico.                 |
//| NON COMPILATO NE' PROVATO dall'autore: compilare in MetaEditor.   |
//|                                                                    |
//| Prima di usarlo, in MetaTrader: Strumenti > Opzioni > Expert      |
//| Advisors > "Consenti WebRequest per gli URL elencati" e aggiungi: |
//|     https://www.goforexhub.com                                    |
//+------------------------------------------------------------------+
#property strict

input group "=== Pubblicazione su GoForexHub (Telegram) ==="
input bool   GFH_Enabled   = true;                        // Invia i setup al sito
input string GFH_BaseUrl   = "https://www.goforexhub.com"; // Indirizzo del sito
input string GFH_ApiKey    = "";                          // Chiave dedicata (SIGNALS_EA_API_KEY)
input int    GFH_TimeoutMs = 5000;                        // Attesa massima per ogni chiamata (ms)

// Chiamata POST con la chiave nell'intestazione. Non blocca mai il trading: se fallisce scrive solo nel log.
bool GFH_Post(const string path, const string json)
{
   if(!GFH_Enabled) return false;
   if(StringLen(GFH_ApiKey) < 16) { Print("[GFH] Chiave API mancante: setup non inviato."); return false; }
   if(MQLInfoInteger(MQL_TESTER)) return false; // nel tester non si invia nulla

   char data[], result[];
   string resultHeaders;
   int n = StringToCharArray(json, data, 0, StringLen(json), CP_UTF8);
   ArrayResize(data, n);
   string headers = "Content-Type: application/json\r\nAuthorization: Bearer " + GFH_ApiKey + "\r\n";
   string url = GFH_BaseUrl + path;

   for(int attempt = 1; attempt <= 2; attempt++)
   {
      ResetLastError();
      int code = WebRequest("POST", url, headers, GFH_TimeoutMs, data, result, resultHeaders);
      if(code == 200) { Print("[GFH] OK ", path, ": ", CharArrayToString(result, 0, WHOLE_ARRAY, CP_UTF8)); return true; }
      if(code == -1)
      {
         Print("[GFH] WebRequest non riuscita (errore ", GetLastError(), "). Hai aggiunto ", GFH_BaseUrl, " negli URL consentiti (Strumenti > Opzioni > Expert Advisors)?");
         return false;
      }
      Print("[GFH] Risposta ", code, " da ", path, ": ", CharArrayToString(result, 0, WHOLE_ARRAY, CP_UTF8));
      if(code >= 400 && code < 500) return false; // errore nostro (dati non validi, chiave, tetto giornaliero): inutile ritentare
      Sleep(1500);
   }
   return false;
}

string GFH_Q(const string s) { return "\"" + s + "\""; }

// Un setup appena aperto. ref = id della posizione, lo stesso che serve poi per comunicare l'esito.
void GFH_OnOpened(const ENUM_ORDER_TYPE type, const double requestedPrice, const double sl, const double tp, const ulong deal, const ulong order)
{
   long posId = 0;
   if(deal > 0 && HistoryDealSelect(deal)) posId = HistoryDealGetInteger(deal, DEAL_POSITION_ID);
   if(posId == 0) posId = (long)order;
   if(posId == 0) { Print("[GFH] Impossibile ricavare l'id della posizione: setup non inviato."); return; }
   double price = requestedPrice;
   if(deal > 0 && HistoryDealSelect(deal)) { double fill = HistoryDealGetDouble(deal, DEAL_PRICE); if(fill > 0) price = fill; }
   string json = "{" + GFH_Q("ref") + ":" + GFH_Q(IntegerToString(posId)) + "," +
                 GFH_Q("symbol") + ":" + GFH_Q(_Symbol) + "," +
                 GFH_Q("side") + ":" + GFH_Q(type == ORDER_TYPE_BUY ? "buy" : "sell") + "," +
                 GFH_Q("entry") + ":" + DoubleToString(price, 2) + "," +
                 GFH_Q("sl") + ":" + DoubleToString(sl, 2) + "," +
                 GFH_Q("tp") + ":" + DoubleToString(tp, 2) + "}";
   GFH_Post("/api/signals/ingest", json);
}

// Una posizione dell'EA si e' chiusa (deal di uscita): comunica TP, stop o chiusura manuale/altra.
void GFH_OnClosed(const ulong deal)
{
   if(deal == 0 || !HistoryDealSelect(deal)) return;
   long posId = HistoryDealGetInteger(deal, DEAL_POSITION_ID);
   if(posId == 0) return;
   ENUM_DEAL_REASON reason = (ENUM_DEAL_REASON)HistoryDealGetInteger(deal, DEAL_REASON);
   string ev = (reason == DEAL_REASON_TP) ? "tp" : (reason == DEAL_REASON_SL) ? "sl" : "closed";
   string json = "{" + GFH_Q("ref") + ":" + GFH_Q(IntegerToString(posId)) + "," + GFH_Q("event") + ":" + GFH_Q(ev);
   if(ev == "closed") json += "," + GFH_Q("price") + ":" + DoubleToString(HistoryDealGetDouble(deal, DEAL_PRICE), 2);
   json += "}";
   GFH_Post("/api/signals/event", json);
}
