import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@/hooks/useNavigate";
import { useAdsBasePath } from "@/hooks/useAdsBasePath";
import { useTranslation } from "@/lang/useTranslation";

const SearchFilter = () => {
  const { t } = useTranslation();
  const basePath = useAdsBasePath();
  const { navigate } = useNavigate();
  const searchParams = useSearchParams();
  const appliedQuery = searchParams.get("query") || "";
  const [query, setQuery] = useState(appliedQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    const newSearchParams = new URLSearchParams(searchParams);
    const trimmed = query.trim();
    trimmed ? newSearchParams.set("query", trimmed) : newSearchParams.delete("query");
    const qs = newSearchParams.toString();
    navigate(qs ? `${basePath}?${qs}` : basePath, { scroll: false });
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col gap-4 mt-4">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("enterKeyword")}
      />
      <Button
        type="submit"
        variant="outline"
        className="hover:bg-primary hover:text-white"
        disabled={query.trim() === appliedQuery}
      >
        {t("apply")}
      </Button>
    </form>
  );
};

export default SearchFilter;
