import { useState } from "react";
import parse from "html-react-parser";
import { useTranslation } from "@/lang/useTranslation";
const AdDescription = ({ productDetails }) => {
  const { t } = useTranslation();
  const [showFullDescription, setShowFullDescription] = useState(false);

  const translation = productDetails?.translated_item;

  const fullDescription =
    translation?.description?.replace(/\n/g, "<br />");

  const plainText = fullDescription?.replace(/<[^>]*>/g, "") || "";
  const isOverflowing = plainText.length > 300;

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-primary/10 bg-white p-5 sm:p-8 shadow-lg shadow-primary/5">
      <span className="text-2xl font-bold tracking-tight">{t("description")}</span>
      <div className="relative">
        <div
          className={`${isOverflowing && !showFullDescription ? "max-h-36" : "max-h-full"
            } max-w-full prose lg:prose-lg overflow-hidden`}
        >
          {parse(fullDescription || "")}
        </div>
        {/* Gradient fade overlay — visible only when collapsed and content overflows */}
        {isOverflowing && !showFullDescription && (
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-white to-transparent pointer-events-none" />
        )}
      </div>
      {isOverflowing && (
        <div className="flex">
          <button
            onClick={() => setShowFullDescription((prev) => !prev)}
            className="rounded-full bg-primary/10 px-5 py-2 text-primary font-semibold text-sm transition-colors hover:bg-primary hover:text-white"
          >
            {showFullDescription ? t("seeLess") : t("seeMore")}
          </button>
        </div>
      )
      }
    </div >
  );
};

export default AdDescription;
