"use client";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { useDebounce } from "use-debounce";
import {
  ArrowRightIcon,
  CircleNotchIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  SealCheckIcon,
  StarIcon,
  XIcon,
} from "@phosphor-icons/react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import CustomImage from "@/components/common/CustomImage";
import { cn } from "@/lib/utils";
import { globalSearchApi } from "@/lib/api";
import { useTranslation } from "@/lang/useTranslation";
import { useNavigate } from "@/hooks/useNavigate";
import { useUpdateLocationInUrl } from "@/hooks/useUpdateLocationInUrl";
import { getHasMultipleModules, getModules } from "@/store/slices/settingSlice";
import { userSignUpData } from "@/store/slices/authSlice";

const GlobalSearch = () => {
  const { t } = useTranslation();
  const { module } = useParams();
  const { navigate, navigateToModule } = useNavigate();
  const { generateAdsUrl } = useUpdateLocationInUrl();
  const modules = useSelector(getModules);
  const hasMultipleModules = useSelector(getHasMultipleModules);
  const userId = useSelector(userSignUpData)?.id;
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState(module);
  const [debouncedQuery] = useDebounce(query.trim(), 500);
  const [searchState, setSearchState] = useState({ results: null, isLoading: false });
  const inputRef = useRef(null);

  const { results, isLoading } = searchState;
  const term = query.trim();
  const scopes = [{ slug: "all", name: t("allModules") }, ...modules];
  const ads = results?.ads?.data || [];
  const categories = results?.categories?.data || [];
  const sellers = results?.sellers?.data || [];
  const hasResults = ads.length > 0 || categories.length > 0 || sellers.length > 0;
  // Counts the debounce wait too, so the body never sits blank or stale while typing.
  const isSearching = isLoading || term !== debouncedQuery;

  useEffect(() => {
    const fetchResults = async () => {
      // Backend rejects terms under 2 chars.
      if (debouncedQuery.length < 2) {
        setSearchState({ results: null, isLoading: false });
        return;
      }
      setSearchState((prev) => ({ ...prev, isLoading: true }));
      try {
        const res = await globalSearchApi.globalSearch({
          search: debouncedQuery,
          module: scope === "all" ? false : scope,
        });
        setSearchState({ results: res?.data?.error === false ? res.data.data : null, isLoading: false });
      } catch (error) {
        console.log("error", error);
        setSearchState({ results: null, isLoading: false });
      }
    };
    fetchResults();
  }, [debouncedQuery, scope]);

  // Header stays mounted across module switches, so re-sync scope on each open.
  const openSearch = () => {
    setScope(module);
    setIsOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      // e.key can be undefined on autofill-triggered keydown events.
      if ((e.metaKey || e.ctrlKey) && e.key?.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [module]);

  // The clear button unmounts once query is empty, so put focus back on the input.
  const clearQuery = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const openAd = (ad) => {
    setIsOpen(false);
    navigateToModule(
      ad.module?.slug,
      ad.is_my_listing ? `/my-listing/${ad.slug}` : `/ad-details/${ad.slug}`
    );
  };

  const openCategory = (category) => {
    setIsOpen(false);
    navigateToModule(category.module?.slug, `/ads/${category.slug}`);
  };

  const openSeller = (seller) => {
    setIsOpen(false);
    navigate(Number(seller.id) === Number(userId) ? "/my-ads" : `/seller/${seller.id}`);
  };

  const seeAllAds = () => {
    setIsOpen(false);
    navigateToModule(scope, generateAdsUrl({ query: term }));
  };

  const renderModuleBadge = (itemModule) =>
    hasMultipleModules && itemModule?.name && (
      <span className="shrink-0 px-1.5 py-0.5 rounded bg-muted text-[11px] text-muted-foreground">
        {itemModule.name}
      </span>
    );

  return (
    <>
      <button
        onClick={openSearch}
        title={t("search")}
        className="flex items-center justify-center lg:justify-start gap-3 size-11 lg:w-full lg:ps-4 lg:pe-3 rounded-full bg-muted border border-transparent transition-colors hover:border-primary/50 hover:bg-white lg:text-muted-foreground lg:hover:text-foreground"
      >
        <MagnifyingGlassIcon size={20} weight="bold" className="shrink-0 text-primary" />
        <span className="hidden lg:inline text-sm truncate">{t("searchEmptyTitle")}...</span>
        <Kbd className="hidden lg:inline-flex ms-auto shrink-0 h-6 px-2 rounded-full border bg-white">⌘K</Kbd>
      </button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent aria-describedby={undefined} className="p-0 sm:p-0 gap-0 overflow-hidden [&>button:last-child]:hidden">
          <DialogTitle className="sr-only">{t("search")}</DialogTitle>
          <Command shouldFilter={false}>
            <div className="flex items-center gap-2 border-b ltr:pr-4 rtl:pl-4">
              <CommandInput
                ref={inputRef}
                value={query}
                onValueChange={setQuery}
                placeholder={t("searchHere")}
                wrapperClassName="flex-1 border-0 px-5 [&>svg]:size-5 [&>svg]:text-primary [&>svg]:opacity-100"
                className="h-16 text-base"
              />
              {query && (
                <button
                  onClick={clearQuery}
                  title={t("clear")}
                  className="p-1.5 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <XIcon size={18} />
                </button>
              )}
            </div>

            {hasMultipleModules && (
              <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b">
                {scopes.map(({ slug, name }) => (
                  <button
                    key={slug}
                    onClick={() => setScope(slug)}
                    className={cn(
                      "px-3 py-1 rounded-full border text-sm whitespace-nowrap",
                      scope === slug
                        ? "bg-primary border-primary text-white"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
            {term.length >= 2 ? (
              <>
                {isSearching ? (
                  <div className="flex items-center justify-center px-6 py-12">
                    <CircleNotchIcon size={28} weight="bold" className="animate-spin text-primary" />
                  </div>
                ) : hasResults ? (
                  <CommandList className="max-h-[60vh] p-2">
                    {ads.length > 0 && (
                      <CommandGroup heading={t("ads")}>
                        {ads.map((ad) => {
                          const price = ad.formatted_price || ad.formatted_salary_range;
                          const location = ad.translation?.address;
                          return (
                            <CommandItem key={ad.id} value={`ad-${ad.id}`} onSelect={() => openAd(ad)} className="gap-3 rounded-lg">
                              <CustomImage src={ad.image} alt={ad.translation?.name} width={48} height={48} className="size-12 rounded-md object-cover shrink-0" />
                              <div className="min-w-0 flex-1 flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                  <p className="font-medium line-clamp-1">{ad.translation?.name}</p>
                                  {renderModuleBadge(ad.module)}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                                  {price && <span className="font-semibold text-primary whitespace-nowrap">{price}</span>}
                                  {location && (
                                    <span className="flex items-center gap-1 min-w-0 text-xs text-muted-foreground">
                                      <MapPinIcon className="shrink-0" />
                                      <span className="line-clamp-1">{location}</span>
                                    </span>
                                  )}
                                </div>
                              </div>
                            </CommandItem>
                          );
                        })}
                      </CommandGroup>
                    )}

                    {categories.length > 0 && (
                      <CommandGroup heading={t("categories")}>
                        {categories.map((category) => (
                          <CommandItem key={category.id} value={`category-${category.id}`} onSelect={() => openCategory(category)} className="gap-3 rounded-lg">
                            <CustomImage src={category.image} alt={category.translated_name} width={40} height={40} className="size-10 rounded-md bg-muted p-1.5 object-contain shrink-0" />
                            <div className="min-w-0 flex-1 flex items-center gap-2">
                              <p className="font-medium line-clamp-1">{category.translated_name || category.name}</p>
                              {renderModuleBadge(category.module)}
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )}

                    {sellers.length > 0 && (
                      <CommandGroup heading={t("sellers")}>
                        {sellers.map((seller) => (
                          <CommandItem key={seller.id} value={`seller-${seller.id}`} onSelect={() => openSeller(seller)} className="gap-3 rounded-lg">
                            <CustomImage src={seller.profile} alt={seller.name} width={40} height={40} className="size-10 rounded-full object-cover shrink-0" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <p className="font-medium line-clamp-1">{seller.name}</p>
                                {seller.is_verified && <SealCheckIcon weight="fill" className="text-primary" />}
                              </div>
                              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                {seller.ads_count} {t("ads")}
                                {seller.average_rating > 0 && (
                                  <>
                                    <span>·</span>
                                    <StarIcon weight="fill" className="text-yellow-500" />
                                    {Number(seller.average_rating).toFixed(1)}
                                  </>
                                )}
                              </p>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )}
                  </CommandList>
                ) : (
                  results && (
                    <p className="px-6 py-10 text-center text-sm text-muted-foreground">
                      {t("noResultsFor")} &quot;{debouncedQuery}&quot;
                    </p>
                  )
                )}
                {scope !== "all" && !isSearching && ads.length > 0 && (
                  <div className="p-3 border-t">
                    <button
                      onClick={seeAllAds}
                      className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary/10 text-primary text-sm font-medium py-2.5 hover:bg-primary/15"
                    >
                      {t("seeAllAdsFor")} &quot;{term}&quot;
                      <ArrowRightIcon size={16} className="rtl:rotate-180" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
                <span className="flex items-center justify-center size-12 rounded-full bg-primary/10 text-primary">
                  <MagnifyingGlassIcon size={24} />
                </span>
                <p className="text-sm text-muted-foreground">{t("searchEmptyTitle")}</p>
              </div>
            )}
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default GlobalSearch;
