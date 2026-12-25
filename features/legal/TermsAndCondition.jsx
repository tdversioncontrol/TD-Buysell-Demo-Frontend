"use client";
import BreadCrumb from "@/components/common/BreadCrumb";
import parse from "html-react-parser";
import { useTranslation } from "@/lang/useTranslation";

// `content` is fetched server-side in the route (deduped with the layout's
// getSystemSettings call), so the HTML ships with the copy already in it.
const TermsAndCondition = ({ content }) => {
  const { t } = useTranslation();
  return (
    <>
      <BreadCrumb items={[{ name: t("termsConditions") }]} />
      <div className="container">
        <div className="max-w-4xl mx-auto prose lg:prose-lg prose-headings:tracking-tight prose-a:text-primary py-8 sm:py-12">
          {parse(content || "")}
        </div>
      </div>
    </>
  );
};

export default TermsAndCondition;
