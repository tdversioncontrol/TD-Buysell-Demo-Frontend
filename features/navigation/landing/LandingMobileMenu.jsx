"use client";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { settingsData } from "@/store/slices/settingSlice";
import { useTranslation } from "@/lang/useTranslation";
import { useSelector } from "react-redux";
import LanguageDropdown from "@/features/navigation/LanguageDropdown";
import CustomImage from "@/components/common/CustomImage";
import { ListIcon } from "@phosphor-icons/react";

const LandingMobileMenu = ({ isOpen, setIsOpen, activeSection }) => {
  const { t } = useTranslation();
  const settings = useSelector(settingsData);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      setIsOpen(false);
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen} className="lg:hidden">
      <SheetTrigger asChild className="lg:hidden">
        <button
          id="hamburg"
          className="flex items-center justify-center pointer-events-auto size-16 shrink-0 cursor-pointer rounded-full bg-white/95 backdrop-blur-md border border-primary/10 shadow-lg shadow-primary/10 text-primary transition-colors hover:bg-white"
        >
          <ListIcon size={25} className="text-primary" weight="bold" />
        </button>
      </SheetTrigger>
      <SheetContent className="[&>button:first-child]:hidden] p-0">
        <SheetHeader className="py-4 px-6 border-b border">
          <SheetTitle>
            <CustomImage
              src={settings?.header_logo}
              width={195}
              height={52}
              alt="Logo"
              className="w-full h-[52px] object-contain ltr:object-left rtl:object-right max-w-[195px]"
            />
          </SheetTitle>
        </SheetHeader>
        <div className="p-6">
          <div className="flex flex-col gap-1 list-none">
            <li
              className={`cursor-pointer px-5 py-3.5 rounded-full text-lg font-semibold transition-all duration-200 ${activeSection === "anythingYouWant"
                ? "text-white bg-primary"
                : "hover:text-primary"
                }`}
              onClick={() => scrollToSection("anythingYouWant")}
            >
              {t("home")}
            </li>
            <li
              className={`cursor-pointer px-5 py-3.5 rounded-full text-lg font-semibold transition-all duration-200 ${activeSection === "work_process"
                ? "text-white bg-primary"
                : "hover:text-primary"
                }`}
              onClick={() => scrollToSection("work_process")}
            >
              {t("whyChooseUs")}
            </li>
            <li
              className={`cursor-pointer px-5 py-3.5 rounded-full text-lg font-semibold transition-all duration-200 ${activeSection === "faq"
                ? "text-white bg-primary"
                : "hover:text-primary"
                }`}
              onClick={() => scrollToSection("faq")}
            >
              {t("faqs")}
            </li>
            <li
              className={`cursor-pointer px-5 py-3.5 rounded-full text-lg font-semibold transition-all duration-200 ${activeSection === "ourBlogs"
                ? "text-white bg-primary"
                : "hover:text-primary"
                }`}
              onClick={() => scrollToSection("ourBlogs")}
            >
              {t("blog")}
            </li>
            <li className="py-3">
              <LanguageDropdown />
            </li>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default LandingMobileMenu;
