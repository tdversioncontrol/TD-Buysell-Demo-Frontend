"use client";
import BreadCrumb from "@/components/common/BreadCrumb";
import { heroPanelClass, HeroRings } from "@/components/common/PageHero";
import { cn } from "@/lib/utils";
import { QuestionIcon } from "@phosphor-icons/react";
import FaqCard from "@/features/faq/FaqCard";
import NoData from "@/components/empty-states/NoData";
import { useTranslation } from "@/lang/useTranslation";

// `faqs` is fetched server-side in the route, so the list ships in the first
// byte instead of flashing "no FAQs found" until the client effect resolves.
const FaqsPage = ({ faqs = [] }) => {
  const { t } = useTranslation();
  const crumbs = [{ name: t("faqs") }];
  return (
    <>
      {faqs?.length > 0 ? (
        <div className="container pt-4 sm:pt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <div className="lg:col-span-4">
              <div className={cn(heroPanelClass, "lg:sticky lg:top-32 flex flex-col justify-between gap-6 p-6 sm:p-8 lg:min-h-96")}>
                <HeroRings />
                <div className="relative">
                  <BreadCrumb items={crumbs} variant="hero" />
                </div>
                <div className="relative flex items-end justify-between gap-4">
                  <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">{t("faqs")}</h1>
                  <QuestionIcon aria-hidden="true" weight="fill" className="size-16 lg:size-24 shrink-0 text-white/20" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-8 flex flex-col">
              {faqs?.map((faq, index) => {
                return <FaqCard faq={faq} number={index + 1} key={faq?.id} />;
              })}
            </div>
          </div>
        </div>
      ) : (
        <>
          <BreadCrumb items={crumbs} />
          <NoData title={t("noFaqsFound")} />
        </>
      )}
    </>
  );
};

export default FaqsPage;
