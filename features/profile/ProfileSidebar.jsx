"use client";
import { useTranslation } from "@/lang/useTranslation";
import CustomLink from "@/components/common/CustomLink";
import { usePathname } from "next/navigation";
import FirebaseData from "@/lib/firebase";
import { logoutSuccess, userSignUpData } from "@/store/slices/authSlice";
import { toast } from "sonner";
import { useState } from "react";
import { deleteUserApi, logoutApi } from "@/lib/api";
import { deleteUser, getAuth } from "firebase/auth";
import ReusableAlertDialog from "@/components/common/ReusableAlertDialog";
import DeleteConfirmDialog from "@/components/common/DeleteConfirmDialog";
import { useSelector } from "react-redux";
import { useNavigate } from "@/hooks/useNavigate";
import { cn } from "@/lib/utils";
import DeleteAccountVerifyOtpModal from "@/features/auth/DeleteAccountVerifyOtpModal";
import {
  getOtpServiceProvider,
  // getReferralSettings,
} from "@/store/slices/settingSlice";
// import { PiHandCoins } from "react-icons/pi";
import { BellIcon, BriefcaseIcon, ChatsIcon, CurrencyCircleDollarIcon, HeartIcon, ReceiptIcon, ShoppingBagOpenIcon, SignOutIcon, StarIcon, TrashSimpleIcon, UserIcon } from "@phosphor-icons/react";

