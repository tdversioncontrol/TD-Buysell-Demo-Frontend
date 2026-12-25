"use client";
import PageHero from "@/components/common/PageHero";
import parse from "html-react-parser";
import { useTranslation } from "@/lang/useTranslation";

// `content` is fetched server-side in the route (deduped with the layout's
// getSystemSettings call), so the HTML ships with the copy already in it.
const TermsAndCondition = ({ content }) => {
  const { t } = useTranslation();
  return (
    <>
      <PageHero as="p" items={[{ name: t("termsConditions") }]} title={t("termsConditions")} className="pb-24 sm:pb-32" />
      <div className="container">
        <div className="relative -mt-16 sm:-mt-24 mx-3 sm:mx-10 rounded-3xl border border-primary/10 bg-white p-5 sm:p-10 lg:p-14 shadow-xl shadow-primary/5">
        <div className="max-w-4xl mx-auto prose lg:prose-lg prose-headings:tracking-tight prose-a:text-primary">
          {parse(content || "")}
        </div>
        </div>
      </div>
    </>
  );
};

export default TermsAndCondition;
