import { Skeleton } from "@/components/ui/skeleton";
import BlogCardSkeleton from "@/features/blogs/shared/BlogCardSkeleton";

// Server-safe fallbacks: no t() (client-only) so these can sit in a
// server-rendered <Suspense fallback>. Section titles render as bars.
export const BlogsListSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
    <Skeleton className="md:col-span-full h-80 rounded-3xl" />
    {Array.from({ length: 4 }).map((_, index) => (
      <BlogCardSkeleton key={index} />
    ))}
  </div>
);

export const BlogCategorySkeleton = () => (
  <div className="flex flex-wrap gap-2">
    {Array.from({ length: 5 }).map((_, i) => (
      <Skeleton key={i} className="h-9 w-32 rounded-full bg-white/15" />
    ))}
  </div>
);

export const TagsSkeleton = ({ bar }) => (
  <div className={`flex gap-2 ${bar ? "overflow-hidden" : "flex-wrap"}`}>
    {Array.from({ length: 10 }).map((_, index) => (
      <Skeleton key={index} className="w-24 h-9 rounded-full shrink-0" />
    ))}
  </div>
);

export const PopularPostsSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 rounded-3xl bg-primary/5 p-5 sm:p-8">
    {Array.from({ length: 4 }).map((_, index) => (
      <Skeleton key={index} className="h-26 rounded-2xl" />
    ))}
  </div>
);
