import { Locale } from "@/i18n/config";
import { ACCESS_RULE as R } from "@/lib/rooms/access";

export const LEGAL_CONTACT = { email: "cashprintmoney@gmail.com", phone: "+39 391 490 1003" };
export const LEGAL_UPDATED = "2026-11-15";

type LegalSection = { heading: string; paragraphs: string[] };
type LegalPage = { title: string; intro: string; sections: LegalSection[] };

export const PRIVACY: Record<Locale, LegalPage> = {
  it: {
    title: "Informativa sulla Privacy",
    intro:
      "Questa informativa spiega quali dati raccogliamo su GoForexHub, perché, con chi li condividiamo e quali diritti hai, ai sensi del Regolamento (UE) 2016/679 (GDPR).",
    sections: [
      {
        heading: "1. Titolare del trattamento",
        paragraphs: [
          `Il titolare del trattamento è GoForexHub. Per qualsiasi richiesta relativa ai tuoi dati personali puoi scrivere a ${LEGAL_CONTACT.email} o chiamare il ${LEGAL_CONTACT.phone}.`,
        ],
      },
      {
        heading: "2. Quali dati raccogliamo e perché",
        paragraphs: [
          "Account e community: se ti registri (email, senza password: ricevi un codice di accesso a 6 cifre) raccogliamo la tua email, un nome utente e i contenuti che pubblichi (thread, risposte, voti). Servono per farti accedere, farti usare il generatore di analisi SMC (2 usi gratuiti) e farti partecipare alla community.",
          "Acquisto di indicatori: se acquisti un prodotto digitale, il pagamento è gestito interamente da Stripe — non vediamo né conserviamo i dati della tua carta. Riceviamo solo la tua email e i dettagli dell'ordine, per consegnarti il prodotto e per gli obblighi fiscali.",
          "Email transazionali: le email di conferma d'ordine sono inviate tramite Resend, un fornitore terzo di invio email.",
          "Navigazione e statistiche: usiamo Google Analytics per capire come viene usato il sito. In Europa il tracciamento parte di default \"negato\" (Google Consent Mode) finché non presti consenso.",
          "Pubblicità: usiamo Google AdSense per mostrare annunci, che può utilizzare cookie propri e di terze parti anche per la personalizzazione, secondo le impostazioni privacy del tuo account Google.",
          "Assistente AI: se usi l'assistente del sito, il testo che scrivi viene inviato a Google Gemini per generare una risposta.",
          "Sale segnali: se chiedi l'accesso, raccogliamo il numero del tuo conto presso il broker partner (Vantage) e l'esito della verifica del livello. Dal portale partner del broker vediamo, per i conti che ci hai collegato, i depositi e il volume operato: li usiamo solo per verificare il livello e l'attività del conto e per applicare le condizioni di accesso. Non abbiamo accesso al conto né possiamo muovere denaro.",
        ],
      },
      {
        heading: "3. Base giuridica",
        paragraphs: [
          "Trattiamo i tuoi dati per eseguire il contratto con te (account, acquisti), per obbligo legale (fatturazione), per legittimo interesse (sicurezza del sito, prevenzione di abusi) o con il tuo consenso (cookie non essenziali, pubblicità personalizzata).",
        ],
      },
      {
        heading: "4. Con chi condividiamo i dati",
        paragraphs: [
          "Supabase (database e autenticazione), Vercel (hosting del sito), Stripe (pagamenti), Resend (invio email), Google (Analytics e AdSense) e Google Gemini (assistente AI) trattano dati per nostro conto o come titolari autonomi secondo i rispettivi termini. Non vendiamo i tuoi dati a terzi.",
          "I fornitori di quotazioni di mercato (TwelveData, Finnhub, FRED) ricevono solo richieste tecniche anonime, senza dati personali.",
        ],
      },
      {
        heading: "5. Trasferimento dati extra-UE",
        paragraphs: [
          "Alcuni fornitori (es. Google, Stripe, Resend) possono trattare dati anche fuori dallo Spazio Economico Europeo, sulla base di clausole contrattuali standard o altre garanzie previste dal GDPR.",
        ],
      },
      {
        heading: "6. Per quanto tempo conserviamo i dati",
        paragraphs: [
          "I dati dell'account e i contenuti pubblicati restano fino alla cancellazione dell'account. I dati relativi ad acquisti/fatturazione sono conservati per il periodo previsto dalla legge fiscale italiana (di norma 10 anni).",
        ],
      },
      {
        heading: "7. I tuoi diritti",
        paragraphs: [
          `Puoi chiedere accesso, rettifica, cancellazione, limitazione del trattamento, portabilità dei tuoi dati o opporti al trattamento, scrivendo a ${LEGAL_CONTACT.email}. Hai anche diritto di presentare reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).`,
        ],
      },
      {
        heading: "8. Cookie",
        paragraphs: [
          "Il sito usa cookie tecnici necessari al funzionamento (login, preferenze) e, se prestato il consenso, cookie di analisi (Google Analytics) e pubblicitari (Google AdSense). Puoi gestire i cookie dalle impostazioni del tuo browser.",
        ],
      },
      {
        heading: "9. Minori",
        paragraphs: ["Il servizio è destinato a persone maggiorenni. Non raccogliamo consapevolmente dati di minori."],
      },
      {
        heading: "10. Modifiche a questa informativa",
        paragraphs: ["Possiamo aggiornare questa informativa nel tempo; la data di ultimo aggiornamento è indicata in alto."],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    intro:
      "This notice explains what data GoForexHub collects, why, who we share it with, and what rights you have, under the EU General Data Protection Regulation (GDPR).",
    sections: [
      {
        heading: "1. Data controller",
        paragraphs: [
          `The data controller is GoForexHub. For any request about your personal data, write to ${LEGAL_CONTACT.email} or call ${LEGAL_CONTACT.phone}.`,
        ],
      },
      {
        heading: "2. What data we collect and why",
        paragraphs: [
          "Account and community: if you sign up (email only, no password: you get a 6-digit login code) we collect your email, a username, and the content you post (threads, replies, votes). This lets you log in, use the SMC analysis generator (2 free uses) and take part in the community.",
          "Buying indicators: if you buy a digital product, payment is handled entirely by Stripe — we never see or store your card details. We only receive your email and order details, to deliver the product and for tax purposes.",
          "Transactional email: order confirmation emails are sent via Resend, a third-party email provider.",
          "Browsing and analytics: we use Google Analytics to understand how the site is used. In Europe, tracking defaults to \"denied\" (Google Consent Mode) until you give consent.",
          "Advertising: we use Google AdSense to show ads, which may use its own and third-party cookies, including for personalization, based on your Google account's privacy settings.",
          "AI assistant: if you use the site's assistant, the text you write is sent to Google Gemini to generate a reply.",
          "Signal rooms: if you ask for access, we collect your account number at the partner broker (Vantage) and the outcome of the level check. From the broker's partner portal we see, for the accounts you've linked to us, the deposits and the volume traded: we use them only to verify the level and the account's activity and to apply the access conditions. We have no access to the account and cannot move money.",
        ],
      },
      {
        heading: "3. Legal basis",
        paragraphs: [
          "We process your data to perform our contract with you (account, purchases), for legal obligations (invoicing), for legitimate interest (site security, abuse prevention), or with your consent (non-essential cookies, personalized ads).",
        ],
      },
      {
        heading: "4. Who we share data with",
        paragraphs: [
          "Supabase (database and authentication), Vercel (site hosting), Stripe (payments), Resend (email delivery), Google (Analytics and AdSense) and Google Gemini (AI assistant) process data on our behalf or as independent controllers under their own terms. We do not sell your data to third parties.",
          "Market-data providers (TwelveData, Finnhub, FRED) only receive anonymous technical requests, with no personal data.",
        ],
      },
      {
        heading: "5. Transfers outside the EU",
        paragraphs: [
          "Some providers (e.g. Google, Stripe, Resend) may process data outside the European Economic Area, based on standard contractual clauses or other safeguards required by the GDPR.",
        ],
      },
      {
        heading: "6. How long we keep data",
        paragraphs: [
          "Account data and posted content are kept until the account is deleted. Purchase/billing data is kept for the period required by Italian tax law (usually 10 years).",
        ],
      },
      {
        heading: "7. Your rights",
        paragraphs: [
          `You can request access, correction, deletion, restriction of processing, data portability, or object to processing, by writing to ${LEGAL_CONTACT.email}. You also have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali, www.garanteprivacy.it).`,
        ],
      },
      {
        heading: "8. Cookies",
        paragraphs: [
          "The site uses technical cookies necessary for it to work (login, preferences) and, where consent is given, analytics (Google Analytics) and advertising (Google AdSense) cookies. You can manage cookies from your browser settings.",
        ],
      },
      {
        heading: "9. Minors",
        paragraphs: ["The service is intended for adults. We do not knowingly collect data from minors."],
      },
      {
        heading: "10. Changes to this notice",
        paragraphs: ["We may update this notice over time; the last-updated date is shown at the top."],
      },
    ],
  },
};

export const TERMS: Record<Locale, LegalPage> = {
  it: {
    title: "Termini e Condizioni",
    intro:
      "Usando GoForexHub accetti questi termini. Leggili insieme al Disclaimer sul Rischio e alla Privacy Policy, che ne fanno parte.",
    sections: [
      {
        heading: "1. Il servizio",
        paragraphs: [
          "GoForexHub è un sito che offre calendario economico, news, community di trading, strumenti/calcolatori gratuiti, un generatore automatico di analisi SMC su XAUUSD, un corso e indicatori TradingView a pagamento.",
        ],
      },
      {
        heading: "2. Natura educativa dei contenuti",
        paragraphs: [
          "Tutti i contenuti (analisi, articoli, indicatori, assistente AI) hanno finalità educativa e informativa: non sono consulenza finanziaria personalizzata né una raccomandazione di investimento. Vedi il Disclaimer sul Rischio per i dettagli.",
        ],
      },
      {
        heading: "3. Account utente",
        paragraphs: [
          "La registrazione richiede solo un'email valida (accesso senza password, tramite codice). Sei responsabile di mantenere l'accesso al tuo indirizzo email e dei contenuti che pubblichi in community.",
        ],
      },
      {
        heading: "4. Regole della community",
        paragraphs: [
          "Non sono ammessi contenuti illegali, diffamatori, spam, o che violano diritti di terzi. Ci riserviamo il diritto di rimuovere contenuti e sospendere account che violano queste regole.",
        ],
      },
      {
        heading: "5. Generatore di analisi SMC",
        paragraphs: [
          "Hai diritto a 2 analisi gratuite dopo la registrazione. Il contenuto è generato automaticamente da regole tecniche scritte (nessuna intelligenza artificiale sceglie i livelli): non garantisce alcun risultato.",
        ],
      },
      {
        heading: "6. Acquisto di indicatori (contenuti digitali)",
        paragraphs: [
          "I prezzi sono espressi in euro. Il pagamento è gestito da Stripe. Al pagamento, il contenuto digitale (codice sorgente) viene consegnato immediatamente sulla pagina di successo e per email.",
          "Trattandosi di contenuto digitale a esecuzione immediata, acquistando acconsenti espressamente a tale esecuzione e dichiari di essere consapevole di perdere così il diritto di recesso di 14 giorni previsto per i contratti a distanza, ai sensi dell'art. 59, comma 1, lettera o) del Codice del Consumo (D.Lgs. 206/2005). Resta valida la garanzia legale di conformità (artt. 128 e ss., 135-octies e ss. del Codice del Consumo) per prodotti effettivamente difettosi rispetto a quanto descritto.",
          "Il codice acquistato è per tuo uso personale: non puoi redistribuirlo, rivenderlo o pubblicarlo pubblicamente (es. come script pubblico su TradingView) senza autorizzazione scritta.",
        ],
      },
      {
        heading: "7. Link di affiliazione e conflitto di interessi",
        paragraphs: [
          "Il sito può contenere link affiliati a broker, carte e servizi crypto, servizi di copy trading o sale segnali Telegram, da cui possiamo ricevere una commissione. Le analisi e i contenuti seguono le stesse regole per tutti, indipendentemente da questi rapporti commerciali.",
        ],
      },
      {
        heading: "8. Sale segnali: accesso, deposito e inattività",
        paragraphs: [
          "L'accesso alle sale segnali è gratuito: non paghi nulla a GoForexHub. Si ottiene aprendo un conto con il broker partner (Vantage) e raggiungendo il deposito minimo indicato per ciascuna sala. Il deposito è il saldo del tuo conto presso il broker: il conto è sempre e solo tuo, noi non vi abbiamo accesso e non gestiamo il tuo denaro.",
          "GoForexHub riceve dal broker partner una piccola commissione calcolata sul volume operato dai clienti che presenta. Con questo compenso finanziamo accademia, strumenti e sale segnali. Per questo abbiamo un interesse economico a che tu apra e usi un conto con il broker partner: lo dichiariamo qui e sul sito.",
          `Condizioni per mantenere l'accesso. Il servizio è gratuito perché il broker partner ci riconosce una commissione sul volume operato; per questo le sale restano aperte ai conti attivi. L'accesso è mantenuto se: (a) il conto del broker collegato registra almeno ${R.minLots} ${R.minLots === 1 ? 'lotto' : 'lotti'} operati ogni ${R.windowDays} giorni; (b) i depositi netti (depositi meno prelievi, senza contare le perdite di trading) restano almeno pari alla soglia del tuo livello. Se una condizione non è rispettata ti avvisiamo con una notifica o una email e hai ${R.graceDays} giorni per rimetterti in regola; trascorsi i quali l'accesso alle sale viene rimosso o il livello abbassato. La rimozione toglie soltanto l'accesso alle sale: il tuo conto presso il broker non viene toccato e accademia, strumenti e canale Telegram restano aperti. Verifichiamo solo i dati del conto collegato, visibili dal portale partner del broker; non controlliamo l'attività su altri broker. Puoi chiedere di nuovo l'accesso quando le condizioni tornano rispettate.`,
          "I segnali sono opinioni operative di trader professionisti: non sono consulenza finanziaria né raccomandazioni personalizzate e non garantiscono alcun risultato. Possiamo modificare o sospendere le sale, i livelli e le soglie di deposito, dandone avviso sul sito.",
        ],
      },
      {
        heading: "9. Limitazione di responsabilità",
        paragraphs: [
          "Il trading comporta un rischio elevato di perdita. Non garantiamo alcun risultato e non siamo responsabili per perdite derivanti dall'uso dei contenuti o degli strumenti del sito, salvo quanto previsto inderogabilmente dalla legge a tutela del consumatore.",
        ],
      },
      {
        heading: "10. Legge applicabile e controversie",
        paragraphs: [
          "Questi termini sono regolati dalla legge italiana. Per i consumatori residenti nell'UE, è competente il foro del luogo di residenza del consumatore. Le controversie possono anche essere sottoposte alla piattaforma ODR dell'Unione Europea (ec.europa.eu/consumers/odr).",
        ],
      },
      {
        heading: "11. Contatti",
        paragraphs: [`Per qualsiasi domanda su questi termini scrivi a ${LEGAL_CONTACT.email} o chiama il ${LEGAL_CONTACT.phone}.`],
      },
      {
        heading: "12. Modifiche",
        paragraphs: ["Possiamo aggiornare questi termini nel tempo; la data di ultimo aggiornamento è indicata in alto."],
      },
    ],
  },
  en: {
    title: "Terms and Conditions",
    intro: "By using GoForexHub you accept these terms. Read them together with the Risk Disclaimer and the Privacy Policy, which are part of them.",
    sections: [
      {
        heading: "1. The service",
        paragraphs: [
          "GoForexHub is a site offering an economic calendar, news, a trading community, free tools/calculators, an automated SMC analysis generator for XAUUSD, a course, and paid TradingView indicators.",
        ],
      },
      {
        heading: "2. Educational nature of the content",
        paragraphs: [
          "All content (analyses, articles, indicators, AI assistant) is for educational and informational purposes only: it is not personalized financial advice or an investment recommendation. See the Risk Disclaimer for details.",
        ],
      },
      {
        heading: "3. User account",
        paragraphs: [
          "Signing up only requires a valid email (passwordless login via a code). You are responsible for keeping access to your email and for the content you post in the community.",
        ],
      },
      {
        heading: "4. Community rules",
        paragraphs: [
          "Illegal, defamatory, spam content, or content that infringes third-party rights, is not allowed. We reserve the right to remove content and suspend accounts that violate these rules.",
        ],
      },
      {
        heading: "5. SMC analysis generator",
        paragraphs: [
          "You get 2 free analyses after signing up. The content is generated automatically by written technical rules (no AI chooses the levels): it does not guarantee any result.",
        ],
      },
      {
        heading: "6. Buying indicators (digital content)",
        paragraphs: [
          "Prices are shown in euros. Payment is handled by Stripe. On payment, the digital content (source code) is delivered immediately on the success page and by email.",
          "Since this is digital content with immediate performance, by purchasing you expressly consent to that immediate performance and acknowledge that you thereby lose the 14-day right of withdrawal for distance contracts, under Art. 59(1)(o) of the Italian Consumer Code (Legislative Decree 206/2005). The statutory legal warranty still applies for products that are genuinely defective compared to their description.",
          "The purchased code is for your personal use: you may not redistribute, resell or publish it publicly (e.g. as a public TradingView script) without written permission.",
        ],
      },
      {
        heading: "7. Affiliate links and conflicts of interest",
        paragraphs: [
          "The site may contain affiliate links to brokers, crypto cards and services, copy-trading services or Telegram signal rooms, from which we may earn a commission. Analyses and content follow the same rules for everyone, regardless of these commercial relationships.",
        ],
      },
      {
        heading: "8. Signal rooms: access, deposits and inactivity",
        paragraphs: [
          "Access to the signal rooms is free: you pay GoForexHub nothing. You get it by opening an account with the partner broker (Vantage) and reaching the minimum deposit shown for each room. The deposit is the balance of your own account at the broker: the account is always and only yours, we have no access to it and we do not handle your money.",
          "GoForexHub receives a small commission from the partner broker, calculated on the volume traded by the clients it refers. That income funds the academy, the tools and the signal rooms. This means we have a financial interest in you opening and using an account with the partner broker: we say so here and on the site.",
          `Conditions for keeping access. The service is free because the partner broker pays us a commission on the volume traded, so the rooms stay open for active accounts. Access is kept as long as: (a) the linked broker account shows at least ${R.minLots} ${R.minLots === 1 ? 'lot' : 'lots'} traded every ${R.windowDays} days; and (b) net deposits (deposits minus withdrawals, not counting trading losses) stay at or above the threshold for your level. If a condition isn't met we'll let you know by notification or email and you'll have ${R.graceDays} days to put it right; after that your access to the rooms is removed or your level is lowered. Removal only takes away access to the rooms: your account at the broker is not touched, and the academy, the tools and the Telegram channel stay open. We only check the data of the linked account, which we can see in the broker's partner portal; we don't monitor activity at other brokers. You can ask for access again once the conditions are met again.`,
          "Signals are professional traders' views on the market: they are not financial advice or personal recommendations and they do not guarantee any result. We may change or suspend the rooms, the levels and the deposit thresholds, with notice on the site.",
        ],
      },
      {
        heading: "9. Limitation of liability",
        paragraphs: [
          "Trading carries a high risk of loss. We do not guarantee any result and are not liable for losses arising from the use of the site's content or tools, except as mandatorily required by consumer-protection law.",
        ],
      },
      {
        heading: "10. Governing law and disputes",
        paragraphs: [
          "These terms are governed by Italian law. For EU consumers, the courts of the consumer's place of residence have jurisdiction. Disputes can also be submitted to the EU's ODR platform (ec.europa.eu/consumers/odr).",
        ],
      },
      {
        heading: "11. Contact",
        paragraphs: [`For any question about these terms, write to ${LEGAL_CONTACT.email} or call ${LEGAL_CONTACT.phone}.`],
      },
      {
        heading: "12. Changes",
        paragraphs: ["We may update these terms over time; the last-updated date is shown at the top."],
      },
    ],
  },
};
