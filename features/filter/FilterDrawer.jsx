"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { FunnelIcon } from "@phosphor-icons/react";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import Filter from "@/features/filter/Filter";
import { useTranslation } from "@/lang/useTranslation";

// Below lg the sidebar is hidden, so filters open in a bottom sheet instead.
const FilterDrawer = ({ customFields }) => {
  const { t } = useTranslation();
  const filtersKey = useSearchParams().toString();
  const [isOpen, setIsOpen] = useState(false);
  const [prevFiltersKey, setPrevFiltersKey] = useState(filtersKey);

  // Every filter applies by changing the URL; close so the new results are visible.
  if (prevFiltersKey !== filtersKey) {
    setPrevFiltersKey(filtersKey);
    setIsOpen(false);
  }

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <button className="lg:hidden flex items-center gap-1.5 shrink-0 h-11 rounded-full px-4 text-sm font-semibold bg-primary text-white">
          {t("filters")}
          <FunnelIcon size={16} />
        </button>
      </DrawerTrigger>
      <DrawerContent aria-describedby={undefined} className="max-h-[85vh]">
        <DrawerTitle className="sr-only">{t("filters")}</DrawerTitle>
        <div className="overflow-y-auto p-4">
          <Filter customFields={customFields} />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default FilterDrawer;
