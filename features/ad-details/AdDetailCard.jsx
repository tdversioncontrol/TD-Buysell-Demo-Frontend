'use client'
import { getReduxCurrentLangCode } from "@/store/slices/languageSlice";
import { formatDateMonthYear } from "@/lib/format";
import { cn } from "@/lib/utils";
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

  return (
    <div className="flex flex-col gap-4 border p-4 sm:p-5 rounded-2xl">
      <div className="flex justify-between gap-3 max-w-full">
        <div className="flex flex-col gap-2">
          <h1
            className="text-xl sm:text-2xl font-bold wrap-anywhere line-clamp-2"
            title={translation?.name || productDetails?.name}
          >
            {translation?.name || productDetails?.name}
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            {price && (
              <h2
                className="text-2xl sm:text-3xl text-primary font-bold wrap-anywhere text-balance line-clamp-2"
                title={price}
              >
                {price}
              </h2>
            )}
            {productDetails?.pricing_mode === "negotiable" && (
              <Badge variant="secondary">{t("pricingNegotiable")}</Badge>
            )}
          </div>
        </div>
        {/* Tablet & Desktop only: like + share buttons (vertical, beside title/price) */}
        <div className="hidden sm:flex flex-col gap-4">
          <button
            className="rounded-full size-8 sm:size-10 flex items-center justify-center border transition-colors hover:bg-primary/10 hover:text-primary"
            onClick={handleLikeItem}
          >
            <HeartIcon
              className={cn("size-4 sm:size-5", productDetails?.is_liked && "text-primary")}
              weight={productDetails?.is_liked ? "fill" : "regular"}
            />
          </button>
          <ShareDropdown
            url={currentUrl}
            title={FbTitle}
            headline={headline}
            companyName={CompanyName}
            className="rounded-full size-8 sm:size-10 flex items-center justify-center border transition-colors hover:bg-primary/10 hover:text-primary bg-white"
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-1 text-xs sm:text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <CalendarCheckIcon className="shrink-0 size-4" weight="bold" />
          <span>{t("postedOn")}: {formatDateMonthYear(productDetails?.created_at, langCode)}</span>
        </div>

        {/* Mobile only: like + share buttons (horizontal, beside date) */}
        <div className="flex gap-2 sm:hidden">
          <button
            className="rounded-full size-8 sm:size-10 flex items-center justify-center border transition-colors hover:bg-primary/10 hover:text-primary"
            onClick={handleLikeItem}
          >
            <HeartIcon
              className={cn("size-4 sm:size-5", productDetails?.is_liked && "text-primary")}
              weight={productDetails?.is_liked ? "fill" : "regular"}
            />
          </button>
          <ShareDropdown
            url={currentUrl}
            title={FbTitle}
            headline={headline}
            companyName={CompanyName}
            className="rounded-full size-8 sm:size-10 flex items-center justify-center border transition-colors hover:bg-primary/10 hover:text-primary bg-white"
          />
        </div>
      </div>
    </div>
  );
};

export default AdDetailCard;
