"use client";
import ProfileSidebar from "@/features/profile/ProfileSidebar";
import BreadCrumb from "@/components/common/BreadCrumb";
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
      <BreadCrumb items={[{ name: heading }]} />
      <div className="container mt-8">
        <div className="flex items-center justify-between">
          <h1 className={cn("sectionTitle", segment === "user-subscription" && "hidden lg:block")}>{heading}</h1>
          {isChat && (
            <div className="xl:hidden">
              <BlockedUsersMenu />
            </div>
          )}
          {showProfileShare && (
            <ShareDropdown
              url={profileShareUrl}
              title={profileShareTitle}
              headline={profileShareTitle}
              companyName={companyName}
              className="rounded-full p-2.5 border bg-white text-primary transition-colors hover:bg-primary/10"
            />
          )}
        </div>

        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-4 lg:gap-6 mt-6",
            isChat && "border rounded-2xl overflow-hidden lg:border-0 lg:overflow-visible"
          )}
        >
          <div className="hidden lg:block max-h-fit lg:col-span-1 rounded-3xl border border-primary/10 bg-primary/5">
            <ProfileSidebar />
          </div>

          <div className={cn("min-w-0 lg:col-span-3 lg:rounded-3xl lg:border lg:border-primary/10", isChat ? "lg:overflow-hidden" : "lg:p-7")}>
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkauth(ProfileLayout);
