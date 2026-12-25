"use client";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTranslation } from "@/lang/useTranslation";
import { useState } from "react";
import LanguageDropdown from "@/features/navigation/LanguageDropdown";
import { setIsLoginOpen } from "@/store/slices/globalStateSlice";
import CustomImage from "@/components/common/CustomImage";
import { CircleNotchIcon, ListIcon, MapPinIcon, PlusCircleIcon, BellIcon, ChatsIcon, CurrencyCircleDollarIcon, ShoppingBagOpenIcon, HeartIcon, ReceiptIcon, StarIcon, BriefcaseIcon, SignOutIcon, TrashSimpleIcon } from "@phosphor-icons/react";
import { useSelector } from "react-redux";
import { userSignUpData, getUnreadChatCounts } from "@/store/slices/authSlice";
import CustomLink from "@/components/common/CustomLink";
import { settingsData } from "@/store/slices/settingSlice";

const HomeMobileMenu = ({
  setIsLocationModalOpen,
  setIsRegisterModalOpen,
  setIsLogout,
  locationText,
  handleAdListing,
  IsAdListingClicked,
  setManageDeleteAccount,
}) => {
  const { t } = useTranslation();
  const UserData = useSelector(userSignUpData);
  const settings = useSelector(settingsData);
  const { selling, buying } = useSelector(getUnreadChatCounts);
  const unreadChatCount = selling + buying;

  const [isOpen, setIsOpen] = useState(false);

  const showMenu = !!UserData;

  const openLocationEditModal = () => {
    setIsOpen(false);
    setIsLocationModalOpen(true);
  };

  const handleLogin = () => {
    setIsOpen(false);
    setIsLoginOpen(true);
  };

  const handleRegister = () => {
    setIsOpen(false);
    setIsRegisterModalOpen(true);
  };

  const handleSignOut = () => {
    setIsOpen(false);
    setIsLogout(true);
  };

  const handleDeleteAccount = () => {
    setIsOpen(false);
    setManageDeleteAccount((prev) => ({
      ...prev,
      IsDeleteAccount: true,
    }));
  };

  // All user links
  const menuNavItems = [
    { id: "myAds", href: "/my-ads", icon: ShoppingBagOpenIcon, label: t("myAds") },
    { id: "chat", href: "/chat", icon: ChatsIcon, label: t("chat"), badge: unreadChatCount },
    { id: "subscription", href: "/user-subscription", icon: CurrencyCircleDollarIcon, label: t("subscription") },
    { id: "notifications", href: "/notifications", icon: BellIcon, label: t("notifications") },
    { id: "favorites", href: "/favorites", icon: HeartIcon, label: t("favorites") },
    { id: "transaction", href: "/transactions", icon: ReceiptIcon, label: t("transaction") },
    { id: "myReviews", href: "/reviews", icon: StarIcon, label: t("myReviews") },
    { id: "jobApplications", href: "/job-applications", icon: BriefcaseIcon, label: t("jobApplications") },
  ];

  const navItems = (
    <div className="flex flex-col px-2 pb-4">
      {menuNavItems.map(({ id, href, icon: Icon, label, badge }) => (
        <CustomLink
          key={id}
          href={href}
          className="flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-colors hover:bg-primary/10 hover:text-primary"
          onClick={() => setIsOpen(false)}
        >
          <Icon size={24} weight="bold" />
          <span>{label}</span>
          {badge > 0 && (
            <span className="flex items-center justify-center bg-primary text-white rounded-full min-w-5 h-5 px-1 text-xs">
              {badge}
            </span>
          )}
        </CustomLink>
      ))}
      <button onClick={handleSignOut} className="flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-colors hover:bg-primary/10 hover:text-primary">
        <SignOutIcon size={24} weight="bold" />
        <span>{t("signOut")}</span>
      </button>
      <button
        onClick={handleDeleteAccount}
        className="flex items-center gap-3 px-3 py-3 rounded-xl font-medium text-destructive transition-colors hover:bg-destructive/10"
      >
        <TrashSimpleIcon size={24} weight="bold" />
        <span>{t("deleteAccount")}</span>
      </button>
    </div>
  );

  return (
    <div className="flex lg:hidden items-center gap-2">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <button
            id="hamburg"
            className="flex items-center justify-center size-11 shrink-0 cursor-pointer rounded-full bg-primary/10 transition-colors hover:bg-primary/20"
          >
            <ListIcon size={25} className="text-primary" weight="bold" />
          </button>
        </SheetTrigger>
        <SheetContent className="[&>button:first-child]:hidden] p-0 overflow-y-auto">
          <SheetHeader className="p-4 border-b border">
            <SheetTitle>
              <CustomImage
                src={settings?.header_logo}
                width={195}
                height={92}
                alt="Logo"
                className="w-full h-[39px] sm:h-[52px] object-contain ltr:object-left rtl:object-right max-w-[195px]"
              />
            </SheetTitle>
            <SheetDescription className="sr-only"></SheetDescription>
          </SheetHeader>
          <div className="p-4 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {UserData ? (
                <CustomLink
                  href="/profile"
                  className="flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <CustomImage
                    src={UserData?.profile}
                    width={48}
                    height={48}
                    alt={UserData?.name}
                    className="rounded-full size-12 aspect-square object-cover border"
                  />
                  <p className="line-clamp-2" title={UserData?.name}>
                    {UserData?.name}
                  </p>
                </CustomLink>
              ) : (
                <div className="flex items-center gap-2">
                  <button onClick={handleLogin} className="h-10 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold">{t("login")}</button>
                  <button onClick={handleRegister} className="h-10 px-4 rounded-full border border-primary/40 text-primary text-sm font-semibold">{t("register")}</button>
                </div>
              )}
              <div className="shrink-0">
                <LanguageDropdown />
              </div>
            </div>

            <div
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-muted text-sm font-medium cursor-pointer"
              onClick={openLocationEditModal}
            >
              <MapPinIcon size={18} className="shrink-0 text-primary" weight="bold" />
              <p
                className="line-clamp-2"
                title={locationText ? locationText : t("addLocation")}
              >
                {locationText ? locationText : t("addLocation")}
              </p>
            </div>

            <button
              className="flex items-center justify-center gap-2 h-12 px-4 rounded-full bg-primary text-white font-semibold shadow-md shadow-primary/25"
              disabled={IsAdListingClicked}
              onClick={() => {
                setIsOpen(false);
                handleAdListing();
              }}
            >
              {IsAdListingClicked ? (
                <CircleNotchIcon size={18} className="animate-spin" weight="bold" />
              ) : (
                <PlusCircleIcon size={18} weight="bold" />
              )}
              <span>{t("adListing")}</span>
            </button>
          </div>

          {showMenu && navItems}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default HomeMobileMenu;
