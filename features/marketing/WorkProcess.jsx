"use client";
import { useTranslation } from "@/lang/useTranslation";
import { useSelector } from "react-redux";
import { settingsData } from "@/store/slices/settingSlice";
import { landingEyebrowClass, landingSectionClass, landingTitleClass } from "@/features/marketing/landingStyles";
import { workProcessSteps } from "@/lib/constants";

const WorkProcess = () => {
  const { t } = useTranslation();
  const settings = useSelector(settingsData);

  return (
    <section className={landingSectionClass} id="work_process">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col gap-5 lg:justify-center">
            <p className={landingEyebrowClass}>
              {t("how")} {settings?.company_name} {t("getsYouResults")}
            </p>
            <h1 className={landingTitleClass}>
              {t("unravelingThe")} {settings?.company_name} <br />{" "}
              {t("workProcess")}
            </h1>
          </div>
          <div className="lg:col-span-7 flex flex-col">
            {workProcessSteps.map((step) => (
              <div key={step.id} className="group relative flex gap-4 sm:gap-6 pb-5 last:pb-0">
                <span aria-hidden="true" className="absolute top-5 -bottom-5 ltr:left-6 sm:ltr:left-7 rtl:right-6 sm:rtl:right-7 w-0.5 bg-primary/15 group-last:hidden" />
                <span className="relative flex items-center justify-center size-12 sm:size-14 mt-5 shrink-0 rounded-full border-4 border-white bg-primary text-white text-lg sm:text-xl font-bold shadow-md shadow-primary/20">
                  {step.id}
                </span>
                <div className="flex-1 min-w-0 flex flex-col gap-1.5 p-5 sm:p-6 rounded-3xl border border-primary/10 bg-white shadow-lg shadow-primary/5 transition-colors group-hover:border-primary/40">
                  <h5 className="text-xl sm:text-2xl font-bold tracking-tight">{t(step.title)}</h5>
                  <p className="text-muted-foreground leading-relaxed">{t(step.description)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
