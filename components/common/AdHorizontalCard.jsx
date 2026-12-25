'use client';
import { timeAgo } from "@/lib/format";
import { HeartIcon, SealCheckIcon } from "@phosphor-icons/react";
import { manageFavouriteApi } from "@/lib/api";
import { useSelector } from "react-redux";
import { getIsLoggedIn } from "@/store/slices/authSlice";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import CustomLink from "@/components/common/CustomLink";
import { setIsLoginOpen } from "@/store/slices/globalStateSlice";
import CustomImage from "./CustomImage";
import { useDebouncedToggle } from "@/hooks/useDebouncedToggle";
import { useTranslation, useLocale } from "@/lang/useTranslation";

const AdHorizontalCard = ({ item, handleLike, compact = false }) => {
  const { t } = useTranslation();
  const locale = useLocale();
  const isLoggedIn = useSelector(getIsLoggedIn)

  const productLink =
    item?.is_my_listing
      ? `/my-listing/${item?.slug}`
      : `/ad-details/${item?.slug}`;

  const isJobCategory = Number(item?.is_job_category) === 1;
  const price = item?.pricing_mode === "price_on_request"
    ? t(isJobCategory ? "salaryNotDisclosedLabel" : "contactForPrice")
    // older job ads have no pricing_mode but were saved as a salary range
    : item?.pricing_mode === "range" || (isJobCategory && !item?.pricing_mode)
      ? item?.formatted_salary_range
      : item?.formatted_price;
  const isHidePrice = !price;

  const toggleLike = useDebouncedToggle();

  const handleLikeItem = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn) {
      setIsLoginOpen(true);
      return;
    }
    toggleLike(
      item?.id,
      item?.is_liked,
      (liked) => handleLike(item?.id, liked),
      () => manageFavouriteApi.manageFavouriteApi({ item_id: item?.id }),
      () => toast.error(t("failedToLike"))
    );
  };

  return (
    <CustomLink
      href={productLink}
      prefetch={false}
      className="group flex gap-3 sm:gap-5 w-full relative p-2 sm:p-3 rounded-2xl border border-primary/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
    >
      <div className={cn("w-25 shrink-0 overflow-hidden rounded-xl", compact ? "sm:w-32" : "sm:w-54.75")}>
        <CustomImage
          src={item?.image}
          width={219}
          height={190}
          alt={item?.translation?.name || "Product"}
          className={cn("w-full h-auto aspect-square object-cover transition-transform duration-300 group-hover:scale-105", !compact && "sm:aspect-219/190")}
        />
      </div>
      <div className={cn("flex flex-col gap-1 justify-between flex-1 relative min-w-0", !compact && "sm:gap-2")}>
        <div className="flex items-center gap-1">
          {item?.is_feature && (
            <div className="flex items-center gap-1 rounded-full py-1 px-2 bg-primary w-fit">
              <SealCheckIcon size={16} color="white" weight="bold" />
              <p className="text-white text-xs font-semibold">{t("featured")}</p>
            </div>
          )}
          <div
            onClick={handleLikeItem}
            data-prevent-progress="true"
            className="ms-auto size-6 sm:size-9 bg-white rounded-full flex items-center justify-center text-primary"
          >
            <button>
              <HeartIcon className="size-4 sm:size-6" weight={item?.is_liked ? 'fill' : 'regular'} />
            </button>
          </div>
        </div>

        <div className={cn("flex flex-col gap-1", !compact && "sm:gap-2")}>
          {!isHidePrice && (
            <p className="text-base sm:text-xl font-bold text-primary truncate" title={price}>
              {price}
            </p>
          )}

          <p
            className="text-base font-semibold line-clamp-1"
            title={item?.translation?.name}
          >
            {item?.translation?.name}
          </p>

          <p className="text-xs sm:text-sm opacity-65 line-clamp-1">
            {item?.translation?.address}
          </p>
        </div>
        <div className="flex justify-end">
          <p className="text-xs sm:text-sm opacity-65 whitespace-nowrap" suppressHydrationWarning>
            {timeAgo(item?.published_at, locale, t)}&lrm;
          </p>
        </div>
      </div>
    </CustomLink>
  );
};

export default AdHorizontalCard;
