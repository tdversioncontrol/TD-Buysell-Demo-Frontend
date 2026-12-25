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
      className="group flex items-center gap-4 p-4 rounded-2xl border border-primary/10 bg-primary/5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
    >
      <span className="size-14 shrink-0 bg-white rounded-xl flex items-center justify-center">
        <CustomImage
          src={image}
          alt={translatedName}
          width={40}
          height={40}
          className="size-10 object-contain"
        />
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-bold truncate transition-colors group-hover:text-primary">{translatedName}</p>
        <p className="text-sm text-muted-foreground">{adsCount ?? 0} Ads</p>
      </div>
      <ArrowRightIcon size={18} weight="bold" className="text-primary shrink-0 rtl:rotate-180" />
    </CustomLink>
  );
};

export default CategoryCard;
