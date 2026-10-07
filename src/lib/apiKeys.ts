import { createHash, timingSafeEqual } from "crypto";

// Verifica la chiave "Authorization: Bearer ..." di una richiesta contro una o piu' variabili d'ambiente.
// Ogni progetto che usa il sito ha la PROPRIA chiave (es. MEDIA_UPLOAD_API_KEY per il canale inglese,
// MEDIA_UPLOAD_API_KEY_IT per quello italiano): si puo' revocare una senza toccare le altre.
// Il confronto e' a tempo costante (sull'hash), per non rivelare nulla con i tempi di risposta.
const digest = (s: string) => createHash("sha256").update(s).digest();

export function hasValidKey(req: Request, envNames: string[]): boolean {
  const header = req.headers.get("authorization") ?? "";
  if (!header.startsWith("Bearer ")) return false;
  const given = digest(header.slice(7));
  let ok = false;
  for (const name of envNames) {
    const secret = process.env[name];
    if (secret && timingSafeEqual(given, digest(secret))) ok = true; // non esce al primo: tempo uniforme
  }
  return ok;
}
