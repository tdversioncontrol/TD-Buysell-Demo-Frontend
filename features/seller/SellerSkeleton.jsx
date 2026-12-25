import { Skeleton } from '@/components/ui/skeleton';
import { SellerListingsSkeleton } from '@/features/seller/listings/SellerListingsSkeleton';

// Suspense fallback for the whole seller shell. Server-rendered, so it can't
// know the active tab — tabs always mount on "live ads", so it shows listings.
const SellerSkeleton = () => {
  return (
    <div className="container mx-auto mt-14 flex flex-col gap-8">
      <Skeleton className="h-60 w-full rounded-3xl" />
      <div className="flex justify-center gap-8">
        <Skeleton className="h-10 w-24" />
        <Skeleton className="h-10 w-24" />
      </div>
      <SellerListingsSkeleton />
    </div>
  );
};

export default SellerSkeleton;
