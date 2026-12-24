import { getCategoriesData } from "@/lib/server/bootstrap";
import CategoriesList from "@/features/categories/CategoriesList";

// getCategoriesData is cache()'d — reuses layout.jsx's fetch, no extra call.
const CategoriesSection = async ({ langCode, module }) => {
  const { cateData, currentPage, lastPage } = await getCategoriesData(langCode, module);

  return (
    <CategoriesList
      initialCategories={cateData}
      initialCurrentPage={currentPage}
      initialHasMore={currentPage < lastPage}
    />
  );
};

export default CategoriesSection;
