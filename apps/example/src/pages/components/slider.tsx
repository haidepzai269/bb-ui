import { useState } from "react";
import { Slider } from "@pp-techs/bb-ui/components/slider";

import { DemoSection } from "../../components/demo-section";

export function SliderPage() {
  const [volume, setVolume] = useState(40);
  return (
    <DemoSection
      title="Slider"
      description="A single-value slider shaped as a pill; the filled part follows the thumb."
      className="max-w-md flex-col items-stretch"
    >
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span>Volume</span>
          <span className="text-muted-foreground tabular-nums">{volume}</span>
        </div>
        <Slider aria-label="Volume" value={volume} onValueChange={setVolume} min={0} max={100} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm">Stepped (every 25)</span>
        <Slider aria-label="Stepped" defaultValue={50} min={0} max={100} step={25} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm">Disabled</span>
        <Slider aria-label="Disabled" defaultValue={30} disabled />
      </div>
    </DemoSection>
  );
}
