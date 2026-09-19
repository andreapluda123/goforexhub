"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  kind: "chart" | "crossrates";
  symbol?: string;
  interval?: string;
  studies?: string[];
  locale: "it" | "en";
  caption: string;
  credit: string;
}

// Widget gratuiti di TradingView (dati e grafico reali, interattivi: si possono usare anche gli strumenti di disegno).
// Il caricamento parte solo quando il grafico entra nello schermo, per non appesantire la pagina.
export default function TradingViewWidget({ kind, symbol = "FX:EURUSD", interval = "60", studies = [], locale, caption, credit }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!visible || !el) return;
    let theme: "dark" | "light" = "dark";
    try {
      const t = document.documentElement.getAttribute("data-theme");
      theme = t === "light" ? "light" : t === "dark" ? "dark" : window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    } catch {
      // resta il tema scuro
    }
    el.innerHTML = "";
    // Il widget di TradingView sovrascrive lo stile del proprio contenitore: teniamo l'altezza sul div esterno.
    const container = document.createElement("div");
    container.className = "tradingview-widget-container";
    container.style.height = "100%";
    container.style.width = "100%";
    const inner = document.createElement("div");
    inner.className = "tradingview-widget-container__widget";
    inner.style.height = "100%";
    inner.style.width = "100%";
    container.appendChild(inner);
    el.appendChild(container);

    const script = document.createElement("script");
    script.async = true;
    if (kind === "chart") {
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
      script.text = JSON.stringify({
        autosize: true,
        symbol,
        interval,
        timezone: locale === "it" ? "Europe/Rome" : "Etc/UTC",
        theme,
        style: "1",
        locale: locale === "it" ? "it" : "en",
        allow_symbol_change: true,
        hide_side_toolbar: false,
        withdateranges: true,
        studies,
        support_host: "https://www.tradingview.com",
      });
    } else {
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-forex-cross-rates.js";
      script.text = JSON.stringify({
        width: "100%",
        height: "100%",
        currencies: ["EUR", "USD", "JPY", "GBP", "CHF", "AUD", "CAD", "NZD"],
        isTransparent: true,
        colorTheme: theme,
        locale: locale === "it" ? "it" : "en",
      });
    }
    container.appendChild(script);
  }, [visible, kind, symbol, interval, studies, locale]);

  const height = kind === "chart" ? 520 : 420;
  return (
    <figure className="my-6">
      <div ref={box} className="overflow-hidden rounded-xl border border-border bg-surface" style={{ height }}>
        {!visible && <div className="flex h-full items-center justify-center text-sm text-muted">TradingView…</div>}
      </div>
      <figcaption className="mt-2 text-sm leading-relaxed text-muted">
        {caption}{" "}
        <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-accent-2 hover:underline">
          {credit}
        </a>
      </figcaption>
    </figure>
  );
}
