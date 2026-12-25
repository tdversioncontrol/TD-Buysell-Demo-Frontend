"use client";
import { useTranslation } from "@/lang/useTranslation";
import CustomLink from "@/components/common/CustomLink";
import AdCard from "@/components/common/AdCard";
import AdHorizontalCard from "@/components/common/AdHorizontalCard";
import { cn } from "@/lib/utils";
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

// Title panel beside a row of cards.
const PANEL = {
  rows: 1,
  root: "flex flex-col lg:flex-row gap-3 lg:gap-6",
  head: "flex lg:flex-col items-center lg:items-start justify-between gap-4 lg:gap-10 shrink-0 lg:w-64 xl:w-72 p-4 sm:p-6 lg:p-8 lg:my-2 rounded-2xl sm:rounded-3xl bg-linear-to-br from-primary to-[color-mix(in_srgb,var(--primary)_55%,#020617)] text-white",
  title: "lg:text-4xl lg:leading-tight wrap-anywhere",
  actions: "flex flex-wrap items-center gap-2 shrink-0",
  viewAll: "bg-white text-primary hover:bg-white/85 hover:text-primary",
  body: "min-w-0 flex-1",
  track: "-ml-3 sm:-ml-5 pt-2 pb-2 h-full",
  slide: "pl-3 sm:pl-5 basis-3/5 sm:basis-[45%] md:basis-[36%] lg:basis-[45%] xl:basis-1/3",
};

// Two rows of compact cards under the title.
const LIST = {
  rows: 2,
  root: "",
  head: "space-between gap-4 pb-4 border-b border-primary/15",
  title: "",
  actions: "flex items-center gap-2 shrink-0",
  viewAll: "",
  body: "mt-3",
  track: "-ml-3 sm:-ml-5 pt-2 pb-4 grid grid-rows-2 grid-flow-col gap-y-3 sm:gap-y-5 auto-cols-[88%] sm:auto-cols-[60%] md:auto-cols-[50%] xl:auto-cols-[33.3334%]",
  slide: "pl-3 sm:pl-5",
};

const LOOKS = [PANEL, LIST, { ...PANEL, root: "flex flex-col lg:flex-row-reverse gap-3 lg:gap-6" }, LIST];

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
            const look = LOOKS[Math.max(visibleIds.indexOf(ele.id), 0) % LOOKS.length];
            return (
              <Fragment key={ele?.id}>
                {
                  ele?.section_data.length > 0 &&
                  <>
                    <SectionBanners banners={bannerMap?.["feature_" + ele.id + "_above"]} className="mt-6 sm:mt-12" />
                    <Carousel
                      key={isRTL ? "rtl" : "ltr"}
                      className={cn("mt-10 sm:mt-14", look.root)}
                      opts={{
                        align: "start",
                        containScroll: "trim",
                        direction: isRTL ? "rtl" : "ltr",
                        slidesToScroll: look.rows,
                      }}
                    >
                      <div className={look.head}>
                        <h5 className={cn(sectionTitleClass, look.title)}>
                          {ele?.translated_name || ele?.title}
                        </h5>
                        <div className={look.actions}>
                        {/* section_data is already capped at the admin's items_limit */}
                        {ele?.total_data > ele?.section_data.length && (
                          <CustomLink
                            href={getFeaturedSectionUrl(ele)}
                            className={cn(viewAllClass, look.viewAll)}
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
                      <div className={look.body}>
                        {/* vertical padding keeps the cards' hover lift and shadow inside the clipped viewport */}
                        <CarouselContent className={look.track}>
                          {ele?.section_data.map((data) => (
                            <CarouselItem key={data?.id} className={look.slide}>
                              {look.rows > 1 ? (
                                <AdHorizontalCard item={data} handleLike={handleLike} compact />
                              ) : (
                                <AdCard item={data} handleLike={handleLike} />
                              )}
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
