import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { TooltipPane } from "@/patterns/tooltip";

export default function Page() {
  return (
    <Compare
      after={
        <PatternFrame>
          <TooltipPane variant="after" />
        </PatternFrame>
      }
      before={
        <PatternFrame>
          <TooltipPane variant="before" />
        </PatternFrame>
      }
      description="A delay before the first one. No delay, and no animation, for its neighbours."
      title="Instant tooltips"
    />
  );
}
