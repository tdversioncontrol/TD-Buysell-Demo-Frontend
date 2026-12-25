"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  CurrentLanguageData,
} from "@/store/slices/languageSlice";
import { getDefaultLanguageCode, getLanguages } from "@/store/slices/settingSlice";
import { useParams, usePathname, useSearchParams } from "next/navigation";
// See useNavigate.jsx — router.push here has no <a> click for the bar to catch.
import { useRouter } from "@bprogress/next/app";
import { useSelector } from "react-redux";
import CustomImage from "@/components/common/CustomImage";
import { truncate } from "@/lib/utils";
import { getIsFetchingLanguage } from "@/store/slices/globalStateSlice";
import { useExclusiveDropdown } from "@/hooks/useExclusiveDropdown";

const LanguageDropdown = () => {

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { lang } = useParams();
  const defaultLangCode = useSelector(getDefaultLanguageCode);
  const CurrentLanguage = useSelector(CurrentLanguageData);
  const languages = useSelector(getLanguages);
  const isRTL = CurrentLanguage.rtl;
  const isFetchingLanguage = useSelector(getIsFetchingLanguage);
  const dropdownProps = useExclusiveDropdown();

  if (languages?.length <= 1) return null;

  const handleLanguageSelect = (selectedLang) => {
    if (CurrentLanguage.id === selectedLang.id) return;

    const newLangCode = selectedLang.code.toLowerCase();

    // extract page path without lang prefix
    const pagePath = lang === defaultLangCode
      ? pathname
      : pathname.slice(`/${lang}`.length) || "/";

    // default lang = no prefix, others = /{lang}{pagePath}
    const newPath = newLangCode === defaultLangCode
      ? pagePath
      : `/${newLangCode}${pagePath}`;

    const queryString = searchParams.toString();
    const finalPath = queryString ? `${newPath}?${queryString}` : newPath;
    router.push(finalPath, { scroll: false });
  };

  return (
    <DropdownMenu {...dropdownProps}>
      <DropdownMenuTrigger disabled={isFetchingLanguage} className="h-11 px-4 rounded-full border text-sm font-medium whitespace-nowrap transition-colors hover:border-primary/50 hover:bg-primary/5">
        <div className="flex items-center gap-2">
          <CustomImage
            key={CurrentLanguage?.id}
            src={CurrentLanguage?.image}
            alt={CurrentLanguage?.name || "language"}
            width={20}
            height={20}
            className="rounded-md"
          />
          <span>{truncate(CurrentLanguage?.name, 12)}</span>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-0 max-h-62.5 overflow-y-auto"
        align={isRTL ? "start" : "end"}
      >
        {languages &&
          languages.map((lang) => (
            <DropdownMenuItem
              key={lang?.id}
              onClick={() => handleLanguageSelect(lang)}
              className="cursor-pointer"
            >
              <CustomImage
                src={lang?.image}
                alt={lang.name || "english"}
                width={20}
                height={20}
                className="rounded-md"
              />
              <span>{lang.name}</span>
            </DropdownMenuItem>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageDropdown;
