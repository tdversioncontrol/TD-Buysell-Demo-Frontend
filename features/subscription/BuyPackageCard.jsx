import { useTranslation } from "@/lang/useTranslation";
import { useSelector } from "react-redux";
import { settingsData } from "@/store/slices/settingSlice";
import { formatPriceAbbreviated } from "@/lib/format";
import CustomImage from "@/components/common/CustomImage";
import { useState } from "react";
import { getPackageVars } from "@/features/subscription/lib/getPackageVars";
import { ArrowRightIcon, CheckIcon, PlayCircleIcon } from "@phosphor-icons/react";

const BuyPackageCard = ({ pckg, handlePurchasePackage }) => {
  const { t } = useTranslation();
  const settings = useSelector(settingsData);

    const [isFlipped, setIsFlipped] = useState(false);

    const { descriptionItems, totalDays, totalItems, listingDurationDays } = getPackageVars(pckg);

    return (
        <div className="perspective-1000 h-full">
            <div
                className={`h-full relative transition-transform duration-500 transform-style-preserve-3d ${isFlipped ? "rotate-y-180" : ""
                    }`}
            >
                <div
                    className={`h-full backface-hidden rounded-3xl relative p-5 sm:p-7 border border-primary/15 shadow-lg shadow-primary/5 bg-white flex flex-col ${isFlipped ? "pointer-events-none" : ""}`}
                >
                    {/* Sale Badge */}
                    {pckg?.discount_in_percentage > 0 && (
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                            <span className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap">
                                {t("save")} {pckg?.discount_in_percentage}% {t("off")}
                            </span>
                        </div>
                    )}

                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-col gap-2 min-w-0">
                            <h2 className="text-lg font-bold line-clamp-2 overflow-hidden">
                                {pckg?.translated_name || pckg?.name}
                            </h2>
                            {
                                pckg.is_reel_allowed == 1 &&
                                <div className="bg-primary/10 text-primary py-1 px-3 rounded-full text-xs w-fit flex items-center gap-1">
                                    <PlayCircleIcon size={16} />
                                    <span>
                                        {t('videoAdsSupported')}
                                    </span>
                                </div>
                            }
                        </div>
                        <CustomImage
                            height={56}
                            width={56}
                            src={pckg.icon}
                            alt="Bronze medal"
                            className="size-14 shrink-0 rounded-2xl object-cover"
                        />
                    </div>

                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 my-5 text-4xl font-bold tracking-tight">
                        {pckg?.final_price !== 0 ? (
                            <p className="text-primary whitespace-nowrap">
                                {formatPriceAbbreviated(pckg?.final_price, t, settings)}
                            </p>
                        ) : (
                            <p className="text-primary">{t("free")}</p>
                        )}
                        {pckg?.price > pckg?.final_price && (
                            <p className="text-lg line-through text-muted-foreground whitespace-nowrap">
                                {formatPriceAbbreviated(pckg?.price, t, settings)}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-5 text-center">
                        <span className="rounded-2xl bg-primary/5 px-3 py-3 font-bold">
                            {totalItems === "unlimited"
                                ? t("unlimited")
                                : totalItems}{" "}
                            {t("ads")}
                        </span>
                        <span className="rounded-2xl bg-primary/5 px-3 py-3 font-bold capitalize">
                            {totalDays} {t("days")}
                        </span>
                    </div>

                    <button
                        onClick={() => handlePurchasePackage(pckg)}
                        className="w-full h-12 px-4 mb-6 flex items-center justify-center gap-2 rounded-full bg-primary text-white text-base font-semibold transition-opacity hover:opacity-90"
                    >
                        {t("choosePlan")}
                        <ArrowRightIcon size={18} className="rtl:scale-x-[-1]" weight="bold" />
                    </button>
                    <div className="overflow-y-auto max-h-56 border-t pt-5">
                        <h6 className="text-base font-medium">{t('featuresList')}</h6>
                        {/* Feature List */}
                        <div className="flex flex-col gap-2 p-3 text-sm">
                            <div className="flex items-center gap-3">
                                <span
                                    className="text-primary"
                                >
                                    <CheckIcon weight="bold" />
                                </span>
                                <span className="capitalize">
                                    {t("listingDuration")}: {listingDurationDays} {t("days")}
                                </span>
                            </div>
                            {pckg.categories_path.length === 0 && (
                                <div className="flex items-center gap-3">
                                    <span
                                        className="text-primary"
                                    >
                                        <CheckIcon weight="bold" />
                                    </span>
                                    <span className="text-normal ">{t("allCategoriesIncluded")}</span>
                                </div>
                            )}
                            {descriptionItems.map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <span
                                        className="text-primary"
                                    >
                                        <CheckIcon weight="bold" />
                                    </span>
                                    <span className="text-normal ">{item}</span>
                                </div>
                            ))}
                        </div>
                        {pckg.categories_path.length > 0 && (
                            <>
                                <h6 className="text-base font-medium">{t("categoryIncludes")}</h6>
                                <div className="flex flex-col gap-2 p-3 text-sm">
                                    {pckg.categories_path.slice(0, 2).map((category) => (
                                        <div key={category.id} className="flex items-center gap-3">
                                            <span
                                                className="text-primary"
                                            >
                                                <CheckIcon weight="bold" />
                                            </span>
                                            <span className="text-normal ">
                                                {category.translated_name || category.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                {pckg.categories_path.length > 2 && (
                                    <button
                                        onClick={() => setIsFlipped(true)}
                                        className="text-sm underline px-3 text-primary"
                                    >
                                        {t("seeMore")}
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>
                <div className={`absolute inset-0 rotate-y-180 backface-hidden rounded-3xl p-4 sm:p-8 shadow-xs border bg-white flex flex-col ${!isFlipped ? "pointer-events-none" : ""}`}>
                    <h6 className="text-lg font-bold mb-4">{t("allCategories")}</h6>
                    <div className="flex flex-col gap-2 overflow-y-auto flex-1">
                        {pckg.categories_path.map((category) => (
                            <div key={category.id} className="flex items-center gap-3">
                                <CheckIcon weight="bold" className='text-primary' />
                                <span>{category.translated_name || category.name}</span>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => setIsFlipped(false)}
                        className="mt-4 text-sm underline text-primary"
                    >
                        {t("back")}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BuyPackageCard;
