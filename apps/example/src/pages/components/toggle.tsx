import { BoldIcon, ItalicIcon } from "lucide-react";
import { Toggle } from "@pp-techs/bb-ui/components/toggle";

import { DemoSection } from "../../components/demo-section";

export function TogglePage() {
  return (
    <DemoSection
      title="Toggle"
      description="A button that stays pressed; two variants and three sizes."
    >
      <Toggle aria-label="Bold">
        <BoldIcon />
      </Toggle>
      <Toggle variant="outline" aria-label="Italic" defaultPressed>
        <ItalicIcon />
      </Toggle>
      <Toggle variant="outline">
        <ItalicIcon data-icon="inline-start" />
        With text
      </Toggle>
      <Toggle size="sm" variant="outline">
        Small
      </Toggle>
      <Toggle size="lg" variant="outline">
        Large
      </Toggle>
      <Toggle disabled variant="outline">
        Disabled
      </Toggle>
    </DemoSection>
  );
}
