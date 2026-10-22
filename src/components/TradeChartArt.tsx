// Illustrazione del grafico che l'indicatore produce: candele, linea VIDYA, freccia BUY, box di profitto e di rischio,
// linee di entry / stop / take profit con le etichette, e cinque marcatori numerati che rimandano alla legenda in pagina.
// E' un disegno dimostrativo con dati inventati (non e' un grafico reale ne' un risultato), per questo e' nascosto
// agli screen reader e descritto dal testo accanto. Usa i colori del sito, quindi segue il tema chiaro/scuro.

type Candle = [o: number, c: number, h: number, l: number];

const CANDLES: Candle[] = [
  [62, 58, 64, 56], [58, 54, 60, 52], [54, 55, 57, 52], [55, 50, 56, 48], [50, 47, 52, 45], [47, 48, 50, 45],
  [48, 44, 49, 42], [44, 45, 47, 43], [45, 43, 46, 41], [43, 47, 48, 42], [47, 46, 49, 44], [46, 51, 52, 45],
  [51, 55, 56, 50], [55, 54, 57, 52], [54, 58, 59, 53], [58, 62, 63, 57], [62, 61, 64, 59], [61, 65, 66, 60],
  [65, 68, 69, 63], [68, 67, 70, 65], [67, 71, 72, 66], [71, 74, 75, 70],
];
const VIDYA = [60, 58.5, 57, 55.5, 54, 52.5, 51, 49.8, 48.6, 48, 48, 48.8, 49.8, 51, 52.5, 54.5, 56.5, 58.2, 60.5, 62.5, 64.2, 66.5];
const ENTRY_IDX = 11; // la candela che chiude sopra la linea
const ENTRY = 51;
const RISK = 3.4; // 1R in unita' di prezzo del disegno
const END_IDX = 16; // candela in cui il target viene raggiunto

const W = 640;
const H = 340;
const x = (i: number) => 24 + i * 22;
const y = (p: number) => 300 - (p - 40) * 6.4;

const col = {
  up: "var(--accent)",
  down: "var(--danger)",
  vidya: "#f59e0b", // arancione come la linea VIDYA dell'indicatore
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
  const slY = y(ENTRY - RISK);
  const tpY = y(ENTRY + RISK * 3);
  const x0 = x(ENTRY_IDX);
  const x1 = x(END_IDX);
  const vidyaPoints = VIDYA.map((v, i) => `${x(i)},${y(v)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden="true" focusable="false">
      {/* griglia orizzontale leggera */}
      {[0, 1, 2, 3, 4].map((k) => (
        <line key={k} x1={12} x2={W - 12} y1={60 + k * 58} y2={60 + k * 58} strokeWidth={1} style={{ stroke: col.grid }} opacity={0.6} />
      ))}

      {/* box di profitto e di rischio */}
      <rect x={x0} y={tpY} width={x1 - x0} height={entryY - tpY} style={{ fill: col.up }} opacity={0.14} />
      <rect x={x0} y={entryY} width={x1 - x0} height={slY - entryY} style={{ fill: col.down }} opacity={0.16} />
      <rect x={x0} y={tpY} width={x1 - x0} height={entryY - tpY} fill="none" strokeWidth={1} style={{ stroke: col.up }} opacity={0.5} />
      <rect x={x0} y={entryY} width={x1 - x0} height={slY - entryY} fill="none" strokeWidth={1} style={{ stroke: col.down }} opacity={0.5} />

      {/* linee del trade fino al margine destro */}
      <line x1={x0} x2={500} y1={entryY} y2={entryY} strokeWidth={2} style={{ stroke: col.entry }} />
      <line x1={x0} x2={500} y1={slY} y2={slY} strokeWidth={1.5} strokeDasharray="5 4" style={{ stroke: col.down }} />
      <line x1={x0} x2={500} y1={tpY} y2={tpY} strokeWidth={1.5} strokeDasharray="5 4" style={{ stroke: col.up }} />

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

      {/* linea VIDYA */}
      <polyline points={vidyaPoints} fill="none" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" style={{ stroke: col.vidya }} />

      {/* freccia BUY sotto la candela del segnale */}
      <polygon points={`${x(ENTRY_IDX)},${y(45) + 10} ${x(ENTRY_IDX) - 9},${y(45) + 27} ${x(ENTRY_IDX) + 9},${y(45) + 27}`} style={{ fill: col.up }} />
      <text x={x(ENTRY_IDX)} y={y(45) + 43} textAnchor="middle" fontSize="11" fontWeight="700" style={{ fill: col.up }}>
        BUY
      </text>

      {/* etichette a destra */}
      <Pill label={labels.tp} py={tpY} color="var(--accent)" />
      <Pill label={labels.entry} py={entryY} color="var(--accent-2)" />
      <Pill label={labels.sl} py={slY} color="var(--danger)" />

      {/* marcatori della legenda (solo dove c'e' la legenda accanto) */}
      {markers && <>
      <Marker n={1} cx={x(4)} cy={y(VIDYA[4]) - 26} />
      <Marker n={2} cx={x(ENTRY_IDX) - 30} cy={y(45) + 30} />
      <Marker n={3} cx={x0 + 16} cy={tpY + 16} />
      <Marker n={4} cx={(x0 + x1) / 2} cy={(entryY + slY) / 2 + 1} />
      <Marker n={5} cx={W - 20} cy={entryY} />
      </>}
    </svg>
  );
}
