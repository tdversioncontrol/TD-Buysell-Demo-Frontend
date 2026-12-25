"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import PopularCategoryCard from "@/components/common/PopularCategoryCard";
import { useSelector } from "react-redux";
import { useTranslation } from "@/lang/useTranslation";
import { getIsRtl } from "@/store/slices/languageSlice.js";
import { sectionArrowClass, sectionTitleClass } from "@/features/discovery/sectionStyles";

const PopularCategoriesCarousel = ({ cateData, cityData, kmRange }) => {
  const { t } = useTranslation();
  const isRTL = useSelector(getIsRtl);

  return (
    <section className="mt-10 sm:mt-14">
      <Carousel
        key={isRTL ? "rtl" : "ltr"}
        opts={{
          align: "start",
          containScroll: "trim",
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <div className="space-between gap-4">
          <h5 className={sectionTitleClass}>
            {t("popularCategories")}
          </h5>
          {/* no loop, so each arrow disables at its end */}
          <div className="flex items-center gap-2">
            <CarouselPrevious className={sectionArrowClass} />
            <CarouselNext className={sectionArrowClass} />
          </div>
        </div>
        <div className="mt-4">
          <CarouselContent className="-ml-3 md:-ml-4 py-2">
            {cateData.map((item) => (
              <CarouselItem
                key={item?.id}
                className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6 xl:basis-1/7 2xl:basis-1/8 pl-3 md:pl-4"
              >
                <PopularCategoryCard item={item} cityData={cityData} kmRange={kmRange} variant="home" />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
      </Carousel>
    </section>
  );
};

export default PopularCategoriesCarousel;
