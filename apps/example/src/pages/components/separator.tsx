import { Separator } from "@pp-techs/bb-ui/components/separator";

import { DemoSection } from "../../components/demo-section";

export function SeparatorPage() {
  return (
    <DemoSection
      title="Separator"
      description="A thin line that divides content, horizontal or vertical."
      className="flex-col items-stretch"
    >
      <div>
        <div className="text-sm font-medium">bb-ui</div>
        <div className="text-sm text-muted-foreground">An open source UI kit.</div>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
        <Separator orientation="vertical" />
        <span>Releases</span>
      </div>
    </DemoSection>
  );
}
