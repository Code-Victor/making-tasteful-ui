import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { HitTargetAfter, HitTargetBefore } from "@/patterns/hit-target";

export default function Page() {
  return (
    <Compare
      description="Press each icon ten times on both stages. Nothing on screen changes."
      stages={[
        {
          label: "before",
          node: (
            <PatternFrame>
              <HitTargetBefore />
            </PatternFrame>
          ),
          note: "28px drawn, 28px reachable",
        },
        {
          label: "after",
          node: (
            <PatternFrame>
              <HitTargetAfter />
            </PatternFrame>
          ),
          note: "28px drawn, 44px reachable",
        },
      ]}
      title="44px hit target"
      width="max-w-xl"
    />
  );
}
