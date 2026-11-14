"use client";

import { useState } from "react";
import { Play } from "lucide-react";

// Video di YouTube dentro una lezione. Per rispetto della privacy il video NON viene caricato finche' l'utente
// non lo avvia (nessun cookie e nessuna richiesta a YouTube prima del clic) e poi usa il dominio "nocookie".
export default function YouTubeLesson({ id, caption, vertical, labels }: { id: string; caption: string; vertical: boolean; labels: { play: string; privacy: string; open: string } }) {
  const [playing, setPlaying] = useState(false);
  const frame = vertical ? "aspect-[9/16] max-w-[320px]" : "aspect-video max-w-3xl";
  return (
    <figure className="my-6">
      <div className={`relative mx-auto w-full overflow-hidden rounded-xl border border-border bg-surface-2 ${frame}`}>
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
            title={caption || "Video"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center"
            style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand) 22%, var(--surface-2)), color-mix(in srgb, var(--accent) 14%, var(--surface-2)))" }}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-black shadow-lg shadow-accent/30 transition group-hover:scale-105">
              <Play size={28} fill="currentColor" />
            </span>
            <span className="text-sm font-semibold">{labels.play}</span>
            <span className="max-w-xs text-[11px] leading-snug text-muted">{labels.privacy}</span>
          </button>
        )}
      </div>
      <figcaption className="mx-auto mt-2 max-w-3xl text-center text-xs text-muted">
        {caption ? <>{caption} · </> : null}
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">{labels.open}</a>
      </figcaption>
    </figure>
  );
}
