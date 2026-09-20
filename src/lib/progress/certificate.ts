import { createHmac, timingSafeEqual } from "node:crypto";
import type { CourseId } from "@/data/course";
import { isCourse } from "./store";

// Attestato verificabile senza database: i dati (nome pubblico, corso, data, numero di lezioni) sono firmati con HMAC.
export interface CertData {
  u: string; // username pubblico
  c: CourseId;
  d: string; // data di rilascio yyyy-mm-dd
  n: number; // lezioni completate
}

const secret = () => process.env.CERT_SECRET || process.env.CRON_SECRET || "dev-secret";
const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64url");

export function makeToken(d: CertData): string {
  const payload = b64(JSON.stringify(d));
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url").slice(0, 32);
  return `${payload}.${sig}`;
}

export function verifyToken(token: string): CertData | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = createHmac("sha256", secret()).update(payload).digest("base64url").slice(0, 32);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const d = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as CertData;
    if (!d || typeof d.u !== "string" || !isCourse(d.c) || typeof d.d !== "string" || typeof d.n !== "number") return null;
    return d;
  } catch {
    return null;
  }
}

export function shortId(token: string): string {
  return token.split(".")[1].slice(0, 10).toUpperCase();
}
