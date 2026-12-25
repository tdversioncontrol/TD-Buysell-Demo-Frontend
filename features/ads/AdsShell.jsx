import { Suspense } from "react";
import BreadCrumb from "@/components/common/BreadCrumb";
import AdUnit from "@/components/adsense/AdUnit";
import SectionBanners from "@/components/custom-banners/SectionBanners";
import ActiveFilters from "@/features/filter/ActiveFilters";
import AdsCategoryCarousel from "@/features/ads/AdsCategoryCarousel";
import AdsToolbar from "@/features/ads/AdsToolbar";
import AdsListingSkeleton from "@/features/ads/AdsListingSkeleton";
import AdsListingSection from "@/features/ads/AdsListingSection";
import {
  buildItemListParams,
  buildListingBannerMap,
  getListingBannerAds,
  paramsKey,
} from "@/features/ads/lib/adsData";
import { getSystemSettings } from "@/lib/server/bootstrap";


const AdsShell = async ({
  langCode,
  module,
  searchParams,
  leafSlug = null,
  featuredSlug = null,
  customFields = [],
  categoryTrail = [],
  subcategories = [],
  subCurrentPage = 1,
  subLastPage = 1,
  title,
}) => {
  const [bannerAds, settings] = await Promise.all([
    getListingBannerAds(langCode, module),
    getSystemSettings(langCode, module),
  ]);
  const bannerMap = buildListingBannerMap(bannerAds);

  const listParams = buildItemListParams({
    searchParams,
    leafSlug,
    featuredSlug,
    settings,
    page: 1,
  });

  const breadcrumbItems = [
    { nameKey: "ads", href: categoryTrail.length || featuredSlug ? "/ads" : undefined },
    ...(featuredSlug
      ? [{ name: title || featuredSlug }]
      : categoryTrail.map((category, index) => ({
        name: category.translated_name || category.name,
        href: `/ads/${categoryTrail.slice(0, index + 1).map((c) => c.slug).join("/")}`,
      }))),
  ];

  return (
    <>
      <BreadCrumb items={breadcrumbItems} />
      <div className="container mt-6">
        <div className="flex flex-col">
          <SectionBanners banners={bannerMap["category_list_above"]} className="mb-6" />
          <AdUnit type="banner" className="mb-6" />
          <div className="flex flex-col gap-5 sm:gap-6">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-white bg-linear-to-br from-[color-mix(in_srgb,var(--primary)_28%,#020617)] to-primary">
              {/* decorative rings */}
              <span
                aria-hidden="true"
                className="absolute -top-24 ltr:-right-16 rtl:-left-16 size-72 rounded-full border-36 border-white/5"
              />
              <div className="relative">
                {featuredSlug ? (
                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight wrap-anywhere">{title || featuredSlug}</h1>
                ) : (
                  <AdsCategoryCarousel
                    // Remount per category — useState(initialItems) would
                    // otherwise keep the previous category's subcategories when
                    // navigating between two category pages.
                    key={leafSlug || "root"}
                    leafSlug={leafSlug}
                    categoryTrail={categoryTrail}
                    initialItems={subcategories}
                    initialCurrentPage={subCurrentPage}
                    initialLastPage={subLastPage}
                  />
                )}
              </div>
            </div>
            <SectionBanners banners={bannerMap["category_list_below"]} />
            <AdsToolbar customFields={customFields} />
            <ActiveFilters customFields={customFields} />
            <div className="flex items-start gap-6">
              <div className="@container grow min-w-0">
                <Suspense key={paramsKey(listParams)} fallback={<AdsListingSkeleton />}>
                  <AdsListingSection langCode={langCode} module={module} listParams={listParams} />
                </Suspense>
              </div>
              {/* takes no space unless a side banner or ad is configured */}
              <aside className="hidden lg:not-empty:flex flex-col gap-8 w-72 shrink-0 sticky top-4">
                <SectionBanners banners={bannerMap["listing_data_side"]} />
                <AdUnit type="square" className="aspect-square" />
              </aside>
            </div>
          </div>
          <SectionBanners banners={bannerMap["listing_data_below"]} className="mt-6 sm:mt-12" />
          <AdUnit type="banner" />
        </div>
      </div>
    </>
  );
};

export default AdsShell;
