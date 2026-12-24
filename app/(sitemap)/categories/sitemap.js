import { MODULE_HEADER, SITEMAP_REVALIDATE_SECONDS } from "@/lib/constants";
import { buildSitemapEntries, getLanguageCodes } from "@/lib/server/seo";
import { toCategoryPath } from "@/lib/utils";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const endpoint = process.env.NEXT_PUBLIC_END_POINT;

const fetchCategoryPage = async (module, page) => {
  const res = await fetch(`${apiUrl}${endpoint}get-categories-slug?page=${page}`, {
    headers: { [MODULE_HEADER]: module },
    next: { revalidate: SITEMAP_REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`get-categories-slug ${res.status}`);
  const json = await res.json();
  return json?.data;
};

// one sitemap per module; without x-module the API mixes every module's categories
export async function generateSitemaps() {
  if (process.env.NEXT_PUBLIC_SEO !== "true") return [];

  const { supportedModules } = await getLanguageCodes({ revalidate: SITEMAP_REVALIDATE_SECONDS });
  return supportedModules.map((module) => ({ id: module }));
}

export default async function sitemap(props) {
  if (process.env.NEXT_PUBLIC_SEO !== "true") return [];

  const module = await props.id;
  const siteConfig = await getLanguageCodes({ revalidate: SITEMAP_REVALIDATE_SECONDS });
  if (!siteConfig.supportedModules.includes(module)) return [];

  try {
    const first = await fetchCategoryPage(module, 1);
    const rest = await Promise.all(
      Array.from({ length: (first?.last_page || 1) - 1 }, (_, i) => fetchCategoryPage(module, i + 2))
    );
    const categories = [first, ...rest].flatMap((data) => data?.data || []);

    return categories.flatMap((category) => {
      if (!category?.path) return [];
      return buildSitemapEntries(siteConfig, {
        pagePath: toCategoryPath(category.path),
        module,
        lastModified: category?.updated_at ? new Date(category.updated_at).toISOString() : new Date().toISOString(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    });
  } catch {
    return [];
  }
}
