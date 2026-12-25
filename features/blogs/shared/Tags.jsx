"use client";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lang/useTranslation";
import { useNavigate } from "@/hooks/useNavigate";

// Tags are server-fetched (sections/TagsSection) — this only owns navigation.
// `bar`: one scrolling row above the blog list; otherwise a wrapping cloud.
const Tags = ({ tag, blogTags = [], categorySlug, bar }) => {
  const { t } = useTranslation();
  const { navigate } = useNavigate();

  const basePath = categorySlug ? `/blogs/category/${categorySlug}` : "/blogs";
  const isAllTagActive = !tag;

  const handleAllTags = () => {
    navigate(basePath, { scroll: false });
  };

  const handleTagClick = (tagItem) => {
    navigate(`${basePath}?tag=${tagItem}`);
  };

  return (
    <div className={bar ? "flex items-center gap-4" : "flex flex-col gap-4"}>
      <p className={bar ? "font-bold shrink-0" : "text-xl font-bold tracking-tight"}>{t("tags")}</p>
      <div className={cn("flex gap-2", bar ? "min-w-0 flex-1 overflow-x-auto scrollbar-none [&>button]:shrink-0 [&>button]:whitespace-nowrap" : "flex-wrap")}>
        <button
          className={cn(
            "bg-primary/5 px-4 text-sm py-2 rounded-full hover:bg-primary/15 transition-colors",
            isAllTagActive && "bg-primary text-white font-semibold hover:bg-primary"
          )}
          onClick={handleAllTags}
        >
          {t("all")}
        </button>

        {blogTags?.map((tagItem) => (
          <button
            key={tagItem.value}
            className={cn(
              "bg-primary/5 px-4 text-sm py-2 rounded-full break-all hover:bg-primary/15 transition-colors",
              tag === String(tagItem.value) && "bg-primary text-white font-semibold hover:bg-primary"
            )}
            onClick={() => handleTagClick(tagItem.value)}
          >
            {tagItem.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tags;
