import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useSelector } from "react-redux";
import { useTranslation } from "@/lang/useTranslation";
import { extractYear, getDefaultCountryCode } from "@/lib/format";
import { cn, getOfferInfo } from "@/lib/utils";
import { heroPanelClass, HeroRings } from "@/components/common/PageHero";
import CustomLink from "@/components/common/CustomLink";
import { chatListApi, itemOfferApi } from "@/lib/api";
import { toast } from "sonner";
import { userSignUpData } from "@/store/slices/authSlice";
import { getIsRtl } from "@/store/slices/languageSlice";
import MakeOfferModal from "@/features/ad-details/MakeOfferModal";
import { setIsLoginOpen } from "@/store/slices/globalStateSlice";
import ApplyJobModal from "@/features/ad-details/jobs/ApplyJobModal";
import UserAvatar from "@/components/common/UserAvatar";
import Link from "next/link";
import { useNavigate } from "@/hooks/useNavigate";
import { ArrowRightIcon, CaretDownIcon, ChatTeardropDotsIcon, GiftIcon, PaperPlaneTiltIcon, PhoneCallIcon, ShieldCheckIcon, StarIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const actionClass =
  "w-full h-12 px-4 rounded-full flex items-center gap-2 text-base font-semibold justify-center whitespace-nowrap transition-colors";

const SellerDetailCard = ({ productDetails, setProductDetails }) => {

  const { t } = useTranslation();
  const { navigate } = useNavigate();
  const userData = productDetails && productDetails?.user;
  const memberSinceYear = userData?.created_at
    ? extractYear(userData.created_at)
    : "";
  const [IsStartingChat, setIsStartingChat] = useState(false);
  const isRTL = useSelector(getIsRtl);
  const loggedInUser = useSelector(userSignUpData);
  const loggedInUserId = loggedInUser?.id;
  const [IsOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showNumber, setShowNumber] = useState(false);

  const isJobCategory = Number(productDetails?.category?.is_job_category) === 1;
  const { canOffer, offerPrice, formattedOfferPrice } = getOfferInfo(productDetails);
  const isAllowedToMakeOffer = canOffer && !productDetails?.is_already_offered;
  const isApplied = productDetails?.is_already_job_applied;
  const item_id = productDetails?.id;

  const handleOfferSuccess = (offer) => {
    navigate("/chat?activeTab=buying&chatid=" + offer?.id + '&chat_ad_id=' + productDetails?.id);
  };

  const handleChat = async () => {
    if (!loggedInUserId) {
      setIsLoginOpen(true);
      return;
    }
    try {
      setIsStartingChat(true);
      const isAlreadyOffered = productDetails?.is_already_offered;
      if (isAlreadyOffered) {
        const item_offer_id = productDetails?.item_offers?.[0]?.id;
        const response = await chatListApi.chatList({ type: "buyer", item_offer_id });
        if (response?.data?.error === false) {
          const chatId = response?.data?.data?.item_offers?.data?.[0]?.id;
          const adId = response?.data?.data?.item_offers?.data?.[0]?.item?.id;
          navigate("/chat?activeTab=buying&chatid=" + chatId + '&chat_ad_id=' + adId);
        } else {
          toast.error(response?.data?.message);
        }
      } else {
        const response = await itemOfferApi.offer({
          item_id: productDetails?.id,
        });
        if (response?.data?.error === false) {
          const { data } = response.data;
          navigate("/chat?activeTab=buying&chatid=" + data?.id + '&chat_ad_id=' + productDetails?.id);
        } else {
          toast.error(response?.data?.message);
        }
      }
    } catch (error) {
      toast.error(t("unableToStartChat"));
      console.log(error);
    } finally {
      setIsStartingChat(false);
    }
  };

  const handleMakeOffer = () => {
    if (!loggedInUserId) {
      setIsLoginOpen(true);
      return;
    }
    setIsOfferModalOpen(true);
  };

  const handleApplyJob = () => {
    if (!loggedInUserId) {
      setIsLoginOpen(true);
      return;
    }
    setShowApplyModal(true);
  };


  const contactNumber = productDetails?.contact;

  const regionCode = productDetails?.region_code?.toUpperCase();
  const countryCode = getDefaultCountryCode(regionCode) || "";

  const prefix = countryCode ? `+${countryCode}` : "";
  const mobile = contactNumber ? `${prefix}${contactNumber}` : null;
  const whatsappUrl = mobile
    ? `https://wa.me/${countryCode}${contactNumber.replace(/\D/g, "")}`
    : null;

  return (
    <>
      <div className={cn(heroPanelClass, "flex flex-col gap-5 p-5 sm:p-6")}>
        <HeroRings />
        <div className="relative flex flex-col items-center gap-3 text-center">
          <UserAvatar
            onClick={() => navigate(`/seller/${productDetails?.user?.id}`)}
            src={productDetails?.user?.profile}
            initial={productDetails?.user?.initial}
            avatarColor={productDetails?.user?.avatar_color}
            alt="Seller Image"
            size={96}
            className="w-24 h-24 rounded-full cursor-pointer ring-4 ring-white/20"
          />
          {productDetails?.user?.is_verified == 1 && (
            <Badge
              variant="outline"
              className="-mt-6 p-1 bg-[#FA6E53] flex items-center gap-1 rounded-full pe-3 text-white text-sm border-none"
            >
              <ShieldCheckIcon size={20} weight="fill" />
              {t("verified")}
            </Badge>
          )}
          <CustomLink
            href={`/seller/${productDetails?.user?.id}`}
            className="group flex items-center gap-2 max-w-full font-bold text-xl"
          >
            <span className="truncate">{productDetails?.user?.name}</span>
            <ArrowRightIcon size={18} weight="bold" className="shrink-0 rtl:scale-x-[-1] transition-transform ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </CustomLink>
          {productDetails?.user?.show_personal_details == 1 &&
            productDetails?.user?.email && (
              <Link
                href={`mailto:${productDetails?.user?.email}`}
                className="text-sm text-white/75 truncate max-w-full"
              >
                {productDetails?.user?.email}
              </Link>
            )}
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5">
              <StarIcon size={16} weight="fill" />
              {Number(productDetails?.user?.average_rating).toFixed(1)} | {productDetails?.user?.reviews_count} {t("ratings")}
            </span>
            {memberSinceYear && (
              <span className="rounded-full bg-white/10 px-3 py-1.5">
                {t("memberSince")}: {memberSinceYear}
              </span>
            )}
          </div>
        </div>
        <div className="relative flex flex-col gap-3 w-full">
          <button
            onClick={handleChat}
            disabled={IsStartingChat}
            className={cn(actionClass, "bg-white/15 hover:bg-white/25")}
          >
            <ChatTeardropDotsIcon size={22} />
            {IsStartingChat ? (
              <span>{t("startingChat")}</span>
            ) : (
              <span>{t("startChat")}</span>
            )}
          </button>
          {/* single Contact popover with Call + WhatsApp, all screen sizes */}
          {(mobile || whatsappUrl) && (
            <Popover dir={isRTL ? "rtl" : "ltr"}>
              <PopoverTrigger asChild>
                <button className={cn(actionClass, "group bg-white/15 hover:bg-white/25")}>
                  <PhoneCallIcon size={21} />
                  <span>{t("contact")}</span>
                  <CaretDownIcon
                    size={16}
                    weight="bold"
                    className="transition-transform group-data-[state=open]:rotate-180"
                  />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-56 p-2 flex flex-col gap-1" align="end">
                {mobile && (
                  <>
                    {/* 📱 MOBILE: direct call */}
                    <Link
                      href={`tel:${mobile}`}
                      className="lg:hidden flex items-center gap-2 p-2 rounded-md text-sm font-medium hover:bg-muted"
                    >
                      <PhoneCallIcon size={20} />
                      <span>{t("call")}</span>
                    </Link>

                    {/* 💻 DESKTOP: reveal/hide number toggle */}
                    <button
                      onClick={() => setShowNumber((prev) => !prev)}
                      className="hidden lg:flex items-center gap-2 p-2 rounded-md text-sm font-medium hover:bg-muted"
                    >
                      <PhoneCallIcon size={20} />
                      <span>{showNumber ? mobile : t("showMobileNumber")}</span>
                    </button>

                    {/* 📱 MOBILE: opens native SMS app */}
                    <Link
                      href={`sms:${mobile}`}
                      className="lg:hidden flex items-center gap-2 p-2 rounded-md text-sm font-medium hover:bg-muted"
                    >
                      <ChatTeardropDotsIcon size={20} />
                      <span>{t("message")}</span>
                    </Link>
                  </>
                )}
                {whatsappUrl && (
                  <Link
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2 rounded-md text-sm font-medium hover:bg-muted"
                  >
                    <WhatsappLogoIcon size={20} />
                    <span>{t("whatsapp")}</span>
                  </Link>
                )}
              </PopoverContent>
            </Popover>
          )}

          {isAllowedToMakeOffer && (
            <button
              onClick={handleMakeOffer}
              className={cn(actionClass, "order-first bg-white text-primary hover:bg-white/90")}
            >
              <GiftIcon size={21} />
              {t("makeOffer")}
            </button>
          )}
          {isJobCategory && (
            <button
              className={cn(actionClass, "order-first bg-white text-primary", isApplied && "opacity-60")}
              disabled={isApplied}
              onClick={handleApplyJob}
            >
              <PaperPlaneTiltIcon size={20} />
              {isApplied ? t("applied") : t("applyNow")}
            </button>
          )}
        </div>
      </div>

      <MakeOfferModal
        isOpen={IsOfferModalOpen}
        onClose={() => setIsOfferModalOpen(false)}
        onSuccess={handleOfferSuccess}
        itemId={productDetails?.id}
        price={offerPrice}
        currency={productDetails?.currency}
        formattedPrice={formattedOfferPrice}
        key={`offer-modal-${IsOfferModalOpen}`}
      />
      <ApplyJobModal
        key={`apply-job-modal-${showApplyModal}`}
        showApplyModal={showApplyModal}
        setShowApplyModal={setShowApplyModal}
        item_id={item_id}
        setProductDetails={setProductDetails}
      />
    </>
  );
};

export default SellerDetailCard;
