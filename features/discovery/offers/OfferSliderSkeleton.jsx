import { Skeleton } from "@/components/ui/skeleton";

// Mirrors OfferSlider's frame so nothing shifts when it loads.
const OfferSliderSkeleton = () => {
  return (
    <div className="min-w-0 xl:order-2 xl:basis-2/3 xl:grow xl:self-center">
      <Skeleton className="aspect-2/1 w-full max-w-6xl mx-auto rounded-2xl sm:rounded-3xl" />
    </div>
  );
};

export default OfferSliderSkeleton;
