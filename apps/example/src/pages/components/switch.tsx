import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@pp-techs/bb-ui/components/field";
import { Switch } from "@pp-techs/bb-ui/components/switch";

import { DemoSection } from "../../components/demo-section";

export function SwitchPage() {
  return (
    <DemoSection
      title="Switch"
      description="An on and off control in two sizes."
      className="max-w-md flex-col items-stretch"
    >
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="sw-airplane">Airplane mode</FieldLabel>
          <FieldDescription>Turns off every wireless connection.</FieldDescription>
        </FieldContent>
        <Switch id="sw-airplane" />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel htmlFor="sw-small">Small size, on by default</FieldLabel>
        <Switch id="sw-small" size="sm" defaultChecked />
      </Field>
      <Field orientation="horizontal" data-disabled>
        <FieldLabel htmlFor="sw-off">Disabled</FieldLabel>
        <Switch id="sw-off" disabled />
      </Field>
    </DemoSection>
  );
}