const ProfileSidebar = () => {
  const { t } = useTranslation();
  const { navigate, buildHref } = useNavigate();
  const pathname = usePathname();
  const userData = useSelector(userSignUpData);
  const otp_service_provider = useSelector(getOtpServiceProvider);
  const [IsLogout, setIsLogout] = useState(false);
  const [IsDeleting, setIsDeleting] = useState(false);
  const [IsDeleteAccount, setIsDeleteAccount] = useState(false);
  const [IsLoggingOut, setIsLoggingOut] = useState(false);
  const [IsVerifyOtpBeforeDelete, setIsVerifyOtpBeforeDelete] = useState(false);
  const { signOut, revokeToken } = FirebaseData();
  // const { refer_earn_enabled } = useSelector(getReferralSettings);

  const isActivePath = (path) => pathname === buildHref(path);

  const navItems = [
    { id: "profile", href: "/profile", icon: UserIcon, label: t("profile") },
    { id: "myAds", href: "/my-ads", icon: ShoppingBagOpenIcon, label: t("myAds") },
    { id: "chat", href: "/chat", icon: ChatsIcon, label: t("chat") },
    { id: "subscription", href: "/user-subscription", icon: CurrencyCircleDollarIcon, label: t("subscription") },
    { id: "notifications", href: "/notifications", icon: BellIcon, label: t("notifications") },
    { id: "favorites", href: "/favorites", icon: HeartIcon, label: t("favorites") },
    { id: "transaction", href: "/transactions", icon: ReceiptIcon, label: t("transaction") },
    { id: "myReviews", href: "/reviews", icon: StarIcon, label: t("myReviews") },
    { id: "jobApplications", href: "/job-applications", icon: BriefcaseIcon, label: t("jobApplications") },
  ];

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      // Unregister this device's FCM token so it stops receiving push.
      const fcmToken = await revokeToken();
      await signOut();
      const res = await logoutApi.logoutApi({
        fcm_token: fcmToken || userData?.fcm_id || "",
      });
      if (res?.data?.error === false) {
        logoutSuccess();
        toast.success(t("signOutSuccess"));
        setIsLogout(false);
        if (pathname !== "/") {
          navigate("/");
        }
      } else {
        toast.error(res?.data?.message);
      }
    } catch (error) {
      console.log("Failed to logout", error);
    } finally {
      setIsLoggingOut(false);
    }
  };


  const handleDeleteAcc = async () => {
    try {
      setIsDeleting(true);
      const auth = getAuth();
      const user = auth.currentUser;
      const isMobileLogin = userData?.type == "phone";
      const needsOtpVerification = isMobileLogin && !user && otp_service_provider === "firebase";
      if (user) {
        await deleteUser(user);
      } else if (needsOtpVerification) {
        setIsDeleteAccount(false);
        setIsVerifyOtpBeforeDelete(true);
        return;
      }
      await revokeToken();
      await deleteUserApi.deleteUser();
      logoutSuccess();
      toast.success(t("userDeleteSuccess"));
      setIsDeleteAccount(false);
      if (pathname !== "/") {
        navigate("/");
      }
    } catch (error) {
      console.error("Error deleting user:", error.message);
      const isMobileLogin = userData?.type === "phone";
      if (error.code === "auth/requires-recent-login" || error.message?.includes("CREDENTIAL_TOO_OLD_LOGIN_AGAIN")) {
        if (isMobileLogin) {
          setIsDeleteAccount(false);
          setIsVerifyOtpBeforeDelete(true);
          return;
        }
        logoutSuccess();
        toast.error(t("deletePop"));
        setIsDeleteAccount(false);
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="flex flex-col gap-1 p-3 h-full">
        {/* {refer_earn_enabled && <CustomLink
          href="/refer-and-earn"
          className={`flex items-center gap-3 py-2.5 px-4 rounded-xl font-medium transition-colors hover:bg-primary/10 hover:text-primary ${isActivePath("/refer-and-earn") ? "profileActiveTab" : ""
            }`}
        >
          <PiHandCoins size={24} />
          <span>{t("referAndEarn")}</span>
        </CustomLink>} */}
        {navItems.map(({ id, href, icon: Icon, label }) => (
          <CustomLink
            key={id}
            href={href}
            className={cn("flex items-center gap-3 py-2.5 px-4 rounded-xl font-medium transition-colors hover:bg-primary/10 hover:text-primary", isActivePath(href) && "profileActiveTab")}
          >
            <Icon size={22} weight="bold" />
            <span>{label}</span>
          </CustomLink>
        ))}

        <button
          onClick={() => setIsLogout(true)}
          className="flex items-center gap-3 py-2.5 px-4 rounded-xl font-medium transition-colors hover:bg-primary/10 hover:text-primary"
        >
          <SignOutIcon size={22} weight="bold" />
          <span>{t("signOut")}</span>
        </button>
        <button
          onClick={() => setIsDeleteAccount(true)}
          className="flex items-center gap-3 py-2.5 px-4 rounded-xl font-medium text-destructive transition-colors hover:bg-destructive/10"
        >
          <TrashSimpleIcon size={22} weight="bold" />
          <span>{t("deleteAccount")}</span>
        </button>
      </div>

      {/* Logout Alert Dialog */}
      <ReusableAlertDialog
        open={IsLogout}
        onCancel={() => setIsLogout(false)}
        onConfirm={handleLogout}
        title={t("confirmLogout")}
        description={t("areYouSureToLogout")}
        cancelText={t("cancel")}
        confirmText={t("yes")}
        confirmDisabled={IsLoggingOut}
      />

      {/* Delete Account Alert Dialog */}
      <DeleteConfirmDialog
        open={IsDeleteAccount}
        onCancel={() => setIsDeleteAccount(false)}
        onConfirm={handleDeleteAcc}
        title={t("areYouSure")}
        description={
          <ul className="list-disc list-inside mt-2 ltr:text-left rtl:text-right">
            <li>{t("adsAndTransactionWillBeDeleted")}</li>
            <li>{t("accountsDetailsWillNotRecovered")}</li>
            <li>{t("subWillBeCancelled")}</li>
            <li>{t("savedMesgWillBeLost")}</li>
          </ul>
        }
        cancelText={t("cancel")}
        confirmText={t("yesDelete")}
        confirmDisabled={IsDeleting}
      />
      <DeleteAccountVerifyOtpModal
        isOpen={IsVerifyOtpBeforeDelete}
        setIsOpen={setIsVerifyOtpBeforeDelete}
        key={IsVerifyOtpBeforeDelete}
        pathname={pathname}
        navigate={navigate}
      />
    </>
  );
};

export default ProfileSidebar;
