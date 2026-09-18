import { ForumThread, ForumReply } from "@/types";

// Thread dimostrativi, mostrati SOLO quando Supabase non è configurato
// (vedi SETUP.md). Servono a mostrare come funziona la Community prima
// di collegare il database reale.

const now = new Date();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600 * 1000).toISOString();

export const FALLBACK_THREADS: ForumThread[] = [
  {
    id: "demo-1",
    category_slug: "segnali-e-trade-idea",
    title: "EUR/USD: possibile long su ritest 1.0800 dopo il breakout",
    body: "Il prezzo ha rotto la resistenza settimanale a 1.0820. Attendo un pullback sull'ex-resistenza (ora supporto) a 1.0800 per un ingresso long, stop sotto 1.0770, target 1.0880.",
    instrument: "EURUSD",
    bias: "long",
    author_id: "demo-user-1",
    author_name: "TraderMarco",
    created_at: hoursAgo(2),
    reply_count: 4,
    upvotes: 12,
    last_reply_at: hoursAgo(0.2),
  },
  {
    id: "demo-2",
    category_slug: "analisi-e-visioni",
    title: "Oro (XAU/USD): la domanda di beni rifugio regge nonostante il dollaro forte",
    body: "Nonostante la forza recente del dollaro, l'oro mostra resilienza sopra i 2350$. La struttura rialzista di medio termine resta intatta finché tiene 2320$.",
    instrument: "XAUUSD",
    bias: "long",
    author_id: "demo-user-2",
    author_name: "GoldHunter",
    created_at: hoursAgo(5),
    reply_count: 9,
    upvotes: 27,
    last_reply_at: hoursAgo(0.5),
  },
  {
    id: "demo-3",
    category_slug: "principianti",
    title: "Come gestite il risk management su conti piccoli?",
    body: "Ho un conto da 500€, quanto rischiate per trade in percentuale? Sto usando 1% ma le posizioni sono minuscole, qualche consiglio?",
    instrument: null,
    bias: null,
    author_id: "demo-user-3",
    author_name: "NuovoTrader99",
    created_at: hoursAgo(8),
    reply_count: 15,
    upvotes: 8,
    last_reply_at: hoursAgo(1),
  },
];

export const FALLBACK_REPLIES: Record<string, ForumReply[]> = {
  "demo-1": [
    {
      id: "demo-1-r1",
      thread_id: "demo-1",
      body: "Setup interessante, io aspetterei anche una conferma sul 4h prima di entrare.",
      author_id: "demo-user-4",
      author_name: "PipHunter",
      created_at: hoursAgo(1.5),
      upvotes: 3,
    },
    {
      id: "demo-1-r2",
      thread_id: "demo-1",
      body: "Concordo con il bias long, la struttura su timeframe daily è chiaramente rialzista.",
      author_id: "demo-user-5",
      author_name: "FxAnalyst",
      created_at: hoursAgo(0.8),
      upvotes: 5,
    },
  ],
};
