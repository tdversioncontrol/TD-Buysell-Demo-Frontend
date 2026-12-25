import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { userSignUpData, getUnreadChatCounts } from "@/store/slices/authSlice";
import { useTranslation } from "@/lang/useTranslation";
import { truncate } from "@/lib/utils";
import { useSelector } from "react-redux";
import { useMediaQuery } from "usehooks-ts";
import UserAvatar from "@/components/common/UserAvatar";
import { useNavigate } from "@/hooks/useNavigate";
import { UserIcon, BellIcon, ChatsIcon, CurrencyCircleDollarIcon, ShoppingBagOpenIcon, HeartIcon, ReceiptIcon, StarIcon, BriefcaseIcon, SignOutIcon, CaretDownIcon, HandCoinsIcon } from "@phosphor-icons/react";
import { getReferralSettings } from "@/store/slices/settingSlice";
import { useExclusiveDropdown } from "@/hooks/useExclusiveDropdown";

const ProfileDropdown = ({ IsLogout, setIsLogout }) => {
  const isSmallScreen = useMediaQuery("(max-width: 1200px)");
  const { navigate } = useNavigate();
  const UserData = useSelector(userSignUpData);
  const { refer_earn_enabled } = useSelector(getReferralSettings);
  const { selling, buying } = useSelector(getUnreadChatCounts);
  const unreadChatCount = selling + buying;
  const { t } = useTranslation();
  const dropdownProps = useExclusiveDropdown();

  const menuItems = [
    { id: "profile", icon: UserIcon, label: t("myProfile"), onClick: () => navigate("/profile") },
    { id: "myAds", icon: ShoppingBagOpenIcon, label: t("myAds"), onClick: () => navigate("/my-ads") },
    { id: "chat", icon: ChatsIcon, label: t("chat"), onClick: () => navigate("/chat"), badge: unreadChatCount },
    { id: "subscription", icon: CurrencyCircleDollarIcon, label: t("subscription"), onClick: () => navigate("/user-subscription") },
    refer_earn_enabled && { id: "referAndEarn", icon: HandCoinsIcon, label: t("referAndEarn"), onClick: () => navigate("/refer-and-earn") },
    { id: "notification", icon: BellIcon, label: t("notification"), onClick: () => navigate("/notifications") },
    { id: "favorites", icon: HeartIcon, label: t("favorites"), onClick: () => navigate("/favorites") },
    { id: "transaction", icon: ReceiptIcon, label: t("transaction"), onClick: () => navigate("/transactions") },
    { id: "myReviews", icon: StarIcon, label: t("myReviews"), onClick: () => navigate("/reviews") },
    { id: "jobApplications", icon: BriefcaseIcon, label: t("jobApplications"), onClick: () => navigate("/job-applications") },
    { id: "signOut", icon: SignOutIcon, label: t("signOut"), onClick: () => setIsLogout(true) },
  ].filter(Boolean);

  return (
    <DropdownMenu key={IsLogout} {...dropdownProps}>
      <DropdownMenuTrigger className="flex items-center gap-2 h-11 ps-1.5 pe-3 rounded-full border text-sm font-medium whitespace-nowrap transition-colors hover:border-primary/50 hover:bg-primary/5">
        <div className="relative">
          <UserAvatar
            src={UserData?.profile}
            initial={UserData?.initial}
            avatarColor={UserData?.avatar_color}
            alt={UserData?.name}
            size={32}
            className="w-8 h-8 border"
          />
          {unreadChatCount > 0 && (
            <span className="size-5 flex items-center justify-center rounded-full bg-primary text-white text-xs absolute -top-2 ltr:-right-1 rtl:-left-1">
              {unreadChatCount}
            </span>
          )}
        </div>
        <p>{truncate(UserData.name, 12)}</p>
        <CaretDownIcon className="text-muted-foreground shrink-0" size={12} weight="bold" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={isSmallScreen ? "start" : "center"}>
        {menuItems.map(({ id, icon: Icon, label, onClick, badge }) => (
          <DropdownMenuItem key={id} className="cursor-pointer" onClick={onClick}>
            <Icon size={16} weight="bold" />
            <span>{label}</span>
            {badge > 0 && (
              <span className="flex items-center justify-center bg-primary text-white rounded-full min-w-5 h-5 px-1 text-xs">
                {badge}
              </span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileDropdown;
