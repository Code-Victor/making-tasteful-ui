import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { StatesPane } from "@/patterns/states";

export default function Page() {
  return (
    <Compare
      after={
        <PatternFrame>
          <StatesPane variant="after" />
        </PatternFrame>
      }
      before={
        <PatternFrame>
          <StatesPane variant="before" />
        </PatternFrame>
      }
      description="Press Try again until it comes back with nothing."
      title="Loading and empty"
    />
  );
}
