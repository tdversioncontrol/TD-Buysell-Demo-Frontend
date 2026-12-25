import { cn } from "@/lib/utils";

// Shared by the desktop filter pills; filled in when that filter is applied.
export const filterPillClass = (active) =>
  cn(
    "group flex items-center gap-2 h-11 px-4 rounded-full border text-sm font-semibold whitespace-nowrap transition-colors",
    active
      ? "border-primary bg-primary/10 text-primary"
      : "border-primary/15 bg-white hover:border-primary hover:text-primary data-[state=open]:border-primary data-[state=open]:text-primary"
  );
