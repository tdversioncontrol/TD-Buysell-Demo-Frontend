"use client";
import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useSearchParams } from "next/navigation";
import CustomLink from "@/components/common/CustomLink";
import { knownParams } from "@/lib/constants";
import { useTranslation } from "@/lang/useTranslation";


// variant "hero": white text for use inside PageHero's gradient panel.
const BreadCrumb = ({ items = [], variant }) => {
  const isHero = variant === "hero";
  const textClass = isHero ? "text-white" : "text-black";
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const query = new URLSearchParams(
    [...searchParams].filter(([key]) => knownParams.includes(key))
  ).toString();

  const crumbs = [
    { name: t("home"), href: "/" },
    ...items
      .filter((crumb) => crumb.name || crumb.nameKey)
      .map((crumb) => ({
        ...crumb,
        href: crumb.href && query ? `${crumb.href}?${query}` : crumb.href,
      })),
  ];

  return (
    <div className={isHero ? "" : "container pt-5"}>
        <Breadcrumb>
          <BreadcrumbList className={isHero ? "text-white/60" : ""}>
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1;
              const name = crumb.name ?? t(crumb.nameKey);

              return (
                <Fragment key={index}>
                  <BreadcrumbItem>
                    {crumb.href && !isLast ? (
                      <CustomLink href={crumb.href} module={crumb.module} passHref>
                        <BreadcrumbLink asChild className={isHero ? "text-white/75 hover:text-white" : "text-muted-foreground hover:text-primary"}>
                          <span>{name}</span>
                        </BreadcrumbLink>
                      </CustomLink>
                    ) : (
                      <p className={`${textClass} font-semibold`}>{name}</p>
                    )}
                  </BreadcrumbItem>
                  {!isLast && <BreadcrumbSeparator />}
                </Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
    </div>
  );
};

export default BreadCrumb;
