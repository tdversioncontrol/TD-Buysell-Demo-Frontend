import { cache } from "react";
import { etagFetch } from "./etagFetch";
import { authHeader } from "./locationCookie";
import { MODULE_HEADER } from "@/lib/constants";

const apiUrl = (path) =>
  `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}${path}`;

// cache()d for generateMetadata; ownership comes from the auth token.
export const getItemData = cache(async (slug, langCode) => {
  try {
    const json = await etagFetch(apiUrl(`get-item-details?slug=${slug}`), {
      key: `item:${langCode || "en"}:${slug}`,
      headers: {
        "Content-Language": langCode || "en",
        ...(await authHeader()),
      },
    });
    return json?.data || null;
  } catch (error) {
    console.error("Error fetching item data:", error);
    return null;
  }
});

export const getDetailBannerAds = cache(async (langCode, module) => {
  try {
    const params = new URLSearchParams({ platform: "web", page: "detail" });
    const json = await etagFetch(apiUrl(`get-banner-ads?${params}`), {
      key: `banner-ads:detail:${module}:${langCode || "en"}`,
      headers: { "Content-Language": langCode || "en", [MODULE_HEADER]: module },
    });
    return json?.data || [];
  } catch (error) {
    console.error("Error fetching detail banner ads:", error);
    return [];
  }
});

// Server-side so banners are in the initial HTML.
export const buildDetailBannerMap = (bannerAds) => {
  if (!bannerAds?.length) return {};
  const grouped = {};
  for (const item of bannerAds) {
    const banner = Array.isArray(item) ? item[0] : item;
    if (!banner?.status || !banner.detail_page_section) continue;
    const isSideLayout =
      banner.layout === "single_side" || banner.layout === "dual_side";
    const key = isSideLayout
      ? banner.detail_page_section + "_side"
      : banner.detail_page_section + "_" + banner.placement;
    (grouped[key] ||= []).push(item);
  }
  return grouped;
};

export const getReelForItem = async ({ itemId, isMyListing, langCode, module }) => {
  if (!itemId) return null;
  try {
    const path = isMyListing ? "get-my-reels" : "get-reels";
    const json = await etagFetch(apiUrl(`${path}?item_id=${itemId}`), {
      key: `${path}:${module}:${langCode || "en"}:${itemId}`,
      headers: {
        "Content-Language": langCode || "en",
        [MODULE_HEADER]: module,
        ...(await authHeader()),
      },
    });
    return json?.data?.data?.[0] || null;
  } catch (error) {
    console.error("Error fetching reel data:", error);
    return null;
  }
};
