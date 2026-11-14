// Broker partner. I link di apertura conto si impostano da variabili d'ambiente (nessun link inventato nel codice).
export const BROKERS: { id: string; name: string; envUrl: string | undefined }[] = [
  { id: "vantage", name: "Vantage", envUrl: process.env.NEXT_PUBLIC_BROKER_VANTAGE_URL },
  { id: "startrader", name: "StarTrader", envUrl: process.env.NEXT_PUBLIC_BROKER_STARTRADER_URL },
  { id: "puprime", name: "PU Prime", envUrl: process.env.NEXT_PUBLIC_BROKER_PUPRIME_URL },
  { id: "ultima", name: "Ultima Markets", envUrl: process.env.NEXT_PUBLIC_BROKER_ULTIMA_URL },
];
export const BROKER_NAMES = BROKERS.map((b) => b.name);
