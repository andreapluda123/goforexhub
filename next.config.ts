import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Il browser headless per il grafico Telegram non va incluso nel bundle: resta un pacchetto esterno,
  // e i suoi binari (bin/*.br, letti a runtime) vanno aggiunti a mano ai file della funzione.
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],
  outputFileTracingIncludes: {
    "/api/cron/smc-telegram": ["./node_modules/@sparticuz/chromium/bin/**"],
  },
};

export default nextConfig;
