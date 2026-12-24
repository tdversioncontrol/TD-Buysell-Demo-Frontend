import { MODULE_HEADER, SITEMAP_REVALIDATE_SECONDS } from "@/lib/constants";
import { buildSitemapEntries, getLanguageCodes } from "@/lib/server/seo";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const endpoint = process.env.NEXT_PUBLIC_END_POINT;

// sections are module-scoped; without x-module the API mixes every module's sections
const fetchSections = async (module) => {
  try {
    const res = await fetch(`${apiUrl}${endpoint}get-featured-section-slug`, {
      headers: { [MODULE_HEADER]: module },
      next: { revalidate: SITEMAP_REVALIDATE_SECONDS },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.data || [];
  } catch {
    return [];
  }
};

export default async function sitemap() {
  if (process.env.NEXT_PUBLIC_SEO !== "true") return [];

  const siteConfig = await getLanguageCodes({ revalidate: SITEMAP_REVALIDATE_SECONDS });
  const sectionsByModule = await Promise.all(siteConfig.supportedModules.map(fetchSections));

  return siteConfig.supportedModules.flatMap((module, i) =>
    sectionsByModule[i].flatMap((section) => {
      if (!section?.slug) return [];
      return buildSitemapEntries(siteConfig, {
        pagePath: `ads/featured/${section.slug}`,
        module,
        lastModified: section?.updated_at ? new Date(section.updated_at).toISOString() : new Date().toISOString(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    })
  );
}
