import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { generateClientTokenFromReadWriteToken } from "@vercel/blob/client";
import { hasValidKey } from "@/lib/apiKeys";

export const dynamic = "force-dynamic";

const MAX_BYTES = 300 * 1024 * 1024; // 300 MB
const ALLOWED_TYPES = ["video/mp4", "image/jpeg"];
const TOKEN_TTL_MS = 60 * 60 * 1000; // 1 ora

// Caricamento diretto per video grandi: /api/media/upload passa per una funzione Vercel e si ferma a 4,5 MB,
// quindi qui il server NON riceve il file. Dopo aver controllato la chiave rilascia un token temporaneo che il
// client usa per caricare il file direttamente su Vercel Blob (put/upload di @vercel/blob/client).
//   POST /api/media/upload-token       Authorization: Bearer <stessa chiave di /api/media/upload>
//   corpo: {"filename": "...", "contentType": "video/mp4"}
//   risposta: {"clientToken": "...", "pathname": "reel/<casuale>-<filename>"}
// Il token vale 1 ora, solo per quel pathname, fino a 300 MB e solo per video/mp4 e image/jpeg.
export async function POST(req: NextRequest) {
  // Stesse chiavi di /api/media/upload: canale inglese (MEDIA_UPLOAD_API_KEY) e canale italiano (MEDIA_UPLOAD_API_KEY_IT).
  if (!hasValidKey(req, ["MEDIA_UPLOAD_API_KEY", "MEDIA_UPLOAD_API_KEY_IT"])) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "corpo JSON non valido" }, { status: 400 });
  }
  const { filename, contentType } = (body ?? {}) as { filename?: unknown; contentType?: unknown };
  if (typeof filename !== "string" || !filename.trim()) return NextResponse.json({ error: "campo 'filename' mancante" }, { status: 400 });
  if (typeof contentType !== "string" || !ALLOWED_TYPES.includes(contentType)) {
    return NextResponse.json({ error: `contentType non ammesso (ammessi: ${ALLOWED_TYPES.join(", ")})` }, { status: 400 });
  }

  // Nome file ripulito: niente percorsi, solo lettere, numeri, punto, trattino e underscore.
  const base = filename.split(/[\\/]/).pop() ?? "";
  const safe = base.normalize("NFKD").replace(/[^A-Za-z0-9._-]+/g, "_").replace(/^[._]+/, "").slice(-120);
  if (!safe) return NextResponse.json({ error: "filename non valido" }, { status: 400 });

  if (!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ error: "storage non configurato" }, { status: 503 });

  const pathname = `reel/${randomBytes(8).toString("hex")}-${safe}`;
  const clientToken = await generateClientTokenFromReadWriteToken({
    pathname,
    maximumSizeInBytes: MAX_BYTES,
    allowedContentTypes: ALLOWED_TYPES,
    validUntil: Date.now() + TOKEN_TTL_MS,
    addRandomSuffix: false,
    allowOverwrite: false,
  });

  return NextResponse.json({ clientToken, pathname });
}
