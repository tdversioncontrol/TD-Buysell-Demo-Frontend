import { useTranslation } from "@/lang/useTranslation";
import { getReduxCurrentLangCode } from "@/store/slices/languageSlice";
import { formatDateMonthYear } from "@/lib/format";
import { BriefcaseIcon, CalendarCheckIcon, HeartIcon, EyeIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { deleteItemApi } from "@/lib/api";
import CustomLink from "@/components/common/CustomLink";
import { getCompanyName } from "@/store/slices/settingSlice";
import ShareDropdown from "@/components/common/ShareDropdown";
import { useState } from "react";
import JobApplicationModal from "@/features/ad-details/jobs/JobApplicationModal";
import DeleteConfirmDialog from "@/components/common/DeleteConfirmDialog";
import { useNavigate } from "@/hooks/useNavigate";
import { Badge } from "@/components/ui/badge";

const MyAdsListingDetailCard = ({ productDetails }) => {
  const { navigate, buildShareUrl } = useNavigate();
  const CompanyName = useSelector(getCompanyName);

  const [IsDeleteAccount, setIsDeleteAccount] = useState(false);
  const [IsDeletingAccount, setIsDeletingAccount] = useState(false);

  const [IsShowJobApplications, setIsShowJobApplications] = useState(false);
  const productName =
    productDetails?.translated_item?.name || productDetails?.name;
  // share under the ad's own module, not the one in the URL
  const currentUrl = buildShareUrl(`/ad-details/${productDetails?.slug}`, productDetails?.category?.module?.slug);
  const FbTitle = productName + " | " + CompanyName;
  const headline = `🚀 Discover the perfect deal! Explore "${productName}" from ${CompanyName} and grab it before it's gone. Shop now at`;
  const { t } = useTranslation();
  const langCode = useSelector(getReduxCurrentLangCode);
  const isEditable =
    productDetails?.status &&
    !["permanent rejected", "inactive", "sold out", "expired"].includes(
      productDetails.status
    );

  // job application variables
  const isJobCategory = Number(productDetails?.category?.is_job_category) === 1;
  const isShowReceivedJobApplications =
    isJobCategory &&
    (productDetails?.status === "approved" ||
      productDetails?.status === "featured" ||
      productDetails?.status === "sold out");

  const price = productDetails?.pricing_mode === "price_on_request"
    ? t(isJobCategory ? "salaryNotDisclosedLabel" : "contactForPrice")
    // older job ads have no pricing_mode but were saved as a salary range
    : productDetails?.pricing_mode === "range" || (isJobCategory && !productDetails?.pricing_mode)
      ? productDetails?.formatted_salary_range
      : productDetails?.formatted_price;

  const deleteAd = async () => {
    try {
      setIsDeletingAccount(true);
      const res = await deleteItemApi.deleteItem({
        item_id: productDetails?.id,
      });
      if (res?.data?.error === false) {
        toast.success(t("adDeleted"));
        navigate("/my-ads");
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsDeletingAccount(false);
    }
  };

  return (
    <>
      <div className="flex flex-col border rounded-2xl">
        <div className="flex  w-full flex-col gap-4 p-4 border-b">
          <div className="flex justify-between max-w-full">
            <h1
              className="text-2xl font-bold tracking-tight wrap-anywhere line-clamp-2"
              title={productName}
            >
              {productName}
            </h1>
            {productDetails?.status === "approved" && (
              <ShareDropdown
                url={currentUrl}
                title={FbTitle}
                headline={headline}
                companyName={CompanyName}
                className="rounded-full size-10 flex items-center justify-center p-2 border"
              />
            )}
          </div>
          <div className="flex justify-between items-end w-full">
            <div className="flex flex-wrap items-center gap-2">
              {price && (
                <h2
                  className="text-primary text-3xl font-bold wrap-anywhere text-balance line-clamp-2"
                  title={price}
                >
                  {price}
                </h2>
              )}
              {productDetails?.pricing_mode === "negotiable" && (
                <Badge variant="secondary">{t("pricingNegotiable")}</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground whitespace-nowrap">
              {t("adId")} #{productDetails?.id}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center text-muted-foreground gap-1 p-4 border-b flex-wrap">
          <div className="text-sm flex items-center gap-1 ">
            <CalendarCheckIcon size={14} weight="bold" />
            {t("postedOn")}: {formatDateMonthYear(productDetails?.created_at, langCode)}
          </div>
          <div className="ltr:border-l rtl:border-r gap-1 flex items-center text-sm px-2">
            <EyeIcon size={14} weight="bold" />
            {t("views")}: {productDetails?.clicks}
          </div>
          <div className="ltr:border-l rtl:border-r gap-1 flex items-center text-sm px-2">
            <HeartIcon size={14} weight="bold" />
            {t("favorites")}: {productDetails?.total_likes}
          </div>
        </div>
        <div className="p-4 flex items-center gap-4 flex-wrap">
          <button
            className="py-2 px-4 flex-1 rounded-full bg-primary/10 text-primary font-semibold"
            onClick={() => setIsDeleteAccount(true)}
          >
            {t("delete")}
          </button>

          {isEditable && (
            <CustomLink
              href={`/edit-listing/${productDetails?.id}`}
              className="bg-primary py-2 px-4 flex-1 rounded-full text-white font-semibold text-center"
            >
              {t("edit")}
            </CustomLink>
          )}

          {isShowReceivedJobApplications && (
            <button
              onClick={() => setIsShowJobApplications(true)}
              className="bg-primary/10 py-2 px-4 flex-1 rounded-full text-primary font-semibold whitespace-nowrap flex items-center gap-2 justify-center"
            >
              <BriefcaseIcon />
              {t("jobApplications")}
            </button>
          )}
        </div>
      </div>
      <JobApplicationModal
        IsShowJobApplications={IsShowJobApplications}
        setIsShowJobApplications={setIsShowJobApplications}
        listingId={productDetails?.id}
        isJobFilled={productDetails?.status === "sold out"}
      />
      <DeleteConfirmDialog
        open={IsDeleteAccount}
        onCancel={() => setIsDeleteAccount(false)}
        onConfirm={deleteAd}
        title={t("areYouSure")}
        description={t("youWantToDeleteThisAd")}
        confirmDisabled={IsDeletingAccount}
      />
    </>
  );
};

export default MyAdsListingDetailCard;
