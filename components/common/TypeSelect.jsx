"use client";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lang/useTranslation";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

// types: [{ type, Icon, title, desc, note? }]; note shows under a card while it's selected.
const TypeSelect = ({ label, types, selectedType, onSelectType, onNext }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-5">
        <p className="font-bold text-lg sm:text-2xl tracking-tight text-center">{label}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {types.map(({ type, Icon, title, desc, note }) => {
            const isActive = selectedType === type;
            return (
              <div key={type} className="flex flex-col gap-4">
                <button
                  onClick={() => onSelectType(type)}
                  className={cn(
                    "relative flex flex-row sm:flex-col items-center gap-4 sm:gap-5 p-5 sm:px-8 sm:py-10 h-full border-2 rounded-3xl transition-all duration-200",
                    isActive ? "border-primary bg-primary/5 shadow-xl shadow-primary/10" : "border-primary/10 hover:border-primary/40"
                  )}
                >
                  {isActive && (
                    <CheckCircleIcon className="absolute top-4 ltr:right-4 rtl:left-4 text-primary size-6" weight="fill" />
                  )}
                  <span className="flex items-center justify-center shrink-0 size-14 sm:size-20 rounded-2xl bg-primary/10">
                    <Icon className="text-primary size-7 sm:size-10" />
                  </span>
                  <div className="flex flex-col gap-1 ltr:text-left rtl:text-right sm:text-center!">
                    <h4 className="text-lg font-bold">{title}</h4>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </div>
                </button>
                {note && isActive && (
                  <p className="text-sm text-primary">{note}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <Button onClick={onNext} className="text-lg h-12 px-12 max-sm:w-full">
          {t("next")}
        </Button>
      </div>
    </div>
  );
};

export default TypeSelect;
