import { ProductKey } from "@/data/products";
import { ZONE_TRADER_XAU_PINE } from "./zoneTraderXau";
import { INFINITY_SMC_3TP_PINE } from "./infinitySmc3tp";

// Il prodotto in vendita (chiave "zone-trader-xau", invariata per link e acquisti gia' registrati) e' dal 2026-11-19
// "Infinity SMC Liquidity Model · 3 TP". Chi ha comprato prima di quella data ha comprato VIDYA XAU M30 v4: continua a ricevere quello
// (vedi purchaseVersion in verifyPurchase.ts).
export const PRODUCT_SOURCES: Record<ProductKey, string> = {
  "zone-trader-xau": INFINITY_SMC_3TP_PINE,
};

export const LEGACY_SOURCES: Record<ProductKey, string> = {
  "zone-trader-xau": ZONE_TRADER_XAU_PINE,
};

export type PurchaseVersion = "current" | "legacy";
export const sourceFor = (key: ProductKey, version: PurchaseVersion): string => (version === "legacy" ? LEGACY_SOURCES[key] : PRODUCT_SOURCES[key]);
export const fileNameFor = (key: ProductKey, version: PurchaseVersion): string => (version === "legacy" ? `${key}.pine` : "infinity-smc-3tp.pine");
