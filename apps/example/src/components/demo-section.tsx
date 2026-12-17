import type { ReactNode } from "react";
import { cn } from "@pp-techs/bb-ui/lib/utils";

type DemoSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
  /** Classes of the demo area; it lays its children out in a wrapping row by default. */
  className?: string;
};

/** A titled frame around one live demo: heading, one-line description, then the demo itself. */
export function DemoSection({ title, description, children, className }: DemoSectionProps) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-base font-medium">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-wrap items-center gap-3 rounded-2xl border bg-card p-6 text-card-foreground",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}
