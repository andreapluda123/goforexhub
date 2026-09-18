# GoForexHub

Calendario economico in tempo reale, news forex e community di trading — l'alternativa moderna
a ForexFactory pensata per il mercato italiano.

## Stack

- **Next.js 16** (App Router, TypeScript) — SSR/ISR per performance e SEO
- **Tailwind CSS v4** — design system dark, moderno, mobile-first
- **Supabase** — database Postgres + autenticazione (community/forum realtime)
- **API esterne** (tutte con piano free): Financial Modeling Prep (calendario), Finnhub (news),
  TwelveData (quotazioni), Google Gemini (assistente AI)

## Come avviare in locale

```bash
npm install
cp .env.example .env.local   # poi segui SETUP.md per collegare le API reali
npm run dev
```

Il sito funziona anche a chiavi vuote: mostra dati di esempio realistici come fallback, così puoi
sviluppare e testare il design senza bloccarti. Guida completa alla configurazione reale in
[SETUP.md](SETUP.md).

## Cosa lo differenzia da ForexFactory (analisi → innovazione)

| Area | ForexFactory | GoForexHub |
|---|---|---|
| Design | Interfaccia anni 2000, densa, poco mobile-friendly | Dark UI moderna, pulita, mobile-first, Core Web Vitals ottimizzati |
| Community | Forum a thread piatti, nessun consenso strutturato | Bias della community (Long/Short/Neutral) votabile su ogni trade idea, ordinamento Hot/Nuovi/Top |
| Assistente | Nessuno | Assistente AI "Hub" integrato: spiega eventi macro, riassume il sentiment di una discussione, risponde a domande di trading |
| Monetizzazione | Ads + directory broker generica | Ads (AdSense) + un unico Broker Partner con pagina dedicata ad alta conversione + sala segnali Telegram gratuita, promossi in modo contestuale (non invasivo) |
| SEO | Contenuti perlopiù client-side, poco strutturati | Pagine SSR/ISR, JSON-LD (WebSite, Event, DiscussionForumPosting), sitemap dinamica con ogni thread indicizzabile, metadata unico per pagina |
| Localizzazione | Solo inglese (con pagine broker geo-localizzate) | Contenuti e UX interamente in italiano, targeting su query long-tail italiane |

## Struttura del progetto

```
src/
  app/                 pagine (App Router): home, calendario, news, community, broker, segnali
  components/          UI riutilizzabile (ticker live, AI assistant, badge, form community)
  lib/
    providers/         integrazioni API esterne con fallback automatico
    supabase/          client Supabase (browser + server)
    community.ts        letture community (thread/risposte) con fallback demo
    actions.ts          Server Actions per scrittura (nuovo thread, risposta, voto, login)
  data/                categorie forum + dati di fallback per sviluppo senza chiavi API
supabase/schema.sql    schema database community (tabelle + RLS + trigger)
SETUP.md               guida passo-passo per collegare tutte le API gratuite e pubblicare online
```

## Prossimi passi consigliati

1. Segui [SETUP.md](SETUP.md) per collegare Supabase, le API dati e pubblicare su Vercel
2. Richiedi l'approvazione AdSense una volta il sito online
3. Personalizza `NEXT_PUBLIC_BROKER_NAME` / `NEXT_PUBLIC_BROKER_AFFILIATE_URL` e il link Telegram
4. Popola la Community con i primi thread per dare slancio iniziale prima del lancio pubblico
