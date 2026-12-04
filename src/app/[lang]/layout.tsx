import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { GoldParticles } from "@/components/ui/GoldParticles";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { site } from "@/config/site";
import { loadBrandLogo, loadPage } from "@/lib/business";
import { getDictionary } from "@/lib/i18n";
import { locales } from "@/lib/locales";
import { fontVariables } from "../fonts";
import "../globals.css";

// Only /ms and /en exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { locale, dict } = await loadPage((await params).lang);
  const { title, description } = dict.meta;
  const logo = await loadBrandLogo();

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    // The business logo as the browser-tab icon; a new upload gets a new address.
    icons: { icon: logo ? `/brand-icon?v=${logo.version}` : "/images/icon.png" },
    alternates: {
      canonical: `/${locale}`,
      languages: { ms: "/ms", en: "/en", "x-default": "/ms" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: site.name,
      locale: locale === "ms" ? "ms_MY" : "en_MY",
      type: "website",
      images: [
        {
          // A new logo gets a new address, so apps do not keep showing the old picture.
          url: logo ? `/share-image?v=${logo.version}` : site.shareImage.src,
          width: site.shareImage.width,
          height: site.shareImage.height,
          alt: site.name,
        },
      ],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { locale } = getDictionary((await params).lang);

  return (
    <html lang={locale} className={fontVariables} data-scroll-behavior="smooth">
      <body>
        {/* Without JavaScript, show content that would otherwise wait to animate in. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
        <GoldParticles />
        {/* Visitor statistics. Counts only on the live domain, not on this computer. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id={site.umamiWebsiteId}
          data-domains={new URL(site.url).hostname}
        />
      </body>
    </html>
  );
}
