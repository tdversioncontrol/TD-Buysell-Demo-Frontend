import { authHeader, buildLocationParams, getLocationCookie } from "@/lib/server/locationCookie";
import { etagFetch } from "@/lib/server/etagFetch";
import { MODULE_HEADER } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";
import AllItems from "@/features/discovery/all-items/AllItems";
import AllItemsCardsSkeleton from "@/features/discovery/all-items/AllItemsSkeleton";

const getAllItems = async (location, langCode, module) => {
  try {
    const params = new URLSearchParams({
      page: "1",
      current_page: "home",
      ...buildLocationParams(location),
    });

    return await etagFetch(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}get-item-list?${params}`,
      {
        key: `all-items:${module}:${langCode || "en"}:${params.toString()}`,
        headers: {
          "Content-Language": langCode || "en",
          [MODULE_HEADER]: module,
          ...(await authHeader()),
        },
      }
    );
  } catch (error) {
    console.error("Error fetching all items:", error);
    return null;
  }
};

const AllItemsSection = async ({ langCode, module, aboveBanners, belowBanners }) => {
  const location = await getLocationCookie();
  const json = await getAllItems(location, langCode, module);
  const apiMessage = json?.message;
  const isNoItemsInLocation = apiMessage?.toLowerCase().includes("no ads found");
  const items = json?.data?.data || [];

  return (
    <AllItems
      // Forces a remount when location/language/module actually changes —
      // without it, React preserves the existing instance and its
      // useState(initialItems) never re-initializes from the fresh props.
      key={JSON.stringify({ langCode, module, location })}
      initialItems={items}
      initialLocationAlertMessage={isNoItemsInLocation && items.length > 0 ? apiMessage : ""}
      initialCurrentPage={json?.data?.current_page || 1}
      initialHasMore={(json?.data?.current_page || 1) < (json?.data?.last_page || 1)}
      initialCityData={location}
      initialKmRange={Number(location?.kmRange) || 0}
      aboveBanners={aboveBanners}
      belowBanners={belowBanners}
    />
  );
};

export const AllItemsSkeleton = () => (
  <section className="mt-10 sm:mt-14">
    <Skeleton className="h-9 w-56" />
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-5 mt-6">
      <AllItemsCardsSkeleton />
    </div>
  </section>
);

export default AllItemsSection;
