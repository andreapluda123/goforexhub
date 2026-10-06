// GoldFlow — motore nel browser. Porta fedele del server Python: segue il book e gli scambi di Binance
// Futures in tempo reale e produce, una volta al secondo, gli stessi messaggi "init" e "tick" che
// l'interfaccia riceveva dal server. Nessun server nostro: i dati arrivano direttamente da Binance
// (feed pubblici, nessuna chiave). Niente ponte MT5: il confronto col prezzo del broker non esiste qui.

import { evaluateSignal } from "./signals.js";

export const MARKETS = {
  XAUUSDT: { display: "XAUUSD", bin_size: 0.25, range: 20, wall_min_qty: 20, big_trade_qty: 10, profile_bin: 0.5 },
  BTCUSDT: { display: "BTCUSDT", bin_size: 10, range: 800, wall_min_qty: 5, big_trade_qty: 5, profile_bin: 20 },
  XAGUSDT: { display: "XAGUSD", bin_size: 0.01, range: 0.8, wall_min_qty: 500, big_trade_qty: 500, profile_bin: 0.02 },
};
export const ALIASES = { XAUUSD: "XAUUSDT", GOLD: "XAUUSDT", BTCUSD: "BTCUSDT", XAGUSD: "XAGUSDT", SILVER: "XAGUSDT" };

const HISTORY = 1800; // secondi di colonne tenute per la mappa
const WALL_K = 4; // muro = fascia con liquidità >= K volte la mediana
const WALL_MIN_AGE = 20; // un muro conta dopo 20 secondi di vita
const VALUE_AREA = 0.7; // l'area di valore contiene il 70% del volume
const REST = "https://fapi.binance.com";
const SESSIONS = [["asia", 0, 7], ["london", 7, 13], ["ny", 13, 21], ["sera", 21, 24]]; // ore UTC

const round = (x, n = 0) => {
  const f = Math.pow(10, n);
  return Math.round((x + Number.EPSILON * Math.sign(x)) * f) / f;
};
const median = (arr) => {
  const a = [...arr].sort((x, y) => x - y);
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};

export function resolveMarket(name) {
  const requested = String(name || "XAUUSD").toUpperCase();
  const symbol = ALIASES[requested] || requested;
  if (!MARKETS[symbol]) throw new Error("Mercato non configurato: " + requested);
  return { requested, symbol };
}

export function marketOptions() {
  return Object.entries(MARKETS).map(([symbol, p]) => ({ request: p.display, symbol, display: p.display }));
}

