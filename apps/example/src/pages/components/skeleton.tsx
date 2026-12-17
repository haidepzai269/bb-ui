import { Skeleton } from "@pp-techs/bb-ui/components/skeleton";

import { DemoSection } from "../../components/demo-section";

export function SkeletonPage() {
  return (
    <DemoSection title="Skeleton" description="A pulsing placeholder shown while content loads.">
      <div className="flex items-center gap-4">
        <Skeleton className="size-12 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-60" />
          <Skeleton className="h-4 w-44" />
        </div>
      </div>
    </DemoSection>
  );
}
