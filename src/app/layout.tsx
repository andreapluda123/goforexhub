import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIAssistant from "@/components/AIAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.goforexhub.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GoForexHub — Calendario Economico, News Forex e Community di Trading",
    template: "%s | GoForexHub",
  },
  description:
    "Calendario economico in tempo reale, news forex aggiornate e la community italiana dove i trader condividono analisi, segnali e trade idea. Segnali gratuiti su Telegram.",
  keywords: [
    "calendario economico forex",
    "news forex tempo reale",
    "forum trading",
    "segnali forex gratis",
    "analisi forex",
    "forexfactory italiano",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "GoForexHub",
    title: "GoForexHub — Calendario Economico, News Forex e Community di Trading",
    description:
      "Calendario economico live, news forex e community di trading. Segnali gratuiti su Telegram.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "GoForexHub — Calendario Economico e Community Forex",
    description: "Calendario economico live, news forex e community di trading italiana.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GoForexHub",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/community?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {adsenseId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <AIAssistant />
      </body>
    </html>
  );
}
