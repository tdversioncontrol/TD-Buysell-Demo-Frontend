"use client";
import CustomLink from "@/components/common/CustomLink";
import CustomImage from "@/components/common/CustomImage";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { useUpdateLocationInUrl } from "@/hooks/useUpdateLocationInUrl";

const CategoryCard = ({ slug, translatedName, image, adsCount }) => {
  const { generateAdsUrl } = useUpdateLocationInUrl();

  return (
    <CustomLink
      href={generateAdsUrl({ category: slug }, true)}
      className="group relative overflow-hidden flex flex-col justify-between h-40 sm:h-52 p-4 sm:p-6 rounded-3xl bg-primary/5 transition duration-300 hover:bg-primary hover:text-white"
    >
      <CustomImage
        src={image}
        alt={translatedName}
        width={112}
        height={112}
        className="size-20 sm:size-28 object-contain self-end transition-transform duration-300 group-hover:scale-110 group-hover:brightness-0 group-hover:invert"
      />
      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-base sm:text-xl font-bold tracking-tight line-clamp-2">{translatedName}</p>
          <p className="text-sm text-muted-foreground group-hover:text-white/80">{adsCount ?? 0} Ads</p>
        </div>
        <ArrowRightIcon size={20} weight="bold" className="hidden sm:block text-primary shrink-0 rtl:rotate-180 group-hover:text-white" />
      </div>
    </CustomLink>
  );
};

export default CategoryCard;
