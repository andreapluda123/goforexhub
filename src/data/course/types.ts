export interface CBlock {
  h: string;
  p?: string[];
  ul?: string[];
  code?: string;
  note?: string;
}

export interface Lesson {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  // Formato "classico" a blocchi (corsi vecchi)...
  blocks: CBlock[];
  // ...oppure testo lungo in mini-markdown (vedi src/lib/course/parse.ts).
  body?: string;
}

export interface CourseModule {
  title: string;
  summary: string;
  lessons: Lesson[];
}

// Crea una lezione a partire dal testo lungo; i minuti di lettura si calcolano dalle parole.
export function lesson(slug: string, title: string, summary: string, body: string): Lesson {
  const words = body.split(/\s+/).filter(Boolean).length;
  return { slug, title, summary, minutes: Math.max(5, Math.round(words / 190)), blocks: [], body };
}
