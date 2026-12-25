import CustomLink from "@/components/common/CustomLink";
import CustomImage from "@/components/common/CustomImage";
import { useUpdateLocationInUrl } from "@/hooks/useUpdateLocationInUrl";

const styles = {
  card: "group flex flex-col items-center gap-2 sm:gap-3 h-full p-3 sm:p-4 rounded-2xl border border-primary/10 bg-primary/5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10",
  frame: "transition-transform duration-300 group-hover:scale-110",
  image: "size-14 sm:size-20 object-contain",
  name: "text-xs sm:text-sm line-clamp-2 font-semibold text-center leading-tight transition-colors group-hover:text-primary",
};

// Shorter tile for the homepage panel.
const compactStyles = {
  ...styles,
  card: styles.card.replace("gap-2 sm:gap-3 h-full p-3 sm:p-4", "justify-center gap-1 h-full px-2 py-1.5"),
  // The icon files carry their own blank border; the negative margin trims it.
  image: "size-20 2xl:size-24 -my-3.5 2xl:-my-5 object-contain",
  name: styles.name.replace("text-xs sm:text-sm", "text-sm sm:text-base"),
};

// Horizontal pill for the coloured panel on the ads listing pages.
const chipStyles = {
  card: "group flex items-center gap-2 h-14 ps-2 pe-5 rounded-full bg-white text-black transition-colors hover:bg-white/90",
  frame: "flex items-center justify-center size-10 shrink-0 overflow-hidden rounded-full bg-primary/10",
  image: "size-14 max-w-none object-contain",
  name: "text-sm font-semibold whitespace-nowrap transition-colors group-hover:text-primary",
};

const PopularCategoryCard = ({ item, useHeaderLocation = true, slugPrefix, cityData, kmRange, compact = false, chip = false }) => {
  const s = chip ? chipStyles : compact ? compactStyles : styles;

  // cityData/kmRange passed down when this renders as part of a server-fetched
  // Suspense section (PopularCategoriesSection) — see useUpdateLocationInUrl's
  // overrides param for why a client cookie read would hydration-mismatch here.
  const { generateAdsUrl } = useUpdateLocationInUrl({ cityData, kmRange });
  const fullSlug = slugPrefix ? `${slugPrefix}/${item?.slug}` : item?.slug;

  return (
    <CustomLink
      href={generateAdsUrl({ category: fullSlug }, useHeaderLocation)}
      prefetch={false}
      className={s.card}
    >
      <div className={s.frame}>
        <CustomImage
          src={item?.image}
          width={96}
          height={96}
          className={s.image}
          alt={item?.translated_name || "Category"}
          loading="eager"
        />
      </div>

      <p className={s.name}>
        {item?.translated_name}
      </p>
    </CustomLink>
  );
};

export default PopularCategoryCard;
