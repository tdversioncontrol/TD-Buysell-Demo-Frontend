"use client";
import CustomLink from "@/components/common/CustomLink";
import CustomImage from "@/components/common/CustomImage";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { useTranslation } from "@/lang/useTranslation";

const styles = {
  card: "group rounded-3xl flex flex-col gap-3 pb-6 border border-primary/10 bg-white h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10",
  image: "w-full object-cover aspect-388/200 mb-2",
  title: "px-6 text-lg font-bold leading-snug line-clamp-2 transition-colors group-hover:text-primary",
  text: "px-6 text-muted-foreground line-clamp-2",
  link: "mx-6 mt-auto pt-2 flex items-center gap-2 w-fit font-semibold text-primary",
};

const BlogCard = ({ blog }) => {
  const { t } = useTranslation();

  return (
    <div className={styles.card}>
      <CustomImage
        src={blog?.image}
        alt={blog?.translated_title || "Blog image"}
        className={styles.image}
        width={378}
        height={195}
      />
      <h5 className={styles.title}>
        {blog?.translated_title || blog?.title}
      </h5>
      <p className={styles.text}>
        {(blog?.translated_description || blog?.description)?.replace(/<[^>]*>/g, "") ?? ""}
      </p>
      <CustomLink
        href={`/blogs/${blog?.slug}`}
        className={styles.link}
      >
        <span>{t("readArticle")}</span>
        <ArrowRightIcon className="rtl:scale-x-[-1]" size={20} weight="bold" />
      </CustomLink>
    </div>
  );
};

export default BlogCard;
