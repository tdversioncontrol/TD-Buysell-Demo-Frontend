"use client";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lang/useTranslation";
import CustomImage from "@/components/common/CustomImage";
import { Separator } from "@/components/ui/separator";
import { Fragment } from "react";
import { cn } from "@/lib/utils";
import Loader from "@/components/common/Loader";
import NoData from "@/components/empty-states/NoData";
import { CaretRightIcon } from "@phosphor-icons/react";

const CategorySelectToListAd = ({
  categories,
  categoriesLoading,
  fetchMoreCategory,
  lastPage,
  currentPage,
  isLoadMoreCat,
  handleCategoryTabClick,
}) => {
  const { t } = useTranslation();
  return (
    <>
      <div className=" grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-0 sm:gap-4">
        {categoriesLoading ? (
          <div className="col-span-full py-28">
            <Loader className="flex justify-center" />
          </div>
        ) : categories?.length > 0 ? (
          categories.map((category, index) => {
            const isLastCategory = categories.length - 1 !== index
            return (
              <Fragment key={category?.id}>
                <div
                  className={cn("flex justify-between items-center cursor-pointer px-2 py-4 sm:p-4 sm:rounded-2xl sm:border sm:border-primary/10 sm:bg-white transition sm:hover:border-primary/40 sm:hover:shadow-lg sm:hover:shadow-primary/10")}
                  onClick={() => handleCategoryTabClick(category)}
                >
                  <div className="flex items-center gap-3">
                    <CustomImage
                      src={category?.image}
                      alt={category?.translated_name || category?.name}
                      height={48}
                      width={48}
                      className="size-14 rounded-xl bg-primary/5 p-2 object-contain"
                    />
                    <span className="ltr:text-left rtl:text-right wrap-anywhere">
                      {category?.translated_name || category?.name}
                    </span>
                  </div>
                  {category?.subcategories?.length > 0 && (
                    <CaretRightIcon size={16} className="rtl:scale-x-[-1]" weight="bold" />
                  )}
                </div>
                {
                  isLastCategory &&
                  <Separator className='col-span-1 sm:hidden' />
                }
              </Fragment>
            );
          })
        ) : (
          <div className="col-span-full">
            <NoData title={t("noCategoryFound")} />
          </div>
        )}
      </div>

      {!categoriesLoading && lastPage > currentPage && (
        <div className="text-center mt-6">
          <Button
            variant="outline"
            className="text-sm sm:text-base text-primary w-[256px]"
            disabled={isLoadMoreCat || categoriesLoading}
            onClick={fetchMoreCategory}
          >
            {isLoadMoreCat ? t("loading") : t("loadMore")}
          </Button>
        </div>
      )}
    </>
  );
};

export default CategorySelectToListAd;
