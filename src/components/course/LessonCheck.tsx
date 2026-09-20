"use client";

import { Check } from "lucide-react";
import { useProgress } from "./ProgressProvider";

// Spunta accanto a una lezione dell'elenco, se l'utente l'ha completata.
export function LessonCheck({ course, lesson, label }: { course: string; lesson: string; label: string }) {
  const { progress } = useProgress();
  if (!progress[course]?.[lesson]) return null;
  return (
    <span title={label} aria-label={label} className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
      <Check size={12} />
    </span>
  );
}

// Barra di avanzamento del corso, con il collegamento all'attestato quando è completo.
export function CourseProgressBar({
  course,
  total,
  labels,
  certHref,
  loginHref,
}: {
  course: string;
  total: number;
  labels: Record<string, string>;
  certHref: string;
  loginHref: string;
}) {
  const { loading, loggedIn, progress, certs } = useProgress();
  if (loading) return null;
  if (!loggedIn) {
    return (
      <div className="card mt-6 p-4 text-sm">
        <p className="font-semibold">{labels.loginTitle}</p>
        <p className="mt-1 text-muted">{labels.loginText}</p>
        <a href={loginHref} className="mt-3 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">
          {labels.loginCta}
        </a>
      </div>
    );
  }
  const done = Object.keys(progress[course] ?? {}).length;
  const pct = Math.min(100, Math.round((done / total) * 100));
  const hasCert = Boolean(certs[course]);
  return (
    <div className="card mt-6 p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">{labels.courseProgress}</span>
        <span className="text-muted">
          {done} {labels.of} {total} {labels.lessonsDone}
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      {hasCert ? (
        <a href={certHref} className="mt-3 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">
          {labels.certCta}
        </a>
      ) : (
        <p className="mt-2 text-xs text-muted">{labels.certLocked}</p>
      )}
    </div>
  );
}

// Etichetta "lezione completata" in cima a una lezione.
export function LessonBadge({ course, lesson, label }: { course: string; lesson: string; label: string }) {
  const { progress } = useProgress();
  const r = progress[course]?.[lesson];
  if (!r) return null;
  return (
    <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-500">
      <Check size={12} /> {label} ({r.s}/{r.t})
    </span>
  );
}
