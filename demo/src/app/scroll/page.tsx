import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { ScrollAfter, ScrollBefore } from "@/patterns/scroll";

export default function Page() {
  return (
    <Compare
      after={
        <PatternFrame className="p-0">
          <ScrollAfter />
        </PatternFrame>
      }
      afterPending
      before={
        <PatternFrame className="p-0">
          <ScrollBefore />
        </PatternFrame>
      }
      description="Jump to a day and see where the heading actually lands."
      title="Scroll behaviour and scroll padding"
    />
  );
}
