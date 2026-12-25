import AdCardSkeleton from "@/components/common/AdCardSkeleton";

// Server-safe fallbacks: no t() (client-only) so these can sit in a
// server-rendered <Suspense fallback>.
// Grid only — the sort/view bar is part of the suspended section, so drawing a
// placeholder for it would flash a fake toolbar over the real one on sorts.
export const SellerListingsSkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
    {Array.from({ length: 8 }).map((_, index) => (
      <div key={index}>
        <AdCardSkeleton />
      </div>
    ))}
  </div>
);
