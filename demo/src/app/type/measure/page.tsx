import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { MeasureAfter, MeasureBefore } from "@/patterns/measure";

export default function Page() {
  return (
    <Compare
      after={
        <PatternFrame>
          <MeasureAfter />
        </PatternFrame>
      }
      afterPending
      before={
        <PatternFrame>
          <MeasureBefore />
        </PatternFrame>
      }
      description="How far the eye has to travel before it earns the next line."
      title="Measure and leading"
    />
  );
}
