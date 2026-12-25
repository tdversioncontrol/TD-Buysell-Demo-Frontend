"use client";
import { useState } from "react";
import SectionBanners from "@/components/custom-banners/SectionBanners";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import AdCard from "@/components/common/AdCard";
import { useSelector } from "react-redux";
import { getIsRtl } from "@/store/slices/languageSlice";
import { useTranslation } from "@/lang/useTranslation";
import { cn } from "@/lib/utils";
import { sectionArrowClass, sectionTitleClass } from "@/features/discovery/sectionStyles";

// Data is server-fetched (SimilarAdsSection); this owns the carousel and the
// optimistic like toggle only.
const SimilarAds = ({ initialItems = [], aboveBanners, belowBanners }) => {
  const { t } = useTranslation();
  const [similarData, setSimilarData] = useState(initialItems);
  const isRTL = useSelector(getIsRtl);

  if (!similarData?.length) return null;

  const handleLikeAllData = (id, liked) => {
    setSimilarData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, is_liked: liked } : item))
    );
  };

  return (
    <div className="flex flex-col gap-5 mt-12">
      <SectionBanners banners={aboveBanners} className="mb-3" />
      <Carousel
        key={isRTL ? "rtl" : "ltr"}
        opts={{
          direction: isRTL ? "rtl" : "ltr",
        }}
        className="flex flex-col gap-5"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className={sectionTitleClass}>{t("relatedAds")}</h2>
          {similarData?.length > 1 && (
            <div className="flex items-center gap-2">
              <CarouselPrevious className={cn(sectionArrowClass, "flex")} />
              <CarouselNext className={cn(sectionArrowClass, "flex")} />
            </div>
          )}
        </div>
        <CarouselContent>
          {similarData?.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-2/3 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            >
              <AdCard item={item} handleLike={handleLikeAllData} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <SectionBanners banners={belowBanners} className="mt-3" />
    </div >
  );
};

export default SimilarAds;
