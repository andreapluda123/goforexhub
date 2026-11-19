// Illustrazione del setup che l'indicatore disegna: livello di liquidità (minimi uguali), sweep, CHoCH con displacement, FVG,
// entry limit, stop oltre lo sweep, tre take profit, box di rischio e di profitto, e cinque marcatori numerati che rimandano alla legenda.
// E' un disegno dimostrativo con dati inventati (non e' un grafico reale ne' un risultato), per questo e' nascosto
// agli screen reader e descritto dal testo accanto. Usa i colori del sito, quindi segue il tema chiaro/scuro.

type Candle = [o: number, c: number, h: number, l: number];

const CANDLES: Candle[] = [
  [66, 63, 67, 61], [63, 60, 64, 58], [60, 61, 62.5, 58.5], [61, 57, 62, 55.5], [57, 53, 58, 50.2], [53, 56, 57, 52],
  [56, 58, 59.5, 55], [58, 54, 58.5, 50.4], [54, 55.5, 57, 53], [55.5, 53, 56, 51.5], [53, 51.2, 53.5, 46.5], [51.2, 57.5, 58.5, 50.8],
  [57.5, 59, 60, 56.2], [59, 56.5, 59.5, 55], [56.5, 52.6, 57, 52], [52.6, 57, 58, 52.2], [57, 61, 62, 56.5], [61, 64, 65, 60],
  [64, 63, 66, 62], [63, 67, 68, 62.5], [67, 70, 71, 66], [70, 73, 74, 69],
];
const LIQ = 50.2; // livello di liquidita': i minimi uguali che vengono presi
const SWEEP_IDX = 10; // la candela che buca il livello e chiude sopra
const CHOCH_IDX = 11; // la candela di displacement che rompe l'ultimo swing interno
const CHOCH_LEVEL = 57;
const ENTRY = 54.8; // 50% del FVG (tra il massimo della candela dello sweep e il minimo di due candele dopo)
const STOP = 45.7; // oltre il minimo dello sweep, con un piccolo buffer
const RISK = ENTRY - STOP; // 1R in unita' di prezzo del disegno
const TPS = [1.2, 2.2, 3.2]; // multipli di R illustrativi

const W = 640;
const H = 340;
const x = (i: number) => 24 + i * 22;
const y = (p: number) => 300 - (p - 40) * 5.2;

const col = {
  up: "var(--accent)",
  down: "var(--danger)",
  liq: "#f59e0b",
  entry: "var(--accent-2)",
  text: "var(--muted)",
  grid: "var(--border)",
};

function Marker({ n, cx, cy }: { n: number; cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={11} style={{ fill: "var(--brand)" }} />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="12" fontWeight="700" style={{ fill: "#fff" }}>
        {n}
      </text>
    </g>
  );
}

function Pill({ label, py, color, w = 76 }: { label: string; py: number; color: string; w?: number }) {
  return (
    <g>
      <rect x={502} y={py - 10} width={w} height={20} rx={5} style={{ fill: color }} />
      <text x={502 + w / 2} y={py + 4} textAnchor="middle" fontSize="11" fontWeight="700" style={{ fill: "#fff" }}>
        {label}
      </text>
    </g>
  );
}

