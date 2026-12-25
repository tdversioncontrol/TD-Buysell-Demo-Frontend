"use client";
import { useTranslation } from "@/lang/useTranslation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import BlogCard from "@/components/common/BlogCard";
import { useSelector } from "react-redux";
import { getIsRtl } from "@/store/slices/languageSlice.js";
import { landingEyebrowClass, landingSectionClass, landingTitleClass } from "@/features/marketing/landingStyles";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

const OurBlogsCarousel = ({ blogs }) => {
  const { t } = useTranslation();
  const isRTL = useSelector(getIsRtl);
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className={landingSectionClass} id="ourBlogs">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
        <div className="lg:order-last lg:col-span-4 flex flex-col sm:flex-row lg:flex-col sm:items-end lg:items-start justify-between gap-6 lg:gap-8">
          <div className="flex flex-col gap-5">
            <p className={landingEyebrowClass}>{t("ourBlog")}</p>
            <h1 className={landingTitleClass}>
              {t("masteringMarketplace")}
              <br />
              {t("withOurBlog")}
            </h1>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => api?.scrollTo(current - 1)}
              className="flex items-center justify-center size-11 rounded-full border border-primary/20 bg-white text-primary transition-colors enabled:hover:bg-primary enabled:hover:text-white disabled:opacity-40 disabled:cursor-default"
              disabled={!api?.canScrollPrev()}
            >
              <ArrowLeftIcon
                weight="bold"
                size={20}
                className={isRTL ? "rotate-180" : ""}
              />
            </button>
            <button
              onClick={() => api?.scrollTo(current + 1)}
              className="flex items-center justify-center size-11 rounded-full border border-primary/20 bg-white text-primary transition-colors enabled:hover:bg-primary enabled:hover:text-white disabled:opacity-40 disabled:cursor-default"
              disabled={!api?.canScrollNext()}
            >
              <ArrowRightIcon
                size={20} weight="bold"
                className={isRTL ? "rotate-180" : ""}
              />
            </button>
          </div>
        </div>
        <Carousel
          key={isRTL ? "rtl" : "ltr"}
          className="w-full min-w-0 lg:col-span-8"
          setApi={setApi}
          opts={{ align: "start", direction: isRTL ? "rtl" : "ltr" }}
        >
          <CarouselContent className="-ml-3 md:-ml-5 py-2">
            {blogs.map((blog) => (
              <CarouselItem
                key={blog?.id}
                className="sm:basis-1/2 pl-3 md:pl-5"
              >
                <BlogCard blog={blog} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default OurBlogsCarousel;
