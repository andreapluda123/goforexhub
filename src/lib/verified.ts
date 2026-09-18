// Gli utenti verificati sono identificati per ID (non per username) tramite la
// variabile d'ambiente VERIFIED_USER_IDS, così nessuno può impersonarli
// scegliendo lo stesso nome.
export function isVerified(authorId: string | null | undefined): boolean {
  if (!authorId) return false;
  const ids = (process.env.VERIFIED_USER_IDS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return ids.includes(authorId);
}
