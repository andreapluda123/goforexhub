import { getForexNews } from "@/lib/providers/news";
import AdSlot from "@/components/AdSlot";
import type { Metadata } from "next";
import { Locale, isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/i18n/routes";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const meta =
    locale === "en"
      ? { title: "Live Forex News: Currencies and Gold", description: "The latest forex, currency, gold and central bank news, updated in real time." }
      : { title: "News Forex in Tempo Reale: Valute e Oro", description: "Le ultime notizie sui mercati forex, valute, oro e banche centrali, aggiornate in tempo reale." };

  return { ...meta, alternates: alternates("news", locale) };
}

export const revalidate = 120;

function timeAgo(iso: string, dict: ReturnType<typeof getDictionary>) {
  const diffMin = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (diffMin < 60) return `${diffMin} ${dict.news.minAgo}`;
  const diffH = Math.round(diffMin / 60);
  if (diffH < 24) return `${diffH} ${dict.news.hAgo}`;
  return `${Math.round(diffH / 24)} ${dict.news.dAgo}`;
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const { items, live } = await getForexNews();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <BreadcrumbLd locale={locale} routeKey="news" />
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{dict.news.title}</h1>
        <p className="mt-1 text-sm text-muted">{live ? dict.news.liveNote : dict.news.fallbackNote}</p>
      </div>

      <div className="space-y-4">
        {items.map((n, idx) => (
          <div key={n.id}>
            <a
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card block p-4 transition hover:border-accent-2"
            >
              <div className="mb-2 flex items-center gap-2 text-xs text-muted">
                <span className="rounded bg-surface-2 px-1.5 py-0.5 font-mono">{n.related}</span>
                <span>{n.source}</span>
                <span>·</span>
                <span>{timeAgo(n.publishedAt, dict)}</span>
              </div>
              <h2 className="font-semibold hover:text-accent-2">{n.headline}</h2>
              {n.summary && <p className="mt-1 text-sm text-muted line-clamp-2">{n.summary}</p>}
            </a>
            {idx === 3 && (
              <div className="mt-4">
                <AdSlot slot="4444444444" className="min-h-[100px]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
