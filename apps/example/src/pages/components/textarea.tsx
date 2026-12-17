import { Field, FieldDescription, FieldLabel } from "@pp-techs/bb-ui/components/field";
import { Textarea } from "@pp-techs/bb-ui/components/textarea";

import { DemoSection } from "../../components/demo-section";

export function TextareaPage() {
  return (
    <DemoSection
      title="Textarea"
      description="A multi-line field that grows with its content."
      className="max-w-md flex-col items-stretch"
    >
      <Field>
        <FieldLabel htmlFor="ta-message">Message</FieldLabel>
        <Textarea id="ta-message" placeholder="Type your message here" />
        <FieldDescription>It grows as you type.</FieldDescription>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="ta-disabled">Disabled</FieldLabel>
        <Textarea id="ta-disabled" disabled defaultValue="You cannot edit this." />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="ta-invalid">Invalid</FieldLabel>
        <Textarea id="ta-invalid" aria-invalid defaultValue="Too short" />
      </Field>
    </DemoSection>
  );
}
