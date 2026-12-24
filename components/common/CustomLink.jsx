"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { getDefaultLanguageCode, getDefaultModuleSlug } from "@/store/slices/settingSlice";

// `module` links into another module (e.g. an ad's own); defaults to the URL's.
const CustomLink = ({ href, module: linkModule, children, ...props }) => {
  const { lang, module: routeModule } = useParams();
  const defaultLangCode = useSelector(getDefaultLanguageCode);
  const defaultModuleSlug = useSelector(getDefaultModuleSlug);
  const targetModule = linkModule || routeModule;

  const [basePath, hash] = href.split("#");
  const finalPath = basePath.startsWith("/") ? basePath : `/${basePath}`;
  const hashSuffix = hash ? `#${hash}` : "";

  const langPrefix = lang === defaultLangCode ? "" : `/${lang}`;
  const modulePrefix = targetModule === defaultModuleSlug ? "" : `/${targetModule}`;
  const newHref = `${langPrefix}${modulePrefix}${finalPath}${hashSuffix}`;

  return (
    <Link href={newHref} {...props}>
      {children}
    </Link>
  );
};

export default CustomLink;
