import { CalendarEvent, NewsItem, Quote } from "@/types";

// Dati di esempio mostrati SOLO quando le chiavi API non sono configurate
// (vedi .env.local / SETUP.md). Servono a far funzionare il sito da subito
// in fase di sviluppo, senza bloccare il rendering delle pagine.

const today = new Date().toISOString().slice(0, 10);

export const FALLBACK_CALENDAR: CalendarEvent[] = [
  { id: "fb-1", date: today, time: "08:00", currency: "EUR", title: "Indice Prezzi alla Produzione (m/m)", impact: "medium", actual: null, forecast: "0.2%", previous: "0.1%" },
  { id: "fb-2", date: today, time: "10:00", currency: "EUR", title: "Bilancia dei Pagamenti Correnti", impact: "low", actual: null, forecast: "24.1B", previous: "22.8B" },
  { id: "fb-3", date: today, time: "14:30", currency: "USD", title: "Richieste di Sussidio di Disoccupazione", impact: "high", actual: null, forecast: "230K", previous: "225K" },
  { id: "fb-4", date: today, time: "16:00", currency: "USD", title: "Vendite al Dettaglio (m/m)", impact: "high", actual: null, forecast: "0.3%", previous: "0.6%" },
  { id: "fb-5", date: today, time: "20:00", currency: "USD", title: "Discorso di un Membro FOMC", impact: "medium", actual: null, forecast: null, previous: null },
];

export const FALLBACK_NEWS: NewsItem[] = [
  { id: "fn-1", headline: "Il dollaro consolida in attesa dei dati sull'occupazione USA", summary: "I trader restano cauti prima della pubblicazione dei dati macro, con l'indice del dollaro che si muove in un range ristretto.", source: "GoForexHub Desk", url: "#", imageUrl: null, publishedAt: new Date().toISOString(), related: "USD" },
  { id: "fn-2", headline: "L'oro si mantiene vicino ai massimi storici sulla domanda di beni rifugio", summary: "Le tensioni geopolitiche e le aspettative su un taglio dei tassi continuano a sostenere il metallo giallo.", source: "GoForexHub Desk", url: "#", imageUrl: null, publishedAt: new Date().toISOString(), related: "XAUUSD" },
  { id: "fn-3", headline: "EUR/USD sotto pressione dopo i commenti della BCE", summary: "La moneta unica cede terreno mentre i mercati rivalutano il percorso dei tassi nell'Eurozona.", source: "GoForexHub Desk", url: "#", imageUrl: null, publishedAt: new Date().toISOString(), related: "EURUSD" },
];

export const FALLBACK_QUOTES: Quote[] = [
  { symbol: "EUR/USD", price: 1.0842, changePct: -0.04, changeAbs: -0.0004, updatedAt: new Date().toISOString() },
  { symbol: "GBP/USD", price: 1.2717, changePct: 0.06, changeAbs: 0.0008, updatedAt: new Date().toISOString() },
  { symbol: "USD/JPY", price: 157.99, changePct: 0.6, changeAbs: 0.95, updatedAt: new Date().toISOString() },
  { symbol: "USD/CHF", price: 0.8245, changePct: 0.12, changeAbs: 0.001, updatedAt: new Date().toISOString() },
  { symbol: "USD/CAD", price: 1.3997, changePct: 0.12, changeAbs: 0.0017, updatedAt: new Date().toISOString() },
  { symbol: "AUD/USD", price: 0.6512, changePct: -0.09, changeAbs: -0.0006, updatedAt: new Date().toISOString() },
  { symbol: "XAU/USD", price: 2376.58, changePct: 0.43, changeAbs: 10.2, updatedAt: new Date().toISOString() },
];
