"use client";
import { useTranslation } from "@/lang/useTranslation";
import { useSelector } from "react-redux";
import { settingsData } from "@/store/slices/settingSlice";
import LanguageDropdown from "@/features/navigation/LanguageDropdown";
import LandingMobileMenu from "@/features/navigation/landing/LandingMobileMenu";
import { useState, useEffect } from "react";
import CustomImage from "@/components/common/CustomImage";

const navItems = [
  { id: "anythingYouWant", label: "home" },
  { id: "work_process", label: "whyChooseUs" },
  { id: "faq", label: "faqs" },
  { id: "ourBlogs", label: "blog" },
];

const islandClass =
  "pointer-events-auto flex items-center h-16 lg:h-18 rounded-full bg-white/95 backdrop-blur-md border border-primary/10 shadow-lg shadow-primary/10";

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
      {/* Floats over the first section; only the white islands take clicks */}
      <header className="sticky top-0 z-50 h-24 lg:h-26 -mb-24 lg:-mb-26 pt-3 lg:pt-4 pointer-events-none">
        <div className="container">
          <nav className="flex items-center justify-between gap-6">
            <div className={`${islandClass} px-5 lg:px-6`}>
              <CustomImage
                src={settings?.header_logo}
                className="w-36 lg:w-40 h-10 lg:h-11 object-contain ltr:object-left rtl:object-right"
                alt="logo"
                width={195}
                height={52}
              />
            </div>
            <LandingMobileMenu
              isOpen={isShowMobileMenu}
              setIsOpen={setIsShowMobileMenu}
              activeSection={activeSection}
            />
            <div className="hidden lg:flex items-center gap-3">
              <ul className={`${islandClass} gap-1 px-2.5`}>
                {navItems.map((item) => (
                  <li
                    key={item.id}
                    className={`flex items-center h-13 px-6 rounded-full font-semibold whitespace-nowrap cursor-pointer transition-colors duration-200 ${activeSection === item.id ? "bg-primary text-white" : "text-foreground/70 hover:text-primary hover:bg-primary/10"}`}
                    onClick={() => scrollToSection(item.id)}
                  >
                    {t(item.label)}
                  </li>
                ))}
              </ul>
              <div className={`${islandClass} px-3 empty:hidden`}>
                <LanguageDropdown />
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default LandingHeader;
