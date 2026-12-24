import { SITEMAP_REVALIDATE_SECONDS } from "@/lib/constants";
import { buildSitemapEntries, getLanguageCodes } from "@/lib/server/seo";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const endpoint = process.env.NEXT_PUBLIC_END_POINT;

export async function generateSitemaps() {
  if (process.env.NEXT_PUBLIC_SEO !== "true") return [];

  try {
    const res = await fetch(
      `${apiUrl}${endpoint}get-item-slug?page=1`,
      { next: { revalidate: SITEMAP_REVALIDATE_SECONDS } }
    );
    if (!res.ok) return [{ id: 0 }];
    const json = await res.json();
    const lastPage = json?.data?.last_page || 1;
    return Array.from({ length: lastPage }, (_, i) => ({ id: i }));
  } catch {
    return [{ id: 0 }];
  }
}

export default async function sitemap(props) {
  if (process.env.NEXT_PUBLIC_SEO !== "true") return [];

  const id = await props.id;
  const page = Number(id) + 1;

  const siteConfig = await getLanguageCodes({ revalidate: SITEMAP_REVALIDATE_SECONDS });

  try {
    const res = await fetch(
      `${apiUrl}${endpoint}get-item-slug?page=${page}`,
      { next: { revalidate: SITEMAP_REVALIDATE_SECONDS } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    const ads = json?.data?.data || [];

    return ads.flatMap((ad) => {
      if (!ad?.slug) return [];
      return buildSitemapEntries(siteConfig, {
        pagePath: `ad-details/${ad.slug}`,
        module: ad.module_slug,
        lastModified: ad?.updated_at ? new Date(ad.updated_at).toISOString() : new Date().toISOString(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });
  } catch {
    return [];
  }
}
