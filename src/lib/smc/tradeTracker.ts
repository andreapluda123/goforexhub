import type { Candle } from "./engine";
import type { SignalState } from "./signalState";

export type TrackEvent = "entry" | "tp1" | "tp2" | "sl" | "cancel";

const HOUR = 3600 * 1000;

// Fa avanzare lo stato di un trade segnalato in base alle candele H1 (t = apertura candela):
//   pending -> active quando il prezzo tocca l'entry (ordine limite eseguito);
//   pending -> closed ("cancel") se l'ordine scade senza essere eseguito;
//   active  -> TP1 / TP2 / stop loss, controllati candela per candela in ordine cronologico.
// Funzione pura: nessun I/O, cosi' si puo' provare con candele inventate.
export function advanceTrade(prev: SignalState, candles: Candle[], now: number): { state: SignalState; events: TrackEvent[] } {
  const s: SignalState = { ...prev };
  const events: TrackEvent[] = [];
  const long = s.dir === "long";
  const reached = (c: Candle, level: number) => (long ? c.h >= level : c.l <= level);

  if (s.phase === "pending") {
    // Si guarda dalla candela che contiene l'invio del segnale in poi (quella inizia prima
    // dell'invio, ma un ordine limite lontano dal prezzo non puo' esserci gia' passato sopra).
    const touched = candles.find((c) => c.t + HOUR > s.sent_at && c.l <= s.entry && s.entry <= c.h);
    if (touched) {
      s.phase = "active";
      s.activated_at = touched.t;
      events.push("entry");
    } else if (s.valid_until !== null && now > s.valid_until) {
      s.phase = "closed";
      events.push("cancel");
    }
  }

  if (s.phase === "active" && s.activated_at !== null) {
    for (const c of candles) {
      // La candela in cui e' scattato l'entry si salta: non si sa se TP/SL sono stati toccati prima o dopo l'ingresso.
      if (c.t <= s.activated_at) continue;
      const hitSl = long ? c.l <= s.sl : c.h >= s.sl;
      // Se nella stessa candela ci sono sia stop che target non si puo' sapere l'ordine: si assume lo stop (ipotesi prudente).
      if (hitSl) {
        events.push("sl");
        s.phase = "closed";
        break;
      }
      if (s.tp1 !== null && !s.tp1_hit && reached(c, s.tp1)) {
        events.push("tp1");
        s.tp1_hit = true;
      }
      if (reached(c, s.tp2)) {
        events.push("tp2");
        s.phase = "closed";
        break;
      }
    }
  }

  return { state: s, events };
}
