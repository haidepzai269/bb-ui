import { Bubble, BubbleContent, BubbleGroup } from "@pp-techs/bb-ui/components/bubble";

import { DemoSection } from "../../components/demo-section";

const variants = [
  "default",
  "secondary",
  "muted",
  "tinted",
  "outline",
  "ghost",
  "destructive",
] as const;

export function BubblePage() {
  return (
    <>
      <DemoSection
        title="Bubble"
        description="The rounded box around a chat message, in seven variants."
        className="flex-col items-stretch"
      >
        <BubbleGroup>
          {variants.map((variant) => (
            <Bubble key={variant} variant={variant}>
              <BubbleContent>{variant}: a short line of chat text.</BubbleContent>
            </Bubble>
          ))}
        </BubbleGroup>
      </DemoSection>
      <DemoSection
        title="Bubble alignment"
        description="`align` pushes a bubble to the end of the row for the sender's own messages."
        className="flex-col items-stretch"
      >
        <BubbleGroup>
          <Bubble variant="secondary">
            <BubbleContent>Are we still on for lunch?</BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>Yes, noon at the usual place.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      </DemoSection>
    </>
  );
}
