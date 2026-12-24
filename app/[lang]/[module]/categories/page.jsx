import Categories from "@/features/categories/Categories";
import StructuredData from "@/components/layout/StructuredData";
import { buildSeoUrls, fetchSeoData, getLanguageCodes } from "@/lib/server/seo";

export const generateMetadata = async ({ params }) => {
  try {
    if (process.env.NEXT_PUBLIC_SEO === "false") return null;

    const { lang: langCode, module } = await params;

    const [categories, langData] = await Promise.all([
      fetchSeoData({ page: "categories", langCode }),
      getLanguageCodes(),
    ]);

    const { supportedLangs, defaultLangCode, defaultModule } = langData;

    // module-scoped: each module lists its own categories
    const seoUrls = buildSeoUrls({
      supportedLangs,
      defaultLangCode,
      langCode,
      pagePath: "categories",
      module,
      defaultModule,
    });

    return {
      title:
        categories?.translated_title ||
        process.env.NEXT_PUBLIC_META_TITLE,
      description:
        categories?.translated_description ||
        process.env.NEXT_PUBLIC_META_DESCRIPTION,
      openGraph: {
        images: categories?.image ? [categories?.image] : [],
      },
      keywords:
        categories?.translated_keywords ||
        process.env.NEXT_PUBLIC_META_kEYWORDS,
      alternates: {
        canonical: seoUrls.canonical,
        languages: seoUrls.languages,
      },
    };
  } catch (error) {
    console.error("Error fetching MetaData:", error);
    return null;
  }
};

const CategoriesPage = async ({ params }) => {
  const { lang: langCode, module } = await params;
  const categories = await fetchSeoData({ page: "categories", langCode });

  let schema = null;
  if (categories?.translated_schema) {
    try {
      schema = JSON.parse(categories.translated_schema);
    } catch (e) {
      console.error("Invalid JSON for categories schema:", e);
    }
  }

  return (
    <>
      <StructuredData data={schema} />
      <Categories langCode={langCode} module={module} />
    </>
  );
};

export default CategoriesPage;
