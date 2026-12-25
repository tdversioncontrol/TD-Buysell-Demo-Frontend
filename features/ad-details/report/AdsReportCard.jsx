import { useState } from "react";
import { WarningOctagonIcon } from "@phosphor-icons/react";
import ReportModal from "@/features/ad-details/report/ReportModal";
import { getIsLoggedIn } from "@/store/slices/authSlice";
import { useSelector } from "react-redux";
import { setIsLoginOpen } from "@/store/slices/globalStateSlice";
import { useTranslation } from "@/lang/useTranslation";
const AdsReportCard = ({ productDetails, setProductDetails }) => {
  const { t } = useTranslation();
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const isLoggedIn = useSelector(getIsLoggedIn);

  const handleReportAd = () => {
    if (!isLoggedIn) {
      setIsLoginOpen(true);
      return;
    }
    setIsReportModalOpen(true);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#DC35450A] px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="bg-[#DC354514] rounded-full p-2">
          <WarningOctagonIcon size={22} className="text-[#DC3545]" />
        </div>
        <p className="text-base">{t("reportItmLabel")}</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 text-muted-foreground">
          <p className="text-sm">{t("adId")}</p>
          <p className="text-sm"> #{productDetails?.id}</p>
        </div>
        <button
          className="border border-[#DC3545]/30 bg-white text-[#DC3545] font-semibold py-2 px-4 rounded-full text-sm transition-colors hover:bg-[#DC3545] hover:text-white"
          onClick={handleReportAd}
        >
          {t("reportAd")}
        </button>
      </div>
      <ReportModal
        productDetails={productDetails}
        setProductDetails={setProductDetails}
        isReportModalOpen={isReportModalOpen}
        setIsReportModalOpen={setIsReportModalOpen}
      />
    </div>
  );
};

export default AdsReportCard;
