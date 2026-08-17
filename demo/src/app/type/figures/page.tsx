import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { FiguresAfter, FiguresBefore } from "@/patterns/figures";

export default function Page() {
  return (
    <Compare
      description="Press the button on each stage. Same digits, same burst, one declaration apart."
      stages={[
        {
          label: "before",
          node: (
            <PatternFrame>
              <FiguresBefore />
            </PatternFrame>
          ),
        },
        {
          // Named on screen, because the whole argument is that it is one line.
          label: "after",
          node: (
            <PatternFrame>
              <FiguresAfter />
            </PatternFrame>
          ),
          note: "font-variant-numeric: tabular-nums",
        },
      ]}
      title="Tabular figures"
    />
  );
}
