import AdCardSkeleton from "@/components/common/AdCardSkeleton";
import { ADS_PER_PAGE } from "@/features/ads/lib/adsData";
import { adsGridClass } from "@/features/ads/adsStyles";

// Suspense fallback for the streamed listing. The toolbar lives outside the
// boundary, so only the cards are replaced while a new filter set loads.
const AdsListingSkeleton = () => (
  <div className={adsGridClass}>
    {Array.from({ length: ADS_PER_PAGE }).map((_, index) => (
      <div key={index} className="min-w-0">
        <AdCardSkeleton />
      </div>
    ))}
  </div>
);

export default AdsListingSkeleton;
