"use client";
import { useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import LocationTree from "@/features/filter/LocationTree";
import SearchFilter from "@/features/filter/SearchFilter";
import BudgetFilter from "@/features/filter/BudgetFilter";
import DatePostedFilter from "@/features/filter/DatePostedFilter";
import ExtraDetailsFilter from "@/features/filter/ExtraDetailsFilter";
import { hasFilterableFields } from "@/features/filter/Filter";
import { filterPillClass } from "@/features/filter/filterStyles";
import { useAdsFilters } from "@/features/filter/hooks/useAdsFilters";
import { useTranslation } from "@/lang/useTranslation";

const FilterPill = ({ label, active, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger className={filterPillClass(active)}>
        {label}
        <CaretDownIcon
          size={14}
          weight="bold"
          aria-hidden="true"
          className="shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180"
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-80 max-h-[60vh] overflow-y-auto rounded-2xl border-primary/10 p-5 shadow-xl shadow-primary/10 *:mt-0"
      >
        {children}
      </PopoverContent>
    </Popover>
  );
};

// Desktop filters: the same forms as the mobile drawer's accordion, each behind a pill.
const FilterBar = ({ customFields }) => {
  const { t } = useTranslation();
  const { query, min_price, max_price, date_posted, initialExtraDetails, searchParams } = useAdsFilters();
  // Every filter applies by changing the URL; remounting closes the open pill
  // so the new results are visible, as FilterDrawer does.
  const filtersKey = searchParams.toString();

  return (
    <div className="hidden lg:flex flex-wrap items-center gap-2">
      <FilterPill key={`search-${filtersKey}`} label={t("search")} active={!!query}>
        <SearchFilter />
      </FilterPill>
      <LocationTree pill />
      <FilterPill key={`budget-${filtersKey}`} label={t("budget")} active={min_price !== "" && !!max_price}>
        <BudgetFilter />
      </FilterPill>
      <FilterPill key={`date-${filtersKey}`} label={t("datePosted")} active={!!date_posted}>
        <DatePostedFilter />
      </FilterPill>
      {hasFilterableFields(customFields) && (
        <FilterPill
          key={`extra-${filtersKey}`}
          label={t("extradetails")}
          active={Object.keys(initialExtraDetails).length > 0}
        >
          <ExtraDetailsFilter
            customFields={customFields}
            newSearchParams={new URLSearchParams(searchParams)}
          />
        </FilterPill>
      )}
    </div>
  );
};

export default FilterBar;
