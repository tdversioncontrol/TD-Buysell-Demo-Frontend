import { Suspense } from "react";
import AdUnit from "@/components/adsense/AdUnit";
import BlogsHeading from "@/features/blogs/list/BlogsHeading";
import BlogsListSection from "@/features/blogs/list/BlogsListSection";
import BlogCategorySection from "@/features/blogs/list/BlogCategorySection";
import TagsSection from "@/features/blogs/shared/TagsSection";
import PopularPostsSection from "@/features/blogs/shared/PopularPostsSection";
import {
  BlogCategorySkeleton,
  BlogsListSkeleton,
  PopularPostsSkeleton,
  TagsSkeleton,
} from "@/features/blogs/shared/BlogsSkeletons";

// Server shell. Each section streams independently — a slow tags/popular-posts
// call can't hold back the blog list (and vice versa).
const Blogs = ({ langCode, tag, categorySlug, categoryName = "" }) => {
  const listKey = `${langCode}|${tag || ""}|${categorySlug || ""}`;

  return (
    <>
      <BlogsHeading
        categoryName={categoryName}
        items={
          categoryName
            ? [{ nameKey: "ourBlogs", href: "/blogs" }, { name: categoryName }]
            : [{ nameKey: "ourBlogs" }]
        }
      >
        <Suspense fallback={<BlogCategorySkeleton />}>
          <BlogCategorySection langCode={langCode} tag={tag} />
        </Suspense>
      </BlogsHeading>
      <div className="container flex flex-col gap-8 mt-6">
        <Suspense fallback={<TagsSkeleton bar />}>
          <TagsSection langCode={langCode} tag={tag} categorySlug={categorySlug} bar />
        </Suspense>
        <div>
          <Suspense key={listKey} fallback={<BlogsListSkeleton />}>
            <BlogsListSection
              langCode={langCode}
              tag={tag}
              categorySlug={categorySlug}
            />
          </Suspense>
        </div>
        <Suspense fallback={<PopularPostsSkeleton />}>
          <PopularPostsSection langCode={langCode} />
        </Suspense>
        <div className="w-full max-w-sm mx-auto empty:hidden">
          <AdUnit type="vertical" />
        </div>
      </div>
    </>
  );
};

export default Blogs;
