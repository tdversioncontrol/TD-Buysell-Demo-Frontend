import { Skeleton } from "@/components/ui/skeleton";

// Mirrors OfferSlider's Carousel/CarouselContent/CarouselItem classes so widths, gaps and peek match.
const OfferSliderSkeleton = () => {
  return (
    <section className="py-6">
      <div className="container">
        <div className="overflow-hidden">
          <div className="flex -ml-3 md:-ml-7.5">
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="min-w-0 shrink-0 grow-0 basis-[85%] md:basis-10/12 pl-3 md:pl-7.5">
                <Skeleton className="aspect-983/493 w-full rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSliderSkeleton;
