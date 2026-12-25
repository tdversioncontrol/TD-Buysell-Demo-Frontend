import { Skeleton } from "@/components/ui/skeleton.jsx";
import { etagFetch } from "@/lib/server/etagFetch";
import { landingSectionClass } from "@/features/marketing/landingStyles";
import QuickAnswersAccordion from "@/features/marketing/QuickAnswersAccordion";

const getFaqs = async (langCode) => {
  try {
    const json = await etagFetch(
      `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_END_POINT}faq`,
      {
        key: `faqs:${langCode || "en"}`,
        headers: { "Content-Language": langCode || "en" },
      }
    );
    return json?.data || [];
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    return [];
  }
};

const QuickAnswers = async ({ langCode }) => {
  const faqs = await getFaqs(langCode);

  if (!faqs?.length) return null;

  return <QuickAnswersAccordion faqs={faqs} />;
};

export const QuickAnswersSkeleton = () => {
  return (
    <section className={`${landingSectionClass} bg-primary/5`} id="faq">
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4 flex flex-col gap-5">
          <Skeleton className="h-9 w-32 rounded-full" />
          <Skeleton className="h-12 w-100 max-w-full" />
        </div>
        <div className="lg:col-span-8 flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-primary/10 bg-white p-4">
              <Skeleton className="h-6 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAnswers;
