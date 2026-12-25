"use client";
import { useState } from "react";
import { useTranslation } from "@/lang/useTranslation";

// Only the tab state is client-side. Both panels are server-rendered nodes
// passed in as slots, so switching tabs never triggers a fetch.
const SellerTabs = ({ listings, reviews }) => {
  const { t } = useTranslation();
  const [steps, setSteps] = useState(1);

  return (
    <>
      <div className="flex items-center justify-center gap-8 border-b w-full">
        <button
          onClick={() => setSteps(1)}
          className={`-mb-px py-3 px-2 border-b-4 text-lg font-bold transition-colors ${steps === 1 ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-primary"
            }`}
        >
          {t("liveAds")}
        </button>
        <button
          onClick={() => setSteps(2)}
          className={`-mb-px py-3 px-2 border-b-4 text-lg font-bold transition-colors ${steps === 2 ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-primary"
            }`}
        >
          {t("reviews")}
        </button>
      </div>

      {/* Kept mounted and hidden — the inactive panel holds server data plus any
          pages the user already loaded more of. */}
      <div className={`flex flex-col gap-8 ${steps === 1 ? "" : "hidden"}`}>
        {listings}
      </div>
      <div className={`flex flex-col gap-8 ${steps === 2 ? "" : "hidden"}`}>
        {reviews}
      </div>
    </>
  );
};

export default SellerTabs;
