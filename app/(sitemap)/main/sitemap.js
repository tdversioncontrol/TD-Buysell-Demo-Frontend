import { SITEMAP_REVALIDATE_SECONDS } from "@/lib/constants";
import { buildSitemapEntries, getLanguageCodes } from "@/lib/server/seo";

// home and /ads change per module; the rest are the same in every module
const moduleRoutes = ["", "ads"];

const globalRoutes = [
  "about-us",
  "blogs",
  "contact-us",
  "faqs",
  "landing",
  "privacy-policy",
  "refund-policy",
  "subscription",
  "terms-and-condition",
];

export default async function sitemap() {
  if (process.env.NEXT_PUBLIC_SEO !== "true") return [];

  const siteConfig = await getLanguageCodes({ revalidate: SITEMAP_REVALIDATE_SECONDS });
  const lastModified = new Date().toISOString();

  const moduleEntries = siteConfig.supportedModules.flatMap((module) =>
    moduleRoutes.flatMap((pagePath) =>
      buildSitemapEntries(siteConfig, {
        pagePath,
        module,
        lastModified,
        changeFrequency: "weekly",
        priority: pagePath ? 0.9 : 1,
      })
    )
  );

  const globalEntries = globalRoutes.flatMap((pagePath) =>
    buildSitemapEntries(siteConfig, {
      pagePath,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  return [...moduleEntries, ...globalEntries];
}
