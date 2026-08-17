import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { StaggerAfterPane, StaggerBefore } from "@/patterns/stagger";

// 20rem, not 26: the animated stages carry a timing strip underneath them now.
// pt-10 on all three, so the replay button on the two animated stages has a
// corner to sit in without covering the first flight, and so switching stages
// never moves a row. A demo about not moving things does not get to move things.
const board = "h-[20rem] overflow-y-auto pt-10";

/**
 * The list half of stagger, in three beats rather than two. The hero at
 * /motion/stagger has five blocks and never needs a cap. This has twenty four
 * rows, and the middle stage is where the room finds that out: staggering all
 * of them is not the fix, it is the next mistake.
 */
export default function Page() {
  return (
    <Compare
      description="Rows should not all land at once, and should not queue forever either."
      stages={[
        {
          label: "before",
          node: (
            <PatternFrame className={board}>
              <StaggerBefore />
            </PatternFrame>
          ),
          note: "all 24 at once",
        },
        {
          // The trap, and it has to be felt rather than described. Row 24
          // starts 920ms in, so the tail reads as a queue.
          label: "stagger",
          node: <StaggerAfterPane frameClassName={board} uncapped />,
          note: "24 rows, one delay each, no cap",
        },
        {
          label: "capped",
          node: <StaggerAfterPane frameClassName={board} />,
          note: "Math.min(i, 8), so the tail shares a delay",
        },
      ]}
      title="Stagger, capped"
    />
  );
}
