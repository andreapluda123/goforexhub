"use client";

import { useEffect, useState } from "react";
import { Quote } from "@/types";

export default function LiveTicker({ initial }: { initial: Quote[] }) {
  const [quotes, setQuotes] = useState<Quote[]>(initial);

  useEffect(() => {
    const poll = async () => {
      try {
        const res = await fetch("/api/quotes");
        const data = await res.json();
        if (data?.quotes) setQuotes(data.quotes);
      } catch {
        // mantieni gli ultimi dati validi in caso di errore di rete
      }
    };
    const interval = setInterval(poll, 25000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-x-auto scrollbar-thin border-b border-border bg-surface">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-2.5 text-sm">
        {quotes.map((q) => {
          const up = q.changePct >= 0;
          return (
            <div key={q.symbol} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
              <span className="font-semibold">{q.symbol}</span>
              <span className="text-muted">{q.price.toFixed(q.symbol.includes("JPY") ? 2 : 4)}</span>
              <span className={up ? "text-accent" : "text-danger"}>
                {up ? "▲" : "▼"} {Math.abs(q.changePct).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
