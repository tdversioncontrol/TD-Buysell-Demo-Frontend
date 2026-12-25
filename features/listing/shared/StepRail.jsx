import { cn } from "@/lib/utils";

// Numbered wizard steps: a vertical rail on large screens, a scrolling row on tablets.
const StepRail = ({ steps, stepIndex }) => (
  <ol className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto scrollbar-none">
    {steps.map((s, i) => {
      const isActive = i === stepIndex;
      const isDone = i < stepIndex;
      return (
        <li key={s.key} className="group relative flex items-center gap-3 shrink-0 lg:pb-8 lg:last:pb-0 pe-4 lg:pe-0">
          <span aria-hidden="true" className="hidden lg:block group-last:hidden absolute top-10 bottom-0 ltr:left-5 rtl:right-5 w-px bg-primary/20" />
          <span className={cn(
            "size-10 shrink-0 rounded-full flex items-center justify-center font-bold transition-colors",
            isActive ? "bg-primary text-white shadow-lg shadow-primary/30" : isDone ? "bg-primary/20 text-primary" : "bg-primary/5 text-muted-foreground"
          )}>
            {i + 1}
          </span>
          <span className={cn("font-semibold whitespace-nowrap lg:whitespace-normal", isActive ? "text-primary" : "text-muted-foreground")}>
            {s.label}
          </span>
        </li>
      );
    })}
  </ol>
);

export default StepRail;
