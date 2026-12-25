"use client";
import CustomLink from "@/components/common/CustomLink";
import { useTranslation } from "@/lang/useTranslation";
import { getBlogCategoriesApi } from "@/lib/api";
import { useState } from "react";
import { useParams } from "next/navigation";

// Page 1 is server-fetched (sections/BlogCategorySection); this owns "view all".
const BlogCategory = ({
    initialCategories = [],
    initialCurrentPage = 1,
    initialHasMore = false,
    tag,
}) => {
    const { t } = useTranslation();
    const { blogCategorySlug: activeCategorySlug } = useParams();
    const [categories, setCategories] = useState(initialCategories);
    const [currentPage, setCurrentPage] = useState(initialCurrentPage);
    const [hasMore, setHasMore] = useState(initialHasMore);
    const [isLoadMore, setIsLoadMore] = useState(false);

    const handleLoadMore = async () => {
        try {
            setIsLoadMore(true);
            const res = await getBlogCategoriesApi.getBlogCategories({
                page: currentPage + 1,
            });
            if (res?.data?.error === false) {
                setCategories((prev) => [...prev, ...(res?.data?.data?.data ?? [])]);
                setCurrentPage(res?.data?.data?.current_page);
                setHasMore(
                    res?.data?.data?.current_page < res?.data?.data?.last_page
                );
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoadMore(false);
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-white/70 ltr:mr-2 rtl:ml-2">{t("category")}</p>
            {categories.length === 0 ? (
                <p className="text-sm">{t("noCategoryFound")}</p>
            ) : (
                <>
                    {categories.map((cat) => {
                        const isActive = activeCategorySlug === cat?.slug;
                        return (
                            <CustomLink
                                href={`/blogs/category/${cat?.slug}${tag ? `?tag=${tag}` : ""}`}
                                key={cat?.id}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${isActive ? "bg-white text-primary" : "bg-white/15 hover:bg-white/25"}`}
                            >
                                {cat?.translated_name}
                            </CustomLink>
                        );
                    })}
                    {hasMore && (
                        <button
                            onClick={handleLoadMore}
                            disabled={isLoadMore}
                            className="text-sm font-semibold px-2 underline underline-offset-4 disabled:opacity-50"
                        >
                            {isLoadMore ? t("loading") : t("viewMore")}
                        </button>
                    )}
                </>
            )}
        </div>
    );
};

export default BlogCategory;
