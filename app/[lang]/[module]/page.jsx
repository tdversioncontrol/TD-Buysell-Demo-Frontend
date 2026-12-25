import { Suspense } from "react";
import StructuredData from "@/components/layout/StructuredData";
import AllItemsSection, { AllItemsSkeleton } from "@/features/discovery/all-items/AllItemsSection";
import FeaturedSectionsSection from "@/features/discovery/featured/FeaturedSectionsSection";
import FeaturedSectionsSkeleton from "@/features/discovery/featured/FeaturedSectionsSkeleton";
import ExploreVideosSection from "@/features/discovery/explore-videos/ExploreVideosSection";
import { ExploreVideosSkeleton } from "@/features/discovery/explore-videos/ExploreVideos";
import AdUnit from "@/components/adsense/AdUnit";
import SectionBanners from "@/components/custom-banners/SectionBanners";
import { buildSeoUrls, fetchSeoData, getLanguageCodes } from "@/lib/server/seo";
import { getSystemSettings } from "@/lib/server/bootstrap";
import { etagFetch } from "@/lib/server/etagFetch";
import { MODULE_HEADER } from "@/lib/constants";
import PopularCategoriesSection from "@/features/discovery/popular-categories/PopularCategoriesSection";
import PopularCategoriesSkeleton from "@/features/discovery/popular-categories/PopularCategoriesSkeleton";
import OfferSliderSkeleton from "@/features/discovery/offers/OfferSliderSkeleton";
import SliderSection from "@/features/discovery/offers/SliderSection";

const getBannerAds = async (langCode, module) => {
  try {
    const params = new URLSearchParams({ platform: "web", page: "home" });
    const json = await etagFetch(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}get-banner-ads?${params}`,
      {
        key: `banner-ads:home:${module}:${langCode || "en"}`,
        headers: {
          "Content-Language": langCode || "en",
          [MODULE_HEADER]: module,
        },
      }
    );
    return json?.data || [];
  } catch (error) {
    console.error("Error fetching banner ads:", error);
    return [];
  }
};


const buildBannerMap = (sections, bannerAds) => {
  if (!sections?.length || !bannerAds?.length) return {};
  const sectionById = {};
  for (const section of sections) {
    sectionById[section.id] = section.section_type;
  }
  const grouped = {};
  for (const item of bannerAds) {
    const banner = Array.isArray(item) ? item[0] : item;
    if (!banner?.status) continue;
    let key;
    if (banner.feature_section_id) {
      key = "feature_" + banner.feature_section_id + "_" + banner.placement;
    } else {
      const sectionType = sectionById[banner.home_screen_section_id];
      if (!sectionType) continue;
      key = sectionType + "_" + banner.placement;
    }
    (grouped[key] ||= []).push(item);
  }
  return grouped;
};

export const generateMetadata = async ({ params }) => {
  if (process.env.NEXT_PUBLIC_SEO === "false") return null;

  const { lang: langCode, module } = await params;

  try {
    const [home, langData] = await Promise.all([
      fetchSeoData({
        page: "home",
        langCode,
      }),
      getLanguageCodes(),
    ]);
    const { supportedLangs, defaultLangCode, defaultModule } = langData;
    const seoUrls = buildSeoUrls({
      supportedLangs,
      defaultLangCode,
      langCode,
      module,
      defaultModule,
    });

    return {
      title:
        home?.translated_title ||
        process.env.NEXT_PUBLIC_META_TITLE,
      description:
        home?.translated_description ||
        process.env.NEXT_PUBLIC_META_DESCRIPTION,
      openGraph: {
        images: home?.image ? [home?.image] : [],
      },
      keywords:
        home?.translated_keywords ||
        process.env.NEXT_PUBLIC_META_kEYWORDS,
      alternates: {
        canonical: seoUrls.canonical,
        languages: seoUrls.languages,
      },
    };
  } catch (error) {
    console.error("Error fetching MetaData:", error);
    return null;
  }
};

export default async function HomePage({ params }) {
  const { lang: langCode, module } = await params;

  const [home, settings, bannerAds] = await Promise.all([
    fetchSeoData({ page: "home", langCode }),
    getSystemSettings(langCode, module), // deduped w/ layout.jsx via React cache() — no extra fetch
    getBannerAds(langCode, module),
  ]);

  // Home→landing first-visit redirect lives in app/[lang]/[module]/layout.jsx.

  let schema = null;
  if (home?.translated_schema) {
    try {
      schema = JSON.parse(home.translated_schema);
    } catch (e) {
      console.error("Invalid JSON for home schema:", e);
    }
  }

  const sections = settings?.data?.home_screen_sections ?? null;
  // null sections = API failed, fall back to showing everything
  const hasSection = (type) => !sections || sections.some((s) => s.section_type === type);
  const bannerMap = buildBannerMap(sections, bannerAds);

  const hasCategories = hasSection("popular_categories");

  // Rendered between the featured collections, or on its own when they are off.
  const exploreVideos = (
    <Suspense fallback={<ExploreVideosSkeleton />}>
      <ExploreVideosSection langCode={langCode} module={module} />
    </Suspense>
  );

  return (
    <>
      <StructuredData data={schema} />
      <div className="flow-root">
        {hasCategories && (
          <SectionBanners banners={bannerMap["popular_categories_above"]} className="container mt-6 sm:mt-12" />
        )}
        {/* Banner and categories share the row; either one fills it if the other is off or empty. */}
        <div className="bg-linear-to-b from-primary/10 to-transparent">
          <div className="container flex flex-col xl:flex-row xl:items-stretch gap-4 sm:gap-6 py-5 sm:py-8">
            {hasSection("slider") && (
              <Suspense fallback={<OfferSliderSkeleton />}>
                <SliderSection
                  langCode={langCode}
                  module={module}
                  aboveBanners={bannerMap["slider_above"]}
                  belowBanners={bannerMap["slider_below"]}
                />
              </Suspense>
            )}
            {hasCategories && (
              <Suspense fallback={<PopularCategoriesSkeleton />}>
                <PopularCategoriesSection langCode={langCode} module={module} />
              </Suspense>
            )}
          </div>
        </div>
        {hasCategories && (
          <SectionBanners banners={bannerMap["popular_categories_below"]} className="container mt-6 sm:mt-12" />
        )}
        <div className="container">
          <AdUnit type="banner" className="mt-12" />
        </div>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6">
            <div className="lg:col-span-12">
              {hasSection("featured_section") ? (
                <>
                  <SectionBanners banners={bannerMap["featured_section_above"]} className="mb-6 sm:mb-12" />
                  <Suspense fallback={<FeaturedSectionsSkeleton />}>
                    <FeaturedSectionsSection langCode={langCode} module={module} bannerMap={bannerMap}>
                      {exploreVideos}
                    </FeaturedSectionsSection>
                  </Suspense>
                  <SectionBanners banners={bannerMap["featured_section_below"]} className="mt-6 sm:mt-12" />
                </>
              ) : (
                exploreVideos
              )}
              {hasSection("all_ads") && (
                <Suspense fallback={<AllItemsSkeleton />}>
                  <AllItemsSection
                    langCode={langCode}
                    module={module}
                    aboveBanners={bannerMap["all_ads_above"]}
                    belowBanners={bannerMap["all_ads_below"]}
                  />
                </Suspense>
              )}
            </div>
          </div>
          <AdUnit type="banner" className="mt-12" />
        </div>
      </div>
    </>
  );
}
