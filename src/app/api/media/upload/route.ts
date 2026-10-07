import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { put } from "@vercel/blob";
import { hasValidKey } from "@/lib/apiKeys";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_BYTES = 50 * 1024 * 1024; // 50 MB

// Upload privato (chiave dedicata, mai riusata altrove) per file che devono restare fuori dal
// sito: ottiene un URL pubblico su Vercel Blob (nome casuale, non collegato/indicizzato da
// nessuna pagina di goforexhub.com) da dare in pasto a strumenti esterni come Buffer.
export async function POST(req: NextRequest) {
  // Una chiave per progetto: canale inglese (MEDIA_UPLOAD_API_KEY) e canale italiano (MEDIA_UPLOAD_API_KEY_IT).
  if (!hasValidKey(req, ["MEDIA_UPLOAD_API_KEY", "MEDIA_UPLOAD_API_KEY_IT"])) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "campo 'file' mancante" }, { status: 400 });
  if (file.type !== "video/mp4") return NextResponse.json({ error: "solo video/mp4" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "file troppo grande (max 50MB)" }, { status: 400 });

  const name = randomBytes(16).toString("hex"); // 32 caratteri, imprevedibile
  const blob = await put(`${name}.mp4`, file, {
    access: "public",
    contentType: "video/mp4",
    addRandomSuffix: false,
  });

  return NextResponse.json({ url: blob.url });
}
