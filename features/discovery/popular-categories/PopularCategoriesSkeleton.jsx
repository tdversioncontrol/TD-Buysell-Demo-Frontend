import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";

const PopularCategoriesSkeleton = () => {
  return (
    <>
      <div className="mt-10 sm:mt-14">
        <div className="space-between">
          <Skeleton className="w-1/4 h-9" />
                  </div>
        <Carousel
          className="w-full mt-4"
          opts={{
            align: "start",
            containScroll: "trim",
          }}
        >
          <CarouselContent className="-ml-3 md:-ml-4 py-2">
            {Array.from({ length: 9 }).map((_, index) => (
              <CarouselItem
                key={index}
                className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6 xl:basis-1/7 2xl:basis-1/8 pl-3 md:pl-4"
              >
                <Skeleton className="w-full h-28 sm:h-40 rounded-2xl" />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </>
  );
};

export default PopularCategoriesSkeleton;
