"use client";
import { useTranslation } from "@/lang/useTranslation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import LocationTree from "@/features/filter/LocationTree";
import SearchFilter from "@/features/filter/SearchFilter";
import BudgetFilter from "@/features/filter/BudgetFilter";
import DatePostedFilter from "@/features/filter/DatePostedFilter";
import ExtraDetailsFilter from "@/features/filter/ExtraDetailsFilter";
import { cn } from "@/lib/utils";
import { useAdsFilters } from "@/features/filter/hooks/useAdsFilters";

export const hasFilterableFields = (customFields) =>
  customFields &&
  customFields.length > 0 &&
  customFields.some(
    (field) =>
      field.type === "checkbox" ||
      field.type === "radio" ||
      field.type === "dropdown"
  );

const Filter = ({ customFields }) => {
  const { t } = useTranslation();
  // Built here rather than taken as a prop: URLSearchParams isn't serializable
  // across the server/client boundary, and the server shell renders this.
  const { initialExtraDetails, searchParams, query } = useAdsFilters();
  const newSearchParams = new URLSearchParams(searchParams);
  const isShowCustomfieldFilter = hasFilterableFields(customFields);

  return (
    <div className="w-full border rounded-2xl overflow-hidden">
      <div className="px-4 py-3 font-bold border-b text-lg bg-primary/5">
        {t("filters")}
      </div>
      <div className=" flex flex-col ">
        <Accordion
          type="multiple"
          // defaultValue={["category"]}
          className="w-full"
        >
          <AccordionItem value="search" className="border-b">
            <AccordionTrigger className="p-4">
              <span className="font-semibold text-base">{t("search")}</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <SearchFilter key={query} />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="location" className="border-b">
            <AccordionTrigger className="p-4">
              <span className="font-semibold text-base">{t("location")}</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <LocationTree />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="budget" className="border-b">
            <AccordionTrigger className="p-4">
              <span className="font-semibold text-base">{t("budget")}</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <BudgetFilter />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="date-posted" className={cn(!isShowCustomfieldFilter && 'border-0')} >
            <AccordionTrigger className="p-4">
              <span className="font-semibold text-base">{t("datePosted")}</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <DatePostedFilter />
            </AccordionContent>
          </AccordionItem>
          {isShowCustomfieldFilter && (
            <AccordionItem value="extra-details" className='border-0' >
              <AccordionTrigger className="p-4">
                <span className="font-semibold text-base">
                  {t("extradetails")}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <ExtraDetailsFilter
                  key={JSON.stringify(initialExtraDetails)}
                  customFields={customFields}
                  newSearchParams={newSearchParams}
                />
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </div>
    </div>
  );
};

export default Filter;
