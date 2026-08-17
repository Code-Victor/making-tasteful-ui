import { Compare } from "@/components/compare";
import {
  ClickDead,
  ClickPress,
  ClickShadow,
  ClickSpring,
  ClickingStage,
  KeypadStage,
} from "@/patterns/clicking";

/**
 * Four stages. Three of them are CSS, because a press is a state the browser
 * already tracks. Motion appears once, at the end, for the one thing CSS has
 * no primitive for.
 */
export default function Page() {
  return (
    <Compare
      description="Open the console. The clicks have been landing the whole time."
      stages={[
        {
          label: "before",
          node: (
            <ClickingStage>
              <ClickDead />
            </ClickingStage>
          ),
          note: "no feedback at all",
        },
        {
          label: "after",
          node: (
            <ClickingStage>
              <ClickPress />
            </ClickingStage>
          ),
          note: "scale 0.97, css",
        },
        {
          label: "after",
          node: (
            <ClickingStage>
              <ClickShadow />
            </ClickingStage>
          ),
          note: "and a shadow, still css",
        },
        {
          label: "after",
          node: (
            <ClickingStage>
              <ClickSpring />
            </ClickingStage>
          ),
          note: "spring, motion",
        },
        {
          label: "applied",
          node: <KeypadStage />,
          note: "same css, plus a haptic",
        },
      ]}
      title="Am I clicking?"
      width="max-w-xl"
    />
  );
}
