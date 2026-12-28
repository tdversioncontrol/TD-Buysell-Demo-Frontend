"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { settingsData } from "@/store/slices/settingSlice";
import { useTranslation } from "@/lang/useTranslation";
import { useState } from "react";
import { useSelector } from "react-redux";
import { contactUsApi } from "@/lib/api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CircleNotchIcon, EnvelopeSimpleIcon, FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon, MapPinIcon, PhoneCallIcon, PinterestLogoIcon, XLogoIcon } from "@phosphor-icons/react";
import PageHero from "@/components/common/PageHero";
import { cn } from "@/lib/utils";
import parse from "html-react-parser";
import Link from "next/link";
import CustomLink from "@/components/common/CustomLink";

const infoCardClass = "flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-5 shadow-lg shadow-primary/5";
const infoIconClass = "size-12 shrink-0 flex items-center justify-center rounded-full bg-primary/10 text-primary";

const ContactUs = () => {
  const { t } = useTranslation();
  const settings = useSelector(settingsData);
  const [IsLoading, setIsLoading] = useState(false);
  const contactUs = settings?.contact_us;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error when user starts typing
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = t("nameRequired");
      isValid = false;
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = t("emailRequired");
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t("invalidEmail");
      isValid = false;
    }

    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = t("subjectRequired");
      isValid = false;
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = t("messageRequired");
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        setIsLoading(true);
        const res = await contactUsApi.contactUs(formData);
        if (res?.data?.error === false) {
          toast.success(t("thankForContacting"));
          setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
          });
        } else {
          toast.error(t("errorOccurred"));
        }
      } catch (error) {
        toast.error(t("errorOccurred"));
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <PageHero items={[{ name: t("contactUs") }]} title={t("contactUs")} className="pb-28 sm:pb-36">
        <p className="max-w-2xl text-white/80">{t("contactIntro")}</p>
      </PageHero>
      <div className="container">
        <div className="relative -mt-20 sm:-mt-24 mx-3 sm:mx-10 flex flex-col gap-6">
          {/* Contact Information: one card per channel */}
          <section aria-label={t("contactInfo")} className="grid grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            {settings?.company_email && (
              <div className={infoCardClass}>
                <span className={infoIconClass}><EnvelopeSimpleIcon size={24} /></span>
                <Link href={`mailto:${settings?.company_email}`} className="min-w-0 text-sm sm:text-base font-semibold wrap-anywhere hover:text-primary">
                  {settings?.company_email}
                </Link>
              </div>
            )}
            {(settings?.company_tel1 || settings?.company_tel2) && (
              <div className={infoCardClass}>
                <span className={infoIconClass}><PhoneCallIcon size={24} /></span>
                <div className="flex flex-col gap-1">
                  {settings?.company_tel1 && (
                    <Link href={`tel:${settings?.company_tel1}`} className="font-semibold hover:text-primary">
                      {settings?.company_tel1}
                    </Link>
                  )}
                  {settings?.company_tel2 && (
                    <Link href={`tel:${settings?.company_tel2}`} className="font-semibold hover:text-primary">
                      {settings?.company_tel2}
                    </Link>
                  )}
                </div>
              </div>
            )}
            {settings?.company_address && (
              <div className={infoCardClass}>
                <span className={infoIconClass}><MapPinIcon size={24} /></span>
                <p className="font-semibold">{settings?.company_address}</p>
              </div>
            )}
            <div className={cn(infoCardClass, "has-[>div:empty]:hidden")}>
              <h2 className="font-semibold">{t("socialMedia")}</h2>
                <div className="flex flex-wrap gap-2">
                  {settings?.facebook_link && (
                    <Link
                      href={settings?.facebook_link}
                      className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      <FacebookLogoIcon size={24} />
                    </Link>
                  )}
                  {settings?.instagram_link && (
                    <Link
                      href={settings?.instagram_link}
                      className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      <InstagramLogoIcon size={24} />
                    </Link>
                  )}

                  {settings?.x_link && (
                    <Link
                      href={settings?.x_link}
                      className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      <XLogoIcon size={24} />
                    </Link>
                  )}
                  {settings?.linkedin_link && (
                    <Link
                      href={settings?.linkedin_link}
                      className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      <LinkedinLogoIcon size={22} />
                    </Link>
                  )}
                  {settings?.pinterest_link && (
                    <Link
                      href={settings?.pinterest_link}
                      className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      <PinterestLogoIcon size={22} />
                    </Link>
                  )}
                </div>
            </div>
          </section>

          {contactUs && (
            <div className="max-w-full prose lg:prose-lg">
              {parse(contactUs || "")}
            </div>
          )}

          {/* Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 rounded-3xl border border-primary/10 bg-white p-5 sm:p-10 shadow-xl shadow-primary/5">
            <h2 className="lg:col-span-4 text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              {t("sendMessage")}
            </h2>
            <div className="lg:col-span-8">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="labelInputCont">
                    <Label htmlFor="name" className="requiredInputLabel">
                      {t("name")}
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder={t("enterName")}
                      value={formData.name}
                      onChange={handleChange}
                      className={
                        errors.name
                          ? "border-red-500 focus-visible:ring-red-500"
                          : ""
                      }
                    />
                    {errors.name && (
                      <span className="text-red-500 text-sm">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="labelInputCont">
                    <Label htmlFor="email" className="requiredInputLabel">
                      {t("email")}
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="text"
                      placeholder={t("enterEmail")}
                      value={formData.email}
                      onChange={handleChange}
                      className={
                        errors.email
                          ? "border-red-500 focus-visible:ring-red-500"
                          : ""
                      }
                    />
                    {errors.email && (
                      <span className="text-red-500 text-sm">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="labelInputCont">
                  <Label htmlFor="subject" className="requiredInputLabel">
                    {t("subject")}
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder={t("enterSubject")}
                    value={formData.subject}
                    onChange={handleChange}
                    className={
                      errors.subject
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }
                  />
                  {errors.subject && (
                    <span className="text-red-500 text-sm">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="labelInputCont">
                  <Label htmlFor="message" className="requiredInputLabel">
                    {t("message")}
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={t("enterMessage")}
                    value={formData.message}
                    onChange={handleChange}
                    className={
                      errors.message
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }
                  />
                  {errors.message && (
                    <span className="text-red-500 text-sm">
                      {errors.message}
                    </span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground">
                  {t("contactPrivacyNotice")}{" "}
                  <CustomLink href="/privacy-policy" className="text-primary underline">
                    {t("privacyPolicy")}
                  </CustomLink>
                  .
                </p>

                <div className="flex justify-end">
                  <Button type="submit" disabled={IsLoading}>
                    {IsLoading ? (
                      <>
                        <CircleNotchIcon className="animate-spin" weight="bold" />
                        {t("submitting")}
                      </>
                    ) : (
                      t("submit")
                    )}
                  </Button>
                </div>
              </div>
            </form>
            </div>
          </div>

          {settings?.google_map_iframe_link && (
            <iframe
              src={settings?.google_map_iframe_link}
              width="100%"
              height="360"
              className="w-full rounded-3xl"
            />
          )}
        </div>
      </div>
    </>
  );
};

export default ContactUs;
