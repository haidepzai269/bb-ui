import { Field, FieldDescription, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Input } from "@pp-techs/bb-ui/components/input";

import { DemoSection } from "../../components/demo-section";

export function InputPage() {
  return (
    <DemoSection
      title="Input"
      description="A single-line text field; it also covers file, password and number types."
      className="max-w-md flex-col items-stretch"
    >
      <Field>
        <FieldLabel htmlFor="input-default">Default</FieldLabel>
        <Input id="input-default" placeholder="Type here" />
      </Field>
      <Field>
        <FieldLabel htmlFor="input-file">File</FieldLabel>
        <Input id="input-file" type="file" />
      </Field>
      <Field>
        <FieldLabel htmlFor="input-password">Password</FieldLabel>
        <Input id="input-password" type="password" defaultValue="hunter2" />
        <FieldDescription>Use at least eight characters.</FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="input-disabled">Disabled</FieldLabel>
        <Input id="input-disabled" disabled defaultValue="Read only value" />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="input-invalid">Invalid</FieldLabel>
        <Input id="input-invalid" aria-invalid defaultValue="not an email" />
      </Field>
    </DemoSection>
  );
}
