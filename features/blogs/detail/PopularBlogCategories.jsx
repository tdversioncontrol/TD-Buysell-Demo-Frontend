"use client";
import CustomLink from "@/components/common/CustomLink";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "@/lang/useTranslation";
import { CaretRightIcon } from "@phosphor-icons/react";

const PopularBlogCategories = ({ categories = [], isLoading = false }) => {
    const { t } = useTranslation();
    if (!isLoading && !categories.length) return null;

    return (
        <div className="flex flex-col gap-4">
            <p className="text-xl font-bold tracking-tight">{t("popularCategory")}</p>
            <div className="flex flex-wrap gap-2">
                {isLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                        <Skeleton key={i} className="h-9 w-32 rounded-full" />
                    ))
                ) : (
                    categories.map((cat) => (
                        <CustomLink
                            key={cat?.id}
                            href={`/blogs/category/${cat?.slug}`}
                            className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 text-primary text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
                        >
                            <span>{cat?.translated_name}</span>
                            <CaretRightIcon size={14} weight="bold" className="shrink-0 rtl:rotate-180" />
                        </CustomLink>
                    ))
                )}
            </div>
        </div>
    );
};

export default PopularBlogCategories;
