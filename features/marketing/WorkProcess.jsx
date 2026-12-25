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
        <div className="flex flex-col items-center gap-5 text-center">
          <p className={landingEyebrowClass}>
            {t("how")} {settings?.company_name} {t("getsYouResults")}
          </p>
          <h1 className={landingTitleClass}>
            {t("unravelingThe")} {settings?.company_name} <br />{" "}
            {t("workProcess")}
          </h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-10 sm:mt-14">
          {workProcessSteps.map((step) => (
            <div
              key={step.id}
              className="group flex flex-col gap-3 p-6 xl:p-8 rounded-3xl border border-primary/10 bg-primary/5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
            >
              <span className="flex items-center justify-center size-12 mb-3 rounded-2xl bg-primary text-white text-xl font-bold shadow-md shadow-primary/25">
                {step.id}
              </span>
              <h5 className="text-lg font-bold">{t(step.title)}</h5>
              <p className="text-muted-foreground leading-relaxed">{t(step.description)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
