import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { path, type RouteKey } from "@/i18n/routes";
import { parseBody, type Node } from "@/lib/course/parse";
import { TOOL_SLUGS, type ToolKey } from "@/data/toolSlugs";
import { GUIDE_SLUGS, type GuideKey } from "@/data/guideSlugs";
import { COURSE_IDS, coursePath, type CourseId } from "@/data/course";
import Quiz from "./Quiz";
import { PROGRESS_UI } from "@/data/progressUi";
import TradingViewWidget from "./TradingViewWidget";
import YouTubeLesson from "./YouTubeLesson";

const CALLOUT = {
  tip: { it: "Consiglio", en: "Tip", cls: "border-sky-500/40 bg-sky-500/5" },
  warning: { it: "Attenzione", en: "Watch out", cls: "border-amber-500/50 bg-amber-500/5" },
  example: { it: "Esempio", en: "Example", cls: "border-emerald-500/40 bg-emerald-500/5" },
  key: { it: "Da ricordare", en: "Key idea", cls: "border-accent/50 bg-accent/5" },
} as const;

const QUIZ_UI = {
  it: { title: "Metti alla prova quello che hai imparato", ok: "Giusto!", ko: "Non proprio.", reset: "Riprova" },
  en: { title: "Test what you've learned", ok: "Correct!", ko: "Not quite.", reset: "Try again" },
};

function href(target: string, locale: Locale, course: CourseId): string | null {
  const [kind, key] = target.split(":");
  if (kind === "tool" && key in TOOL_SLUGS) return path("strumenti", locale, `/${TOOL_SLUGS[key as ToolKey][locale]}`);
  if (kind === "guide" && key in GUIDE_SLUGS) return path("guide", locale, `/${GUIDE_SLUGS[key as GuideKey][locale]}`);
  if (kind === "page" && ["calendario", "news", "community", "guide", "strumenti", "analisi", "broker-partner", "segnali-telegram"].includes(key)) return path(key as RouteKey, locale);
  if (kind === "lesson") return coursePath(course, locale, key);
  if (kind === "course" && (COURSE_IDS as string[]).includes(key)) return coursePath(key as CourseId, locale);
  if (kind === "lessonof") {
    const [c, l] = key.split("/");
    return coursePath(c as CourseId, locale, l);
  }
  return null;
}

function Inline({ text, locale, course }: { text: string; locale: Locale; course: CourseId }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="text-foreground">{p.slice(2, -2)}</strong>;
        if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const h = href(m[2], locale, course);
          return h ? (
            <Link key={i} href={h} className="text-accent-2 underline underline-offset-2 hover:opacity-80">{m[1]}</Link>
          ) : (
            <span key={i}>{m[1]}</span>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

function Block({ n, locale, course }: { n: Node; locale: Locale; course: CourseId }) {
  const I = (text: string) => <Inline text={text} locale={locale} course={course} />;
  switch (n.t) {
    case "h2":
      return <h2 id={n.id} className="mb-3 mt-10 scroll-mt-24 text-2xl font-semibold">{n.text}</h2>;
    case "h3":
      return <h3 className="mb-2 mt-6 text-lg font-semibold">{n.text}</h3>;
    case "p":
      return <p className="mb-4 leading-relaxed text-muted">{I(n.text)}</p>;
    case "ul":
      return <ul className="mb-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">{n.items.map((x) => <li key={x}>{I(x)}</li>)}</ul>;
    case "ol":
      return <ol className="mb-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted">{n.items.map((x) => <li key={x}>{I(x)}</li>)}</ol>;
    case "callout": {
      const c = CALLOUT[n.kind];
      return (
        <aside className={`my-5 rounded-xl border p-4 ${c.cls}`}>
          <p className="mb-1 text-sm font-semibold">{n.title || c[locale]}</p>
          {n.paras.map((x) => <p key={x} className="mb-2 text-sm leading-relaxed text-muted last:mb-0">{I(x)}</p>)}
        </aside>
      );
    }
    case "table":
      return (
        <div className="my-5 overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-sm">
            <thead>
              <tr>{n.head.map((h) => <th key={h} className="border-b border-border px-3 py-2 font-semibold">{I(h)}</th>)}</tr>
            </thead>
            <tbody>
              {n.rows.map((r, i) => (
                <tr key={i} className="odd:bg-surface-2/50">
                  {r.map((c, k) => <td key={k} className="border-b border-border/60 px-3 py-2 text-muted">{I(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "widget":
      return (
        <TradingViewWidget
          kind={n.kind}
          symbol={n.symbol}
          interval={n.interval}
          studies={n.studies}
          locale={locale}
          caption={n.caption}
          credit={locale === "it" ? "Grafico fornito da TradingView." : "Chart provided by TradingView."}
        />
      );
    case "video":
      return (
        <YouTubeLesson
          id={n.id}
          caption={n.caption}
          vertical={n.vertical}
          labels={locale === "it"
            ? { play: "Guarda la lezione video", privacy: "Il video si carica da YouTube solo quando lo avvii.", open: "Apri su YouTube" }
            : { play: "Watch the video lesson", privacy: "The video only loads from YouTube when you start it.", open: "Open on YouTube" }}
        />
      );
    case "code":
      return <pre className="my-5 overflow-x-auto rounded-lg border border-border bg-surface-2 p-4 text-xs leading-relaxed"><code>{n.text}</code></pre>;
  }
}

export function lessonToc(body: string) {
  return parseBody(body).toc;
}

export default function LessonBody({ body, locale, course, lessonKey }: { body: string; locale: Locale; course: CourseId; lessonKey: string }) {
  const parsed = parseBody(body);
  return (
    <>
      {parsed.nodes.map((n, i) => <Block key={i} n={n} locale={locale} course={course} />)}
      {parsed.quiz.length > 0 && (
        <Quiz
          items={parsed.quiz}
          title={QUIZ_UI[locale].title}
          correctLabel={QUIZ_UI[locale].ok}
          wrongLabel={QUIZ_UI[locale].ko}
          resetLabel={QUIZ_UI[locale].reset}
          course={course}
          lessonKey={lessonKey}
          locale={locale}
          loginHref={`${path("login", locale)}?next=${encodeURIComponent(coursePath(course, locale, lessonKey))}`}
          msg={{ saved: PROGRESS_UI[locale].quizSaved, fail: PROGRESS_UI[locale].quizFail, login: PROGRESS_UI[locale].quizLogin, error: PROGRESS_UI[locale].quizError, cert: PROGRESS_UI[locale].quizCert }}
        />
      )}
    </>
  );
}
