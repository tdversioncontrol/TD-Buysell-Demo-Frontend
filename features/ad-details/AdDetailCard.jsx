'use client'
import { getReduxCurrentLangCode } from "@/store/slices/languageSlice";
import { formatDateMonthYear } from "@/lib/format";
import { CalendarCheckIcon, HeartIcon } from "@phosphor-icons/react";
import { manageFavouriteApi } from "@/lib/api";
import { toast } from "sonner";
import { getIsLoggedIn } from "@/store/slices/authSlice";
import { useSelector } from "react-redux";
import { getCompanyName } from "@/store/slices/settingSlice";
import ShareDropdown from "@/components/common/ShareDropdown";
import { setIsLoginOpen } from "@/store/slices/globalStateSlice";
import { useNavigate } from "@/hooks/useNavigate";
import { useTranslation } from "@/lang/useTranslation";
import { Badge } from "@/components/ui/badge";

const AdDetailCard = ({ productDetails, setProductDetails }) => {
  const { t } = useTranslation();
  const langCode = useSelector(getReduxCurrentLangCode);
  const { buildShareUrl } = useNavigate();
  // share under the ad's own module, not the one in the URL
  const currentUrl = buildShareUrl(`/ad-details/${productDetails?.slug}`, productDetails?.category?.module?.slug);
  const translation = productDetails?.translated_item;
  const isLoggedIn = useSelector(getIsLoggedIn);
  const CompanyName = useSelector(getCompanyName);
  const FbTitle =
    translation?.name + " | " + CompanyName;
  const headline = `🚀 Discover the perfect deal! Explore "${translation?.name}" from ${CompanyName} and grab it before it's gone. Shop now at`;

  const isJobCategory = Number(productDetails?.category?.is_job_category) === 1;
  const price = productDetails?.pricing_mode === "price_on_request"
    ? t(isJobCategory ? "salaryNotDisclosedLabel" : "contactForPrice")
    // older job ads have no pricing_mode but were saved as a salary range
    : productDetails?.pricing_mode === "range" || (isJobCategory && !productDetails?.pricing_mode)
      ? productDetails?.formatted_salary_range
      : productDetails?.formatted_price;

  const handleLikeItem = async () => {
    if (!isLoggedIn) {
      setIsLoginOpen(true);
      return;
    }
    try {
      const response = await manageFavouriteApi.manageFavouriteApi({
        item_id: productDetails?.id,
      });
      if (response?.data?.error === false) {
        setProductDetails((prev) => ({
          ...prev,
          is_liked: !productDetails?.is_liked,
        }));
      }
      toast.success(response?.data?.message);
    } catch (error) {
      console.log(error);
    }
  };

  const actionClass =
    "rounded-full size-11 flex items-center justify-center border border-primary/20 bg-white text-primary transition-colors hover:bg-primary hover:text-white";

  return (
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-10">
      <div className="flex flex-col gap-3 min-w-0">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarCheckIcon className="shrink-0 size-4 text-primary" weight="bold" />
          <span>{t("postedOn")}: {formatDateMonthYear(productDetails?.created_at, langCode)}</span>
        </div>
        <h1
          className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-balance wrap-anywhere line-clamp-2"
          title={translation?.name || productDetails?.name}
        >
          {translation?.name || productDetails?.name}
        </h1>
      </div>
      <div className="flex items-center justify-between lg:justify-end gap-5 shrink-0 lg:max-w-1/2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {productDetails?.pricing_mode === "negotiable" && (
            <Badge variant="secondary">{t("pricingNegotiable")}</Badge>
          )}
          {price && (
            <h2
              className="text-3xl lg:text-4xl text-primary font-bold tracking-tight wrap-anywhere text-balance line-clamp-2"
              title={price}
            >
              {price}
            </h2>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <button className={actionClass} onClick={handleLikeItem}>
            <HeartIcon className="size-5" weight={productDetails?.is_liked ? "fill" : "regular"} />
          </button>
          <ShareDropdown
            url={currentUrl}
            title={FbTitle}
            headline={headline}
            companyName={CompanyName}
            className={actionClass}
          />
        </div>
      </div>
    </div>
  );
};

export default AdDetailCard;
