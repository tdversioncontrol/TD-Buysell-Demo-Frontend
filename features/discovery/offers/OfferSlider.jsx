"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { userSignUpData } from "@/store/slices/authSlice";
import { useSelector } from "react-redux";
import { getIsRtl } from "@/store/slices/languageSlice";
import CustomImage from "@/components/common/CustomImage";
import Link from "next/link";
import { memo } from "react";
import { useNavigate } from "@/hooks/useNavigate";
import { toCategoryPath } from "@/lib/utils";
import SectionBanners from "@/components/custom-banners/SectionBanners";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

const TWEEN_FACTOR = 0.2;

const OfferSlider = ({ Slider, aboveBanners, belowBanners }) => {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);
  const userData = useSelector(userSignUpData);
  const isRTL = useSelector(getIsRtl);

  useEffect(() => {
    if (!api) return
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  // Parallax, adapted from Embla's example for the 8.x API.
  useEffect(() => {
    if (!api) return;
    let layers = [];
    let factor = 0;

    const setup = () => {
      layers = api.slideNodes().map((n) => n.querySelector("[data-parallax]"));
      factor = TWEEN_FACTOR * api.scrollSnapList().length;
    };

    const tween = (_, eventName) => {
      const engine = api.internalEngine();
      const progress = api.scrollProgress();
      const inView = api.slidesInView();

      api.scrollSnapList().forEach((snap, snapIndex) => {
        let diff = snap - progress;
        engine.slideRegistry[snapIndex].forEach((slideIndex) => {
          if (eventName === "scroll" && !inView.includes(slideIndex)) return;
          // Looped slides sit a full lap away; fix diff so they don't jump at the seam.
          if (engine.options.loop) {
            engine.slideLooper.loopPoints.forEach((loopItem) => {
              const target = loopItem.target();
              if (slideIndex === loopItem.index && target !== 0) {
                diff = Math.sign(target) === -1 ? snap - (1 + progress) : snap + (1 - progress);
              }
            });
          }
          // Slides travel the other way in RTL.
          const x = diff * -factor * 100 * (isRTL ? -1 : 1);
          if (layers[slideIndex]) layers[slideIndex].style.transform = `translateX(${x}%)`;
        });
      });
    };

    setup();
    tween(api);
    api.on("reInit", setup).on("reInit", tween).on("scroll", tween).on("slideFocus", tween);
    return () => {
      api.off("reInit", setup).off("reInit", tween).off("scroll", tween).off("slideFocus", tween);
    };
  }, [api, isRTL]);

  return (
    <div className="min-w-0 xl:order-2 xl:basis-2/3 xl:grow xl:self-center">
      <SectionBanners banners={aboveBanners} className="mb-4 sm:mb-6" isPriority />
      <section>
        <div>
          <Carousel
            className="w-full max-w-6xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl shadow-primary/15 ring-1 ring-primary/10"
            setApi={setApi}
            opts={{
              // First slide matches the server render (no jump on hydrate); the rest center.
              align: (viewSize, snapSize, index) => (index === 0 ? 0 : (viewSize - snapSize) / 2),
              loop: true,
              direction: isRTL ? "rtl" : "ltr",
            }}
            plugins={[Autoplay({ delay: 4000 })]}
          >
            <CarouselContent className="ml-0">
              {Slider.map((ele, index) => (
                <SliderItem
                  key={ele?.id}
                  ele={ele}
                  userData={userData}
                  isPriorityImage={index < 2}
                  isLCP={index === 0}
                />
              ))}
            </CarouselContent>
            {Slider && Slider?.length > 1 && (
              <>
                <button
                  onClick={() => api?.scrollTo(current - 1)}
                  className={`hidden sm:block absolute z-10 top-1/2 -translate-y-1/2 ltr:left-4 rtl:right-4 bg-white/80 backdrop-blur-sm text-primary p-2 md:p-3 rounded-full shadow-lg shadow-primary/20 ring-1 ring-primary/10 transition-colors hover:bg-primary hover:text-white ${!api?.canScrollPrev() ? "cursor-default" : ""
                    }`}
                  disabled={!api?.canScrollPrev()}
                >
                  <ArrowLeftIcon
                    size={24}
                    weight="bold"
                    className={isRTL ? "rotate-180" : ""}
                  />
                </button>
                <button
                  onClick={() => api?.scrollTo(current + 1)}
                  className={`hidden sm:block absolute z-10 top-1/2 -translate-y-1/2 ltr:right-4 rtl:left-4 bg-white/80 backdrop-blur-sm text-primary p-2 md:p-3 rounded-full shadow-lg shadow-primary/20 ring-1 ring-primary/10 transition-colors hover:bg-primary hover:text-white ${!api?.canScrollNext() ? "cursor-default" : ""
                    }`}
                  disabled={!api?.canScrollNext()}
                >
                  <ArrowRightIcon
                    size={24}
                    weight="bold"
                    className={isRTL ? "rotate-180" : ""}
                  />
                </button>
              </>
            )}
            {/* Visual position indicator only */}
            {Slider?.length > 1 && (
              <div className="absolute z-10 bottom-2 sm:bottom-4 inset-x-0 mx-auto w-fit flex items-center gap-1.5 p-1.5 sm:p-2 rounded-full bg-white/80 backdrop-blur-sm pointer-events-none" aria-hidden="true">
                {Slider.map((ele, index) => (
                  <span
                    key={ele?.id}
                    className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${index === current ? "w-5 sm:w-7 bg-primary" : "w-1.5 sm:w-2 bg-primary/25"}`}
                  />
                ))}
              </div>
            )}
          </Carousel>
        </div>
      </section>
      <SectionBanners banners={belowBanners} className="mt-4 sm:mt-6" />
    </div>
  );
};

export default OfferSlider;

// Move the slide rendering logic here
const SliderItem = memo(({ ele, userData, isPriorityImage, isLCP }) => {
  const { buildHref } = useNavigate();

  let href;
  if (ele?.model_type === "App\\Models\\Item") {
    const base = userData && userData?.id === ele?.model?.user_id ? "my-listing" : "ad-details";
    href = buildHref(`/${base}/${ele?.model?.slug}`);
  } else if (ele?.model_type === null) {
    href = ele?.third_party_link;
  } else if (ele?.model_type === "App\\Models\\Category") {
    href = buildHref(toCategoryPath(ele.model.path));
  } else {
    href = buildHref("/");
  }

  // 2. Return the JSX for a single slide
  return (
    <CarouselItem className="basis-full pl-0">
      <Link href={href} target={ele?.model_type === null ? "_blank" : ""}>
        <div className="aspect-2/1 overflow-hidden bg-primary/5">
          <div data-parallax className="flex h-full justify-center">
            <CustomImage
              src={ele.image}
              alt={ele?.name || "slider image"}
              width={983}
              height={493}
              sizes="(max-width: 1200px) 100vw, 920px"
              className="h-full max-w-none flex-[0_0_100%] object-cover"
              loading={isPriorityImage ? "eager" : "lazy"}
              fetchPriority={isLCP ? "high" : undefined}
            />
          </div>
        </div>
      </Link>
    </CarouselItem>
  );
});
