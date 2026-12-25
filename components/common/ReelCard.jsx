'use client';
import { PlayIcon, SealCheckIcon } from "@phosphor-icons/react";
import CustomImage from "@/components/common/CustomImage";
import CustomLink from "@/components/common/CustomLink";
import { useTranslation } from "@/lang/useTranslation";


const STYLES = {
  default: {
    card: "relative w-full aspect-9/16 rounded-xl overflow-hidden block",
    image: "w-full h-full object-cover",
    playWrap: "absolute inset-0 flex items-center justify-center",
    play: "bg-black/60 rounded-full p-2",
    badge: "flex items-center gap-1 rounded py-0.5 px-1 bg-primary absolute top-3 ltr:left-3 rtl:right-3",
    price: "text-white font-bold break-all",
    address: "text-white font-bold text-sm truncate",
  },
  home: {
    card: "group relative w-full aspect-3/4 rounded-2xl overflow-hidden block ring-1 ring-white/15 transition duration-300 hover:ring-2 hover:ring-white/60",
    image: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
    playWrap: "absolute top-3 ltr:right-3 rtl:left-3",
    play: "bg-black/50 backdrop-blur-md rounded-full p-2.5 transition-colors group-hover:bg-primary",
    badge: "flex items-center gap-1 rounded-full py-1 px-2 bg-primary absolute top-3 ltr:left-3 rtl:right-3",
    price: "text-white text-lg font-bold break-all",
    address: "text-white/75 text-xs truncate",
  },
};

const ReelCard = ({ item, variant = "default" }) => {
  const styles = STYLES[variant];

  const { t } = useTranslation();
  const price = item?.item?.formatted_price || item?.item?.formatted_salary_range;

  return (
    <CustomLink
      href={`/reel/${item?.id}`}
      className={styles.card}
    >
      <CustomImage
        src={item?.thumbnail}
        alt={item?.item?.translation?.name}
        width={181}
        height={322}
        className={styles.image}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />
      {item?.item?.is_feature && (
        <div className={styles.badge}>
          <SealCheckIcon size={16} color="white" weight="bold" />
          <p className="text-white text-xs sm:text-sm">{t("featured")}</p>
        </div>
      )}
      <div className={styles.playWrap}>
        <div className={styles.play}>
          <PlayIcon size={20} weight="fill" color="white" className="rtl:scale-x-[-1]" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col gap-1">
        <p className="text-white text-sm font-bold truncate">{item?.item?.translation?.name}</p>
        {price && <p className={styles.price}>{price}</p>}
        <p className={styles.address}>{item?.item?.translation?.address}</p>
      </div>
    </CustomLink>
  );
};

export default ReelCard;
