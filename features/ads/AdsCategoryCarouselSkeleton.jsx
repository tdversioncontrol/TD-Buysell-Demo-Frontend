import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";

const AdsCategoryCarouselSkeleton = () => {
  return (
    <>
      <div className="space-between">
        <Skeleton className="w-1/4 h-10 bg-white/20" />
        <div className="flex gap-2">
          <Skeleton className="size-9 sm:size-11 rounded-full bg-white/20" />
          <Skeleton className="size-9 sm:size-11 rounded-full bg-white/20" />
        </div>
      </div>
      <Carousel className="w-full mt-6" opts={{ align: "start", containScroll: "trim" }}>
        <CarouselContent className="-ml-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <CarouselItem
              key={index}
              className="basis-auto pl-3"
            >
              <Skeleton className="w-44 h-14 rounded-full bg-white/20" />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </>
  );
};

export default AdsCategoryCarouselSkeleton;
