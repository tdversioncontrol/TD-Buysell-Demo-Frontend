import { Suspense } from "react";
import { truncate } from "@/lib/utils";
import BreadCrumb from "@/components/common/BreadCrumb";
import AdUnit from "@/components/adsense/AdUnit";
import OpenInApp from "@/components/common/OpenInApp";
import BlogArticle from "@/features/blogs/detail/BlogArticle";
import RelatedArticles from "@/features/blogs/detail/RelatedArticles";
import PopularBlogCategories from "@/features/blogs/detail/PopularBlogCategories";
import PopularPostsSection from "@/features/blogs/shared/PopularPostsSection";
import TagsSection from "@/features/blogs/shared/TagsSection";
import {
  PopularPostsSkeleton,
  TagsSkeleton,
} from "@/features/blogs/shared/BlogsSkeletons";

// Server shell. Article + related articles + popular categories all come from
// the single page-level blogs?slug= fetch; only the two sidebar widgets that
// need their own endpoints stream behind Suspense.
const BlogDetailPage = ({ langCode, blog, relatedArticles = [], popularCategories = [] }) => {
  const category = blog?.category;

  return (
    <>
      <BreadCrumb
        items={
          blog
            ? [
              { nameKey: "ourBlogs", href: "/blogs" },
              // Skipped for an uncategorised blog rather than rendering a
              // crumb that links nowhere.
              ...(category?.slug
                ? [{
                  name: category.translated_name || category.name,
                  href: `/blogs/category/${category.slug}`,
                }]
                : []),
              { name: truncate(blog?.translated_title || blog?.title, 30) },
            ]
            : [{ nameKey: "ourBlogs" }]
        }
      />
      <div className="container flex flex-col mt-8 gap-12">
        <BlogArticle blog={blog} />
        <Suspense fallback={<PopularPostsSkeleton />}>
          <PopularPostsSection langCode={langCode} />
        </Suspense>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PopularBlogCategories categories={popularCategories} />
          <Suspense fallback={<TagsSkeleton />}>
            <TagsSection langCode={langCode} />
          </Suspense>
        </div>
        <div className="w-full max-w-sm mx-auto empty:hidden">
          <AdUnit type='square' className="aspect-square" />
        </div>
        <RelatedArticles blogs={relatedArticles} />
      </div>
      <OpenInApp />
    </>
  );
};

export default BlogDetailPage;
