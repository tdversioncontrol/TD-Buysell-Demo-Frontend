'use client';
import { timeAgo } from "@/lib/format";
import { manageFavouriteApi } from "@/lib/api";
import { useSelector } from "react-redux";
import { getIsLoggedIn } from "@/store/slices/authSlice";
import CustomLink from "@/components/common/CustomLink";
import { toast } from "sonner";
import { setIsLoginOpen } from "@/store/slices/globalStateSlice";
import CustomImage from "./CustomImage";
import { HeartIcon, SealCheckIcon } from "@phosphor-icons/react";
import { useDebouncedToggle } from "@/hooks/useDebouncedToggle";
import { useTranslation, useLocale } from "@/lang/useTranslation";

const STYLES = {
  default: {
    card: "group border p-2 rounded-2xl flex flex-col gap-2 h-full bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
    media: "relative overflow-hidden rounded",
    image: "w-full aspect-square rounded object-cover transition-transform duration-300 group-hover:scale-105",
    badge: "flex items-center gap-1 ltr:rounded-tl rtl:rounded-tr py-0.5 px-1 bg-primary absolute top-0 ltr:left-0 rtl:right-0",
    badgeText: "text-white text-xs sm:text-sm",
    like: "absolute size-6 sm:size-9 ltr:right-2 rtl:left-2 top-2 bg-white rounded-full flex items-center justify-center text-primary",
    likeIcon: "size-4 sm:size-6",
    price: "text-sm sm:text-lg font-bold break-all text-balance line-clamp-2",
    name: "text-sm sm:text-base font-medium line-clamp-1",
    address: "text-xs sm:text-sm opacity-65 line-clamp-1",
    time: "text-xs sm:text-sm opacity-65",
  },
  // Name first, then price; image runs edge to edge.
  home: {
    card: "group flex flex-col h-full rounded-2xl border border-primary/10 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10",
    media: "relative overflow-hidden",
    image: "w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105",
    badge: "flex items-center gap-1 rounded-full py-1 px-2 bg-primary absolute top-2 sm:top-3 ltr:left-2 rtl:right-2 sm:ltr:left-3 sm:rtl:right-3",
    badgeText: "text-white text-xs font-semibold",
    like: "absolute size-8 sm:size-9 ltr:right-2 rtl:left-2 top-2 sm:ltr:right-3 sm:rtl:left-3 sm:top-3 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary shadow-sm",
    likeIcon: "size-4 sm:size-5",
    name: "order-1 px-3 sm:px-4 pt-3 sm:pt-4 text-sm sm:text-base font-semibold line-clamp-1 transition-colors group-hover:text-primary",
    price: "order-2 px-3 sm:px-4 pt-1 text-base sm:text-xl font-bold text-primary break-all text-balance line-clamp-2",
    address: "order-3 mx-3 sm:mx-4 mt-auto text-xs sm:text-sm text-muted-foreground line-clamp-1 pt-2",
    time: "order-4 px-3 sm:px-4 pt-0.5 pb-3 sm:pb-4 text-xs text-muted-foreground",
  },
};

const AdCard = ({ item, handleLike, variant = "default" }) => {
  const styles = STYLES[variant];
  const { t } = useTranslation();
  const isLoggedIn = useSelector(getIsLoggedIn)
  const locale = useLocale();
  const isJobCategory = Number(item?.is_job_category) === 1;
  const price = item?.pricing_mode === "price_on_request"
    ? t(isJobCategory ? "salaryNotDisclosedLabel" : "contactForPrice")
    // older job ads have no pricing_mode but were saved as a salary range
    : item?.pricing_mode === "range" || (isJobCategory && !item?.pricing_mode)
      ? item?.formatted_salary_range
      : item?.formatted_price;
  const isHidePrice = !price;

  const productLink =
    item?.is_my_listing
      ? `/my-listing/${item?.slug}`
      : `/ad-details/${item?.slug}`;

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
      (liked) => handleLike(item?.id, liked), // parent just sets the flag, no toggling logic there
      () => manageFavouriteApi.manageFavouriteApi({ item_id: item?.id }),
      () => toast.error(t("failedToLike"))
    );
  };

  return (
    <CustomLink
      href={productLink}
      prefetch={false}
      className={styles.card}
    >
      <div className={styles.media}>
        <CustomImage
          src={item?.image}
          width={288}
          height={249}
          className={styles.image}
          alt={item?.translation?.name || "Product"}
        />
        {item?.is_feature && (
          <div className={styles.badge}>
            <SealCheckIcon size={16} color="white" weight="bold" />
            <p className={styles.badgeText}>{t("featured")}</p>
          </div>
        )}
        <div
          onClick={handleLikeItem}
          data-prevent-progress="true"
          className={styles.like}
        >
          <button className="flex items-center justify-center">
            <HeartIcon className={styles.likeIcon} weight={item?.is_liked ? 'fill' : 'regular'} />
          </button>
        </div>
      </div>

      {!isHidePrice && (
        <p
          className={styles.price}
          title={price}
        >
          {price}
        </p>
      )}
      <p className={styles.name}>
        {item?.translation?.name}
      </p>
      <p className={styles.address}>
        {item?.translation?.address}
      </p>
      <p className={styles.time} suppressHydrationWarning>
        {timeAgo(item?.published_at, locale, t)}&lrm;
      </p>
    </CustomLink>
  );
};

export default AdCard;
