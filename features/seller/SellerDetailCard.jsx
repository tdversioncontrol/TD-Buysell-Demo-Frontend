"use client";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/lang/useTranslation";
import { extractYear } from "@/lib/format";
import { cn } from "@/lib/utils";
import { heroPanelClass, HeroRings } from "@/components/common/PageHero";
import { useNavigate } from "@/hooks/useNavigate";
import { useSelector } from "react-redux";
import { getCompanyName } from "@/store/slices/settingSlice";
import ShareDropdown from "@/components/common/ShareDropdown";
import CustomImage from "@/components/common/CustomImage";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { followUserApi, unfollowUserApi } from "@/lib/api";
import { useState } from "react";
import { toast } from "sonner";
import FollowersFollowingModal from "@/components/common/FollowersFollowingModal";
import { getIsLoggedIn } from "@/store/slices/authSlice";
import { setIsLoginOpen } from "@/store/slices/globalStateSlice";
import { EnvelopeIcon, PhoneCallIcon, ShieldCheckIcon, StarIcon } from "@phosphor-icons/react";

const contactClass =
  "inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm transition-colors hover:bg-white/20";

// Seller comes from the server; this component owns it after mount only so
// follow/unfollow can update the counts without a refetch.
const SellerDetailCard = ({ initialSeller, ratingCount }) => {
  const { t } = useTranslation();
  const [seller, setSeller] = useState(initialSeller);
  const { buildShareUrl } = useNavigate();

  const IsLoggedin = useSelector(getIsLoggedIn);

  const memberSinceYear = seller?.created_at
    ? extractYear(seller.created_at)
    : "";
  // older accounts may still be stored with a leading "+"
  const mobilePrefix = seller?.country_code
    ? `+${String(seller.country_code).replace("+", "")} `
    : "";
  const currentUrl = buildShareUrl(`/seller/${seller?.id}`);
  const CompanyName = useSelector(getCompanyName);
  const FbTitle = seller?.name + " | " + CompanyName;
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [modalInitialTab, setModalInitialTab] = useState("followers");

  const [isFollowing, setIsFollowing] = useState(false)
  const [isUnFollowing, setIsUnFollowing] = useState(false)

  const handleFollow = async () => {
    try {
      if (!IsLoggedin) {
        setIsLoginOpen(true);
        return;
      }
      setIsFollowing(true)
      const res = await followUserApi.followUser({ user_id: seller?.id })
      if (res?.data?.error === false) {
        toast.success(res?.data?.message)
        // Update the seller state to reflect follow
        setSeller(prev => ({
          ...prev,
          is_following: 1,
          followers_count: (Number(prev?.followers_count) || 0) + 1
        }))
      } else {
        toast.error(res?.data?.message)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsFollowing(false)
    }
  }

  const handleUnfollow = async () => {
    try {
      if (!IsLoggedin) {
        setIsLoginOpen(true);
        return;
      }
      setIsUnFollowing(true)
      const res = await unfollowUserApi.unfollowUser({ user_id: seller?.id })
      if (res?.data?.error === false) {
        toast.success(res?.data?.message)
        // Update the seller state to reflect unfollow
        setSeller(prev => ({
          ...prev,
          is_following: 0,
          followers_count: Math.max(0, (Number(prev?.followers_count) || 0) - 1)
        }))
      } else {
        toast.error(res?.data?.message)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsUnFollowing(false)
    }
  }

  return (
    <div className={cn(heroPanelClass, "p-5 sm:p-8 lg:p-10")}>
      <HeroRings />
      <div className="relative flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
        <CustomImage
          src={seller?.profile}
          alt="Seller Image"
          width={160}
          height={160}
          className="size-28 lg:size-40 shrink-0 rounded-full object-cover ring-4 ring-white/20 bg-white"
        />

        <div className="flex flex-col gap-3 min-w-0 flex-1">
          <p className="text-sm text-white/70">{t("seller_info")}</p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight wrap-anywhere">{seller?.name}</h1>
            {seller?.is_verified === 1 && (
              <Badge className="p-1 pe-3 bg-[#FA6E53] flex items-center gap-1 rounded-full text-white text-sm">
                <ShieldCheckIcon size={20} weight="fill" />
                {t("verified")}
              </Badge>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-white/90">
            <button
              type="button"
              className="font-semibold hover:underline"
              onClick={() => {
                setModalInitialTab("followers");
                setShowFollowersModal(true);
              }}
            >
              {seller?.followers_count} {t("followers")}
            </button>
            <button
              type="button"
              className="font-semibold hover:underline"
              onClick={() => {
                setModalInitialTab("following");
                setShowFollowersModal(true);
              }}
            >
              {seller?.following_count} {t("following")}
            </button>
            <span className="flex items-center gap-1">
              <StarIcon weight="fill" />
              {Number(seller?.average_rating).toFixed(1)} |{" "}
              {ratingCount} {t("ratings")}
            </span>
            {memberSinceYear && (
              <span className="text-white/70">
                {t("memberSince")}: {memberSinceYear}
              </span>
            )}
          </div>
          {seller?.show_personal_details == 1 &&
            (seller?.email || seller?.mobile) && (
              <div className="flex flex-wrap gap-2 pt-1">
                {seller?.email && (
                  <Link href={`mailto:${seller?.email}`} className={contactClass}>
                    <EnvelopeIcon size={18} weight="regular" className="shrink-0" />
                    <span className="break-all">{seller?.email}</span>
                  </Link>
                )}
                {seller?.mobile && (
                  <Link href={`tel:${mobilePrefix}${seller?.mobile}`} className={contactClass}>
                    <PhoneCallIcon size={18} className="shrink-0" />
                    <span className="break-all">{mobilePrefix}{seller?.mobile}</span>
                  </Link>
                )}
              </div>
            )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
        <Button disabled={isUnFollowing || isFollowing} variant="outline" className='h-11 px-8 border-white bg-white font-semibold text-primary hover:bg-white/90 hover:text-primary' onClick={seller?.is_following == 1 ? handleUnfollow : handleFollow} >
          {
            isUnFollowing || isFollowing ?
              t("loading")
              :
              seller?.is_following == 1 ?
                t('unfollow')
                :
                t('follow')
          }
        </Button>
          <ShareDropdown
            url={currentUrl}
            title={FbTitle}
            headline={FbTitle}
            companyName={CompanyName}
            className="size-11 flex items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          />
        </div>
      </div>
      <FollowersFollowingModal
        isOpen={showFollowersModal}
        onClose={() => setShowFollowersModal(false)}
        initialTab={modalInitialTab}
        followersCount={seller?.followers_count}
        followingCount={seller?.following_count}
        userId={seller?.id}
        isSellerPage={true}
      />
    </div>
  );
};

export default SellerDetailCard;
