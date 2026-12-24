import { cache } from "react";
import { etagFetch } from "@/lib/server/etagFetch";
import { authHeader } from "@/lib/server/locationCookie";
import { knownParams, MODULE_HEADER } from "@/lib/constants";
import { toQueryString } from "@/lib/utils";

// Server fetchers for /ads pages; listing params are built only in buildItemListParams.
const apiUrl = (path) =>
  `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}${path}`;

export const ADS_PER_PAGE = 12;

// clamp to the admin's min/max range
const clampKmRange = (raw, settings) => {
  const value = Number(raw);
  if (!raw || !(value > 0)) return "";
  const min = Number(settings?.data?.data?.min_length) || 0;
  const max = Number(settings?.data?.data?.max_length) || 100;
  return Math.min(Math.max(value, min), max);
};

// any unknown query param is a custom field; comma = multi-select
const readCustomFields = (searchParams) => {
  const fields = {};
  for (const [key, value] of searchParams.entries()) {
    if (knownParams.includes(key)) continue;
    fields[key] = value.includes(",") ? value.split(",") : value;
  }
  return fields;
};

// also handed to the client for load more, so page 2 matches page 1
export const buildItemListParams = ({
  searchParams,
  leafSlug = null,
  featuredSlug = null,
  settings = null,
  page = 1,
}) => {
  const params = { page, limit: ADS_PER_PAGE };

  const sortBy = searchParams.get("sort_by") || "default";
  if (sortBy !== "default") params.sort_by = sortBy;

  // 0 is a valid minimum
  const minPrice = searchParams.get("min_price");
  if (minPrice !== null && minPrice !== "" && Number(minPrice) >= 0) {
    params.min_price = Number(minPrice);
  }
  const maxPrice = Number(searchParams.get("max_price"));
  if (maxPrice) params.max_price = maxPrice;

  const datePosted = searchParams.get("date_posted");
  if (datePosted) params.posted_since = datePosted;

  if (leafSlug) params.category_slug = leafSlug;
  if (featuredSlug) params.featured_section_slug = featuredSlug;

  // API wants a JSON string, it rejects nested params
  const customFields = readCustomFields(searchParams);
  if (Object.keys(customFields).length) {
    params.custom_fields = JSON.stringify(customFields);
  }

  // radius wins over area/city/state/country
  const kmRange = clampKmRange(searchParams.get("km_range"), settings);
  if (Number(kmRange) > 0) {
    params.latitude = Number(searchParams.get("lat")) || undefined;
    params.longitude = Number(searchParams.get("lng")) || undefined;
    params.radius = kmRange;
  } else {
    const area = searchParams.get("area");
    const city = searchParams.get("city");
    const state = searchParams.get("state");
    const country = searchParams.get("country");
    if (area) params.area = area;
    else if (city) params.city = city;
    else if (state) params.state = state;
    else if (country) params.country = country;
  }

  const query = searchParams.get("query");
  if (query) params.search = query;

  return params;
};

// Suspense/remount key, so a filter change shows fresh listings
export const paramsKey = (params) => toQueryString({ ...params, page: undefined });

export const getAdsItems = cache(async ({ langCode, module, query }) => {
  try {
    return await etagFetch(apiUrl(`get-item-list?${query}`), {
      key: `ads-items:${module}:${langCode || "en"}:${query}`,
      headers: {
        "Content-Language": langCode || "en",
        [MODULE_HEADER]: module,
        ...(await authHeader()),
      },
    });
  } catch (error) {
    console.error("Error fetching ads items:", error);
    return null;
  }
});

// shared by metadata, h1/breadcrumb and the subcategory carousel
export const getCategoryBundle = cache(async (slug, langCode) => {
  try {
    const json = await etagFetch(apiUrl(`get-categories?slug=${slug}`), {
      key: `category:${langCode || "en"}:${slug}`,
      headers: { "Content-Language": langCode || "en" },
    });
    return {
      selfCategory: json?.self_category || null,
      seoDetail: json?.self_category?.seo_detail || null,
      subcategories: json?.data?.data || [],
      subCurrentPage: json?.data?.current_page || 1,
      subLastPage: json?.data?.last_page || 1,
    };
  } catch (error) {
    console.error("Error fetching category bundle:", error);
    return { selfCategory: null, seoDetail: null, subcategories: [], subCurrentPage: 1, subLastPage: 1 };
  }
});

// root→leaf with translated names; self_category.path has only slugs
export const getCategoryTrail = cache(async (slug, langCode, module) => {
  try {
    const json = await etagFetch(
      apiUrl(`get-parent-categories?slug=${slug}&tree=0`),
      {
        key: `category-trail:${module}:${langCode || "en"}:${slug}`,
        headers: { "Content-Language": langCode || "en", [MODULE_HEADER]: module },
      }
    );
    return json?.data || [];
  } catch (error) {
    console.error("Error fetching category trail:", error);
    return [];
  }
});

export const getCategoryCustomFields = cache(async (categoryId, langCode) => {
  if (!categoryId) return [];
  try {
    const json = await etagFetch(
      apiUrl(`get-customfields?category_id=${categoryId}&filter=true`),
      {
        key: `custom-fields:${langCode || "en"}:${categoryId}`,
        headers: { "Content-Language": langCode || "en" },
      }
    );
    return json?.data || [];
  } catch (error) {
    console.error("Error fetching category custom fields:", error);
    return [];
  }
});

// null for an unknown slug
export const getFeaturedSection = cache(async (slug, langCode) => {
  try {
    const json = await etagFetch(apiUrl(`get-featured-section?slug=${slug}`), {
      key: `featured-section:${langCode || "en"}:${slug}`,
      headers: { "Content-Language": langCode || "en" },
    });
    return json?.data?.[0] || null;
  } catch (error) {
    console.error("Error fetching featured section:", error);
    return null;
  }
});

export const getListingBannerAds = cache(async (langCode, module) => {
  try {
    const params = new URLSearchParams({ platform: "web", page: "listing" });
    const json = await etagFetch(apiUrl(`get-banner-ads?${params}`), {
      key: `banner-ads:listing:${module}:${langCode || "en"}`,
      headers: { "Content-Language": langCode || "en", [MODULE_HEADER]: module },
    });
    return json?.data || [];
  } catch (error) {
    console.error("Error fetching listing banner ads:", error);
    return [];
  }
});

// side layouts have no placement, so they're keyed section + "_side"
export const buildListingBannerMap = (bannerAds) => {
  if (!bannerAds?.length) return {};
  const grouped = {};
  for (const item of bannerAds) {
    const banner = Array.isArray(item) ? item[0] : item;
    if (!banner?.status || !banner.listing_page_section) continue;
    const isSideLayout =
      banner.layout === "single_side" || banner.layout === "dual_side";
    const key = isSideLayout
      ? banner.listing_page_section + "_side"
      : banner.listing_page_section + "_" + banner.placement;
    (grouped[key] ||= []).push(item);
  }
  return grouped;
};
