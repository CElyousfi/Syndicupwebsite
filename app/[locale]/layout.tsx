import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { Messenger } from "@/components/messenger";
import { CtaBand, SiteFooter } from "@/components/site-chrome";
import { getContent, isLocale, LOCALES, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { MetaPixel } from "@/components/meta-pixel";
import { CookieConsent } from "@/components/cookie-consent";
import { MotionRoot } from "@/components/motion";
import "../globals.css";

const notoArabic = localFont({
  src: "../fonts/noto-sans-arabic-var.woff2",
  weight: "400 700",
  variable: "--font-arabic",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ecebe4",
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = getContent(locale);

  return {
    metadataBase: new URL(SITE.url),
    title: { default: c.home.metaTitle, template: `%s · ${SITE.name}` },
    description: c.home.metaDescription,
    applicationName: SITE.name,
    alternates: {
      canonical: `/${locale}`,
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "fr_MA",
      title: c.home.metaTitle,
      description: c.home.metaDescription,
      images: [{ url: "/brand/og-syndicup.jpg", width: 1200, height: 630, alt: "SyndicUp — le logiciel de syndic qui peut prouver" }],
      videos: [{ url: `${SITE.url}${SITE.proofLoop.mp4}`, width: SITE.proofLoop.width, height: SITE.proofLoop.height, type: "video/mp4" }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.home.metaTitle,
      description: c.home.metaDescription,
      images: ["/brand/og-syndicup.jpg"],
    },
    icons: {
      icon: [
        { url: "/brand/syndicup-icon.svg", type: "image/svg+xml" },
        { url: "/brand/favicon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/images/logo.png", sizes: "512x512", type: "image/png" },
      ],
      apple: { url: "/brand/apple-touch-icon.png", sizes: "180x180" },
    },
    formatDetection: { telephone: false },
    // Vérification du domaine dans le Business Manager de Meta (code fourni par Meta).
    ...(process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION
      ? { other: { "facebook-domain-verification": process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION } }
      : {}),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typed = locale as Locale;
  const c = getContent(typed);

  return (
    <html
      lang={typed}
      dir="ltr"
      className={`${GeistSans.variable} ${GeistMono.variable} ${notoArabic.variable}`}
    >
      {/* Les extensions de navigateur (ColorZilla, Grammarly…) posent leurs
          attributs sur <body> avant l'hydratation : on ignore ces écarts-là,
          et uniquement ceux-là — le reste de l'arbre reste vérifié. */}
      <body suppressHydrationWarning>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:z-100 focus:m-3 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          {c.common.skipToContent}
        </a>
        <MotionRoot />
        <SiteHeader locale={typed} c={c} />
        <main id="contenu">{children}</main>
        <CtaBand locale={typed} c={c} />
        <SiteFooter locale={typed} c={c} />
        <Messenger locale={typed} copy={c.messenger} faq={c.home.faqTabs} whatsappMessage={c.common.whatsappMessage} />
        <CookieConsent locale={typed} />
        <MetaPixel />
      </body>
    </html>
  );
}
