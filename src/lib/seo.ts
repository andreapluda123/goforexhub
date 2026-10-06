// Utilità SEO per titoli e descrizioni: i risultati di ricerca mostrano ~60 caratteri di titolo e ~155 di
// descrizione, il resto viene tagliato (o riscritto da Google). Qui si accorcia in modo pulito, senza
// spezzare le parole, mantenendo la parte più importante all'inizio.

export const BRAND = "GoForexHub";
const SUFFIX = ` | ${BRAND}`;
const TITLE_MAX = 62; // titolo completo, suffisso compreso

function clipAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return `${(sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:.\-–—(]+$/, "")}…`;
}

// Titolo per i motori di ricerca, suffisso del brand incluso. Se il titolo è troppo lungo si tiene la parte
// prima dei due punti ("Introduzione al trading algoritmico: cos'è e cosa richiede" -> "Introduzione al
// trading algoritmico") e, se ancora lungo, si taglia a fine parola. Il titolo completo resta nell'H1.
export function seoTitle(title: string, opts: { brand?: boolean } = {}): string {
  const t = title.trim().replace(/\s*\|\s*GoForexHub\s*$/i, "");
  // Senza marchio (titoli lunghi come quelli degli articoli): tutto lo spazio al titolo.
  if (opts.brand === false) return t.length <= TITLE_MAX ? t : clipAtWord(t, TITLE_MAX);
  if (t.length + SUFFIX.length <= TITLE_MAX) return t + SUFFIX;
  const head = t.split(/:\s|\s[—–]\s/)[0];
  if (head.length >= 28 && head.length + SUFFIX.length <= TITLE_MAX) return head + SUFFIX;
  const room = TITLE_MAX - SUFFIX.length;
  if (t.length <= TITLE_MAX) return t; // senza suffisso, ma intero
  return clipAtWord(head.length >= 28 ? head : t, room) + SUFFIX;
}

// Descrizione: al massimo ~158 caratteri, tagliata a fine parola.
export function clipDesc(desc: string, max = 158): string {
  return clipAtWord(desc.trim().replace(/\s+/g, " "), max);
}

// Descrizione troppo breve: si aggiunge un completamento utile (mai oltre il limite).
export function padDesc(desc: string, extra: string, min = 90): string {
  const d = desc.trim();
  return d.length >= min ? clipDesc(d) : clipDesc(`${d.replace(/[.\s]+$/, "")}. ${extra}`);
}

// Immagine social (route opengraph-image): le pagine che definiscono un proprio `openGraph` non ereditano
// quella del layout, quindi la indicano esplicitamente. Per gli articoli c'è un'immagine con il loro titolo.
export function ogImages(locale: string, subpath = "") {
  return [{ url: `/${locale}${subpath}/opengraph-image`, width: 1200, height: 630, alt: BRAND }];
}
