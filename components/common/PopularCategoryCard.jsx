import CustomLink from "@/components/common/CustomLink";
import CustomImage from "@/components/common/CustomImage";
import { useUpdateLocationInUrl } from "@/hooks/useUpdateLocationInUrl";

const STYLES = {
  default: {
    card: "flex flex-col gap-4",
    frame: "border rounded-full",
    image: "aspect-square w-full rounded-full object-contain bg-muted",
    name: "text-sm sm:text-base line-clamp-2 font-medium text-center leading-tight",
  },
  home: {
    card: "group flex flex-col items-center gap-2 sm:gap-3 h-full p-3 sm:p-4 rounded-2xl border border-primary/10 bg-primary/5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10",
    frame: "transition-transform duration-300 group-hover:scale-110",
    image: "size-14 sm:size-20 object-contain",
    name: "text-xs sm:text-sm line-clamp-2 font-semibold text-center leading-tight transition-colors group-hover:text-primary",
  },
};

const PopularCategoryCard = ({ item, useHeaderLocation = true, slugPrefix, cityData, kmRange, variant = "default" }) => {
  const styles = STYLES[variant];

  // cityData/kmRange passed down when this renders as part of a server-fetched
  // Suspense section (PopularCategoriesSection) — see useUpdateLocationInUrl's
  // overrides param for why a client cookie read would hydration-mismatch here.
  const { generateAdsUrl } = useUpdateLocationInUrl({ cityData, kmRange });
  const fullSlug = slugPrefix ? `${slugPrefix}/${item?.slug}` : item?.slug;

  return (
    <CustomLink
      href={generateAdsUrl({ category: fullSlug }, useHeaderLocation)}
      prefetch={false}
      className={styles.card}
    >
      <div className={styles.frame}>
        <CustomImage
          src={item?.image}
          width={96}
          height={96}
          className={styles.image}
          alt={item?.translated_name || "Category"}
          loading="eager"
        />
      </div>

      <p className={styles.name}>
        {item?.translated_name}
      </p>
    </CustomLink>
  );
};

export default PopularCategoryCard;
