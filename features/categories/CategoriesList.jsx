"use client";
import { useState } from "react";
import { useSelector } from "react-redux";
import { categoryApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/common/PageHero";
import CustomLink from "@/components/common/CustomLink";
import NoData from "@/components/empty-states/NoData";
import CategoryCard from "@/features/categories/CategoryCard";
import { useTranslation } from "@/lang/useTranslation";
import { getModuleBySlug } from "@/store/slices/settingSlice";
import { ArrowRightIcon } from "@phosphor-icons/react";

// Rendered outside the list <Suspense> so the <h1> doesn't wait on the categories fetch.
export const CategoriesHeading = ({ module }) => {
  const { t } = useTranslation();
  const moduleName = useSelector((state) => getModuleBySlug(state, module))?.name;

  return (
    <PageHero
      items={[{ nameKey: "categories" }]}
      title={t("allModuleCategory").replace("{module}", moduleName ?? "")}
      action={
        <CustomLink href="/ads" className="flex items-center gap-2 h-11 px-6 rounded-full bg-white text-primary text-sm font-semibold text-nowrap transition-colors hover:bg-white/90">
          {t("viewAllAds")}
          <ArrowRightIcon size={16} weight="bold" className="rtl:rotate-180" />
        </CustomLink>
      }
    />
  );
};

// Page 1 is server-rendered and arrives as props; this component only owns
// "load more".
const CategoriesList = ({
  initialCategories = [],
  initialCurrentPage = 1,
  initialHasMore = false,
}) => {
  const { t } = useTranslation();
  const [categories, setCategories] = useState(initialCategories);
  const [currentPage, setCurrentPage] = useState(initialCurrentPage);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [isLoadMore, setIsLoadMore] = useState(false);

  const handleLoadMore = async () => {
    try {
      setIsLoadMore(true);
      const res = await categoryApi.getCategory({ page: currentPage + 1 });
      if (res?.data?.error === false) {
        setCategories((prev) => [...prev, ...(res?.data?.data?.data ?? [])]);
        setCurrentPage(res?.data?.data?.current_page);
        setHasMore(res?.data?.data?.current_page < res?.data?.data?.last_page);
      } else {
        console.error(res?.data?.message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadMore(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {categories?.length > 0 ? (
          categories.map((category) => (
            <CategoryCard
              key={category?.id}
              slug={category?.slug}
              translatedName={category?.translated_name}
              image={category?.image}
              adsCount={category?.all_items_count}
            />
          ))
        ) : (
          <div className="col-span-full">
            <NoData title={t("noCategoryFound")} />
          </div>
        )}
      </div>
      {hasMore && (
        <div className="text-center mt-6">
          <Button
            variant="outline"
            className="text-sm sm:text-base text-primary w-64"
            disabled={isLoadMore}
            onClick={handleLoadMore}
          >
            {isLoadMore ? t("loading") : t("loadMore")}
          </Button>
        </div>
      )}
    </>
  );
};

export default CategoriesList;
