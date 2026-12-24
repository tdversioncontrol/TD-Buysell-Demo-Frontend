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

const arrowClass =
  "hidden lg:flex top-1/2 -translate-y-1/2 z-10 size-10 border-0 bg-primary text-white hover:bg-primary hover:text-white disabled:invisible [&_svg]:size-6 rtl:scale-x-[-1]";

const PopularCategoriesCarousel = ({ cateData, cityData, kmRange }) => {
  const { t } = useTranslation();
  const isRTL = useSelector(getIsRtl);

  return (
    <section className="container mt-6 sm:mt-12">
      <Carousel
        key={isRTL ? "rtl" : "ltr"}
        opts={{
          align: "start",
          containScroll: "trim",
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <h5 className="text-xl sm:text-2xl font-medium">
          {t("popularCategories")}
        </h5>
        <div className="relative mt-6">
          <CarouselContent className="-ml-3 md:-ml-7.5">
            {cateData.map((item) => (
              <CarouselItem
                key={item?.id}
                className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-[16.66%] xl:basis-[12.5%] 2xl:basis-[11.11%] md:pl-7.5"
              >
                <PopularCategoryCard item={item} cityData={cityData} kmRange={kmRange} />
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* no loop, so each arrow hides at its end */}
          <CarouselPrevious className={`${arrowClass} ltr:left-0 ltr:-translate-x-1/2 rtl:right-0 rtl:translate-x-1/2`} />
          <CarouselNext className={`${arrowClass} ltr:right-0 ltr:translate-x-1/2 rtl:left-0 rtl:-translate-x-1/2`} />
        </div>
      </Carousel>
    </section>
  );
};

export default PopularCategoriesCarousel;