export default function TradeChartArt({ labels, markers = false }: { labels: { entry: string; sl: string; tp: string }; markers?: boolean }) {
  const entryY = y(ENTRY);
  const slY = y(STOP);
  const tpY = TPS.map((m) => y(ENTRY + RISK * m));
  const x0 = x(CHOCH_IDX);
  const x1 = x(21) + 10;
  const fvgTop = y(53.5);
  const fvgBot = y(56.2);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden="true" focusable="false">
      {/* griglia orizzontale leggera */}
      {[0, 1, 2, 3, 4].map((k) => (
        <line key={k} x1={12} x2={W - 12} y1={60 + k * 58} y2={60 + k * 58} strokeWidth={1} style={{ stroke: col.grid }} opacity={0.6} />
      ))}

      {/* box di profitto (entry -> TP3) e di rischio (entry -> stop) */}
      <rect x={x0} y={tpY[2]} width={x1 - x0} height={entryY - tpY[2]} style={{ fill: col.up }} opacity={0.12} />
      <rect x={x0} y={entryY} width={x1 - x0} height={slY - entryY} style={{ fill: col.down }} opacity={0.16} />
      <rect x={x0} y={tpY[2]} width={x1 - x0} height={entryY - tpY[2]} fill="none" strokeWidth={1} style={{ stroke: col.up }} opacity={0.5} />
      <rect x={x0} y={entryY} width={x1 - x0} height={slY - entryY} fill="none" strokeWidth={1} style={{ stroke: col.down }} opacity={0.5} />

      {/* livello di liquidita' (minimi uguali) e livello rotto dal CHoCH */}
      <line x1={x(4) - 8} x2={x(SWEEP_IDX) + 10} y1={y(LIQ)} y2={y(LIQ)} strokeWidth={1.5} strokeDasharray="2 4" style={{ stroke: col.liq }} />
      <line x1={x(8) - 6} x2={x(CHOCH_IDX) + 8} y1={y(CHOCH_LEVEL)} y2={y(CHOCH_LEVEL)} strokeWidth={1.5} strokeDasharray="2 4" style={{ stroke: col.entry }} />

      {/* FVG lasciato dal displacement */}
      <rect x={x(CHOCH_IDX) - 8} y={fvgBot} width={x(14) - x(CHOCH_IDX) + 8} height={fvgTop - fvgBot} style={{ fill: col.entry }} opacity={0.16} />

      {/* linee del trade fino al margine destro */}
      <line x1={x0} x2={500} y1={entryY} y2={entryY} strokeWidth={2} strokeDasharray="6 3" style={{ stroke: col.entry }} />
      <line x1={x0} x2={500} y1={slY} y2={slY} strokeWidth={1.5} style={{ stroke: col.down }} />
      {tpY.map((p, k) => (
        <line key={k} x1={x0} x2={500} y1={p} y2={p} strokeWidth={1.5} strokeDasharray="5 4" style={{ stroke: col.up }} />
      ))}

      {/* candele */}
      {CANDLES.map(([o, c, h, l], i) => {
        const up = c >= o;
        const color = up ? col.up : col.down;
        const top = y(Math.max(o, c));
        const bot = y(Math.min(o, c));
        return (
          <g key={i}>
            <line x1={x(i)} x2={x(i)} y1={y(h)} y2={y(l)} strokeWidth={1.4} style={{ stroke: color }} />
            <rect x={x(i) - 6} y={top} width={12} height={Math.max(2, bot - top)} rx={1.5} style={{ fill: color }} />
          </g>
        );
      })}

      {/* sweep: triangolo sotto la candela che buca il livello; CHoCH: etichetta sul livello rotto */}
      <polygon points={`${x(SWEEP_IDX)},${y(46.5) + 8} ${x(SWEEP_IDX) - 8},${y(46.5) + 23} ${x(SWEEP_IDX) + 8},${y(46.5) + 23}`} style={{ fill: col.up }} opacity={0.75} />
      <text x={x(SWEEP_IDX)} y={y(46.5) + 38} textAnchor="middle" fontSize="10" fontWeight="700" style={{ fill: col.up }}>
        $ sweep
      </text>
      <text x={x(CHOCH_IDX) + 4} y={y(CHOCH_LEVEL) - 6} fontSize="10" fontWeight="700" style={{ fill: col.entry }}>
        CHoCH
      </text>

      {/* etichette a destra */}
      <Pill label={`${labels.tp}3`} py={tpY[2]} color="var(--accent)" />
      <Pill label={`${labels.tp}2`} py={tpY[1]} color="var(--accent)" />
      <Pill label={`${labels.tp}1`} py={tpY[0]} color="var(--accent)" />
      <Pill label={labels.entry} py={entryY} color="var(--accent-2)" />
      <Pill label={labels.sl} py={slY} color="var(--danger)" />

      {/* marcatori della legenda (solo dove c'e' la legenda accanto) */}
      {markers && <>
      <Marker n={1} cx={x(SWEEP_IDX) - 30} cy={y(46.5) + 14} />
      <Marker n={2} cx={x(CHOCH_IDX) + 4} cy={y(CHOCH_LEVEL) - 28} />
      <Marker n={3} cx={x0 + 18} cy={tpY[2] + 16} />
      <Marker n={4} cx={(x0 + x1) / 2} cy={(entryY + slY) / 2 + 1} />
      <Marker n={5} cx={W - 20} cy={entryY} />
      </>}
    </svg>
  );
}
