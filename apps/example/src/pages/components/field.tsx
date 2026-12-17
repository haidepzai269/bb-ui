import { Checkbox } from "@pp-techs/bb-ui/components/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";
import { Switch } from "@pp-techs/bb-ui/components/switch";

import { DemoSection } from "../../components/demo-section";

export function FieldPage() {
  return (
    <>
      <DemoSection
        title="Field"
        description="A label, a control, help text and an error, laid out in a group."
        className="flex-col items-stretch"
      >
        <FieldSet className="max-w-sm">
          <FieldLegend>Account</FieldLegend>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-email">Email</FieldLabel>
              <Input id="field-email" type="email" placeholder="you@example.com" />
              <FieldDescription>We never share your address.</FieldDescription>
            </Field>
            <Field data-invalid>
              <FieldLabel htmlFor="field-user">Username</FieldLabel>
              <Input id="field-user" defaultValue="ada" aria-invalid />
              <FieldError>That username is taken.</FieldError>
            </Field>
            <FieldSeparator>or</FieldSeparator>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="field-2fa">Two-step sign-in</FieldLabel>
                <FieldDescription>Ask for a code on a new device.</FieldDescription>
              </FieldContent>
              <Switch id="field-2fa" />
            </Field>
          </FieldGroup>
        </FieldSet>
      </DemoSection>
      <DemoSection
        title="Field as a choice card"
        description="`FieldLabel` can wrap a whole field to make the card itself the label."
        className="flex-col items-stretch"
      >
        <FieldLabel htmlFor="field-card" className="max-w-sm">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Weekly digest</FieldTitle>
              <FieldDescription>A summary of activity every Monday.</FieldDescription>
            </FieldContent>
            <Checkbox id="field-card" defaultChecked />
          </Field>
        </FieldLabel>
      </DemoSection>
    </>
  );
}
