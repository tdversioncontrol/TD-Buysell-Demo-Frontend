import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FaqCard = ({ faq }) => {
  return (
    <Accordion
      type="single"
      collapsible
      className="rounded-2xl border border-primary/10 bg-white overflow-hidden transition-colors hover:border-primary/40"
    >
      <AccordionItem value={faq?.id} className="border-none group">
        <AccordionTrigger
          className="gap-4 px-5 text-start text-base font-semibold hover:no-underline hover:text-primary
                    group-data-[state=open]:text-primary"
        >
          {faq?.translated_question || faq?.question}
        </AccordionTrigger>
        <AccordionContent className="px-5 pb-5">
          <p className="text-base leading-relaxed text-muted-foreground">{faq?.translated_answer || faq?.answer}</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default FaqCard;
