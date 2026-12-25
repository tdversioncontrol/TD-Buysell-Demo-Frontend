"use client";
import { useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { getAdsView, setAdsView } from "@/store/slices/globalStateSlice";
import { useTranslateLocationInUrl } from "@/features/location/hooks/useTranslateLocationInUrl";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowsDownUpIcon, SquaresFourIcon, RowsIcon } from "@phosphor-icons/react";
import { useNavigate } from "@/hooks/useNavigate";
import { useAdsBasePath } from "@/hooks/useAdsBasePath";
import { useTranslation } from "@/lang/useTranslation";
import FilterDrawer from "@/features/filter/FilterDrawer";
import FilterBar from "@/features/filter/FilterBar";

const SORT_OPTIONS = [
  { value: "default", label: "default" },
  { value: "new-to-old", label: "newestToOldest" },
  { value: "old-to-new", label: "oldestToNewest" },
  { value: "price-high-to-low", label: "priceHighToLow" },
  { value: "price-low-to-high", label: "priceLowToHigh" },
  { value: "popular_items", label: "popular" },
];

// Rendered outside the listing's Suspense boundary so it stays put while a new
// sort or filter set streams in. grid/list is presentation only and must not
// touch the URL — it goes through redux, which is also how it reaches AdsGrid
// across the server component between them.
const AdsToolbar = ({ customFields }) => {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const basePath = useAdsBasePath();
  const { navigate } = useNavigate();
  const dispatch = useDispatch();
  const view = useSelector(getAdsView);
  const sortBy = searchParams.get("sort_by") || "default";

  // Owned here because this is the one client component on the page that never
  // unmounts — the listing below is remounted on every filter change.
  useTranslateLocationInUrl();

  const handleSortBy = (value) => {
    const next = new URLSearchParams(searchParams);
    // "default" is the absence of a sort — keep it out of the URL so the
    // canonical listing has one address instead of two.
    value === "default" ? next.delete("sort_by") : next.set("sort_by", value);
    const query = next.toString();
    navigate(query ? `${basePath}?${query}` : basePath, { scroll: false });
  };

  return (
    <div className="flex justify-between items-center gap-3 p-2.5 sm:p-3 rounded-2xl sm:rounded-3xl border border-primary/10 bg-white shadow-lg shadow-primary/5">
      <FilterBar customFields={customFields} />
      <div className="flex items-center gap-2 min-w-0 lg:shrink-0 lg:ms-auto">
        <FilterDrawer customFields={customFields} />
        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden md:flex lg:hidden xl:flex text-sm text-muted-foreground gap-2 items-center whitespace-nowrap">
            <ArrowsDownUpIcon weight="bold" />
            {t("sortBy")}
          </div>
          <Select value={sortBy} onValueChange={handleSortBy}>
            <SelectTrigger className="h-11 min-w-0 gap-2 [&>span]:block [&>span]:truncate [&>svg]:shrink-0 rounded-full border-primary/15 px-4 text-sm font-semibold">
              <SelectValue placeholder={t("sortBy")} className="font-semibold" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup className="font-semibold">
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {t(option.label)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex items-center shrink-0 gap-1 p-1 rounded-full bg-primary/5">
        <button
          onClick={() => dispatch(setAdsView("list"))}
          aria-label={t("list")}
          className={`p-2 rounded-full transition-colors ${view === "list" ? "bg-primary text-white" : "text-muted-foreground hover:text-primary"
            }`}
        >
          <RowsIcon className="size-4 sm:size-5" weight={view === "list" ? "fill" : "regular"} />
        </button>
        <button
          onClick={() => dispatch(setAdsView("grid"))}
          aria-label={t("grid")}
          className={`p-2 rounded-full transition-colors ${view === "grid" ? "bg-primary text-white" : "text-muted-foreground hover:text-primary"
            }`}
        >
          <SquaresFourIcon className="size-4 sm:size-5" weight={view === "grid" ? "fill" : "regular"} />
        </button>
      </div>
    </div>
  );
};

export default AdsToolbar;
