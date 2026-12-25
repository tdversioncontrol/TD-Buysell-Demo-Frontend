"use client";
import ProfileSidebar from "@/features/profile/ProfileSidebar";
import PageHero from "@/components/common/PageHero";
import BlockedUsersMenu from "@/features/chat/list/BlockedUsersMenu";
import Checkauth from "@/features/auth/Checkauth";
import ShareDropdown from "@/components/common/ShareDropdown";
import { cn } from "@/lib/utils";
import { useSelectedLayoutSegment } from "next/navigation";
import { useSelector } from "react-redux";
import { userSignUpData } from "@/store/slices/authSlice";
import { getCompanyName } from "@/store/slices/settingSlice";
import { useTranslation } from "@/lang/useTranslation";
import { useNavigate } from "@/hooks/useNavigate";

const segmentLabelMap = {
  profile: "myProfile",
  "my-ads": "myAds",
  transactions: "myTransaction",
  favorites: "myFavorites",
  notifications: "notifications",
  reviews: "reviews",
  chat: "chat",
  "job-applications": "jobApplications",
  "user-subscription": "subscription",
  "refer-and-earn": "referAndEarn",
};

const ProfileLayout = ({ children }) => {
  const { t } = useTranslation();
  const { buildShareUrl } = useNavigate();
  const segment = useSelectedLayoutSegment();
  const isChat = segment === "chat";
  const heading = t(segmentLabelMap[segment] || "");

  const userData = useSelector(userSignUpData);
  const companyName = useSelector(getCompanyName);
  const showProfileShare = segment === "profile" && userData?.id;
  const profileShareUrl = buildShareUrl(`/seller/${userData?.id}`);
  const profileShareTitle = `${userData?.name || ""} | ${companyName || ""}`;

  return (
    <>
      <PageHero
        items={[{ name: heading }]}
        title={heading}
        className="lg:pb-24"
        action={
          <>
            {isChat && (
              <div className="xl:hidden size-11 flex items-center justify-center rounded-full bg-white/15">
                <BlockedUsersMenu />
              </div>
            )}
            {showProfileShare && (
              <ShareDropdown
                url={profileShareUrl}
                title={profileShareTitle}
                headline={profileShareTitle}
                companyName={companyName}
                className="size-11 flex items-center justify-center rounded-full bg-white text-primary transition-colors hover:bg-white/90"
              />
            )}
          </>
        }
      />
      <div className="container">
        {/* Section tabs, overlapping the header panel */}
        <div className="hidden lg:block relative -mt-14 mx-6 rounded-3xl border border-primary/10 bg-white shadow-xl shadow-primary/10">
          <ProfileSidebar />
        </div>

        <div className={cn("min-w-0 mt-6 lg:mt-8", isChat && "border border-primary/10 rounded-3xl overflow-hidden")}>
          {children}
        </div>
      </div>
    </>
  );
};

export default Checkauth(ProfileLayout);
