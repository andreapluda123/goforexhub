# GoForexHub — Guida Completa alla Configurazione (100% Gratuita)

Questa guida ti porta passo-passo dal codice che hai in mano a un sito **online, reale e
operativo** su www.goforexhub.com, usando solo servizi con piano gratuito permanente.

Ogni account va creato **da te** (email, password, verifica identità): per motivi di sicurezza
non posso crearli per te. Ci vogliono in totale circa 45-60 minuti.

---

## 0. Requisiti

Il progetto è già pronto e testato in locale. Ti serve solo:
- Un editor di testo (anche il Blocco Note va bene) per incollare le chiavi nel file `.env.local`
- Un account email per registrarti ai servizi sotto

**Nota su Node.js**: questo Mac non aveva Node.js installato, quindi ho scaricato una copia
ufficiale in `~/.local/tools/node` solo per questo progetto (nessuna modifica al sistema). Per
lanciare il sito in locale usa lo script incluso:

```bash
./start-dev.sh
```

Se preferisci avere Node.js installato in modo permanente su tutto il Mac (consigliato se
continuerai a sviluppare), scarica l'installer ufficiale da https://nodejs.org.

---

## 1. Database + Autenticazione utenti (Community) — Supabase

Supabase fa da database per il forum/community (thread, risposte, voti) e gestisce la
registrazione/login degli utenti. Piano Free per sempre (500MB DB, 50.000 utenti attivi/mese).

1. Vai su **https://supabase.com** → "Start your project" → registrati (puoi usare GitHub o email)
2. Crea un nuovo progetto: scegli un nome (es. "goforexhub"), una password del database (salvala)
   e una regione vicina all'Italia (es. Frankfurt/EU)
3. Attendi 1-2 minuti che il progetto si crei
4. Vai su **Project Settings → API**. Copia:
   - `Project URL` → incollalo in `.env.local` come `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role key` → `SUPABASE_SERVICE_ROLE_KEY` (non condividerla mai pubblicamente)
5. Vai su **SQL Editor → New query**, apri il file [`supabase/schema.sql`](supabase/schema.sql)
   di questo progetto, copia tutto il contenuto, incollalo e clicca **Run**.
   Questo crea le tabelle di profili, thread, risposte e voti con tutte le regole di sicurezza.
6. Vai su **Authentication → Sign In / Providers** e assicurati che "Email" sia attivo
   (è attivo di default). Il sito usa il login "magic link" (nessuna password da gestire).
