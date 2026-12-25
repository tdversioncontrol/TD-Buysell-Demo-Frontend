"use client";
import { useTranslation } from "@/lang/useTranslation";
import { useSelector } from "react-redux";
import { settingsData } from "@/store/slices/settingSlice";
import LanguageDropdown from "@/features/navigation/LanguageDropdown";
import LandingMobileMenu from "@/features/navigation/landing/LandingMobileMenu";
import { useState, useEffect } from "react";
import CustomImage from "@/components/common/CustomImage";

const LandingHeader = () => {
  const { t } = useTranslation();
  const settings = useSelector(settingsData);
  const [isShowMobileMenu, setIsShowMobileMenu] = useState(false);
  const [activeSection, setActiveSection] = useState("anythingYouWant");

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Intersection Observer to track which section is currently visible
  useEffect(() => {
    const sections = ["anythingYouWant", "work_process", "faq", "ourBlogs"];
    const observerOptions = {
      root: null,
      rootMargin: "0px", // Trigger when section is 20% from top
      threshold: 0.7,
    };
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };
    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );
    // Observe all sections
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });
    // Cleanup observer on component unmount
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md">
        <nav className="border-b border-primary/15">
          <div className="container py-3 lg:py-4 lg:flex lg:items-center lg:justify-between">
            <div className="flex w-full lg:w-auto items-center justify-between">
              <CustomImage
                src={settings?.header_logo}
                className="w-full h-13 object-contain ltr:object-left rtl:object-right max-w-48.75"
                alt="logo"
                width={195}
                height={52}
              />

              <LandingMobileMenu
                isOpen={isShowMobileMenu}
                setIsOpen={setIsShowMobileMenu}
                activeSection={activeSection}
              />
            </div>
            <div className="hidden lg:flex">
              <ul className="flex items-center gap-1 p-1 rounded-full bg-muted">
                <li
                  className={`flex items-center h-10 px-4 rounded-full text-sm font-medium cursor-pointer transition-all duration-200 ${activeSection === "anythingYouWant" ? "bg-primary text-white shadow-md shadow-primary/25" : "hover:text-primary"}`}
                  onClick={() => scrollToSection("anythingYouWant")}
                >
                  {t("home")}
                </li>
                <li
                  className={`flex items-center h-10 px-4 rounded-full text-sm font-medium cursor-pointer transition-all duration-200 ${activeSection === "work_process" ? "bg-primary text-white shadow-md shadow-primary/25" : "hover:text-primary"}`}
                  onClick={() => scrollToSection("work_process")}
                >
                  {t("whyChooseUs")}
                </li>
                <li
                  className={`flex items-center h-10 px-4 rounded-full text-sm font-medium cursor-pointer transition-all duration-200 ${activeSection === "faq" ? "bg-primary text-white shadow-md shadow-primary/25" : "hover:text-primary"}`}
                  onClick={() => scrollToSection("faq")}
                >
                  {t("faqs")}
                </li>
                <li
                  className={`flex items-center h-10 px-4 rounded-full text-sm font-medium cursor-pointer transition-all duration-200 ${activeSection === "ourBlogs" ? "bg-primary text-white shadow-md shadow-primary/25" : "hover:text-primary"}`}
                  onClick={() => scrollToSection("ourBlogs")}
                >
                  {t("blog")}
                </li>
              </ul>
            </div>
            <div className="hidden lg:flex">
              <LanguageDropdown />
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default LandingHeader;