// Avvia il motore su un mercato. emit(msg) riceve i messaggi init/tick/status. Restituisce { stop }.
export function startEngine(marketName, emit) {
  const { requested, symbol: SYMBOL } = resolveMarket(marketName);
  const PROF = MARKETS[SYMBOL];
  const DISPLAY = PROF.display;
  const BIN = PROF.bin_size;
  const RANGE = PROF.range;
  const WALL_MIN_QTY = PROF.wall_min_qty;
  const BIG_TRADE = PROF.big_trade_qty;
  const PBIN = PROF.profile_bin;
  const WS_DEPTH = "wss://fstream.binance.com/public/stream?streams=" + SYMBOL.toLowerCase() + "@depth@100ms";
  const WS_TRADE = "wss://fstream.binance.com/market/stream?streams=" + SYMBOL.toLowerCase() + "@aggTrade";

  const toBin = (p) => Math.floor(p / BIN + 1e-9);
  const pbin = (p) => Math.floor(p / PBIN + 1e-9);
  const nowS = () => Date.now() / 1000;

  class Session {
    constructor(day) {
      this.day = day;
      this.prof = new Map(); // fascia -> [acquisti a mercato, vendite a mercato]
      this.v = 0;
      this.pv = 0;
      this.ppv = 0;
    }
    cell(k, buy, sell) {
      let c = this.prof.get(k);
      if (!c) this.prof.set(k, (c = [0, 0]));
      c[0] += buy;
      c[1] += sell;
    }
    add(price, qty, buy) {
      this.cell(pbin(price), buy, qty - buy);
      this.v += qty;
      this.pv += price * qty;
      this.ppv += price * price * qty;
    }
    addBar(low, high, close, vol, buy) {
      const k0 = pbin(low), k1 = pbin(high), n = k1 - k0 + 1;
      for (let k = k0; k <= k1; k++) this.cell(k, buy / n, (vol - buy) / n);
      const tp = (high + low + close) / 3;
      this.v += vol;
      this.pv += tp * vol;
      this.ppv += tp * tp * vol;
    }
    stats() {
      if (this.v <= 0 || !this.prof.size) return null;
      const vwap = this.pv / this.v;
      const sd = Math.sqrt(Math.max(0, this.ppv / this.v - vwap * vwap));
      const tot = new Map();
      let sum = 0;
      for (const [k, [b, s]] of this.prof) {
        tot.set(k, b + s);
        sum += b + s;
      }
      let poc = null, best = -1, kmin = Infinity, kmax = -Infinity;
      for (const [k, v] of tot) {
        if (v > best) { best = v; poc = k; }
        if (k < kmin) kmin = k;
        if (k > kmax) kmax = k;
      }
      let lo = poc, hi = poc, acc = tot.get(poc);
      const target = VALUE_AREA * sum;
      while (acc < target && (lo > kmin || hi < kmax)) {
        const up = hi < kmax ? tot.get(hi + 1) ?? 0 : -1;
        const dn = lo > kmin ? tot.get(lo - 1) ?? 0 : -1;
        if (up >= dn) { hi += 1; acc += up; } else { lo -= 1; acc += dn; }
      }
      return { vwap: round(vwap, 2), sd: round(sd, 2), poc: round((poc + 0.5) * PBIN, 2), vah: round((hi + 1) * PBIN, 2), val: round(lo * PBIN, 2), vol: round(this.v) };
    }
  }

  const S = {
    bids: new Map(), asks: new Map(), synced: false, last_u: 0, feed_ts: 0, trade_ts: 0,
    buy_vol: 0, sell_vol: 0, big: [], exec_bins: new Map(), cvd: 0,
    columns: [], walls: new Map(), closed: [],
    today: new Session(Math.floor(nowS() / 86400)), ystats: null,
    bigs: [], minutes: new Map(), biglog: [], tcount: 0, tspeed: [], absorb: [],
    ses_cache: new Map(), ses_view: null, ses_view_ts: 0,
    reading: null, readLog: [], readMinute: 0,
  };
  let stopped = false;
  const sockets = new Set();
  const timers = new Set();

  const best = () => {
    if (!S.bids.size || !S.asks.size) return null;
    let b = -Infinity, a = Infinity;
    for (const p of S.bids.keys()) if (p > b) b = p;
    for (const p of S.asks.keys()) if (p < a) a = p;
    return [b, a];
  };

  // ------------------------------------------------------------ feed Binance
  function applySide(book, updates) {
    for (const [p, q] of updates) {
      const pp = +p, qq = +q;
      if (qq === 0) book.delete(pp);
      else book.set(pp, qq);
    }
  }
  function applyDepth(ev) {
    applySide(S.bids, ev.b);
    applySide(S.asks, ev.a);
    S.last_u = ev.u;
    S.feed_ts = nowS();
  }

  function later(fn, ms) {
    const t = setTimeout(() => { timers.delete(t); if (!stopped) fn(); }, ms);
    timers.add(t);
  }

  function connectDepth() {
    S.synced = false;
    let buffer = [];
    let snap = null;
    const ws = new WebSocket(WS_DEPTH);
    sockets.add(ws);
    const trySync = (s) => {
      S.bids = new Map();
      S.asks = new Map();
      applySide(S.bids, s.bids);
      applySide(S.asks, s.asks);
      const last = s.lastUpdateId;
      let ok = false;
      for (const ev of buffer) {
        if (ev.u < last) continue;
        // Primo evento utile: il primo con u >= snapshot. Sui mercati veloci (BTC) gli id degli eventi hanno
        // dei "buchi" e lo snapshot può cadere tra due eventi: la regola U <= snapshot <= u non troverebbe
        // mai nulla, mentre pu <= snapshot garantisce comunque che nessun evento sia stato saltato.
        if (!ok && !(ev.pu <= last)) continue;
        ok = true;
        applyDepth(ev);
      }
      if (ok) S.synced = true;
      else snap = null; // snapshot troppo vecchio: se ne chiede un altro
      buffer = buffer.filter((e) => e.u >= last).slice(-200);
    };
    ws.onmessage = (e) => {
      const d = JSON.parse(e.data).data;
      if (!S.synced) {
        buffer.push(d);
        if (buffer.length > 3000) buffer = buffer.slice(-1500);
        if (!snap) {
          snap = fetch(REST + "/fapi/v1/depth?symbol=" + SYMBOL + "&limit=1000")
            .then((r) => r.json())
            .then((s) => { if (!stopped && ws.readyState === 1 && !S.synced) trySync(s); })
            .catch(() => { snap = null; });
        }
        return;
      }
      if (d.pu !== S.last_u) { ws.close(); return; } // sequenza interrotta: risincronizza
      applyDepth(d);
    };
    ws.onclose = () => { sockets.delete(ws); S.synced = false; later(connectDepth, 2000); };
    ws.onerror = () => { try { ws.close(); } catch { /* già chiuso */ } };
  }

  function connectTrades() {
    const ws = new WebSocket(WS_TRADE);
    sockets.add(ws);
    ws.onmessage = (e) => {
      const d = JSON.parse(e.data).data;
      if (d && d.e === "aggTrade") {
        S.trade_ts = nowS();
        onTrade(+d.p, +d.q, d.m ? "S" : "B");
      }
    };
    ws.onclose = () => { sockets.delete(ws); later(connectTrades, 2000); };
    ws.onerror = () => { try { ws.close(); } catch { /* già chiuso */ } };
  }

  // ------------------------------------------------------------ barre a 1 minuto e sessioni
  function sessionOf(minute) {
    const day0 = minute - (minute % 1440);
    const hour = Math.floor((minute % 1440) / 60);
    for (const [name, a, b] of SESSIONS) if (a <= hour && hour < b) return [name, day0 + a * 60, day0 + b * 60];
  }
  const newBar = (m, price) => ({ t: m, o: price, h: price, l: price, c: price, bv: 0, sv: 0, n: 0, fp: new Map() });

  function absorbCheck(m) {
    const bar = S.minutes.get(m);
    if (!bar) return;
    const hist = [];
    for (const [k, b] of S.minutes) if (m - 240 <= k && k < m) hist.push(Math.abs(b.bv - b.sv));
    if (hist.length < 60) return;
    hist.sort((a, b) => a - b);
    const thr = hist[Math.floor(hist.length * 0.95)];
    const d = bar.bv - bar.sv;
    if (thr <= 0 || Math.abs(d) < thr) return;
    if (d > 0 && bar.c <= bar.o) S.absorb.push({ t: m * 60 + 60, p: bar.h, s: "S", d: round(d, 1) }); // acquisti assorbiti
    else if (d < 0 && bar.c >= bar.o) S.absorb.push({ t: m * 60 + 60, p: bar.l, s: "B", d: round(d, 1) }); // vendite assorbite
    if (S.absorb.length > 60) S.absorb.shift();
  }

  function closeMinute(m) {
    const bar = S.minutes.get(m);
    if (!bar) return;
    if (S.today.v > 0) {
      const vw = S.today.pv / S.today.v;
      bar.vw = vw;
      bar.sd = Math.sqrt(Math.max(0, S.today.ppv / S.today.v - vw * vw));
    }
    absorbCheck(m);
    for (const k of [...S.minutes.keys()]) if (k < m - 2880) S.minutes.delete(k);
  }

  function barView(b) {
    const out = { t: b.t, o: b.o, h: b.h, l: b.l, c: b.c, bv: round(b.bv, 2), sv: round(b.sv, 2), n: b.n, fp: [...b.fp].map(([k, [x, y]]) => [k, round(x, 2), round(y, 2)]) };
    if (b.vw !== undefined) { out.vw = round(b.vw, 2); out.sd = round(b.sd, 2); }
    return out;
  }

  function buildSession(m0, m1) {
    const ses = new Session(0);
    for (let m = m0; m < m1; m++) {
      const b = S.minutes.get(m);
      if (!b) continue;
      for (const [k, [x, y]] of b.fp) ses.cell(k, x, y);
      const v = b.bv + b.sv;
      const tp = (b.h + b.l + b.c) / 3;
      ses.v += v;
      ses.pv += tp * v;
      ses.ppv += tp * tp * v;
    }
    return ses;
  }

  function profView(ses) {
    if (!ses.prof.size) return null;
    const keys = [...ses.prof.keys()];
    const k0 = Math.min(...keys), k1 = Math.max(...keys);
    const buy = [], sell = [];
    for (let k = k0; k <= k1; k++) {
      const c = ses.prof.get(k) || [0, 0];
      buy.push(round(c[0], 1));
      sell.push(round(c[1], 1));
    }
    return { bin: PBIN, k0, buy, sell };
  }

  function sessionViews(now) {
    if (S.ses_view && now - S.ses_view_ts < 5) return S.ses_view;
    const m = Math.floor(now / 60);
    const [name, a] = sessionOf(m);
    const sessions = { day: S.today };
    sessions[name] = buildSession(a, m + 1);
    let start = a;
    for (let i = 0; i < 4; i++) { // sessioni precedenti (concluse): calcolate una volta sola
      const [pname, pa, pb] = sessionOf(start - 1);
      if (!S.ses_cache.has(pa)) S.ses_cache.set(pa, buildSession(pa, pb));
      if (i === 0) sessions.prev = S.ses_cache.get(pa);
      if (pa >= m - (m % 1440)) sessions[pname] = S.ses_cache.get(pa);
      start = pa;
    }
    for (const k of [...S.ses_cache.keys()]) if (k < m - 2880) S.ses_cache.delete(k);
    const out = { current: name, stats: {}, profiles: {} };
    for (const [key, ses] of Object.entries(sessions)) {
      const st = ses.stats();
      if (st) { out.stats[key] = st; out.profiles[key] = profView(ses); }
    }
    S.ses_view = out;
    S.ses_view_ts = now;
    return out;
  }

  // Ricostruisce ieri e oggi dalle barre a 1 minuto (volume e quota di acquisti a mercato).
  async function loadHistory() {
    try {
      const day = Math.floor(nowS() / 86400);
      const yday = new Session(day - 1), today = new Session(day);
      let start = (day - 1) * 86400000;
      const nowMs = Date.now();
      while (start < nowMs && !stopped) {
        const r = await fetch(REST + "/fapi/v1/klines?symbol=" + SYMBOL + "&interval=1m&startTime=" + start + "&limit=1500");
        const rows = await r.json();
        if (!Array.isArray(rows) || !rows.length) break;
        for (const k of rows) {
          if (k[6] > nowMs) continue; // minuto ancora aperto: lo coprono gli scambi dal vivo
          const ses = Math.floor(k[0] / 86400000) === day ? today : yday;
          const o = +k[1], h = +k[2], l = +k[3], c = +k[4], vol = +k[5], buy = +k[9];
          ses.addBar(l, h, c, vol, buy);
          const m = Math.floor(k[0] / 60000);
          const ex = S.minutes.get(m);
          if (!ex || !ex.live) {
            const bar = newBar(m, o);
            Object.assign(bar, { h, l, c, bv: buy, sv: vol - buy, n: +k[8] });
            const k0 = pbin(l), k1 = pbin(h);
            for (let kk = k0; kk <= k1; kk++) bar.fp.set(kk, [buy / (k1 - k0 + 1), (vol - buy) / (k1 - k0 + 1)]);
            if (ses.v > 0) {
              const vw = ses.pv / ses.v;
              bar.vw = vw;
              bar.sd = Math.sqrt(Math.max(0, ses.ppv / ses.v - vw * vw));
            }
            S.minutes.set(m, bar);
          }
        }
        start = rows[rows.length - 1][0] + 60000;
      }
      // gli scambi arrivati dal vivo durante il caricamento restano in S.today: si sommano
      const live = S.today;
      for (const [k, [b, s]] of live.prof) today.cell(k, b, s);
      today.v += live.v;
      today.pv += live.pv;
      today.ppv += live.ppv;
      S.today = today;
      S.ystats = yday.stats();
      const nm = Math.floor(nowS() / 60);
      for (let m = nm - 30; m < nm; m++) absorbCheck(m); // assorbimenti dell'ultima mezz'ora
    } catch {
      // storico non disponibile: i profili si costruiscono dagli scambi dal vivo
    }
  }

  function onTrade(price, qty, side) {
    const now = nowS();
    const day = Math.floor(now / 86400);
    if (day !== S.today.day) { // mezzanotte UTC: oggi diventa ieri
      S.ystats = S.today.stats();
      S.today = new Session(day);
    }
    S.today.add(price, qty, side === "B" ? qty : 0);
    if (side === "B") S.buy_vol += qty;
    else S.sell_vol += qty;
    const k = toBin(price);
    S.exec_bins.set(k, (S.exec_bins.get(k) || 0) + qty);
    const m = Math.floor(now / 60);
    let bar = S.minutes.get(m);
    if (!bar || !bar.live) {
      bar = newBar(m, price);
      bar.live = true;
      S.minutes.set(m, bar);
      closeMinute(m - 1);
    }
    bar.h = Math.max(bar.h, price);
    bar.l = Math.min(bar.l, price);
    bar.c = price;
    if (side === "B") bar.bv += qty;
    else bar.sv += qty;
    bar.n += 1;
    const pk = pbin(price);
    let cell = bar.fp.get(pk);
    if (!cell) bar.fp.set(pk, (cell = [0, 0]));
    cell[side === "B" ? 0 : 1] += qty;
    S.tcount += 1;
    if (qty >= BIG_TRADE) {
      S.big.push([price, round(qty, 2), side]);
      S.bigs.unshift({ t: Math.floor(now), p: price, q: round(qty, 1), s: side });
      if (S.bigs.length > 12) S.bigs.pop();
      S.biglog.push([Math.floor(now), price, round(qty, 2), side]);
      if (S.biglog.length > 4000) S.biglog.shift();
    }
  }

  // ------------------------------------------------------------ analisi (ogni secondo)
  function aggregate(mid) {
    const lo = mid - RANGE, hi = mid + RANGE;
    const bins = new Map();
    for (const book of [S.bids, S.asks]) {
      for (const [p, q] of book) {
        if (lo <= p && p <= hi) {
          const k = toBin(p);
          bins.set(k, (bins.get(k) || 0) + q);
        }
      }
    }
    return bins;
  }

  // Muro = fascia con molta più liquidità delle altre. Se ne segue la vita: quanto dura, quanto viene
  // eseguito contro di essa, e se sparisce senza essere colpita.
  function updateWalls(bins, mid, now) {
    const values = [...bins.values()].filter((v) => v > 0);
    if (values.length < 10) return;
    const med = median(values);
    const thr = Math.max(WALL_K * med, WALL_MIN_QTY);
    const midBin = toBin(mid);

    for (const [k, q] of bins) {
      if (q < thr || k === midBin) continue;
      const side = k < midBin ? "bid" : "ask";
      const key = side + "|" + k;
      const w = S.walls.get(key);
      if (!w) S.walls.set(key, { side, bin: k, first: now, qty: q, peak: q, exec: 0, ratio: q / med });
      else { w.qty = q; w.peak = Math.max(w.peak, q); w.ratio = q / med; }
    }

    for (const [key, w] of [...S.walls]) {
      const { side, bin: k } = w;
      w.exec += S.exec_bins.get(k) || 0;
      if (Math.abs(k - midBin) * BIN > RANGE) continue; // fuori dalla zona osservata: non si sa, resta com'è
      const q = bins.get(k) || 0;
      const crossed = (side === "bid" && midBin < k) || (side === "ask" && midBin > k);
      if (q >= thr * 0.5 && !crossed) { w.qty = q; continue; }
      // il muro non c'è più: si capisce perché
      w.end = crossed || w.exec >= 0.5 * w.peak ? "consumato" : "ritirato"; // ritirato = cancellato prima di essere colpito
      w.closed = now;
      if (now - w.first >= WALL_MIN_AGE) { S.closed.unshift(w); if (S.closed.length > 30) S.closed.pop(); }
      S.walls.delete(key);
    }
  }

  function wallView(w, now) {
    const lo = w.bin * BIN;
    const out = {
      side: w.side, lo: round(lo, 4), hi: round(lo + BIN, 4), qty: round(w.qty, 1), peak: round(w.peak, 1), exec: round(w.exec, 1),
      age: Math.floor((w.closed || now) - w.first), ratio: round(w.ratio, 1),
      absorbing: w.exec >= 0.5 * w.peak && w.end === undefined, // eseguito molto volume ma il muro è ancora lì
    };
    if (w.end !== undefined) out.end = w.end;
    return out;
  }

  const activeWalls = (now) => [...S.walls.values()].filter((w) => now - w.first >= WALL_MIN_AGE).sort((a, b) => b.qty - a.qty);

  // Zone operative S/R: volume scambiato, liquidità visibile e reazioni recenti.
  function srZones(mid, now, st, walls, sessions) {
    const zones = [];
    const baseWidth = Math.max(PBIN * 2, BIN * 3);
    const mergeDist = Math.max(baseWidth, RANGE * 0.025);
    const sideOf = (price, width = 0) => (price + width / 2 < mid ? "support" : price - width / 2 > mid ? "resistance" : "pivot");

    const add = (price, score, reason, side = null, width = null) => {
      if (price == null || !Number.isFinite(price)) return;
      width = width || baseWidth;
      side = side || sideOf(price, width);
      for (const z of zones) {
        if (Math.abs(z.price - price) <= Math.max(mergeDist, z.width, width)) {
          const old = z.raw;
          z.price = (z.price * old + price * score) / (old + score);
          z.raw += score;
          z.score = Math.min(100, z.score + score);
          z.width = Math.max(z.width, width);
          if (!z.reasons.includes(reason)) z.reasons.push(reason);
          z.side = sideOf(z.price, z.width);
          if (z.side === "pivot" && side !== "pivot") z.side = side;
          return;
        }
      }
      zones.push({ price, width, raw: score, score: Math.min(100, score), side, reasons: [reason] });
    };

    if (st) {
      add(st.poc, 30, "POC giorno");
      add(st.vah, 22, "VAH giorno");
      add(st.val, 22, "VAL giorno");
      if (st.sd > 0) {
        add(st.vwap, 18, "VWAP");
        add(st.vwap + st.sd, 12, "VWAP +1s");
        add(st.vwap - st.sd, 12, "VWAP -1s");
      }
    }
    if (S.ystats) {
      add(S.ystats.poc, 28, "POC ieri");
      add(S.ystats.vah, 22, "VAH ieri");
      add(S.ystats.val, 22, "VAL ieri");
    }
    for (const [key, label, score] of [[sessions.current, "sessione", 20], ["prev", "sessione prec.", 16]]) {
      const s = sessions.stats[key];
      if (!s) continue;
      add(s.poc, score, "POC " + label);
      add(s.vah, Math.max(10, score - 6), "VAH " + label);
      add(s.val, Math.max(10, score - 6), "VAL " + label);
    }
    const totals = [];
    for (const [k, v] of S.today.prof) if (v[0] + v[1] > 0) totals.push([k, v[0] + v[1]]);
    if (totals.length) {
      const vmax = Math.max(...totals.map((x) => x[1])) || 1;
      totals.sort((a, b) => b[1] - a[1]);
      for (const [k, vol] of totals.slice(0, 14)) {
        if (vol < vmax * 0.4) break;
        add((k + 0.5) * PBIN, 12 + (28 * vol) / vmax, "HVN " + Math.round((100 * vol) / vmax) + "%", null, Math.max(baseWidth, PBIN * 3));
      }
    }
    for (const w of walls.slice(0, 14)) {
      const price = (w.bin + 0.5) * BIN;
      let score = 20 + Math.min(22, (w.ratio || 1) * 3) + Math.min(12, (now - w.first) / 60);
      const absorbing = (w.exec || 0) >= 0.5 * (w.peak || 1);
      if (absorbing) score += 14;
      const label = "muro " + (w.side === "bid" ? "bid" : "ask") + " " + (w.ratio || 1).toFixed(1) + "x" + (absorbing ? " assorbe" : "");
      add(price, score, label, w.side === "bid" ? "support" : "resistance", Math.max(baseWidth, BIN * 4));
    }
    for (const a of S.absorb.filter((x) => x.t >= now - 900)) {
      const side = a.s === "S" ? "resistance" : "support";
      add(a.p, 24, "assorbimento " + (side === "support" ? "vendite" : "acquisti"), side);
    }

    const out = [];
    for (const z of zones) {
      const lo = z.price - z.width / 2, hi = z.price + z.width / 2;
      if (hi < mid - RANGE * 1.6 || lo > mid + RANGE * 1.6) continue;
      let side = sideOf(z.price, z.width);
      if (side === "pivot" && z.side !== "pivot") side = z.side;
      out.push({ side, price: round(z.price, 4), lo: round(lo, 4), hi: round(hi, 4), score: Math.round(Math.min(100, z.score)), distance: round(z.price - mid, 4), reasons: z.reasons.slice(0, 4) });
    }
    out.sort((a, b) => b.score - a.score || Math.abs(a.distance) - Math.abs(b.distance));
    return out.slice(0, 12);
  }

  // Riquadro di sintesi: sei letture indipendenti, ognuna a favore del rialzo (+1), del ribasso (-1) o neutra.
  function summary(mid, now, st) {
    const rows = [];
    const add = (name, text, dir) => rows.push({ name, text, dir });
    const y = S.ystats;
    if (y) {
      if (mid > y.vah) add("Stato del mercato", "sopra l'area di valore di ieri", 1);
      else if (mid < y.val) add("Stato del mercato", "sotto l'area di valore di ieri", -1);
      else add("Stato del mercato", "in equilibrio, dentro l'area di ieri", 0);
    }
    if (st && st.sd > 0) {
      const z = (mid - st.vwap) / st.sd;
      const txt = (z >= 0 ? "+" : "") + z.toFixed(1) + " deviazioni";
      if (Math.abs(z) >= 2) add("Prezzo e VWAP", txt + " (esteso)", 0);
      else add("Prezzo e VWAP", txt, z > 0.5 ? 1 : z < -0.5 ? -1 : 0);
    }
    const m = Math.floor(now / 60);
    let bv = 0, sv = 0;
    for (let k = m - 14; k <= m; k++) {
      const b = S.minutes.get(k);
      if (b) { bv += b.bv; sv += b.sv; }
    }
    const delta15 = { buy: round(bv, 1), sell: round(sv, 1), pct: bv + sv > 0 ? round((100 * (bv - sv)) / (bv + sv), 1) : 0 };
    add("Delta 15 minuti", (delta15.pct >= 0 ? "+" : "") + delta15.pct.toFixed(1) + "% del volume", delta15.pct > 5 ? 1 : delta15.pct < -5 ? -1 : 0);

    let bn = 0, sn = 0, nb = 0, ns = 0;
    for (const x of S.biglog) {
      if (x[0] < now - 300) continue;
      if (x[3] === "B") { bn += x[1] * x[2]; nb++; } else { sn += x[1] * x[2]; ns++; }
    }
    const big = { buy: round(bn), sell: round(sn), nb, ns, min: round(BIG_TRADE * mid) };
    if (bn + sn > 0) {
      const share = bn / (bn + sn);
      add("Grandi scambi 5 minuti", Math.round(100 * share) + "% in acquisto", share > 0.55 ? 1 : share < 0.45 ? -1 : 0);
    } else add("Grandi scambi 5 minuti", "nessuno", 0);

    const near = RANGE / 8;
    let bq = 0, aq = 0;
    for (const [p, q] of S.bids) if (p >= mid - near) bq += q;
    for (const [p, q] of S.asks) if (p <= mid + near) aq += q;
    const book = { bid: bq + aq > 0 ? Math.round((100 * bq) / (bq + aq)) : 50, range: near };
    add("Book vicino al prezzo", book.bid + "% in acquisto", book.bid > 55 ? 1 : book.bid < 45 ? -1 : 0);

    const ab = S.absorb.filter((x) => x.t >= now - 900);
    const net = ab.reduce((n, x) => n + (x.s === "B" ? 1 : -1), 0);
    const nBuy = ab.filter((x) => x.s === "B").length;
    add("Assorbimenti 15 minuti", ab.length ? ab.length + " (" + nBuy + " a favore acquisti, " + (ab.length - nBuy) + " vendite)" : "nessuno", net > 0 ? 1 : net < 0 ? -1 : 0);

    const score = rows.reduce((n, r) => n + r.dir, 0);
    const verdict = score >= 3 ? "Rialzista" : score <= -3 ? "Ribassista" : "Neutro";
    const speeds = S.tspeed;
    const tape = { now: speeds.slice(-10).reduce((a, b) => a + b, 0), avg: speeds.length ? round((speeds.reduce((a, b) => a + b, 0) / speeds.length) * 10, 1) : 0 };
    return { verdict, score, rows, big, book, tape, delta15, absorb: ab.slice(-20) };
  }

  // Nodi ad alto volume (HVN) del profilo di oggi: fasce con almeno il 40% del volume massimo (prime 14).
  function hvnList() {
    const totals = [];
    for (const [k, v] of S.today.prof) if (v[0] + v[1] > 0) totals.push([k, v[0] + v[1]]);
    if (!totals.length) return [];
    const vmax = Math.max(...totals.map((x) => x[1]));
    totals.sort((a, b) => b[1] - a[1]);
    return totals.slice(0, 14).filter((x) => x[1] >= vmax * 0.4).map((x) => (x[0] + 0.5) * PBIN);
  }

  // "Lettura del flusso": una volta al minuto controlla se le condizioni volumetriche sono allineate (rimbalzo su
  // POC/HVN, rottura con volumi, assorbimento, rifiuto, divergenza di delta). E' una lettura, non un segnale operativo.
  function updateReading(mid, now, st) {
    const nm = Math.floor(now / 60);
    if (nm === S.readMinute) return;
    S.readMinute = nm;
    const ks = [];
    for (let k = nm - 1; k >= nm - 260 && ks.length < 240; k--) {
      const b = S.minutes.get(k);
      if (!b) break;
      ks.push(k);
    }
    ks.reverse();
    if (ks.length < 130) return;
    const bars = ks.map((k) => { const b = S.minutes.get(k); return { t: k * 60000, o: b.o, h: b.h, l: b.l, c: b.c, bv: b.bv, sv: b.sv }; });
    const sig = evaluateSignal({ price: mid, bars, today: st, yday: S.ystats, hvns: hvnList(), absorb: S.absorb, minU: BIN * 2 });
    if (!sig) return;
    const prev = S.readLog[0];
    // una nuova lettura vale 15 minuti; la stessa lettura (direzione + regola) non si ripete prima
    if (prev && prev.dir === sig.dir && prev.rule === sig.rule && now - prev.at < 900) return;
    if (prev && now - prev.at < 300) return;
    S.reading = { dir: sig.dir, rule: sig.rule, level: sig.level, price: mid, at: Math.floor(now) };
    S.readLog.unshift(S.reading);
    if (S.readLog.length > 8) S.readLog.pop();
  }

  function tick() {
    if (stopped) return;
    const now = nowS();
    const bb = best();
    if (!S.synced || !bb) {
      emit({ type: "status", feed: false });
    } else {
      const [bid, ask] = bb;
      const mid = (bid + ask) / 2;
      const bins = aggregate(mid);
      updateWalls(bins, mid, now);

      S.cvd += S.buy_vol - S.sell_vol;
      const k0 = toBin(mid - RANGE);
      const n = Math.round((2 * RANGE) / BIN) + 1;
      const q = [];
      for (let i = 0; i < n; i++) q.push(round(bins.get(k0 + i) || 0, 1));
      const col = { t: Math.floor(now), bid, ask, k0, q, bv: round(S.buy_vol, 2), sv: round(S.sell_vol, 2), cvd: round(S.cvd, 1), big: S.big };
      const st = S.today.stats();
      if (st) { col.vwap = st.vwap; col.sd = st.sd; }
      const pk0 = pbin(mid - RANGE), pn = Math.round((2 * RANGE) / PBIN) + 1;
      const buy = [], sell = [];
      for (let i = 0; i < pn; i++) {
        const c = S.today.prof.get(pk0 + i) || [0, 0];
        buy.push(round(c[0], 1));
        sell.push(round(c[1], 1));
      }
      const profile = { bin: PBIN, k0: pk0, buy, sell };
      S.columns.push(col);
      if (S.columns.length > HISTORY) S.columns.shift();
      S.tspeed.push(S.tcount);
      if (S.tspeed.length > 600) S.tspeed.shift();
      S.tcount = 0;
      S.buy_vol = S.sell_vol = 0;
      S.big = [];
      S.exec_bins = new Map();

      const walls = activeWalls(now);
      const sessions = sessionViews(now);
      const zones = srZones(mid, now, st, walls, sessions);
      updateReading(mid, now, st);
      const reading = S.reading && now - S.reading.at < 900 ? S.reading : null;
      const nm = Math.floor(now / 60);
      emit({
        type: "tick", col,
        walls: walls.slice(0, 20).map((w) => wallView(w, now)),
        closed: S.closed.slice(0, 12).map((w) => wallView(w, now)),
        stats: { today: st, yday: S.ystats }, profile, bigs: [...S.bigs], sessions, summary: summary(mid, now, st), zones,
        mins: [nm - 1, nm].filter((k) => S.minutes.has(k)).map((k) => barView(S.minutes.get(k))),
        reading, readLog: S.readLog, basis: null, cfd: null, mt5: false, feed: now - S.feed_ts < 5, trades: now - S.trade_ts < 60,
      });
    }
    later(tick, 1000 - (Date.now() % 1000));
  }

  emit({
    type: "init", bin: BIN, range: RANGE, history: HISTORY, symbol: DISPLAY, feed_symbol: SYMBOL, current: requested,
    markets: marketOptions(), big: BIG_TRADE, columns: [], pbin: PBIN, minutes: [], biglog: [],
  });
  connectDepth();
  connectTrades();
  loadHistory();
  later(tick, 1000 - (Date.now() % 1000));

  return {
    stop() {
      stopped = true;
      for (const t of timers) clearTimeout(t);
      for (const ws of sockets) { try { ws.close(); } catch { /* già chiuso */ } }
    },
  };
}
