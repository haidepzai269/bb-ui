import { InfoIcon, TriangleAlertIcon } from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@pp-techs/bb-ui/components/alert";
import { Button } from "@pp-techs/bb-ui/components/button";

import { DemoSection } from "../../components/demo-section";

export function AlertPage() {
  return (
    <DemoSection
      title="Alert"
      description="A callout for a message that stays on the page, in a default and a destructive style."
      className="flex-col items-stretch"
    >
      <Alert>
        <InfoIcon />
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>
          Your workspace moves to the new billing plan on 1 March.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlertIcon />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>We could not charge the card ending in 4242.</AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline">
            Update card
          </Button>
        </AlertAction>
      </Alert>
      <Alert>
        <AlertTitle>Without an icon</AlertTitle>
        <AlertDescription>
          The title and the description stay aligned to the left edge.
        </AlertDescription>
      </Alert>
    </DemoSection>
  );
}
