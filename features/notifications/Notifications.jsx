"use client";
import { getReduxCurrentLangCode } from "@/store/slices/languageSlice";
import { useTranslation } from "@/lang/useTranslation";
import { formatDateMonthYear } from "@/lib/format";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getNotificationList } from "@/lib/api";
import Pagination from "@/components/common/Pagination";
import NoData from "@/components/empty-states/NoData";
import NotificationSkeleton from "@/features/notifications/NotificationSkeleton";
import CustomImage from "@/components/common/CustomImage";
import { userSignUpData } from "@/store/slices/authSlice";
import { useNavigate } from "@/hooks/useNavigate";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const Notifications = () => {
  const { t } = useTranslation();
  const langCode = useSelector(getReduxCurrentLangCode);
  const [notifications, setNotifications] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const userData = useSelector(userSignUpData);
  const { navigate } = useNavigate();

  const fetchNotificationData = async (page) => {
    try {
      setIsLoading(true);
      const response = await getNotificationList.getNotification({ page });
      if (response?.data?.error === false) {
        setNotifications(response?.data.data.data);
        setTotalPages(response?.data?.data?.last_page);
      } else {
        toast.error(response?.data.message);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotificationData(currentPage);
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleNotificationClick = (notification) => {
    // Check if notification has item slug
    if (notification?.item?.slug) {
      const currentUserId = userData?.id; // Get current user ID
      const notificationUserId = notification?.item?.user_id; // Get notification user ID

      if (currentUserId == notificationUserId) {
        // If current user is the same as notification user, redirect to my-listing
        navigate(`/my-listing/${notification.item.slug}`);
      } else {
        // Otherwise, redirect to ad-details
        navigate(`/ad-details/${notification.item.slug}`);
      }
    }
  };
  return isLoading ? (
    <NotificationSkeleton />
  ) : notifications.length > 0 ? (
    <>

      {/* Mobile UI */}
      <div className="sm:hidden -mx-4">
        <div className="flex justify-between p-4 bg-muted rounded-2xl text-sm font-bold">
          <span>{t("notification")}</span>
          <span>{t("date")}</span>
        </div>
        <div className="divide-y">
          {notifications.map((notification, index) => (
            <div
              key={index}
              className={cn("flex items-start gap-3 p-4", notification?.item?.slug && "cursor-pointer")}
              onClick={() => handleNotificationClick(notification)}
            >
              <CustomImage
                src={notification?.image}
                width={48}
                height={48}
                alt="notification icon"
                className="size-12 object-cover rounded-xl shrink-0"
              />
              <div className="flex flex-1 justify-between gap-2 min-w-0">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <p className="font-medium text-sm wrap-break-word line-clamp-2">{notification.title}</p>
                  <p className="text-xs text-muted-foreground wrap-break-word">{notification.message}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
                  {formatDateMonthYear(notification.created_at, langCode)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Desktop: one card per notification */}
      <div className="hidden sm:flex flex-col gap-3 max-w-4xl mx-auto">
        {notifications.map((notification, index) => (
          <div
            key={index}
            className={cn(
              "flex items-center gap-5 rounded-2xl border border-primary/10 bg-white p-4 transition hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10",
              notification?.item?.slug && "cursor-pointer"
            )}
            onClick={() => handleNotificationClick(notification)}
          >
            <CustomImage
              src={notification?.image}
              width={64}
              height={64}
              alt="notification icon"
              className="size-16 shrink-0 object-cover rounded-xl"
            />
            <div className="flex flex-1 flex-col gap-1 min-w-0">
              <p className="font-bold wrap-break-word">{notification.title}</p>
              <p className="text-sm text-muted-foreground wrap-break-word">
                {notification.message}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary whitespace-nowrap">
              {formatDateMonthYear(notification.created_at, langCode)}
            </span>
          </div>
        ))}
      </div>
      <Pagination
        className="mt-7"
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  ) : (
    <NoData title={t("noNotificationsFound")} />
  );
};
export default Notifications;
