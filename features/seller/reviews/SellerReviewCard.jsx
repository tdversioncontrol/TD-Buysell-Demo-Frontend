import { useTranslation, useLocale } from "@/lang/useTranslation";
import { timeAgo } from "@/lib/format";
import { useEffect, useRef, useState } from "react";
import StarRating from "@/components/common/StarRating";
import CustomImage from "@/components/common/CustomImage";

const SellerReviewCard = ({ rating }) => {
  const { t } = useTranslation();
  const locale = useLocale();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTextOverflowing, setIsTextOverflowing] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    const checkOverflow = () => {
      const content = textRef.current;
      if (content) {
        setIsTextOverflowing(content.scrollHeight > content.clientHeight);
      }
    };
    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, []);

  return (
    <div className="bg-white border border-primary/10 p-5 rounded-2xl flex flex-col gap-4 shadow-lg shadow-primary/5">
      <div className="flex items-center gap-4">
        <CustomImage
          src={rating?.buyer?.profile}
          width={56}
          height={56}
          alt="Reviewer"
          className="size-14 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col gap-1 w-full">
          <p className="font-semibold">{rating?.buyer?.name}</p>

          <div className="flex items-center justify-between flex-wrap gap-1 w-full">
            <div className="flex items-center gap-1">
              <StarRating rating={Number(rating?.ratings)} className="size-5" />
              <span className="text-sm text-muted-foreground">
                {rating?.ratings}
              </span>
            </div>
            <p className="text-sm justify-self-end">
              {timeAgo(rating?.created_at, locale, t)}
            </p>
          </div>
        </div>
      </div>
      <div>
        <p ref={textRef} className={`${!isExpanded ? "line-clamp-2" : ""}`}>
          {rating?.review}
        </p>
        {isTextOverflowing && (
          <div className="flex mt-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-primary text-sm hover:underline"
            >
              {isExpanded ? t("seeLess") : t("seeMore")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerReviewCard;
