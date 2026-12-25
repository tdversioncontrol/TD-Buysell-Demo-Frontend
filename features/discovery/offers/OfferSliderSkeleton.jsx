import { Skeleton } from "@/components/ui/skeleton";

// Mirrors OfferSlider's frame and dots row so nothing shifts when it loads.
const OfferSliderSkeleton = () => {
  return (
    <section className="pt-5 pb-4 sm:pt-8 sm:pb-6 bg-linear-to-b from-primary/10 to-transparent">
      <div className="container">
        <Skeleton className="aspect-2/1 w-full max-w-6xl mx-auto rounded-2xl sm:rounded-3xl" />
        <div className="h-2 mt-5" />
      </div>
    </section>
  );
};

export default OfferSliderSkeleton;
