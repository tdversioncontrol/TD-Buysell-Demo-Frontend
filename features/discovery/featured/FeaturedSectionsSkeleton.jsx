import { Skeleton } from "@/components/ui/skeleton";
import AdCardSkeleton from "@/components/common/AdCardSkeleton";

const FeaturedSectionsSkeleton = () => {
  return (
    <div className="mt-10 sm:mt-14 p-4 sm:p-8 rounded-3xl bg-primary/5">
      <div className="space-between gap-4">
        <Skeleton className="w-1/4 h-9" />
        <Skeleton className="w-24 h-10 rounded-full" />
      </div>
      <div className="grid grid-flow-col auto-cols-[45%] md:auto-cols-[30%] gap-3 sm:gap-5 mt-6 overflow-x-auto scrollbar-none snap-x snap-mandatory *:snap-start lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <AdCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedSectionsSkeleton;
