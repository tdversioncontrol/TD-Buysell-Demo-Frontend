"use client";
import { getReduxCurrentLangCode } from "@/store/slices/languageSlice";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "@/hooks/useNavigate";
import parse from "html-react-parser";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share";
import { toast } from "sonner";
import { useTranslation } from "@/lang/useTranslation";
import { formatDateMonthYear } from "@/lib/format";
import { setBlogFeedbackApi } from "@/lib/api";
import { getCompanyName } from "@/store/slices/settingSlice";
import { getIsLoggedIn } from "@/store/slices/authSlice";
import { setIsLoginOpen } from "@/store/slices/globalStateSlice";
import { Badge } from "@/components/ui/badge";
import CustomImage from "@/components/common/CustomImage";
import NoData from "@/components/empty-states/NoData";
import {
  CalendarCheckIcon,
  EyeIcon,
  FacebookLogoIcon,
  LinkIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  WhatsappLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react";

// Content (incl. views + user_feedback) is server-fetched with the cookie
// token — no client fetch here. This owns share, copy and feedback only.
const BlogArticle = ({ blog }) => {
  const { buildShareUrl } = useNavigate();
  const CompanyName = useSelector(getCompanyName);
  const isLoggedIn = useSelector(getIsLoggedIn);
  const [blogData, setBlogData] = useState(blog);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const currentUrl = buildShareUrl(`/blogs/${blog?.slug}`);
  const { t } = useTranslation();
  const langCode = useSelector(getReduxCurrentLangCode);

  const handleFeedback = async (is_useful) => {
    if (!isLoggedIn) {
      setIsLoginOpen(true);
      return;
    }
    if (!blogData?.id) return;
    const prev = { ...blogData };
    const toggling = blogData?.user_feedback === is_useful;
    setBlogData((b) => ({
      ...b,
      user_feedback: toggling ? null : is_useful,
      useful_count: b.useful_count + (is_useful === 1 ? (toggling ? -1 : 1) : b.user_feedback === 1 ? -1 : 0),
      not_useful_count: b.not_useful_count + (is_useful === 0 ? (toggling ? -1 : 1) : b.user_feedback === 0 ? -1 : 0),
    }));
    try {
      setFeedbackLoading(true);
      const res = await setBlogFeedbackApi.setBlogFeedback({ blog_id: blogData?.id, is_useful: toggling ? null : is_useful });
      if (res?.data?.error === false) {
        // optimistic state already applied
      } else {
        setBlogData(prev);
        toast.error(res?.data?.message || t("somethingWentWrong"));
      }
    } catch (error) {
      setBlogData(prev);
      console.log(error);
    } finally {
      setFeedbackLoading(false);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      toast.success(t("copyToClipboard"));
    } catch (error) {
      console.error("Error copying to clipboard:", error);
    }
  };

  if (!blogData) {
    return (
      <div>
        <NoData title={t("noBlogFound")} />
      </div>
    );
  }

  return (
    <article className="flex flex-col gap-8">
      <header className="max-w-4xl mx-auto flex flex-col items-center gap-4 text-center">
        <span className="bg-primary/10 w-fit py-1.5 px-4 rounded-full font-semibold text-sm text-primary">{blogData?.category?.translated_name}</span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-balance">
          {blogData?.translated_title || blogData?.title}
        </h1>
        <div className="flex items-center justify-center flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <div className="flex gap-1.5 items-center">
            <CalendarCheckIcon size={16} weight="bold" />
            {t("postedOn")}: {formatDateMonthYear(blogData?.created_at, langCode)}
          </div>
          <div className="flex items-center gap-1.5">
            <EyeIcon size={16} weight="fill" />
            {t("views")}: {blogData?.views}
          </div>
        </div>
      </header>
      <CustomImage
        src={blogData?.image}
        alt={blogData?.title || "Blog Image"}
        height={838}
        width={500}
        className="w-full max-w-5xl mx-auto h-auto aspect-838/500 object-cover rounded-3xl"
      />
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[72px_minmax(0,1fr)] gap-6 lg:gap-10">
        {/* Share rail: beside the text on desktop, a row above it on phones */}
        <div className="lg:sticky lg:top-32 self-start flex lg:flex-col items-center gap-4 rounded-2xl bg-primary/5 text-primary px-4 py-3 lg:px-2 lg:py-5 lg:text-center">
          <span className="text-xs font-semibold">{t("shareThis")}</span>
          <button className="border-none" onClick={handleCopyUrl}>
            <LinkIcon size={24} />
          </button>
          <FacebookShareButton
            url={currentUrl}
            title={currentUrl + CompanyName}
            hashtag={CompanyName}
          >
            <FacebookLogoIcon size={24} />
          </FacebookShareButton>
          <TwitterShareButton url={currentUrl}>
            <XLogoIcon size={24} />
          </TwitterShareButton>
          <WhatsappShareButton
            url={currentUrl}
            title={
              blogData?.translated_title ||
              blogData?.title + "" + " - " + "" + CompanyName
            }
            hashtag={CompanyName}
          >
            <WhatsappLogoIcon size={24} />
          </WhatsappShareButton>
        </div>
        <div className="flex flex-col gap-8 min-w-0">
      <div className="max-w-full prose lg:prose-lg">
        {parse(
          blogData?.translated_description ||
          blogData?.description ||
          ""
        )}
      </div>
      <div className="rounded-2xl bg-primary/5 p-4 sm:p-5 flex flex-wrap gap-4 items-center justify-between">

        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <p className="text-muted-foreground">
            {t('isThisBlogHelpful')}
          </p>

          <div className="flex items-center gap-1">
            <button onClick={() => handleFeedback(1)} disabled={feedbackLoading} className={blogData?.user_feedback === 1 ? "text-primary" : ""}>
              <ThumbsUpIcon size={16} weight={blogData?.user_feedback === 1 ? "fill" : "bold"} />
            </button>
            <p>{blogData?.useful_count ?? 0}</p>
          </div>
          <div className="h-4 w-px bg-current opacity-60"></div>
          <div className="flex items-center gap-1">
            <button onClick={() => handleFeedback(0)} disabled={feedbackLoading} className={blogData?.user_feedback === 0 ? "text-primary" : ""}>
              <ThumbsDownIcon size={16} weight={blogData?.user_feedback === 0 ? "fill" : "bold"} />
            </button>
            <p>{blogData?.not_useful_count ?? 0}</p>
          </div>

        </div>

        <div>
          {blogData?.translated_tags && (
            <div className="flex gap-2 items-center flex-wrap justify-end">
              {blogData?.translated_tags?.map((e) => (
                <Badge
                  key={e}
                  variant="outline"
                  className="font-normal"
                >
                  {e}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
        </div>
      </div>
    </article>
  );
};

export default BlogArticle;
