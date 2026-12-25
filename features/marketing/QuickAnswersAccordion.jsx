"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from "@/lang/useTranslation";
import { landingEyebrowClass, landingSectionClass, landingTitleClass } from "@/features/marketing/landingStyles";

const QuickAnswersAccordion = ({ faqs }) => {
  const { t } = useTranslation();
  return (
    <section className={`${landingSectionClass} bg-primary/5`} id="faq">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4 lg:sticky lg:top-32 self-start flex flex-col gap-5">
          <p className={landingEyebrowClass}>{t("navigating")}</p>
          <h1 className={landingTitleClass}>{t("quickAnswers")}</h1>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-3">
          {faqs.map((faq) => (
            <Accordion
              type="single"
              collapsible
              className="rounded-2xl border border-primary/10 bg-white overflow-hidden transition-colors hover:border-primary/40"
              key={faq?.id}
            >
              <AccordionItem value={faq?.id} className="border-none group">
                <AccordionTrigger
                  className="gap-4 px-5 text-start text-base font-semibold hover:no-underline hover:text-primary
                    group-data-[state=open]:text-primary"
                >
                  {faq?.translated_question || faq?.question}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5">
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {faq?.translated_answer || faq?.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAnswersAccordion;
