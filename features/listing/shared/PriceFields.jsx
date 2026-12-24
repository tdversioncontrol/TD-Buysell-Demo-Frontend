import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { getIsRtl } from "@/store/slices/languageSlice";
import { getCurrencyPosition, getCurrencySymbol } from "@/store/slices/settingSlice";
import { useTranslation } from "@/lang/useTranslation";
import { NumericFormat } from "react-number-format";
import { useSelector } from "react-redux";

const PRICING_MODE_LABEL_KEY = {
  fixed: "pricingFixed",
  range: "pricingRange",
  negotiable: "pricingNegotiable",
  price_on_request: "pricingOnRequest",
  free: "free",
};

// Price type picker plus price / range / salary inputs, shared by the create and edit forms.
const PriceFields = ({
  current,
  langId,
  setTranslations,
  is_job_category,
  pricingModes,
  priceType,
  selectedCurrency,
}) => {
  const { t } = useTranslation();
  const isRTL = useSelector(getIsRtl);
  const currencyPosition = useSelector(getCurrencyPosition);
  const currencySymbol = useSelector(getCurrencySymbol);

  const displaySymbol = selectedCurrency?.symbol || currencySymbol;
  const displayPosition = selectedCurrency?.position || currencyPosition;

  const placeholderLabel =
    displayPosition === "right" ? `00 ${displaySymbol}` : `${displaySymbol} 00`;

  const amountInputProps = {
    customInput: Input,
    inputMode: "decimal",
    thousandSeparator: selectedCurrency?.thousand_separator || ",",
    decimalSeparator: selectedCurrency?.decimal_separator || ".",
    decimalScale: selectedCurrency?.decimal_places ?? 2,
    allowNegative: false,
  };

  const setField = (field, value) => {
    setTranslations((prev) => ({
      ...prev,
      [langId]: { ...prev[langId], [field]: value },
    }));
  };

  // a free salary means unpaid work, so jobs don't get it
  const modes = is_job_category ? pricingModes.filter((mode) => mode !== "free") : pricingModes;

  return (
    <>
      {(modes.length > 1 || priceType === "price_on_request") && (
        <div className="flex flex-col gap-2">
          {modes.length > 1 && (
            <>
              <Label htmlFor="priceType">{t(is_job_category ? "salaryType" : "priceType")}</Label>
              <Select
                value={priceType}
                onValueChange={(value) => setField("price_type", value)}
                dir={isRTL ? "rtl" : "ltr"}
              >
                <SelectTrigger id="priceType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {modes.map((mode) => (
                      <SelectItem key={mode} value={mode}>
                        {t(is_job_category && mode === "price_on_request" ? "salaryNotDisclosed" : PRICING_MODE_LABEL_KEY[mode])}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </>
          )}
          {priceType === "price_on_request" && (
            <p className="text-sm text-muted-foreground">{t(is_job_category ? "salaryNotDisclosedNote" : "priceOnRequestNote")}</p>
          )}
        </div>
      )}
      {priceType === "range" ? (
        <>
          {[
            { field: "min_salary", label: is_job_category ? "salaryMin" : "priceMin" },
            { field: "max_salary", label: is_job_category ? "salaryMax" : "priceMax" },
          ].map(({ field, label }) => (
            <div key={field} className="flex flex-col gap-2">
              <Label htmlFor={field}>{t(label)}</Label>
              <NumericFormat
                {...amountInputProps}
                name={field}
                id={field}
                placeholder={placeholderLabel}
                value={current[field] ?? ""}
                onValueChange={(values) => setField(field, values.value)}
              />
            </div>
          ))}
        </>
      ) : priceType === "price_on_request" || priceType === "free" ? null : (
        <div className="flex flex-col gap-2">
          <Label htmlFor="price" className="requiredInputLabel">
            {t(is_job_category ? "salary" : "price")}
          </Label>
          <div className="relative">
            <span
              className={cn(
                "absolute top-1/2 -translate-y-1/2 text-muted-foreground text-sm pointer-events-none",
                displayPosition === "right" ? "right-3" : "left-3"
              )}
            >
              {displaySymbol}
            </span>
            <NumericFormat
              {...amountInputProps}
              name="price"
              id="price"
              placeholder="00"
              value={current.price ?? ""}
              onValueChange={(values) => setField("price", values.value)}
              style={
                displayPosition === "right"
                  ? { paddingRight: `calc(${displaySymbol.length}ch + 1.5rem)` }
                  : { paddingLeft: `calc(${displaySymbol.length}ch + 1.5rem)` }
              }
            />
          </div>
        </div>
      )}
    </>
  );
};

export default PriceFields;
