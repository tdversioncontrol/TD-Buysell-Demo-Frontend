import { getLocationCookie } from "@/lib/server/locationCookie";
import { etagFetch } from "@/lib/server/etagFetch";
import { MODULE_HEADER } from "@/lib/constants";
import PopularCategoriesCarousel from "@/features/discovery/popular-categories/PopularCategoriesCarousel";

const getPopularCategories = async (langCode, module) => {
  try {
    const json = await etagFetch(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}get-popular-categories`,
      {
        key: `popular-categories:${module}:${langCode || "en"}`,
        headers: {
          "Content-Language": langCode || "en",
          [MODULE_HEADER]: module,
        },
      }
    );
    return json?.data || [];
  } catch (error) {
    console.error("Error fetching popular categories:", error);
    return [];
  }
};

const PopularCategoriesSection = async ({ langCode, module }) => {
  const [cateData, location] = await Promise.all([
    getPopularCategories(langCode, module),
    getLocationCookie(),
  ]);

  if (!cateData.length) return null;

  return (
    <PopularCategoriesCarousel
      // Same remount reasoning as AllItemsSection.
      key={JSON.stringify({ langCode, location })}
      cateData={cateData}
      cityData={location}
      kmRange={Number(location?.kmRange) || 0}
    />
  );
};

export default PopularCategoriesSection;
