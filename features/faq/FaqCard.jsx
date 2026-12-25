import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FaqCard = ({ faq, number }) => {
  return (
    <Accordion
      type="single"
      collapsible
      className="border-b border-primary/15 last:border-b-0"
    >
      <AccordionItem value={faq?.id} className="border-none group">
        <AccordionTrigger
          className="gap-4 py-6 text-start text-lg font-bold hover:no-underline hover:text-primary
                    group-data-[state=open]:text-primary"
        >
          <span className="flex-1 flex gap-5">
            <span aria-hidden="true" className="text-primary/40 tabular-nums">{String(number).padStart(2, "0")}</span>
            {faq?.translated_question || faq?.question}
          </span>
        </AccordionTrigger>
        <AccordionContent className="pb-7 ps-11">
          <p className="text-base leading-relaxed text-muted-foreground">{faq?.translated_answer || faq?.answer}</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default FaqCard;
