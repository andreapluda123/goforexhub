import { Locale } from "@/i18n/config";

// Link di affiliazione ether.fi (carta crypto). Sovrascrivibile da env senza toccare il codice.
export const ETHERFI_URL = process.env.NEXT_PUBLIC_ETHERFI_AFFILIATE_URL || "https://www.ether.fi/@322a70ea";

// Cosa dice il sito ufficiale (ether.fi, consultato il 2026-10-03). Niente promesse nostre: solo quello
// che il fornitore dichiara, con l'invito a verificare condizioni e paesi disponibili.
export const ETHERFI_CHECKED = "2026-10-03";

type Feature = { title: string; text: string };

export const ETHERFI: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    badge: string;
    title: string;
    intro: string;
    features: Feature[];
    note: string;
    cta: string;
    transparencyTitle: string;
    transparencyText: string;
    riskTitle: string;
    riskText: string;
    homeBadge: string;
    homeText: string;
    homeCta: string;
    homeNote: string;
  }
> = {
  it: {
    metaTitle: "ether.fi: la carta crypto per spendere i tuoi asset",
    metaDescription:
      "ether.fi è un account con carta collegata ai tuoi asset crypto: cashback sugli acquisti, piani con vantaggi crescenti e trading di crypto, azioni tokenizzate e metalli. Cosa dichiara il sito ufficiale.",
    badge: "Partner · Carta crypto",
    title: "ether.fi: la carta per spendere le tue crypto",
    intro:
      "ether.fi è un account unico per risparmiare, far crescere e spendere i propri asset digitali: si possono comprare crypto, azioni tokenizzate e metalli e spendere con una carta in tutto il mondo. Qui sotto riassumiamo cosa dichiara il sito ufficiale.",
    features: [
      { title: "Cashback sugli acquisti", text: "Il piano base (Core) prevede il 3% di cashback sugli acquisti di ogni giorno, online o in negozio, secondo il sito ufficiale." },
      { title: "Piani con più vantaggi", text: "Core, Luxe, Pinnacle e VIP: crescono i benefici (carta in metallo, accesso alle lounge in aeroporto, sconti su viaggi) e il cashback arriva fino al 4% nel piano VIP." },
      { title: "Un solo account per più asset", text: "Comprare e scambiare crypto, azioni tokenizzate e metalli senza un conto di trading separato." },
      { title: "Invii internazionali", text: "Trasferire denaro nel mondo con transazioni indicate dal fornitore come rapide e a basso costo." },
    ],
    note: "Le informazioni provengono dal sito ufficiale di ether.fi (consultato il 3 ottobre 2026) e possono cambiare: costi, limiti, paesi in cui il servizio è disponibile e requisiti di verifica dell'identità vanno controllati sul sito prima di registrarti.",
    cta: "Apri l'account su ether.fi",
    transparencyTitle: "Trasparenza",
    transparencyText:
      "Questo è un link di affiliazione: se ti registri tramite il nostro link GoForexHub può ricevere una commissione, senza costi aggiuntivi per te. Non è una raccomandazione personalizzata né consulenza finanziaria.",
    riskTitle: "Rischi",
    riskText:
      "Le crypto-attività sono molto volatili e puoi perdere parte o tutto il capitale. Cashback e vantaggi dei piani possono essere modificati o sospesi dal fornitore. Valuta con attenzione se il prodotto è adatto a te.",
    homeBadge: "Carta crypto",
    homeText: "ether.fi: la carta per spendere le tue crypto, con cashback sugli acquisti.",
    homeCta: "Scopri ether.fi",
    homeNote: "Link di affiliazione. Le crypto sono volatili.",
  },
  en: {
    metaTitle: "ether.fi: the crypto card to spend your assets",
    metaDescription:
      "ether.fi is an account with a card linked to your crypto assets: cashback on purchases, membership plans with growing benefits, and trading of crypto, tokenized stocks and metals. What the official site states.",
    badge: "Partner · Crypto card",
    title: "ether.fi: the card to spend your crypto",
    intro:
      "ether.fi is one account to save, grow and spend your digital assets: you can buy crypto, tokenized stocks and metals and spend with a card worldwide. Below we summarize what the official site states.",
    features: [
      { title: "Cashback on purchases", text: "The base plan (Core) offers 3% cashback on everyday purchases, online or in-store, according to the official site." },
      { title: "Plans with more benefits", text: "Core, Luxe, Pinnacle and VIP: benefits grow (metal card, airport lounge access, travel discounts) and cashback reaches up to 4% on the VIP plan." },
      { title: "One account, multiple assets", text: "Buy and trade crypto, tokenized stocks and metals without a separate trading account." },
      { title: "International transfers", text: "Send money worldwide with transactions the provider describes as fast and low-cost." },
    ],
    note: "The information comes from ether.fi's official website (checked on 3 October 2026) and may change: fees, limits, countries where the service is available and identity-verification requirements must be checked on the site before you sign up.",
    cta: "Open your ether.fi account",
    transparencyTitle: "Transparency",
    transparencyText:
      "This is an affiliate link: if you sign up through our link GoForexHub may receive a commission, at no extra cost to you. It is not a personalized recommendation or financial advice.",
    riskTitle: "Risks",
    riskText:
      "Crypto-assets are highly volatile and you may lose part or all of your capital. Cashback and plan benefits may be changed or suspended by the provider. Consider carefully whether the product is right for you.",
    homeBadge: "Crypto card",
    homeText: "ether.fi: the card to spend your crypto, with cashback on purchases.",
    homeCta: "Discover ether.fi",
    homeNote: "Affiliate link. Crypto is volatile.",
  },
};
