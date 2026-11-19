import { ProductKey } from "@/data/products";
import { INFINITY_SMC_3TP_PINE } from "./infinitySmc3tp";

// Il prodotto in vendita (chiave "zone-trader-xau", invariata per link e prodotto Stripe) e' "Infinity SMC Liquidity Model · 3 TP".
export const PRODUCT_SOURCES: Record<ProductKey, string> = {
  "zone-trader-xau": INFINITY_SMC_3TP_PINE,
};

export const PRODUCT_FILE_NAMES: Record<ProductKey, string> = {
  "zone-trader-xau": "infinity-smc-3tp.pine",
};
