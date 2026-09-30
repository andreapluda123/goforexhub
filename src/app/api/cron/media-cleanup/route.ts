import { NextRequest, NextResponse } from "next/server";
import { list, del } from "@vercel/blob";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_AGE_MS = 72 * 3600 * 1000;

// Cancella dal Blob store i video caricati da /api/media/upload più vecchi di 72 ore.
//   Authorization: Bearer $CRON_SECRET (stesso schema delle altre cron)
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { blobs } = await list();
  const cutoff = Date.now() - MAX_AGE_MS;
  const expired = blobs.filter((b) => new Date(b.uploadedAt).getTime() < cutoff);
  if (expired.length) await del(expired.map((b) => b.url));

  return NextResponse.json({ deleted: expired.length, remaining: blobs.length - expired.length });
}
