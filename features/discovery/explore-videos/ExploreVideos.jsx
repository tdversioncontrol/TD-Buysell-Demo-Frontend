"use client";
import { useEffect, useState } from "react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { useSelector } from "react-redux";
import { useTranslation } from "@/lang/useTranslation";
import { getIsRtl } from "@/store/slices/languageSlice.js";
import { getReelsApi } from "@/lib/api";
import { CircleNotchIcon } from "@phosphor-icons/react";
import ReelCard from "@/components/common/ReelCard";
import { sectionArrowClass, sectionTitleClass } from "@/features/discovery/sectionStyles";
import { EXPLORE_VIDEOS_PER_PAGE as PER_PAGE } from "@/lib/constants";

const SKELETON_COUNT = 8;

export const ExploreVideosSkeleton = () => (
    <section className="mt-10 sm:mt-14 p-4 sm:p-8 rounded-3xl bg-[color-mix(in_srgb,var(--primary)_30%,#020617)] text-white">
        <Skeleton className="w-1/4 h-9 bg-white/20" />
        <Carousel
            className="w-full mt-6"
            opts={{ align: "start", containScroll: "trim" }}
        >
            <CarouselContent className="-ml-3 md:-ml-4">
                {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                    <CarouselItem
                        key={i}
                        className="basis-3/5 sm:basis-2/5 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 pl-3 md:pl-4"
                    >
                        <Skeleton className="w-full aspect-3/4 rounded-2xl bg-white/20" />
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    </section>
);

const ExploreVideos = ({
    initialVideosData,
    initialHasMore,
    initialPage,
    initialCityData,
    initialKmRange,
}) => {
    const { t } = useTranslation();
    const isRTL = useSelector(getIsRtl);
    const [videosData, setVideosData] = useState(initialVideosData);
    const [isFetchingMore, setIsFetchingMore] = useState(false);
    const [hasMore, setHasMore] = useState(initialHasMore);
    const [page, setPage] = useState(initialPage);

    const [api, setApi] = useState();

    // load more only; page 1 comes from ExploreVideosSection with the same params
    const getReels = async (pageNum) => {
        setIsFetchingMore(true);
        try {
            const params = { per_page: PER_PAGE, page: pageNum };
            if (
                Number(initialKmRange) > 0 &&
                (initialCityData?.area || initialCityData?.city)
            ) {
                params.radius = initialKmRange;
                params.latitude = initialCityData.lat;
                params.longitude = initialCityData.long;
            } else if (initialCityData?.area) {
                params.area = initialCityData.area;
            } else if (initialCityData?.city) {
                params.city = initialCityData.city;
            } else if (initialCityData?.state) {
                params.state = initialCityData.state;
            } else if (initialCityData?.country) {
                params.country = initialCityData.country;
            }
            const res = await getReelsApi.getReels(params);
            if (res?.data?.error === false) {
                const data = res?.data?.data;
                const newReels = data?.data || [];
                setVideosData((prev) => [...prev, ...newReels]);
                setHasMore(data?.current_page < data?.last_page);
                setPage(pageNum);
                // wait for the new slides to render before moving onto them
                setTimeout(() => api?.scrollNext(), 200);
            }
        } catch (error) {
            console.error("Explore videos error:", error);
        } finally {
            setIsFetchingMore(false);
        }
    };

    // load the next page once the row reaches its end (arrow or swipe)
    useEffect(() => {
        if (!api || !hasMore || isFetchingMore) return;
        const loadAtEnd = () => {
            if (!api.canScrollNext()) getReels(page + 1);
        };
        api.on("select", loadAtEnd);
        return () => api.off("select", loadAtEnd);
    }, [api, hasMore, isFetchingMore, page]);

    return (
        <section className="mt-10 sm:mt-14 p-4 sm:p-8 rounded-3xl bg-[color-mix(in_srgb,var(--primary)_30%,#020617)] text-white">
            <Carousel
                key={isRTL ? "rtl" : "ltr"}
                className="w-full"
                setApi={setApi}
                opts={{
                    align: "start",
                    containScroll: "trim",
                    direction: isRTL ? "rtl" : "ltr",
                }}
            >
                <div className="space-between gap-4">
                    <h5 className={sectionTitleClass}>
                        {t("exploreVideos")}
                    </h5>
                    {/* no loop, so each arrow disables at its end */}
                    <div className="flex items-center gap-2">
                        <CarouselPrevious className={sectionArrowClass} />
                        {/* stands in for the next arrow while the next page loads */}
                        {isFetchingMore ? (
                            <div className="hidden lg:flex items-center justify-center size-10 shrink-0 rounded-full bg-white text-primary">
                                <CircleNotchIcon size={20} className="animate-spin" />
                            </div>
                        ) : (
                            <CarouselNext className={sectionArrowClass} />
                        )}
                    </div>
                </div>
                <CarouselContent className="-ml-3 md:-ml-4 pt-6 pb-1">
                    {videosData.map((item, i) => (
                        <CarouselItem
                            key={item?.id ?? i}
                            className="basis-3/5 sm:basis-2/5 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 pl-3 md:pl-4"
                        >
                            <ReelCard item={item} variant="home" />
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </section>
    );
};

export default ExploreVideos;
