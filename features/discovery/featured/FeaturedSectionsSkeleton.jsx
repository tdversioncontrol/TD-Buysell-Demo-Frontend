import { Skeleton } from "@/components/ui/skeleton";
import AdCardSkeleton from "@/components/common/AdCardSkeleton";

const FeaturedSectionsSkeleton = () => {
  return (
    <div className="mt-10 sm:mt-14 flex flex-col lg:flex-row gap-3 lg:gap-6">
      <Skeleton className="h-20 lg:h-auto shrink-0 lg:w-64 xl:w-72 rounded-2xl sm:rounded-3xl" />
      <div className="flex-1 min-w-0 grid grid-flow-col auto-cols-[45%] md:auto-cols-[30%] gap-3 sm:gap-5 overflow-x-auto scrollbar-none snap-x snap-mandatory *:snap-start lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible">
        {Array.from({ length: 3 }).map((_, index) => (
          <AdCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedSectionsSkeleton;
