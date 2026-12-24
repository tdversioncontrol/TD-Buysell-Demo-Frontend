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
      <div className="flex flex-col gap-3">
        <p className="font-medium text-sm text-muted-foreground sm:text-black sm:text-xl">{label}</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {types.map(({ type, Icon, title, desc, note }) => {
            const isActive = selectedType === type;
            return (
              <div key={type} className="flex flex-col gap-4">
                <button
                  onClick={() => onSelectType(type)}
                  className={cn(
                    "relative flex items-center gap-4 p-4 border rounded-2xl transition-all duration-200",
                    isActive ? "border-primary bg-primary/10" : "border-border hover:border-primary"
                  )}
                >
                  {isActive && (
                    <CheckCircleIcon className="absolute top-2 right-2 text-primary size-5" />
                  )}
                  <span className="flex items-center justify-center shrink-0 size-12 rounded-xl border shadow-sm bg-white">
                    <Icon className="text-primary size-6" />
                  </span>
                  <div className="flex flex-col gap-1 ltr:text-left rtl:text-right">
                    <h4 className="text-base font-medium">{title}</h4>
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

      <div className="flex justify-end">
        <Button onClick={onNext} className="text-lg">
          {t("next")}
        </Button>
      </div>
    </div>
  );
};

export default TypeSelect;
