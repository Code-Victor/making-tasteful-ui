import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { FaviconPane } from "@/patterns/favicon";

export default function Page() {
  return (
    <Compare
      description="Two tab strips at once, so both themes are on screen together."
      stages={[
        {
          label: "exported",
          note: "192px png, plate and all",
          node: (
            <PatternFrame>
              <FaviconPane specimen="exported" />
            </PatternFrame>
          ),
        },
        {
          label: "one ink",
          note: "svg, but the ink is a hex code",
          node: (
            <PatternFrame>
              <FaviconPane specimen="one-ink" />
            </PatternFrame>
          ),
        },
        {
          label: "theme aware",
          note: "svg, prefers-color-scheme",
          node: (
            <PatternFrame>
              <FaviconPane specimen="theme-aware" />
            </PatternFrame>
          ),
        },
      ]}
      title="A favicon in two themes"
      width="max-w-4xl"
    />
  );
}
