import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Un solo host canonico: goforexhub.com (senza www) risponde con un redirect permanente a www.goforexhub.com,
  // così non esistono due copie dello stesso sito per i motori di ricerca.
  async redirects() {
    return [
      // Il vecchio indicatore (Confluence Trend Signals) e' stato sostituito da Zone Trader XAU.
      { source: "/it/indicatori/confluence-trend-signals", destination: "/it/indicatori/zone-trader-xau", permanent: true },
      { source: "/en/indicators/confluence-trend-signals", destination: "/en/indicators/zone-trader-xau", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "goforexhub.com" }],
        destination: "https://www.goforexhub.com/:path*",
        permanent: true,
      },
    ];
  },
  // Il browser headless per il grafico Telegram non va incluso nel bundle: resta un pacchetto esterno,
  // e i suoi binari (bin/*.br, letti a runtime) vanno aggiunti a mano ai file della funzione.
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],
  outputFileTracingIncludes: {
    "/api/cron/smc-telegram": ["./node_modules/@sparticuz/chromium/bin/**"],
  },
};

export default nextConfig;
