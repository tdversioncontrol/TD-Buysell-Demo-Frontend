import { cache } from "react";
import { etagFetch } from "./etagFetch";
import { MODULE_HEADER, PATHNAME_HEADER, SEO_REVALIDATE_SECONDS, VISITED_LANDING_COOKIE } from "@/lib/constants";

export const getSystemSettings = cache(async (langCode, module) => {
  try {
    // no-store freshness + ETag → cheap 304 when unchanged (see lib/etagFetch.js)
    return await etagFetch(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}get-system-settings`,
      {
        key: `settings:${module}:${langCode || "en"}`,
        headers: {
          "Content-Language": langCode || "en",
          [MODULE_HEADER]: module,
        },
      }
    );
  } catch (error) {
    console.error("Error fetching system settings:", error);
    return null;
  }
});

export const getCategoriesData = cache(async (langCode, module) => {
  try {
    // no-store freshness + ETag → cheap 304 when unchanged (see lib/etagFetch.js)
    const json = await etagFetch(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}get-categories?page=1`,
      {
        key: `categories:${module}:${langCode || "en"}`,
        headers: {
          "Content-Language": langCode || "en",
          [MODULE_HEADER]: module,
        },
      }
    );
    return {
      cateData: json?.data?.data || [],
      currentPage: json?.data?.current_page || 1,
      lastPage: json?.data?.last_page || 1,
    };
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { cateData: [], currentPage: 1, lastPage: 1 };
  }
});

export const getCurrentLanguageData = cache(async (langCode) => {
  try {
    const lang = langCode || "en";
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}get-languages?language_code=${lang}&type=web`,
      {
        next: {
          revalidate: SEO_REVALIDATE_SECONDS,
          tags: ["languages", `languages:${lang}`],
        },
      }
    );
    if (!res.ok) throw new Error(`get-languages ${res.status}`);
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.error("Error fetching language data:", error);
    return null;
  }
});

// Crawlers carry no visited cookie; redirecting them would deindex home.
const BOT_UA = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegrambot|discordbot|pinterest|vkshare/i;

// Landing path for a first-time visitor on home, or null.
export function getLandingRedirect({ lang, module, settings, reqHeaders, cookieStore }) {
  if (Number(settings?.data?.show_landing_page) !== 1) return null;
  if (cookieStore.get(VISITED_LANDING_COOKIE)) return null;
  if (BOT_UA.test(reqHeaders.get("user-agent") || "")) return null;

  const normalizedLang = lang?.toLowerCase();
  // Internal /{lang}/{module}/... path from proxy.js, so default prefixes are always present.
  if (reqHeaders.get(PATHNAME_HEADER) !== `/${normalizedLang}/${module}`) return null;

  const defaultLang = settings?.data?.default_language?.toLowerCase();
  const langPrefix = normalizedLang === defaultLang ? "" : `/${lang}`;
  return `${langPrefix}/${module}/landing`;
}
