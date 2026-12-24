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

const arrowClass =
  "hidden lg:flex top-1/2 -translate-y-1/2 z-10 size-10 border-0 bg-primary text-white hover:bg-primary hover:text-white disabled:invisible [&_svg]:size-6 rtl:scale-x-[-1]";

const FeaturedSections = ({ initialFeaturedData, bannerMap, cityData, kmRange }) => {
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
                      opts={{
                        align: "start",
                        containScroll: "trim",
                        direction: isRTL ? "rtl" : "ltr",
                      }}
                    >
                      <div className="space-between gap-2 mt-12">
                        <h5 className="text-xl sm:text-2xl font-medium">
                          {ele?.translated_name || ele?.title}
                        </h5>
                        {/* section_data is already capped at the admin's items_limit */}
                        {ele?.total_data > ele?.section_data.length && (
                          <CustomLink
                            href={getFeaturedSectionUrl(ele)}
                            className="text-sm sm:text-base font-medium whitespace-nowrap text-primary hover:underline"
                            prefetch={false}
                          >
                            {t("viewAll")}
                          </CustomLink>
                        )}
                      </div>
                      <div className="relative mt-4">
                        {/* vertical padding keeps AdCard's hover lift and shadow inside the clipped viewport */}
                        <CarouselContent className="-ml-3 sm:-ml-6 pt-2 pb-4">
                          {ele?.section_data.map((data) => (
                            <CarouselItem
                              key={data?.id}
                              className="pl-3 sm:pl-6 basis-[45%] md:basis-[30%] lg:basis-1/3 xl:basis-1/4 2xl:basis-1/5"
                            >
                              <AdCard item={data} handleLike={handleLike} />
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        {/* no loop, so each arrow hides at its end */}
                        <CarouselPrevious className={`${arrowClass} ltr:left-0 ltr:-translate-x-1/2 rtl:right-0 rtl:translate-x-1/2`} />
                        <CarouselNext className={`${arrowClass} ltr:right-0 ltr:translate-x-1/2 rtl:left-0 rtl:-translate-x-1/2`} />
                      </div>
                    </Carousel>
                    <SectionBanners banners={bannerMap?.["feature_" + ele.id + "_below"]} className="mt-6 sm:mt-12" />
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
