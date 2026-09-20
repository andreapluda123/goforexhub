"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface State {
  loading: boolean;
  loggedIn: boolean;
  progress: Record<string, Record<string, { s: number; t: number; at: string }>>;
  certs: Record<string, string>;
  markDone: (course: string, lesson: string, s: number, t: number) => void;
}

const Ctx = createContext<State>({ loading: true, loggedIn: false, progress: {}, certs: {}, markDone: () => {} });

export function useProgress() {
  return useContext(Ctx);
}

// Carica una volta lo stato dei progressi dell'utente e lo condivide con gli indicatori della pagina.
export default function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [st, setSt] = useState<Omit<State, "markDone">>({ loading: true, loggedIn: false, progress: {}, certs: {} });

  useEffect(() => {
    let active = true;
    fetch("/api/progress", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => active && setSt({ loading: false, loggedIn: Boolean(j.loggedIn), progress: j.progress ?? {}, certs: j.certs ?? {} }))
      .catch(() => active && setSt((s) => ({ ...s, loading: false })));
    return () => {
      active = false;
    };
  }, []);

  const markDone = (course: string, lesson: string, s: number, t: number) =>
    setSt((cur) => ({
      ...cur,
      progress: { ...cur.progress, [course]: { ...(cur.progress[course] ?? {}), [lesson]: { s, t, at: new Date().toISOString().slice(0, 10) } } },
    }));

  return <Ctx.Provider value={{ ...st, markDone }}>{children}</Ctx.Provider>;
}
