import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { HeroBefore, HeroMarkedPane, HeroStaggerPane } from "@/patterns/hero";

// The shot runs off the bottom edge rather than being fitted above it, which is
// what real ones do and what buys the height back. Capping the card is what
// makes it clip; without the cap the card just grows to fit.
// 28rem, not 36: the animated stages carry a timing strip underneath, and the
// two together have to clear the nav at the bottom of a 800px stage.
const frame = "max-h-[28rem] overflow-hidden p-0";

/**
 * Three variants of the same hero. The room should see the plain one first and
 * think nothing is wrong with it, which is the whole setup.
 */
export default function Page() {
  return (
    <Compare
      description="Order is the argument. It says what matters first."
      stages={[
        {
          label: "before",
          node: (
            <PatternFrame className={frame}>
              <HeroBefore />
            </PatternFrame>
          ),
          note: "everything at once",
        },
        {
          // The animated stages own their frame, because the timing strip
          // below has to sit outside it rather than be clipped by it.
          label: "after",
          node: <HeroStaggerPane frameClassName={frame} />,
          note: "blur and opacity, 60ms apart",
        },
        {
          label: "after",
          node: <HeroMarkedPane frameClassName={frame} />,
          note: "and one word circled",
        },
      ]}
      title="Stagger"
      width="max-w-4xl"
    />
  );
}
