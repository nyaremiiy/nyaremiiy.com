import type { Metadata, Viewport } from "next";
import { getDictionary } from "@/src/i18n";
import { profile, siteUrl } from "@/src/data/profile";

type PageMeta = { path: string; title: string; description: string; type?: "website" | "profile" };

/** Metadata for one page; Open Graph / Twitter cards reuse the same title and description. */
export function buildPageMetadata({ path, title, description, type = "website" }: PageMeta): Metadata {
  const t = getDictionary();
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      // one language only: still declare it so search engines don't guess the locale
      languages: { "uk-UA": path, "x-default": path },
      // plain-Markdown site summary for AI assistants (GEO)
      types: { "text/plain": "/llms.txt" },
    },
    openGraph: {
      type,
      url: path,
      siteName: profile.name,
      title,
      description,
      locale: t.meta.ogLocale,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

/** Site-wide defaults (root layout). The home page uses these as-is. */
export function buildRootMetadata(): Metadata {
  const t = getDictionary();
  return {
    metadataBase: new URL(siteUrl),
    ...buildPageMetadata({ path: "/", title: t.meta.title, description: t.meta.description }),
    applicationName: profile.name,
    authors: [{ name: profile.name, url: "/" }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    keywords: [
      "розробка сайтів",
      "лендинг під ключ",
      "сайт для бізнесу",
      "Telegram-бот для бізнесу",
      "AI-асистент",
      "автоматизація заявок",
      "інтеграція з CRM",
      "підтримка сайту",
      "програміст Новояворівськ",
      "комп'ютерний майстер Новояворівськ",
      "комп'ютерна допомога Львів",
      "пайка електроніки",
      "розробка електронних пристроїв",
      "Arduino ESP32",
      "налаштування роутера",
      "монтаж відеоспостереження",
      "автоматизація бізнесу",
      profile.name,
      ...profile.alternateNames,
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "32x32" }],
      apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F3FC" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0918" },
  ],
};
