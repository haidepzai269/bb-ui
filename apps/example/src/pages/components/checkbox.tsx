import { useState } from "react";
import { Checkbox } from "@pp-techs/bb-ui/components/checkbox";
import {
  Field,
  FieldDescription,
  FieldContent,
  FieldLabel,
} from "@pp-techs/bb-ui/components/field";

import { DemoSection } from "../../components/demo-section";

export function CheckboxPage() {
  const [all, setAll] = useState<boolean | "mixed">("mixed");
  return (
    <DemoSection
      title="Checkbox"
      description="A box with a checked, unchecked or indeterminate state, usually paired with a label."
      className="flex-col items-start"
    >
      <Field orientation="horizontal" className="w-auto">
        <Checkbox id="cb-terms" defaultChecked />
        <FieldLabel htmlFor="cb-terms">Accept the terms</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-auto">
        <Checkbox id="cb-news" />
        <FieldContent>
          <FieldLabel htmlFor="cb-news">Product news</FieldLabel>
          <FieldDescription>One email a month, no more.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" className="w-auto">
        <Checkbox
          id="cb-all"
          checked={all === true}
          indeterminate={all === "mixed"}
          onCheckedChange={(checked) => setAll(checked)}
        />
        <FieldLabel htmlFor="cb-all">Select all (indeterminate)</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-auto" data-disabled>
        <Checkbox id="cb-off" disabled />
        <FieldLabel htmlFor="cb-off">Disabled</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-auto" data-invalid>
        <Checkbox id="cb-bad" aria-invalid />
        <FieldLabel htmlFor="cb-bad">Invalid</FieldLabel>
      </Field>
    </DemoSection>
  );
}
