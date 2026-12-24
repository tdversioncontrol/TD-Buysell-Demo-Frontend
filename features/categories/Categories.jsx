import { Suspense } from "react";
import BreadCrumb from "@/components/common/BreadCrumb";
import CategoriesSection from "@/features/categories/CategoriesSection";
import { CategoriesHeading } from "@/features/categories/CategoriesList";
import { Skeleton } from "@/components/ui/skeleton";

const CategoriesListSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {Array.from({ length: 9 }).map((_, index) => (
      <div key={index} className="flex items-center gap-3 p-3 border rounded-xl">
        <Skeleton className="size-10 rounded-lg shrink-0" />
        <div className="flex-1 flex flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
    ))}
  </div>
);

const Categories = ({ langCode, module }) => {
  return (
    <>
      <BreadCrumb items={[{ nameKey: "categories" }]} />
      <div className="container mt-8 mb-12">
        <CategoriesHeading module={module} />
        <Suspense fallback={<CategoriesListSkeleton />}>
          <CategoriesSection langCode={langCode} module={module} />
        </Suspense>
      </div>
    </>
  );
};

export default Categories;
