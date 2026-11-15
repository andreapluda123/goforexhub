// Broker partner. Per ora SOLO Vantage (decisione del 2026-11-15). Gli altri tre restano qui sotto, spenti, per quando si decidera' di riattivarli:
// basta spostarli dentro BROKERS e tornano nel profilo (e nei testi vanno riscritti al plurale).
// I link di apertura conto si impostano da variabili d'ambiente (nessun link inventato nel codice).
export const BROKERS: { id: string; name: string; envUrl: string | undefined }[] = [
  { id: "vantage", name: "Vantage", envUrl: process.env.NEXT_PUBLIC_BROKER_VANTAGE_URL || process.env.NEXT_PUBLIC_BROKER_AFFILIATE_URL },
];

export const BROKERS_FUTURE: { id: string; name: string; envUrl: string | undefined }[] = [
  { id: "startrader", name: "StarTrader", envUrl: process.env.NEXT_PUBLIC_BROKER_STARTRADER_URL },
  { id: "puprime", name: "PU Prime", envUrl: process.env.NEXT_PUBLIC_BROKER_PUPRIME_URL },
  { id: "ultima", name: "Ultima Markets", envUrl: process.env.NEXT_PUBLIC_BROKER_ULTIMA_URL },
];

export const BROKER_NAMES = BROKERS.map((b) => b.name);
