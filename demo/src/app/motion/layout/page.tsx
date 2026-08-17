import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { LayoutPane } from "@/patterns/layout";

export default function Page() {
  return (
    <Compare
      after={
        <PatternFrame>
          <LayoutPane variant="after" />
        </PatternFrame>
      }
      before={
        <PatternFrame>
          <LayoutPane variant="before" />
        </PatternFrame>
      }
      description="Filter the programme and watch what the rows do to get where they are going."
      title="No sudden movements"
    />
  );
}
