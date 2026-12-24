import { Manrope } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { headers, cookies } from "next/headers";
import { redirect } from "next/navigation";
import "../../globals.css";
import { Providers } from "@/store/providers";
import { getSystemSettings, getCurrentLanguageData, getCategoriesData, getLandingRedirect } from "@/lib/server/bootstrap";
import { getLocationCookie } from "@/lib/server/locationCookie";
import ClarityAnalytics from "@/components/layout/ClarityAnalytics";
import { CONSENT_KEY } from "@/lib/analytics";
import AppBootstrap from "@/components/layout/AppBootstrap";
import MaintenanceScreen from "@/components/layout/MaintenanceScreen";
import Header from "@/features/navigation/Header";
import Footer from "@/components/layout/Footer";
import Loader from "@/components/common/Loader";

const manrope = Manrope({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const generateMetadata = async ({ params }) => {
  const { lang, module } = await params;
  const settings = await getSystemSettings(lang, module);
  const favicon = settings?.data?.favicon_icon;

  return {
    title: process.env.NEXT_PUBLIC_META_TITLE,
    description: process.env.NEXT_PUBLIC_META_DESCRIPTION,
    keywords: process.env.NEXT_PUBLIC_META_kEYWORDS,
    icons: favicon ? { icon: favicon } : undefined,
    openGraph: {
      title: process.env.NEXT_PUBLIC_META_TITLE,
      description: process.env.NEXT_PUBLIC_META_DESCRIPTION,
      keywords: process.env.NEXT_PUBLIC_META_kEYWORDS,
    },
  };
};

async function LayoutContent({ lang, module, children }) {
  const [settings, languageData, categoryData, cityData] = await Promise.all([
    getSystemSettings(lang, module),
    getCurrentLanguageData(lang),
    getCategoriesData(lang, module),
    getLocationCookie(),
  ]);

  const [reqHeaders, cookieStore] = await Promise.all([headers(), cookies()]);

  // Before Header/Footer render, so only the Loader paints before the redirect.
  const landingPath = getLandingRedirect({ lang, module, settings, reqHeaders, cookieStore });
  if (landingPath) redirect(landingPath);

  const primaryColor = settings?.data?.web_theme_color;
  const isMaintenanceMode = Number(settings?.data?.web_maintenance_mode ?? 0) === 1;
  const hasAnalyticsConsent = cookieStore.get(CONSENT_KEY)?.value === "accepted";

  return (
    <Providers settings={settings} languageData={languageData} categoryData={categoryData} lang={lang} module={module}>
      {primaryColor && (
        <style>{`:root{--primary:${primaryColor}}`}</style>
      )}
      {isMaintenanceMode ? (
        <MaintenanceScreen />
      ) : (
        <AppBootstrap>
          <div className="flex flex-col min-h-screen">
            <Header cityData={cityData} />
            <div className="flex-1">
              {children}
            </div>
            <Footer />
          </div>
        </AppBootstrap>
      )}
      {Number(settings?.data?.adsense_enabled) === 1 && settings?.data?.adsense_client_id && (
        <Script
          id="adsense-script"
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${settings.data.adsense_client_id}`}
          crossOrigin="anonymous"
        />
      )}
      {hasAnalyticsConsent && <ClarityAnalytics />}
    </Providers>
  );
}

export default async function ModuleLayout({ children, params }) {
  const { lang, module } = await params;
  const normalizedLang = lang?.toLowerCase();

  return (
    <html
      lang={normalizedLang}
      web-version={process.env.NEXT_PUBLIC_WEB_VERSION}
      data-scroll-behavior="smooth"
    >
      <body className={`${manrope.className} pointer-events-auto! overflow-x-hidden`}>
        <div
          id="scroll-sentinel"
          className="absolute top-0 h-1 w-1 opacity-0 pointer-events-none"
        />
        <Suspense fallback={<Loader />}>
          <LayoutContent lang={lang} module={module}>{children}</LayoutContent>
        </Suspense>
      </body>
    </html>
  );
}
