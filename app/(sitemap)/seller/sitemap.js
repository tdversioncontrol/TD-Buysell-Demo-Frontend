import { SITEMAP_REVALIDATE_SECONDS } from "@/lib/constants";
import { buildSitemapEntries, getLanguageCodes } from "@/lib/server/seo";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const endpoint = process.env.NEXT_PUBLIC_END_POINT;

export async function generateSitemaps() {
  if (process.env.NEXT_PUBLIC_SEO !== "true") return [];

  try {
    const res = await fetch(
      `${apiUrl}${endpoint}get-seller-slug?page=1`,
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
      `${apiUrl}${endpoint}get-seller-slug?page=${page}`,
      { next: { revalidate: SITEMAP_REVALIDATE_SECONDS } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    const sellers = json?.data?.data || [];

    return sellers.flatMap((seller) => {
      if (!seller?.id) return [];
      return buildSitemapEntries(siteConfig, {
        pagePath: `seller/${seller.id}`,
        lastModified: seller?.updated_at ? new Date(seller.updated_at).toISOString() : new Date().toISOString(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    });
  } catch {
    return [];
  }
}
