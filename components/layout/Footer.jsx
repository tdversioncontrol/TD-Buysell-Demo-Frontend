"use client";
import CustomLink from "@/components/common/CustomLink";
import { useSelector } from "react-redux";
import { settingsData } from "@/store/slices/settingSlice";
import googleDownload from "@/public/assets/Google Download.png";
import appleDownload from "@/public/assets/iOS Download.png";
import CustomImage from "@/components/common/CustomImage";
import Link from "next/link";
import { EnvelopeSimpleIcon, FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon, MapPinIcon, PhoneIcon, PinterestLogoIcon, XLogoIcon } from "@phosphor-icons/react";
import { quickLinks } from "@/lib/constants";
import { useTranslation } from "@/lang/useTranslation";

export default function Footer() {
  const { t } = useTranslation();
  const settings = useSelector(settingsData);
  const currentYear = new Date().getFullYear();
  const showGetInTouchSection =
    settings?.company_address ||
    settings?.company_email ||
    settings?.company_tel1 ||
    settings?.company_tel2;

  const showDownloadLinks =
    settings?.play_store_link || settings?.app_store_link;

  return (
    <footer className="mt-16 sm:mt-20 bg-[color-mix(in_srgb,var(--primary)_18%,#020617)] text-white">
      <div className="container py-10 sm:py-14">
        {showDownloadLinks && (
          <div className="mb-12 p-6 sm:p-10 rounded-3xl bg-linear-to-r from-primary to-[color-mix(in_srgb,var(--primary)_70%,white)] flex flex-col lg:flex-row items-center justify-between gap-6">
            <h2 className="text-2xl md:text-3xl xl:text-4xl text-center lg:text-start text-balance font-bold w-full">
              {t("experienceTheMagic")} {settings?.company_name} {t("app")}
            </h2>
            <div className="flex flex-row items-center shrink-0">
              {settings?.play_store_link && (
                <Link href={settings?.play_store_link} target="_blank">
                  <CustomImage
                    src={googleDownload}
                    alt="google"
                    className="storeIcons"
                    width={235}
                    height={85}
                  />
                </Link>
              )}
              {settings?.app_store_link && (
                <Link href={settings?.app_store_link} target="_blank">
                  <CustomImage
                    src={appleDownload}
                    alt="apple"
                    className="storeIcons"
                    width={235}
                    height={85}
                  />
                </Link>
              )}
            </div>
          </div>
        )}

        <div
          className="grid grid-cols-1 sm:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Company Info */}
          <div className="flex flex-col gap-6 sm:col-span-12 lg:col-span-4">
            <CustomLink href="/">
              <CustomImage
                src={settings?.footer_logo}
                alt="TD BuySell"
                width={195}
                height={52}
                className="w-full h-13 object-contain ltr:object-left rtl:object-right max-w-48.75"
              />
            </CustomLink>
            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              {settings?.footer_description}
            </p>
            <div className="flex items-center flex-wrap gap-3">
              {settings?.facebook_link && (
                <Link
                  href={settings?.facebook_link}
                  target="_blank"
                  className="footerSocialLinks rounded-full"
                  rel="noopener noreferrer"
                >
                  <FacebookLogoIcon size={22} />
                </Link>
              )}

              {settings?.instagram_link && (
                <Link
                  href={settings?.instagram_link}
                  target="_blank"
                  className="footerSocialLinks rounded-full"
                  rel="noopener noreferrer"
                >
                  <InstagramLogoIcon size={22} />
                </Link>
              )}

              {settings?.x_link && (
                <Link
                  href={settings?.x_link}
                  target="_blank"
                  className="footerSocialLinks rounded-full"
                  rel="noopener noreferrer"
                >
                  <XLogoIcon size={22} />
                </Link>
              )}

              {settings?.linkedin_link && (
                <Link
                  href={settings?.linkedin_link}
                  target="_blank"
                  className="footerSocialLinks rounded-full"
                  rel="noopener noreferrer"
                >
                  <LinkedinLogoIcon size={22} />
                </Link>
              )}

              {settings?.pinterest_link && (
                <Link
                  href={settings?.pinterest_link}
                  target="_blank"
                  className="footerSocialLinks rounded-full"
                  rel="noopener noreferrer"
                >
                  <PinterestLogoIcon size={22} />
                </Link>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="sm:col-span-6 lg:col-span-4">
            <h3 className="text-lg font-bold mb-5">{t("quickLinks")}</h3>
            <nav className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/70">
              {quickLinks.map((link) => (
                <CustomLink
                  key={link.id}
                  href={link.href}
                  className="group block hover:text-primary transition-colors"
                >
                  <span className="relative flex items-center">
                    <span className="absolute left-0 top-1/2 transform -translate-y-1/2 h-2.5 w-2.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"></span>
                    <span className="opacity-100 group-hover:text-primary group-hover:opacity-100 group-hover:ml-4 transition-all duration-500">
                      {t(link.labelKey)}
                    </span>
                  </span>
                </CustomLink>
              ))}
            </nav>
          </div>

          {/* Contact Information */}

          {showGetInTouchSection && (
            <div className="sm:col-span-6 lg:col-span-4">
              <h3 className="text-lg font-bold mb-5">{t("getInTouch")}</h3>
              <div className="space-y-4">
                {settings?.company_address && (
                  <div className="flex items-center gap-3">
                    <div className="footerContactIcons rounded-full">
                      <MapPinIcon size={22} />
                    </div>
                    <p className="footerLabel">{settings?.company_address}</p>
                  </div>
                )}

                {settings?.company_email && (
                  <div className="flex items-center gap-3">
                    <div className="footerContactIcons rounded-full">
                      <EnvelopeSimpleIcon size={22} />
                    </div>
                    <Link
                      href={`mailto:${settings?.company_email}`}
                      className="footerLabel opacity-100"
                    >
                      {settings?.company_email}
                    </Link>
                  </div>
                )}

                {(settings?.company_tel1 || settings?.company_tel2) && (
                  <div className="flex items-center gap-3">
                    <div className="footerContactIcons rounded-full">
                      <PhoneIcon size={22} />
                    </div>
                    <div className="flex flex-col gap-1">
                      {settings?.company_tel1 && (
                        <Link
                          href={`tel:${settings?.company_tel1}`}
                          className="footerLabel opacity-100"
                        >
                          {settings?.company_tel1}
                        </Link>
                      )}
                      {settings?.company_tel2 && (
                        <Link
                          href={`tel:${settings?.company_tel2}`}
                          className="footerLabel"
                        >
                          {settings?.company_tel2}
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Copyright */}
      <div className="container">
        <div className="py-4 flex flex-wrap gap-3 justify-between items-center border-t border-white/10">
          <p className="footerLabel opacity-100">
            {t("copyright")} © {settings?.company_name} {currentYear}.{" "}
            {t("allRightsReserved")}
          </p>
          <div className="flex flex-wrap gap-4 whitespace-nowrap opacity-100">
            <CustomLink href="/privacy-policy" className="footerLabel opacity-100">
              {t("privacyPolicy")}
            </CustomLink>
            <CustomLink href="/terms-and-condition" className="footerLabel opacity-100">
              {t("termsConditions")}
            </CustomLink>
            <CustomLink href="/refund-policy" className="footerLabel opacity-100">
              {t("refundPolicy")}
            </CustomLink>
          </div>
        </div>
      </div>
    </footer>
  );
}