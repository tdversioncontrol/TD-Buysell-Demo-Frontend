"use client";
import NoData from "@/components/empty-states/NoData";
import { useTranslation } from "@/lang/useTranslation";
import CustomLink from "@/components/common/CustomLink";
import CustomImage from "@/components/common/CustomImage";

// Data is server-fetched (sections/PopularPostsSection) — this is render-only.
const PopularPosts = ({ popularPosts = [] }) => {
  const { t } = useTranslation();
  return (
    <section className="flex flex-col gap-5 rounded-3xl bg-primary/5 p-5 sm:p-8">
      <h2 className="text-2xl font-bold tracking-tight">{t("popularPosts")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {popularPosts.length > 0 ? (
          popularPosts.map((popularBlog) => (
            <CustomLink
              key={popularBlog?.id}
              href={`/blogs/${popularBlog?.slug}`}
              className="group flex gap-3 items-center rounded-2xl bg-white p-3 transition-shadow hover:shadow-lg hover:shadow-primary/10"
            >
              <CustomImage
                src={popularBlog?.image}
                alt={popularBlog?.title}
                height={80}
                width={80}
                className="size-20 shrink-0 rounded-xl object-cover"
              />
              <p className="line-clamp-3 font-semibold text-sm transition-colors group-hover:text-primary">
                {popularBlog?.translated_title || popularBlog?.title}
              </p>
            </CustomLink>
          ))
        ) : (
          <div className="col-span-full">
            <NoData title={t("noPopularPostsFound")} />
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularPosts;
