import { SEO_REVALIDATE_SECONDS } from "@/lib/constants";
import { FALLBACK_SITE_CONFIG, parseSiteConfig } from "@/lib/server/siteConfigCache";

const baseUrl = process.env.NEXT_PUBLIC_WEB_URL;

export const getLanguageCodes = async ({ revalidate = SEO_REVALIDATE_SECONDS } = {}) => {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}get-site-config`,
            {
                next: {
                    revalidate,
                    tags: ["site-config"],
                },
            }
        );
        const data = await res.json();
        return parseSiteConfig(data?.data);
    } catch (error) {
        console.log("error", error);
        return FALLBACK_SITE_CONFIG;
    }
};


export const fetchSeoData = async ({ page, langCode }) => {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}seo-settings?page=${page}`,
            {
                headers: {
                    "Content-Language": langCode || "en",
                },
                next: {
                    revalidate: SEO_REVALIDATE_SECONDS,
                    tags: ["seo-settings"],
                },
            }
        );
        // Without this an HTML error body would surface as a JSON parse error.
        if (!res.ok) throw new Error(`seo-settings ${page}: ${res.status}`);
        const data = await res.json();
        return data?.data?.[0] || null;
    } catch (error) {
        console.error("Error fetching SEO data:", error);
        return null;
    }
};

const buildPath = (...parts) =>
    parts.map((part) => part?.replace(/^\/+|\/+$/g, "")).filter(Boolean).join("/");

export const buildSeoUrls = ({
    supportedLangs,
    defaultLangCode,
    langCode,
    pagePath = "",
    module,
    defaultModule,
}) => {
    // module-scoped pages pass the route module, ad details the ad's own; the rest stay bare
    const modulePrefix = module !== defaultModule ? module : "";

    const urlFor = (lng) => {
        const languagePrefix = lng !== defaultLangCode ? lng : "";

        return `${baseUrl}/${buildPath(
            languagePrefix,
            modulePrefix,
            pagePath
        )}`;
    };

    return {
        canonical: urlFor(langCode || "en"),

        languages: {
            ...Object.fromEntries(
                supportedLangs.map((lng) => [lng, urlFor(lng)])
            ),
            "x-default": urlFor(defaultLangCode),
        },
    };
};

// built on buildSeoUrls so sitemap URLs always match the page canonical
export const buildSitemapEntries = (siteConfig, { pagePath, module, ...fields }) =>
    siteConfig.supportedLangs.map((langCode) => {
        const { canonical, languages } = buildSeoUrls({ ...siteConfig, langCode, pagePath, module });
        return { url: canonical, ...fields, alternates: { languages } };
    });

export const getKeywords = (seoKeywords, fallback) => {
  if (!seoKeywords) return fallback;
  try {
    const parsed = JSON.parse(seoKeywords).map(item => item.value);
    return parsed.length ? parsed.join(", ") : fallback;
  } catch {
    return fallback;
  }
};