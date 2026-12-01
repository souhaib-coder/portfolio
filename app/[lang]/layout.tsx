import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MotionProvider } from "@/components/ui/motion-provider";
import { defaultLocale, hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/i18n/locale-provider";
import { getLocale } from "@/i18n/server";
import { getContent } from "@/lib/content";
import { getPersonJsonLd, serializeJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";
import "../globals.css";

// Self-hosted at build time; the width axis gives condensed headings from the same family.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font-archivo" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], display: "swap", variable: "--font-source-serif" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-plex-mono" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : defaultLocale;
  const { profile } = getContent(locale);
  const dict = getDictionary(locale);
  const title = `${profile.name} | ${profile.role}`;
  const description = `${profile.summary} ${dict.meta.siteDescription}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: `%s | ${profile.name}` },
    description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: siteConfig.url }],
    creator: profile.name,
    keywords: [profile.name, profile.role, ...profile.interests, "Portfolio", "ENSAJ", "Data Engineering", "AI"],
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", fr: "/fr", "x-default": `/${defaultLocale}` },
    },
    openGraph: {
      type: "profile",
      url: `/${locale}`,
      siteName: profile.name,
      title,
      description,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? ["en_US"] : ["fr_FR"],
      firstName: profile.firstName,
      lastName: profile.lastName,
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#121418" },
    { media: "(prefers-color-scheme: light)", color: "#fff1e5" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${archivo.variable} ${sourceSerif.variable} ${plexSans.variable} ${plexMono.variable}`}
      data-theme={DEFAULT_THEME}
      // The inline script may switch data-theme before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <div id="top" />
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-accent px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {dict.common.skipToContent}
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(getPersonJsonLd(locale)) }} />
        <LocaleProvider locale={locale}>
          <MotionProvider>
            <Navbar />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
          </MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
