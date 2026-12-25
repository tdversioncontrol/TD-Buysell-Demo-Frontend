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

const socialClass =
  "flex items-center justify-center size-11 rounded-full bg-white/15 transition-colors hover:bg-white hover:text-primary";
const contactRow = "flex items-center gap-2.5";
const textLink = "underline-offset-4 decoration-2 hover:underline";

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
    <footer className="mt-16 sm:mt-20 bg-primary text-white overflow-hidden">
      <div className="container pt-10 sm:pt-16 pb-24">
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16">
          {/* Company Info and app download */}
          <div className="flex flex-col items-start gap-6 sm:gap-8 lg:max-w-2xl">
            <CustomLink href="/">
              {/* filter turns the two-tone logo solid white so it reads on blue */}
              <CustomImage
                src={settings?.footer_logo}
                alt="TD BuySell"
                width={195}
                height={52}
                className="w-full h-13 object-contain ltr:object-left rtl:object-right max-w-48.75 brightness-0 invert"
              />
            </CustomLink>
            {showDownloadLinks && (
              <>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-balance">
                  {t("experienceTheMagic")} {settings?.company_name} {t("app")}
                </h2>
                <div className="flex flex-row items-center -mx-2">
                  {settings?.play_store_link && (
                    <Link href={settings?.play_store_link} target="_blank" className="transition-transform hover:-translate-y-1">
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
                    <Link href={settings?.app_store_link} target="_blank" className="transition-transform hover:-translate-y-1">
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
              </>
            )}
            {settings?.footer_description && (
              <p className="max-w-xl leading-relaxed text-white/85">
                {settings?.footer_description}
              </p>
            )}
          </div>

          {/* Quick Links */}
          <div className="shrink-0">
            <h3 className="mb-5 text-sm font-semibold text-white/80">{t("quickLinks")}</h3>
            <nav className="grid grid-cols-2 gap-x-10 sm:gap-x-14 gap-y-4">
              {quickLinks.map((link) => (
                <CustomLink
                  key={link.id}
                  href={link.href}
                  className={`${textLink} text-lg sm:text-2xl font-bold tracking-tight`}
                >
                  {t(link.labelKey)}
                </CustomLink>
              ))}
            </nav>
            <div className="mt-8 flex items-center flex-wrap gap-3 empty:hidden">
              {settings?.facebook_link && (
                <Link
                  href={settings?.facebook_link}
                  target="_blank"
                  className={socialClass}
                  rel="noopener noreferrer"
                >
                  <FacebookLogoIcon size={22} />
                </Link>
              )}
              {settings?.instagram_link && (
                <Link
                  href={settings?.instagram_link}
                  target="_blank"
                  className={socialClass}
                  rel="noopener noreferrer"
                >
                  <InstagramLogoIcon size={22} />
                </Link>
              )}
              {settings?.x_link && (
                <Link
                  href={settings?.x_link}
                  target="_blank"
                  className={socialClass}
                  rel="noopener noreferrer"
                >
                  <XLogoIcon size={22} />
                </Link>
              )}
              {settings?.linkedin_link && (
                <Link
                  href={settings?.linkedin_link}
                  target="_blank"
                  className={socialClass}
                  rel="noopener noreferrer"
                >
                  <LinkedinLogoIcon size={22} />
                </Link>
              )}
              {settings?.pinterest_link && (
                <Link
                  href={settings?.pinterest_link}
                  target="_blank"
                  className={socialClass}
                  rel="noopener noreferrer"
                >
                  <PinterestLogoIcon size={22} />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Contact Information */}
        {showGetInTouchSection && (
          <div className="mt-12 sm:mt-16 pt-6 border-t border-white/25 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-10 gap-y-4 font-semibold">
            <h3 className="text-sm text-white/80">{t("getInTouch")}</h3>
            {settings?.company_email && (
              <div className={contactRow}>
                <EnvelopeSimpleIcon size={22} className="shrink-0" />
                <Link href={`mailto:${settings?.company_email}`} className={`${textLink} wrap-anywhere`}>
                  {settings?.company_email}
                </Link>
              </div>
            )}
            {(settings?.company_tel1 || settings?.company_tel2) && (
              <div className={contactRow}>
                <PhoneIcon size={22} className="shrink-0" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {settings?.company_tel1 && (
                    <Link href={`tel:${settings?.company_tel1}`} className={textLink}>
                      {settings?.company_tel1}
                    </Link>
                  )}
                  {settings?.company_tel2 && (
                    <Link href={`tel:${settings?.company_tel2}`} className={textLink}>
                      {settings?.company_tel2}
                    </Link>
                  )}
                </div>
              </div>
            )}
            {settings?.company_address && (
              <div className={contactRow}>
                <MapPinIcon size={22} className="shrink-0" />
                <p>{settings?.company_address}</p>
              </div>
            )}
          </div>
        )}

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-white/25 flex flex-wrap gap-x-8 gap-y-3 justify-between text-sm">
          <p>
            {t("copyright")} © {settings?.company_name} {currentYear}.{" "}
            {t("allRightsReserved")}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <CustomLink href="/privacy-policy" className={textLink}>
              {t("privacyPolicy")}
            </CustomLink>
            <CustomLink href="/terms-and-condition" className={textLink}>
              {t("termsConditions")}
            </CustomLink>
            <CustomLink href="/refund-policy" className={textLink}>
              {t("refundPolicy")}
            </CustomLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
