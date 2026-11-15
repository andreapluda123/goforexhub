// Chiave pubblica VAPID (e' pubblica per definizione): serve al service worker per rinnovare da solo l'iscrizione del dispositivo.
export const dynamic = "force-static";
export function GET() {
  return new Response(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "", { headers: { "Content-Type": "text/plain", "Cache-Control": "public, max-age=3600" } });
}