7. In **Authentication → URL Configuration**, imposta:
   - Site URL: `https://www.goforexhub.com` (o l'URL Vercel temporaneo se non hai ancora il dominio)
   - Redirect URLs: aggiungi `https://www.goforexhub.com/auth/callback` e, per i test locali,
     `http://localhost:3000/auth/callback`

✅ Fatto questo, la Community passa da "modalità demo" a reale: gli utenti potranno registrarsi,
pubblicare thread, rispondere e votare, con dati che restano salvati per sempre.

---

## 2. Calendario Economico — Feed pubblico ForexFactory

Nessuna registrazione necessaria: il sito usa il feed JSON pubblico e gratuito che ForexFactory
stesso pubblica per il proprio widget embeddabile. È già attivo di default, senza configurazione.

✅ La pagina `/calendario` e la sezione calendario in home mostrano già dati macroeconomici reali
(eventi, impatto, valori attuali/previsti/precedenti), aggiornati ogni 15 minuti.

*(Nota: FMP e Finnhub hanno reso a pagamento i loro endpoint di calendario economico dopo la
stesura di questa guida — il feed ForexFactory è la soluzione gratuita più affidabile trovata)*

---

## 3. News Forex in Tempo Reale — Finnhub

Piano Free: 60 richieste al minuto.

1. Vai su **https://finnhub.io/register** → registrati con la tua email
2. Copia la API key dalla dashboard (è visibile subito dopo la registrazione)
3. Incollala in `.env.local` come `FINNHUB_API_KEY`

✅ La pagina `/news` e la sezione news in home mostreranno notizie forex reali e aggiornate.

---

## 4. Quotazioni Live (ticker in alto) — TwelveData

Piano Free: 800 richieste al giorno.

1. Vai su **https://twelvedata.com/pricing** → piano "Free" → registrati
2. Copia la API key dalla dashboard
3. Incollala in `.env.local` come `TWELVEDATA_API_KEY`

✅ Il ticker delle valute in alto ad ogni pagina mostrerà prezzi live reali.

---

## 5. Assistente AI "Hub" — Google Gemini

Gratuito, senza carta di credito richiesta per il piano free di AI Studio.

1. Vai su **https://aistudio.google.com/app/apikey**
2. Accedi con un account Google e clicca "Create API Key"
3. Copia la chiave e incollala in `.env.local` come `GEMINI_API_KEY`

✅ Il bot in basso a destra su ogni pagina risponderà davvero, spiegando eventi del calendario,
concetti di trading e il sentiment della community.

---

## 6. Monetizzazione — Google AdSense

1. Vai su **https://adsense.google.com** e registra il sito **www.goforexhub.com**
2. Google verificherà il sito (serve che sia già online, vedi punto 8) — l'approvazione può
   richiedere da qualche giorno a qualche settimana
3. Una volta approvato, copia il tuo "Publisher ID" (formato `ca-pub-XXXXXXXXXXXXXXXX`)
4. Incollalo in `.env.local` come `NEXT_PUBLIC_ADSENSE_CLIENT_ID`
5. Per ottimizzare i guadagni, dopo l'approvazione vai su AdSense → Annunci → crea unità
   pubblicitarie "Display responsive" e sostituisci gli ID demo (`1111111111`, ecc.) dentro
   i componenti `<AdSlot slot="..." />` nel codice con i tuoi slot ID reali

---

## 7. Monetizzazione — Broker Partner & Sala Segnali Telegram

Nessuna registrazione a servizi esterni qui: incolla semplicemente i tuoi link in `.env.local`:

```
NEXT_PUBLIC_BROKER_AFFILIATE_URL=https://il-tuo-link-di-affiliazione.com/ref=TUOCODICE
NEXT_PUBLIC_BROKER_NAME="Nome del tuo Broker"
NEXT_PUBLIC_TELEGRAM_SIGNALS_URL=https://t.me/tuo_canale_segnali
```

Questi link vengono usati nell'header, in home, nella pagina `/broker-partner` e in
`/segnali-telegram` — i due motori di monetizzazione principali del sito.

---

## 8. Pubblicazione Online — Vercel (gratuito, senza limiti per l'uso commerciale)

1. Crea un account gratuito su **https://vercel.com** (consigliato: accedi con GitHub)
2. Se non l'hai già fatto, pubblica il codice di questo progetto su un repository GitHub
   (posso farlo per te su tua richiesta e conferma)
3. Su Vercel: "Add New… → Project" → seleziona il repository `goforexhub`
4. Nella sezione "Environment Variables", incolla **tutte** le variabili che hai messo nel tuo
   `.env.local` (Supabase, FMP, Finnhub, TwelveData, Gemini, AdSense, broker, Telegram, e
   `NEXT_PUBLIC_SITE_URL=https://www.goforexhub.com`)
5. Clicca "Deploy". In 1-2 minuti il sito sarà online su un URL tipo `goforexhub.vercel.app`
6. Vai su Project Settings → Domains → aggiungi `www.goforexhub.com` e `goforexhub.com`
7. Nel pannello DNS del tuo registrar di dominio (dove hai comprato goforexhub.com), aggiungi i
   record CNAME/A che Vercel ti indica. La propagazione può richiedere da pochi minuti a 24-48 ore

✅ Il sito sarà online, reale e raggiungibile su **www.goforexhub.com**, gratuitamente.

---

## Come testare in locale prima di pubblicare

```bash
npm install
npm run dev
```

Apri http://localhost:3000 — il sito funziona anche senza nessuna chiave configurata
(mostra dati di esempio realistici), così puoi verificare il design prima di collegare le API.

---

## Riepilogo dei limiti dei piani gratuiti

| Servizio | Limite Free | Sufficiente per |
|---|---|---|
| Supabase | 500MB DB, 50k utenti attivi/mese | Migliaia di thread e utenti |
| Finnhub (news) | 60 richieste/minuto | Cache di 3 minuti → ampiamente sufficiente |
| TwelveData (quotazioni) | 800 richieste/giorno | Cache di 30 secondi → sufficiente per traffico medio |
| Gemini (AI) | 15 richieste/minuto (modello Flash) | Sufficiente per un assistente su un sito in crescita |
| Vercel | 100GB banda/mese | Decine di migliaia di visite/mese |

Quando il traffico crescerà oltre questi limiti (un ottimo problema da avere!), ogni servizio ha
piani a pagamento scalabili — ma si parte 100% gratis.
