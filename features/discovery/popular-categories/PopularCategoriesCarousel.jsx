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
import { cn } from "@/lib/utils";
import { sectionArrowClass, sectionTitleClass } from "@/features/discovery/sectionStyles";

// Categories stack in columns of this many; keep in step with grid-rows-3 below.
const ROWS = 3;

const PopularCategoriesCarousel = ({ cateData, cityData, kmRange }) => {
  const { t } = useTranslation();
  const isRTL = useSelector(getIsRtl);

  return (
    <section className="min-w-0 xl:order-1 xl:basis-1/3 xl:grow p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border border-primary/10 shadow-xl shadow-primary/5">
      <Carousel
        key={isRTL ? "rtl" : "ltr"}
        opts={{
          align: "start",
          slidesToScroll: ROWS, // one column per step
          containScroll: "trim",
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <div className="space-between gap-4">
          <h5 className={cn(sectionTitleClass, "text-xl sm:text-2xl")}>
            {t("popularCategories")}
          </h5>
          {/* no loop, so each arrow disables at its end */}
          <div className="flex items-center gap-2">
            <CarouselPrevious className={sectionArrowClass} />
            <CarouselNext className={sectionArrowClass} />
          </div>
        </div>
        <div className="mt-2">
          <CarouselContent className="-ml-3 py-2 grid grid-rows-3 grid-flow-col gap-y-3 auto-cols-[45%] sm:auto-cols-[30%] lg:auto-cols-[25%] xl:auto-cols-[50%]">
            {cateData.map((item) => (
              <CarouselItem
                key={item?.id}
                className="pl-3"
              >
                <PopularCategoryCard item={item} cityData={cityData} kmRange={kmRange} compact />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
      </Carousel>
    </section>
  );
};

export default PopularCategoriesCarousel;
