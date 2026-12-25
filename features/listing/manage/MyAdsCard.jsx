import CustomLink from "@/components/common/CustomLink";
import { useTranslation } from "@/lang/useTranslation";
import CustomImage from "@/components/common/CustomImage";
import GetMyAdStatus from "@/features/listing/manage/GetMyAdStatus";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckSquareOffsetIcon, EyeIcon, HeartIcon, PlayCircleIcon, TrashIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const MyAdsCard = ({
  data,
  isApprovedSort,
  isSelected = false,
  isSelectable = false,
  onSelectionToggle,
  onContextMenuAction,
}) => {
  const { t } = useTranslation();
  const isAdminEdited = Number(data?.is_edited_by_admin) === 1;
  const translation = data?.translation;

  const isJobCategory = Number(data?.is_job_category) === 1;
  const price = data?.pricing_mode === "price_on_request"
    ? t(isJobCategory ? "salaryNotDisclosedLabel" : "contactForPrice")
    // older job ads have no pricing_mode but were saved as a salary range
    : data?.pricing_mode === "range" || (isJobCategory && !data?.pricing_mode)
      ? data?.formatted_salary_range
      : data?.formatted_price;
  const isHidePrice = !price;

  const status = data?.status;
  const isExpired = status === "expired";

  // Card content JSX to avoid duplication
  const cardContent = (
    <div
      className={cn(
        "group relative border flex flex-col gap-2 rounded-2xl p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
        isSelected ? "ring-2 ring-primary bg-primary/5" : "bg-white"
      )}
    >
      {/* Selection checkbox - only show in selection mode */}
      {isSelectable && (
        <div className="absolute top-2 left-2 z-10">
          <Checkbox
            checked={isSelected}
            onCheckedChange={onSelectionToggle}
            className="bg-white shadow-xs border-2 border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
        </div>
      )}

      {/* Main card content */}
      <CustomLink
        href={`/my-listing/${data?.slug}`}
        className="flex flex-col gap-2"
        onClick={(e) => {
          if (isSelectable) {
            e.preventDefault();
            onSelectionToggle();
          } else {
            // For navigation, ensure the event propagates properly
            // Don't prevent default or stop propagation for normal clicks
          }
        }}
      >
        <div className="overflow-hidden rounded">
          <CustomImage
            src={data?.image}
            width={220}
            height={220}
            alt={data?.image}
            className="w-full h-auto aspect-square rounded object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {status && (
            <GetMyAdStatus
              status={status}
              isApprovedSort={isApprovedSort}
              isFeature={data?.is_feature}
              isJobCategory={isJobCategory}
            />
          )}

          {isAdminEdited && (
            <div className="py-1 px-2 bg-red-400/15 rounded-sm text-destructive text-sm">
              {t("adminEdited")}
            </div>
          )}

          {data?.item_type === "reel" && (
            <div className="bg-muted size-7 rounded-full ml-auto flex items-center justify-center" >
              <PlayCircleIcon weight="regular" className="text-primary size-5" />
            </div>
          )}
        </div>

        {!isHidePrice && (
          <p className="font-medium line-clamp-1">
            {translation?.name}
          </p>
        )}

        <div className="space-between gap-1">
          {isHidePrice ? (
            <p className="font-medium line-clamp-1">
              {translation?.name}
            </p>
          ) : (
            <p
              className="font-semibold text-lg text-balance wrap-anywhere line-clamp-2"
              title={price}
            >
              {price}
            </p>
          )}
          <div className="flex items-center gap-1 text-xs">
            <div className="flex items-center gap-1">
              <EyeIcon size={14} className="text-muted-foreground" />
              <span>{data?.views}</span>
            </div>
            <div className="flex items-center gap-1">
              <HeartIcon size={14} className="text-muted-foreground" />
              <span>{data?.likes}</span>
            </div>
          </div>
        </div>
      </CustomLink>
    </div>
  );

  return (
    <ContextMenu modal={false}>
      <ContextMenuTrigger asChild disabled={!isExpired}>
        {cardContent}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem
          onClick={() => onContextMenuAction("select")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <CheckSquareOffsetIcon size={20} />
          {isSelected ? t("deselect") : t("select")}
        </ContextMenuItem>
        {/* <ContextMenuItem
          onClick={() => onContextMenuAction("renew")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="size-4 text-primary" />
          <span className="text-primary">{t("renew")}</span>
        </ContextMenuItem> */}
        <ContextMenuItem
          onClick={() => onContextMenuAction("delete")}
          className="flex items-center gap-2 text-destructive focus:text-destructive cursor-pointer"
        >
          <TrashIcon size={20} />
          {t("remove")}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export default MyAdsCard;
