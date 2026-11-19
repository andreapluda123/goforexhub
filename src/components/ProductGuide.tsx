import { Locale } from "@/i18n/config";
import { GUIDE, type GuideSection } from "@/data/productGuide";
import { GUIDE_SMC } from "@/data/productGuideSmc";
import CopyCodeBlock from "@/components/CopyCodeBlock";

const INSTALL_IDS = new Set(["installazione", "install"]);

const LABELS: Record<Locale, { code: string; codeIntro: string; copy: string; copied: string; download: string; goCode: string }> = {
  it: { code: "Il tuo codice", codeIntro: "Copia tutto il codice qui sotto e incollalo nel Pine Editor (passo 6).", copy: "Copia codice", copied: "Copiato!", download: "Scarica file .pine", goCode: "Vai al codice" },
  en: { code: "Your code", codeIntro: "Copy all the code below and paste it into the Pine Editor (step 6).", copy: "Copy code", copied: "Copied!", download: "Download .pine file", goCode: "Go to the code" },
};

function Body({ s }: { s: GuideSection }) {
  return (
    <>
      {s.intro?.map((p) => (
        <p key={p} className="mt-3 text-sm leading-relaxed text-muted">{p}</p>
      ))}
      {s.steps && (
        <ol className="mt-4 list-decimal space-y-4 pl-5 text-sm">
          {s.steps.map((st) => (
            <li key={st.t}>
              <p className="font-medium">{st.t}</p>
              <p className="mt-0.5 leading-relaxed text-muted">{st.d}</p>
            </li>
          ))}
        </ol>
      )}
      {s.bullets && (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          {s.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {s.rows && s.rowHeads && (
        <div className="card mt-4 overflow-x-auto p-0">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-xs text-muted">
              <tr className="border-b border-border">
                {s.rowHeads.map((h) => (
                  <th key={h} className="px-3 py-2 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.rows.map((r, i) => {
                const cols = s.rowHeads!.length;
                const isGroup = cols === 3 && r.b === "" && r.c === "";
                return isGroup ? (
                  <tr key={`${r.a}-${i}`} className="border-b border-border bg-surface-2">
                    <td colSpan={cols} className="px-3 py-2 text-xs font-semibold uppercase tracking-wide">{r.a}</td>
                  </tr>
                ) : (
                  <tr key={`${r.a}-${i}`} className="border-b border-border align-top last:border-0">
                    <td className="px-3 py-2 font-medium">{r.a}</td>
                    <td className="px-3 py-2 text-muted">{r.b}</td>
                    {cols === 3 && <td className="px-3 py-2 text-muted">{r.c}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {s.note && <p className="mt-4 rounded-lg border border-border bg-black/5 p-3 text-xs leading-relaxed text-muted dark:bg-white/5">{s.note}</p>}
    </>
  );
}

// Guida completa mostrata dopo il pagamento: cosa fa l'indicatore, legenda, installazione (con il codice incluso nel punto
// giusto), avvisi, esempio con numeri, tutte le impostazioni e risoluzione dei problemi.
export default function ProductGuide({ locale, code, downloadUrl, legacy = false }: { locale: Locale; code: string; downloadUrl: string; legacy?: boolean }) {
  // legacy: chi ha comprato prima del 2026-11-19 ha comprato VIDYA XAU M30 v4 e continua a vedere la sua guida
  const g = (legacy ? GUIDE : GUIDE_SMC)[locale];
  const l = LABELS[locale];
  return (
    <div>
      <section className="card mt-6 p-5">
        <h2 className="text-lg font-semibold">{g.quickTitle}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          {g.quick.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <a href="#codice" className="mt-4 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:opacity-90">{l.goCode}</a>
      </section>

      <nav aria-label={g.tocTitle} className="mt-6 text-sm">
        <p className="font-medium">{g.tocTitle}</p>
        <ul className="mt-2 space-y-1 text-accent-2">
          {g.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="hover:underline">{s.title}</a>
            </li>
          ))}
          <li><a href="#codice" className="hover:underline">{l.code}</a></li>
        </ul>
      </nav>

      {g.sections.map((s) => (
        <div key={s.id}>
          {s.collapsed ? (
            <details id={s.id} className="mt-10 scroll-mt-24">
              <summary className="cursor-pointer text-lg font-semibold">{s.title}</summary>
              <Body s={s} />
            </details>
          ) : (
            <section id={s.id} className="mt-10 scroll-mt-24">
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <Body s={s} />
            </section>
          )}
          {INSTALL_IDS.has(s.id) && (
            <section id="codice" className="mt-8 scroll-mt-24">
              <h3 className="text-base font-semibold">{l.code}</h3>
              <p className="mt-1 text-sm text-muted">{l.codeIntro}</p>
              <div className="mt-3">
                <CopyCodeBlock code={code} copyLabel={l.copy} copiedLabel={l.copied} />
              </div>
              <a href={downloadUrl} className="mt-4 inline-block rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:border-accent-2">
                {l.download}
              </a>
            </section>
          )}
        </div>
      ))}

      <section className="mt-10 rounded-lg border border-amber-500/40 bg-amber-500/5 p-4">
        <h2 className="font-semibold">{g.disclaimerTitle}</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
          {g.disclaimer.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
