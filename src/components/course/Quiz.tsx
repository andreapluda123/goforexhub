"use client";

import { useState } from "react";
import type { QuizItem } from "@/lib/course/parse";

export default function Quiz({ items, title, correctLabel, wrongLabel, resetLabel }: { items: QuizItem[]; title: string; correctLabel: string; wrongLabel: string; resetLabel: string }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const score = items.filter((it, i) => picked[i] === it.answer).length;
  const done = Object.keys(picked).length === items.length;

  return (
    <section className="card mt-8 p-5">
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <div className="space-y-6">
        {items.map((it, i) => {
          const sel = picked[i];
          return (
            <div key={it.q}>
              <p className="font-medium">{i + 1}. {it.q}</p>
              <div className="mt-2 grid gap-2">
                {it.options.map((o, k) => {
                  const chosen = sel !== undefined;
                  const right = k === it.answer;
                  const cls = !chosen
                    ? "border-border hover:border-accent-2"
                    : right
                      ? "border-emerald-500 bg-emerald-500/10"
                      : sel === k
                        ? "border-red-500 bg-red-500/10"
                        : "border-border opacity-70";
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={chosen}
                      onClick={() => setPicked((p) => ({ ...p, [i]: k }))}
                      className={`rounded-lg border px-3 py-2 text-left text-sm transition ${cls}`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
              {sel !== undefined && (
                <p className="mt-2 text-sm text-muted">
                  <strong>{sel === it.answer ? correctLabel : wrongLabel}</strong> {it.explain}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {done && (
        <div className="mt-5 flex items-center justify-between rounded-lg bg-surface-2 p-3 text-sm">
          <span className="font-semibold">{score} / {items.length}</span>
          <button type="button" onClick={() => setPicked({})} className="text-accent-2 hover:underline">{resetLabel}</button>
        </div>
      )}
    </section>
  );
}
