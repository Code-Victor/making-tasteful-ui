import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { ContainerPane } from "@/patterns/container";

export default function Page() {
  return (
    <Compare
      after={
        <PatternFrame>
          <ContainerPane variant="after" />
        </PatternFrame>
      }
      before={
        <PatternFrame>
          <ContainerPane variant="before" />
        </PatternFrame>
      }
      description="Drag the handle. The window never changes, so nothing keyed to it ever fires."
      title="Container queries"
      width="max-w-5xl"
    />
  );
}
