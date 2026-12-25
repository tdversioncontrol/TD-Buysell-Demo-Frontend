"use client";
import { useTranslation } from "@/lang/useTranslation";
import CustomLink from "@/components/common/CustomLink";
import AdCard from "@/components/common/AdCard";
import { Fragment, useState } from "react";
import { useSelector } from "react-redux";
import { useUpdateLocationInUrl } from "@/hooks/useUpdateLocationInUrl";
import SectionBanners from "@/components/custom-banners/SectionBanners";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getIsRtl } from "@/store/slices/languageSlice";
import { sectionArrowClass, sectionTitleClass, viewAllClass } from "@/features/discovery/sectionStyles";

// children render halfway through the collections (see FeaturedSectionsSection).
const FeaturedSections = ({ initialFeaturedData, bannerMap, cityData, kmRange, children }) => {
  const { t } = useTranslation();
  const isRTL = useSelector(getIsRtl);
  const [featuredData, setFeaturedData] = useState(initialFeaturedData);

  // Server-read cityData/kmRange passed down instead of a client cookie read —
  // this component renders CustomLink hrefs during the initial server render,
  // so reading document.cookie directly here would cause a hydration
  // mismatch (see useUpdateLocationInUrl.jsx's overrides param).
  const { generateAdsUrl } = useUpdateLocationInUrl({ cityData, kmRange });

  const handleLike = (id, liked) => {
    setFeaturedData((prev) =>
      prev.map((section) => ({
        ...section,
        section_data: section.section_data.map((item) =>
          item.id === id ? { ...item, is_liked: liked } : item
        ),
      }))
    );
  };

  const getFeaturedSectionUrl = (ele) => {
    const urlWithLocation = generateAdsUrl({}, true);
    const qs = urlWithLocation.includes("?") ? urlWithLocation.split("?")[1] : "";
    return `/ads/featured/${ele?.slug}${qs ? `?${qs}` : ""}`;
  };

  const visibleIds = (featuredData || [])
    .filter((ele) => ele?.section_data.length > 0)
    .map((ele) => ele.id);
  const middleId = visibleIds[Math.ceil(visibleIds.length / 2) - 1];

  return (
    featuredData &&
    featuredData.length > 0 && (
      <section>
        {featuredData.map(
          (ele) => {
            return (
              <Fragment key={ele?.id}>
                {
                  ele?.section_data.length > 0 &&
                  <>
                    <SectionBanners banners={bannerMap?.["feature_" + ele.id + "_above"]} className="mt-6 sm:mt-12" />
                    <Carousel
                      key={isRTL ? "rtl" : "ltr"}
                      className={visibleIds.indexOf(ele.id) % 2 === 0
                        ? "mt-10 sm:mt-14 p-4 sm:p-8 rounded-3xl bg-primary/5"
                        : "mt-10 sm:mt-14"}
                      opts={{
                        align: "start",
                        containScroll: "trim",
                        direction: isRTL ? "rtl" : "ltr",
                      }}
                    >
                      <div className="space-between gap-4">
                        <h5 className={sectionTitleClass}>
                          {ele?.translated_name || ele?.title}
                        </h5>
                        <div className="flex items-center gap-2 shrink-0">
                        {/* section_data is already capped at the admin's items_limit */}
                        {ele?.total_data > ele?.section_data.length && (
                          <CustomLink
                            href={getFeaturedSectionUrl(ele)}
                            className={viewAllClass}
                            prefetch={false}
                          >
                            {t("viewAll")}
                          </CustomLink>
                        )}
                        {/* no loop, so each arrow disables at its end */}
                        <CarouselPrevious className={sectionArrowClass} />
                        <CarouselNext className={sectionArrowClass} />
                        </div>
                      </div>
                      <div className="mt-4">
                        {/* vertical padding keeps AdCard's hover lift and shadow inside the clipped viewport */}
                        <CarouselContent className="-ml-3 sm:-ml-5 pt-2 pb-4">
                          {ele?.section_data.map((data) => (
                            <CarouselItem
                              key={data?.id}
                              className="pl-3 sm:pl-5 basis-3/5 sm:basis-[45%] md:basis-[36%] lg:basis-1/3 xl:basis-1/4 2xl:basis-1/4"
                            >
                              <AdCard item={data} handleLike={handleLike} variant="home" />
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                      </div>
                    </Carousel>
                    <SectionBanners banners={bannerMap?.["feature_" + ele.id + "_below"]} className="mt-6 sm:mt-12" />
                    {ele.id === middleId && children}
                  </>
                }
              </Fragment>
            )
          }
        )}
      </section>
    )
  );
};

export default FeaturedSections;
