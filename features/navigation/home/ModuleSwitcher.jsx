"use client";
import { useParams, usePathname } from "next/navigation";
import { useRouter } from "@bprogress/next/app";
import { useSelector } from "react-redux";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import { useExclusiveDropdown } from "@/hooks/useExclusiveDropdown";
import {
  getDefaultLanguageCode,
  getDefaultModuleSlug,
  getHasMultipleModules,
  getModuleBySlug,
  getModules,
} from "@/store/slices/settingSlice";
import { useTranslation } from "@/lang/useTranslation";
import { cn } from "@/lib/utils";
import CustomImage from "@/components/common/CustomImage";

// Per-module pages; the rest go to module home.
const STAY_PAGES = ["ads", "categories", "subscription", "ad-listing"];

const ModuleSwitcher = () => {
  const dropdownProps = useExclusiveDropdown();
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const { lang, module: activeModule } = useParams();
  const modules = useSelector(getModules);
  const defaultLangCode = useSelector(getDefaultLanguageCode);
  const defaultModuleSlug = useSelector(getDefaultModuleSlug);
  const active = useSelector((s) => getModuleBySlug(s, activeModule));
  const hasMultipleModules = useSelector(getHasMultipleModules);

  if (!active || !hasMultipleModules) return null;

  const goToModule = (slug) => {
    // same module: skip the redirect to home
    if (slug === activeModule) return;
    const segments = pathname.split("/").filter(Boolean);

    // default lang/module are hidden in the URL
    if (lang !== defaultLangCode) segments.shift();
    if (activeModule !== defaultModuleSlug) segments.shift();

    // drop sub-paths: ad/category slugs are module-specific
    const [page] = segments;
    const rest = STAY_PAGES.includes(page) ? `/${page}` : "";
    const langPrefix = lang === defaultLangCode ? "" : `/${lang}`;
    const modulePrefix = slug === defaultModuleSlug ? "" : `/${slug}`;
    router.push(`${langPrefix}${modulePrefix}${rest}` || "/");
  };

  return (
    <DropdownMenu {...dropdownProps}>
      <DropdownMenuTrigger className="flex items-center gap-2 h-10 px-3 rounded-full bg-white text-foreground text-sm font-bold whitespace-nowrap shrink-0">
        <CustomImage src={active.icon} width={32} height={32} className="size-5 lg:size-6 object-contain rounded" />
        <span>{active.name}</span>
        <CaretDownIcon size={12} weight="bold" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72 p-2">
        <p className="px-2 pb-2 text-xs font-bold text-muted-foreground">
          {t("switchPlatformModule")}
        </p>
        {modules.map(({ slug, name, description, icon }) => {
          const isActive = slug === activeModule;
          return (
            <DropdownMenuItem
              key={slug}
              className={cn(
                "cursor-pointer items-center gap-2 py-2 rounded-md",
                isActive && "bg-muted"
              )}
              onClick={() => goToModule(slug)}
            >
              <CustomImage src={icon} width={36} height={36} className="size-7 lg:size-9 object-contain rounded" />
              <div className="flex-1">
                <p className="text-sm">{name}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
              {isActive && <CheckIcon weight="bold" className="text-primary self-start" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ModuleSwitcher;