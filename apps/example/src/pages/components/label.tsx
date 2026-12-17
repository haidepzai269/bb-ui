import { Checkbox } from "@pp-techs/bb-ui/components/checkbox";
import { Input } from "@pp-techs/bb-ui/components/input";
import { Label } from "@pp-techs/bb-ui/components/label";

import { DemoSection } from "../../components/demo-section";

export function LabelPage() {
  return (
    <DemoSection
      title="Label"
      description="Names a control; clicking the label focuses or toggles it."
      className="flex-col items-start"
    >
      <div className="flex w-full max-w-sm flex-col gap-2">
        <Label htmlFor="label-email">Email</Label>
        <Input id="label-email" type="email" placeholder="you@example.com" />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="label-terms" />
        <Label htmlFor="label-terms">Accept terms and conditions</Label>
      </div>
    </DemoSection>
  );
}
