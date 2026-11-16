// Avvisa Bing, Yandex e gli altri motori che aderiscono a IndexNow degli indirizzi del sito (quelli della sitemap).
// Uso (dopo un deploy):  npx tsx scripts/seo/indexnow.mts
// La chiave e' il nome del file .txt in public/ (deve rispondere su https://www.goforexhub.com/<chiave>.txt).
import { readdirSync } from "node:fs";

const host = "www.goforexhub.com";
const key = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace(".txt", "");
if (!key) throw new Error("file chiave non trovato in public/");

const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`${urls.length} indirizzi nella sitemap`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log("IndexNow:", res.status, res.status === 200 || res.status === 202 ? "accettato" : await res.text());
