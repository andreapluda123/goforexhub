"use client";

import { useState } from "react";
import Link from "next/link";
import type { QuizItem } from "@/lib/course/parse";
import { useProgress } from "./ProgressProvider";

interface QuizProps {
  items: QuizItem[];
  title: string;
  correctLabel: string;
  wrongLabel: string;
  resetLabel: string;
  course: string;
  lessonKey: string;
  locale: "it" | "en";
  loginHref: string;
  msg: { saved: string; fail: string; login: string; error: string; cert: string };
}

export default function Quiz({ items, title, correctLabel, wrongLabel, resetLabel, course, lessonKey, locale, loginHref, msg }: QuizProps) {
  const { loading, loggedIn, markDone } = useProgress();
  const [status, setStatus] = useState<{ kind: "saved" | "fail" | "error" | "cert"; text: string } | null>(null);
  const [picked, setPicked] = useState<Record<number, number>>({});

  // Invia le risposte al server: è lui a correggere e a decidere se la lezione è completata.
  async function submit(all: Record<number, number>) {
    if (!loggedIn) return;
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course, lesson: lessonKey, locale, answers: items.map((_, i) => all[i]) }),
      });
      const j = await res.json();
      if (!res.ok) return setStatus({ kind: "error", text: msg.error });
      if (j.passed) {
        markDone(course, lessonKey, j.score, j.total);
        setStatus(j.certificate ? { kind: "cert", text: msg.cert } : { kind: "saved", text: msg.saved });
      } else setStatus({ kind: "fail", text: msg.fail });
    } catch {
      setStatus({ kind: "error", text: msg.error });
    }
  }

  function choose(i: number, k: number) {
    const next = { ...picked, [i]: k };
    setPicked(next);
    if (Object.keys(next).length === items.length) void submit(next);
  }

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
                      onClick={() => choose(i, k)}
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
          <button type="button" onClick={() => { setPicked({}); setStatus(null); }} className="text-accent-2 hover:underline">{resetLabel}</button>
        </div>
      )}
      {done && status && (
        <p className={`mt-3 text-sm font-medium ${status.kind === "fail" || status.kind === "error" ? "text-amber-500" : "text-emerald-500"}`}>{status.text}</p>
      )}
      {done && !loading && !loggedIn && (
        <p className="mt-3 text-sm text-muted">
          {msg.login}{" "}
          <Link href={loginHref} className="text-accent-2 underline">→</Link>
        </p>
      )}
    </section>
  );
}
