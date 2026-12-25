'use client';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import CustomLink from "@/components/common/CustomLink";
import { useEffect, useRef, useState } from "react";
import CustomImage from "@/components/common/CustomImage";
import { useNavigate } from "@/hooks/useNavigate";
import { usePathname } from "next/navigation";
import { useUpdateLocationInUrl } from "@/hooks/useUpdateLocationInUrl";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { useTranslation } from "@/lang/useTranslation";
import { useDispatch, useSelector } from "react-redux";
import { setActiveDropdownId } from "@/store/slices/globalStateSlice";
import { CategoryData, getCatCurrentPage, getCatLastPage } from "@/store/slices/categorySlice";
import { cn } from "@/lib/utils";
import { getHasMultipleModules, getHomeScreenSections } from "@/store/slices/settingSlice";
import ModuleSwitcher from "@/features/navigation/home/ModuleSwitcher.jsx";

// White-on-brand look for the category bar; layered over the shared menu style.
const categoryItemStyle =
  "rounded-full bg-transparent text-white hover:bg-white/15 hover:text-white focus:bg-white/15 focus:text-white data-[state=open]:bg-white data-[state=open]:text-primary data-[state=open]:hover:bg-white data-[state=open]:focus:bg-white";

const HeaderCategories = ({ cityData }) => {
  const containerRef = useRef(null);
  const measureRef = useRef(null);
  const leadingRef = useRef(null);
  const trailingRef = useRef(null);
  const pathname = usePathname();
  const { navigate } = useNavigate();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const cateData = useSelector(CategoryData);
  const catCurrentPage = useSelector(getCatCurrentPage);
  const catLastPage = useSelector(getCatLastPage);
  const homeScreenSections = useSelector(getHomeScreenSections);
  const showCategories = !homeScreenSections || homeScreenSections.some((s) => s.section_type === "all_categories");
  // ModuleSwitcher renders nothing for a single module
  const hasModuleSwitcher = useSelector(getHasMultipleModules);

  const { generateAdsUrl } = useUpdateLocationInUrl({
    cityData,
    kmRange: cityData?.kmRange,
  });

  const [fitCategoriesCount, setFitCategoriesCount] = useState(3);
  const [dropdownWidth, setDropdownWidth] = useState(0);
  const hasMoreCategories = fitCategoriesCount < cateData.length || catCurrentPage < catLastPage;

  useEffect(() => {
    const calculateFit = () => {
      if (!containerRef.current || !measureRef.current) return;

      const containerWidth = containerRef.current.offsetWidth;
      if (containerWidth === 0) return; // hidden below lg
      setDropdownWidth(containerWidth);
      const leadingWidth = leadingRef.current?.offsetWidth ?? 0;
      const trailingWidth = trailingRef.current?.offsetWidth ?? 0;
      const availableWidth = containerWidth - leadingWidth - trailingWidth;

      const items = Array.from(measureRef.current.children);
      let totalWidth = 0;
      let visible = 0;

      for (const item of items) {
        const width = item.getBoundingClientRect().width + 48; // padding/gap buffer

        if (totalWidth + width > availableWidth) break;
        totalWidth += width;
        visible++;
      }

      setFitCategoriesCount(visible);
    };

    const resizeObserver = new ResizeObserver(calculateFit);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, [cateData, hasModuleSwitcher]);

  const isAdsPage = pathname.includes("/ads");

  const buildCategoryUrl = (fullSlug) => {
    return generateAdsUrl({ category: fullSlug }, !isAdsPage);
  };

  const handleCategoryClick = (slug) => {
    navigate(generateAdsUrl({ category: slug }, !isAdsPage));
  };

  const closeOpenDropdown = () => {
    dispatch(setActiveDropdownId(null));
  };

  // No categories: still show the switcher so the user can switch module.
  if (!showCategories || cateData.length === 0) {
    if (!hasModuleSwitcher) return null;
    return (
      <div className="py-1.5 bg-primary">
        <div className="flex items-center gap-3 container">
          <ModuleSwitcher />
        </div>
      </div>
    );
  }

  return (
    <div className="py-1.5 bg-primary">
      <div className="flex lg:hidden items-center gap-2 container w-full overflow-x-auto scrollbar-none">
        <ModuleSwitcher />
        {cateData.map((category) => (
          <CustomLink
            key={category.id}
            href={buildCategoryUrl(category.slug)}
            prefetch={false}
            className="flex items-center h-9 px-3.5 rounded-full whitespace-nowrap text-sm font-medium shrink-0 bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            {category.translated_name}
          </CustomLink>
        ))}
        {(catCurrentPage < catLastPage) && (
          <CustomLink
            href="/categories"
            className="flex items-center h-9 px-3.5 rounded-full whitespace-nowrap text-sm font-medium shrink-0 gap-1 bg-white text-primary"
          >
            {t("viewAll")}
            <ArrowRightIcon size={12} weight="bold" className="rtl:rotate-180" />
          </CustomLink>
        )}
      </div>

      <div className="hidden lg:flex items-center gap-3 container" ref={containerRef}>
        {/* off-screen row to measure label widths */}
        <div
          ref={measureRef}
          className="absolute opacity-0 pointer-events-none flex"
          style={{ position: "fixed", top: -9999, left: -9999 }}
        >
          {cateData.map((category) => (
            <div key={category.id} className="px-2">
              <span className="whitespace-nowrap font-medium text-sm">
                {category.translated_name}
              </span>
            </div>
          ))}
        </div>

        {/* aligns NavigationMenu's relative box with the row's left edge */}
        <NavigationMenu className="gap-3">
          {hasModuleSwitcher && (
            <div ref={leadingRef} className="flex items-center gap-3 shrink-0">
              <ModuleSwitcher />
              <span className="w-px h-5 bg-white/30 shrink-0" />
            </div>
          )}
          <NavigationMenuList className="rtl:flex-row-reverse">
            {cateData?.slice(0, fitCategoriesCount)?.map((category) => (
              <NavigationMenuItem key={category.id}>
                {category.subcategories_count > 0 ? (
                  <>
                    <NavigationMenuTrigger
                      onClick={() => handleCategoryClick(category.slug)}
                      onMouseEnter={closeOpenDropdown}
                      className={categoryItemStyle}
                    >
                      <span className="break-all">{category.translated_name}</span>
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="rtl:[direction:rtl]">
                      <NavigationMenuLink asChild>
                        <div
                          style={{
                            width: dropdownWidth - 32,
                          }}
                          className="flex overflow-hidden"
                        >
                          <div className="relative w-1/4 shrink-0 overflow-hidden p-6 text-white bg-linear-to-br from-[color-mix(in_srgb,var(--primary)_28%,#020617)] to-primary">
                            {/* decorative rings */}
                            <span
                              aria-hidden="true"
                              className="absolute -bottom-20 ltr:-right-20 rtl:-left-20 size-56 rounded-full border-28 border-white/10"
                            />
                            <div className="relative flex flex-col items-start gap-4">
                              <CustomImage
                                src={category?.image}
                                alt={category?.translated_name}
                                width={96}
                                height={96}
                                className="size-20 object-contain rounded-2xl bg-white"
                              />
                              <p className="text-xl xl:text-2xl font-bold leading-tight tracking-tight wrap-break-word">
                                {category?.translated_name}
                              </p>
                            </div>
                          </div>

                          <div className="grow min-w-0 p-5 min-h-60 max-h-[60vh] overflow-y-auto">
                            <div className="grid grid-cols-3 xl:grid-cols-4 gap-3">
                              {category.subcategories.map((subcategory) => (
                                <div key={subcategory.id} className="rounded-2xl bg-primary/5 transition-colors hover:bg-primary/10">
                                  <CustomLink
                                    href={buildCategoryUrl(`${category.slug}/${subcategory.slug}`)}
                                    className="group/sub flex items-center justify-between gap-2 min-h-14 px-4 py-2.5 rounded-2xl font-semibold text-[15px] leading-snug transition-colors hover:text-primary"
                                  >
                                    <span className="wrap-anywhere">{subcategory.translated_name}</span>
                                    <ArrowRightIcon
                                      size={14}
                                      weight="bold"
                                      aria-hidden="true"
                                      className="shrink-0 text-primary/50 transition group-hover/sub:text-primary ltr:group-hover/sub:translate-x-1 rtl:rotate-180 rtl:group-hover/sub:-translate-x-1"
                                    />
                                  </CustomLink>

                                  {subcategory.subcategories_count > 0 && (
                                    <ul className="flex flex-col gap-2 px-4 pb-4">
                                      {subcategory?.subcategories
                                        ?.slice(0, 5)
                                        .map((nestedSubcategory) => (
                                          <li
                                            key={nestedSubcategory?.id}
                                            className="text-sm"
                                          >
                                            <CustomLink
                                              href={buildCategoryUrl(
                                                `${category.slug}/${subcategory.slug}/${nestedSubcategory?.slug}`
                                              )}
                                              className="text-muted-foreground transition-colors hover:text-primary wrap-anywhere"
                                            >
                                              {
                                                nestedSubcategory?.translated_name
                                              }
                                            </CustomLink>
                                          </li>
                                        ))}
                                      {subcategory.subcategories.length > 5 && (
                                        <li className="text-sm">
                                          <CustomLink
                                            href={buildCategoryUrl(
                                              `${category.slug}/${subcategory.slug}`
                                            )}
                                            className="font-semibold text-primary hover:underline"
                                          >
                                            {t("viewAll")}
                                          </CustomLink>
                                        </li>
                                      )}
                                    </ul>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </NavigationMenuLink>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink
                    className={cn(navigationMenuTriggerStyle(), categoryItemStyle)}
                    href={buildCategoryUrl(category?.slug)}
                    asChild
                  >
                    <CustomLink href={buildCategoryUrl(category?.slug)} prefetch={false} className="break-all">
                      {category.translated_name}
                    </CustomLink>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {hasMoreCategories && (
          <div ref={trailingRef} className="flex items-center gap-3 shrink-0 ltr:ml-auto rtl:mr-auto">
            <span className="w-px h-5 bg-white/30 shrink-0" />
            <CustomLink
              href="/categories"
              className="flex items-center gap-1 h-9 px-3 rounded-full whitespace-nowrap text-sm font-semibold text-white shrink-0 transition-colors hover:bg-white/15"
            >
              {t("viewAll")}
              <ArrowRightIcon size={12} weight="bold" className="rtl:rotate-180" />
            </CustomLink>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeaderCategories;
