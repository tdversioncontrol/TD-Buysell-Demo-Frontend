"use client";
import { useState } from "react";
import { useSelector } from "react-redux";
import { categoryApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import CustomLink from "@/components/common/CustomLink";
import NoData from "@/components/empty-states/NoData";
import CategoryCard from "@/features/categories/CategoryCard";
import { useTranslation } from "@/lang/useTranslation";
import { getModuleBySlug } from "@/store/slices/settingSlice";
import { ArrowRightIcon, SquaresFourIcon } from "@phosphor-icons/react";

// Rendered outside the list <Suspense> so the <h1> doesn't wait on the categories fetch.
export const CategoriesHeading = ({ module }) => {
  const { t } = useTranslation();
  const moduleName = useSelector((state) => getModuleBySlug(state, module))?.name;

  return (
    <div className="flex items-center justify-between gap-2 pb-4 border-b mb-6">
      <div className="flex items-center gap-2">
        <span className="size-8 bg-muted rounded-lg flex items-center justify-center shrink-0">
          <SquaresFourIcon size={18} weight="bold" className="text-primary" />
        </span>
        <h1 className="text-xl font-medium">
          {t("allModuleCategory").replace("{module}", moduleName ?? "")}
        </h1>
      </div>
      <CustomLink href="/ads" className="flex items-center gap-1 text-primary text-xs sm:text-sm text-nowrap">
        {t("viewAllAds")}
        <ArrowRightIcon className="size-3 sm:size-3.5 rtl:rotate-180 text-black" />
      </CustomLink>
    </div>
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
