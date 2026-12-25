"use client";
import { useTranslation } from "@/lang/useTranslation";
import PageHero from "@/components/common/PageHero";

// Lives outside the list <Suspense> so the <h1> is in the first HTML byte.
// categoryName comes from the page (category endpoint), not from the blogs
// list, so it never waits on the list fetch. `children` is the category row.
const BlogsHeading = ({ categoryName, items, children }) => {
  const { t } = useTranslation();
  return (
    <PageHero
      items={items}
      title={categoryName ? `${categoryName} ${t("blogs")}` : t("ourBlogs")}
    >
      {children}
    </PageHero>
  );
};

export default BlogsHeading;
