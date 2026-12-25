import { Skeleton } from "@/components/ui/skeleton";

const PopularCategoriesSkeleton = () => {
  return (
    <div className="min-w-0 xl:order-1 xl:basis-1/3 xl:grow p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border border-primary/10">
      <Skeleton className="w-1/2 h-9" />
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-2 gap-3 mt-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="w-full h-28 rounded-2xl" />
        ))}
      </div>
    </div>
  );
};

export default PopularCategoriesSkeleton;
