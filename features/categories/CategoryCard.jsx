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
      className="flex items-center gap-3 p-3 border rounded-xl hover:border-primary transition-colors"
    >
      <span className="size-10 shrink-0 bg-muted rounded-lg flex items-center justify-center">
        <CustomImage
          src={image}
          alt={translatedName}
          width={24}
          height={24}
          className="size-6 object-contain"
        />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{translatedName}</p>
        <p className="text-sm text-muted-foreground">{adsCount ?? 0} Ads</p>
      </div>
      <ArrowRightIcon size={18} weight="bold" className="text-muted-foreground shrink-0 rtl:rotate-180" />
    </CustomLink>
  );
};

export default CategoryCard;
