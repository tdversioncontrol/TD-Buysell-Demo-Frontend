"use client";
import CustomLink from "@/components/common/CustomLink";
import CustomImage from "@/components/common/CustomImage";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lang/useTranslation";

const styles = {
  card: "group rounded-3xl flex flex-col gap-3 pb-6 border border-primary/10 bg-white h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10",
  image: "w-full object-cover aspect-388/200 mb-2",
  title: "px-6 text-lg font-bold leading-snug line-clamp-2 transition-colors group-hover:text-primary",
  text: "px-6 text-muted-foreground line-clamp-2",
  link: "mx-6 mt-auto pt-2 flex items-center gap-2 w-fit font-semibold text-primary",
};

// `featured`: wide lead card (photo beside the text) that opens the blog list.
const BlogCard = ({ blog, featured }) => {
  const { t } = useTranslation();

  return (
    <div className={cn(styles.card, featured && "md:col-span-full md:grid md:grid-cols-2 md:gap-0 md:pb-0")}>
      <CustomImage
        src={blog?.image}
        alt={blog?.translated_title || "Blog image"}
        className={cn(styles.image, featured && "md:mb-0 md:h-full md:max-h-96")}
        width={378}
        height={195}
      />
      <div className={featured ? "flex flex-col gap-3 md:justify-center md:p-6 lg:p-10" : "contents"}>
      <h5 className={cn(styles.title, featured && "md:text-3xl md:tracking-tight md:line-clamp-3")}>
        {blog?.translated_title || blog?.title}
      </h5>
      <p className={cn(styles.text, featured && "md:line-clamp-4")}>
        {(blog?.translated_description || blog?.description)?.replace(/<[^>]*>/g, "") ?? ""}
      </p>
      <CustomLink
        href={`/blogs/${blog?.slug}`}
        className={cn(styles.link, featured && "md:mt-2")}
      >
        <span>{t("readArticle")}</span>
        <ArrowRightIcon className="rtl:scale-x-[-1]" size={20} weight="bold" />
      </CustomLink>
      </div>
    </div>
  );
};

export default BlogCard;
