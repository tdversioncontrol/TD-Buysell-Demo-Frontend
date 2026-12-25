import { Suspense } from "react";
import CategoriesSection from "@/features/categories/CategoriesSection";
import { CategoriesHeading } from "@/features/categories/CategoriesList";
import { Skeleton } from "@/components/ui/skeleton";

const CategoriesListSkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
    {Array.from({ length: 12 }).map((_, index) => (
      <Skeleton key={index} className="h-40 sm:h-52 rounded-3xl" />
    ))}
  </div>
);

const Categories = ({ langCode, module }) => {
  return (
    <>
      <CategoriesHeading module={module} />
      <div className="container mt-6 mb-12">
        <Suspense fallback={<CategoriesListSkeleton />}>
          <CategoriesSection langCode={langCode} module={module} />
        </Suspense>
      </div>
    </>
  );
};

export default Categories;
