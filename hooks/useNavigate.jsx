"use client";
import { useParams } from "next/navigation";
import { useRouter } from "@bprogress/next/app";
import { useSelector } from "react-redux";
import { getDefaultLanguageCode, getDefaultModuleSlug } from "@/store/slices/settingSlice";

const toPath = (path) => (path.startsWith("/") ? path : `/${path}`);

export const useNavigate = () => {
  const router = useRouter();
  const { lang, module } = useParams();
  const defaultLangCode = useSelector(getDefaultLanguageCode);
  const defaultModuleSlug = useSelector(getDefaultModuleSlug);

  // targetModule: link into a given module (e.g. an ad's own) instead of the one in the URL
  const buildHref = (path = "", targetModule = module) => {
    const langPrefix = lang === defaultLangCode ? "" : `/${lang}`;
    const modulePrefix = targetModule === defaultModuleSlug ? "" : `/${targetModule}`;
    const prefix = `${langPrefix}${modulePrefix}`;
    const finalPath = toPath(path);
    // no trailing slash on home, to match usePathname()
    return finalPath === "/" && prefix ? prefix : `${prefix}${finalPath}`;
  };

  const buildShareUrl = (path = "", targetModule) =>
    `${process.env.NEXT_PUBLIC_WEB_URL}${buildHref(path, targetModule)}`;

  const navigate = (path = "", options = {}) => {
    router.push(buildHref(path), options);
  };

  const pushState = (path = "") => {
    window.history.pushState(null, "", buildHref(path));
  };

  const replaceState = (path = "") => {
    window.history.replaceState(null, "", buildHref(path));
  };

  const navigateToModule = (targetModule, path = "") => {
    router.push(buildHref(path, targetModule));
  };

  return { navigate, navigateToModule, pushState, replaceState, buildHref, buildShareUrl };
};
