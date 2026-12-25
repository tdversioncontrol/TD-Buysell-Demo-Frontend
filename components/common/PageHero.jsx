"use client";
import BreadCrumb from "@/components/common/BreadCrumb";
import { cn } from "@/lib/utils";

export const heroPanelClass =
  "relative overflow-hidden rounded-3xl text-white bg-linear-to-br from-[color-mix(in_srgb,var(--primary)_28%,#020617)] to-primary";

// Decorative rings used on every gradient panel.
export const HeroRings = () => (
  <span aria-hidden="true" className="pointer-events-none absolute -top-24 ltr:-right-16 rtl:-left-16 size-72 rounded-full border-[36px] border-white/5" />
);

// Page title panel for inner pages: breadcrumb, heading, optional action and
// extra content (`children`) in one gradient block.
const PageHero = ({ items = [], title, action, as: Title = "h1", className, children }) => (
  <div className="container pt-4 sm:pt-6">
    <div className={cn(heroPanelClass, "px-5 py-6 sm:px-10 sm:py-9", className)}>
      <HeroRings />
      <div className="relative flex flex-col gap-4">
        <BreadCrumb items={items} variant="hero" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Title className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance wrap-anywhere">{title}</Title>
          {action}
        </div>
        {children}
      </div>
    </div>
  </div>
);

export default PageHero;
