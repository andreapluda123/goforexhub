// Mini-markdown per le lezioni dei corsi.
//   ## Titolo sezione        ### Sottotitolo
//   paragrafi separati da riga vuota
//   - elenco puntato         1. elenco numerato
//   :::tip Titolo            (kind: tip | warning | example | key)   ...testo...   :::
//   | a | b |  (tabella; la prima riga è l'intestazione, la seconda "|---|---|")
//   ~~~python ... ~~~        (codice)
//   @@chart FX:EURUSD | 60 | STD;RSI,STD;EMA | didascalia     (grafico TradingView reale)
//   @@crossrates | didascalia                                  (tabella cambi TradingView)
//   @@video LINK_O_ID_YOUTUBE | didascalia | verticale         (video YouTube; "verticale" per gli Shorts, scelto da solo se il link contiene /shorts/)
//   ?? domanda || A | B | C || 2 || spiegazione     (quiz, risposta 1-based)
// Nel testo: **grassetto**, *corsivo*, [testo](tool:chiave) [testo](lesson:chiave) [testo](guide:chiave)

export type Node =
  | { t: "h2"; id: string; text: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "callout"; kind: "tip" | "warning" | "example" | "key"; title: string; paras: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "code"; lang: string; text: string }
  | { t: "widget"; kind: "chart" | "crossrates"; symbol: string; interval: string; studies: string[]; caption: string }
  | { t: "video"; id: string; caption: string; vertical: boolean };

export interface QuizItem {
  q: string;
  options: string[];
  answer: number; // 0-based
  explain: string;
}

export interface Parsed {
  nodes: Node[];
  toc: { id: string; text: string }[];
  quiz: QuizItem[];
  words: number;
}

function slug(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Estrae l'ID di 11 caratteri da un link YouTube (watch, youtu.be, shorts, embed) o da un ID scritto da solo.
export function youtubeId(src: string): string | null {
  const s = src.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export function parseBody(src: string): Parsed {
  const lines = src.replace(/\r/g, "").split("\n");
  const nodes: Node[] = [];
  const toc: Parsed["toc"] = [];
  const quiz: QuizItem[] = [];
  let i = 0;
  const used = new Set<string>();

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (line.startsWith("~~~")) {
      const lang = line.slice(3).trim();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("~~~")) buf.push(lines[i++]);
      i++;
      nodes.push({ t: "code", lang, text: buf.join("\n") });
      continue;
    }
    if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      let id = slug(text) || "sezione";
      while (used.has(id)) id += "-2";
      used.add(id);
      toc.push({ id, text });
      nodes.push({ t: "h2", id, text });
      i++; continue;
    }
    if (line.startsWith("### ")) { nodes.push({ t: "h3", text: line.slice(4).trim() }); i++; continue; }
    if (line.startsWith(":::")) {
      const head = line.slice(3).trim();
      const [kindRaw, ...rest] = head.split(" ");
      const kind = (["tip", "warning", "example", "key"].includes(kindRaw) ? kindRaw : "tip") as "tip" | "warning" | "example" | "key";
      const paras: string[] = [];
      let cur: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") {
        if (!lines[i].trim()) { if (cur.length) paras.push(cur.join(" ")); cur = []; } else cur.push(lines[i].trim());
        i++;
      }
      if (cur.length) paras.push(cur.join(" "));
      i++;
      nodes.push({ t: "callout", kind, title: rest.join(" "), paras });
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      nodes.push({ t: "table", head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }
    if (line.startsWith("@@video ")) {
      const [src, caption, fmt] = line.slice(8).split("|").map((x) => x.trim());
      const id = youtubeId(src ?? "");
      if (id) nodes.push({ t: "video", id, caption: caption ?? "", vertical: /shorts\//.test(src ?? "") || /^vertic|^short/i.test(fmt ?? "") });
      i++; continue;
    }
    if (line.startsWith("@@chart ") || line.startsWith("@@crossrates")) {
      const isChart = line.startsWith("@@chart ");
      const parts = line.replace(/^@@(chart|crossrates)\s*\|?\s*/, "").split("|").map((x) => x.trim());
      if (isChart) {
        const [symbol, interval, studies, caption] = parts;
        nodes.push({ t: "widget", kind: "chart", symbol: symbol || "FX:EURUSD", interval: interval || "60", studies: (studies || "").split(",").map((x) => x.trim()).filter(Boolean), caption: caption ?? "" });
      } else {
        nodes.push({ t: "widget", kind: "crossrates", symbol: "", interval: "", studies: [], caption: parts[0] ?? "" });
      }
      i++; continue;
    }
    if (line.startsWith("?? ")) {
      const [q, opts, ans, explain] = line.slice(3).split("||").map((s) => s.trim());
      const options = (opts ?? "").split("|").map((s) => s.trim());
      quiz.push({ q, options, answer: Math.max(0, parseInt(ans, 10) - 1), explain: explain ?? "" });
      i++; continue;
    }
    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(lines[i++].slice(2).trim());
      nodes.push({ t: "ul", items });
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\.\s/, "").trim());
      nodes.push({ t: "ol", items });
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(## |### |:::|\||~~~|- |\d+\. |\?\? |@@)/.test(lines[i])) buf.push(lines[i++].trim());
    nodes.push({ t: "p", text: buf.join(" ") });
  }

  return { nodes, toc, quiz, words: src.split(/\s+/).filter(Boolean).length };
}
