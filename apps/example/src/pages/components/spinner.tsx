import { Button } from "@pp-techs/bb-ui/components/button";
import { Spinner } from "@pp-techs/bb-ui/components/spinner";

import { DemoSection } from "../../components/demo-section";

export function SpinnerPage() {
  return (
    <DemoSection
      title="Spinner"
      description="A rotating icon for work in progress; size and colour come from classes."
    >
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8 text-primary" />
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Loading
      </Button>
      <Spinner label="Uploading file" className="size-6 text-muted-foreground" />
    </DemoSection>
  );
}
