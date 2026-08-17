"use client";

import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { ICON_SETS, IconSetPane } from "@/patterns/icon-sets";

/**
 * Client, unlike the other demo routes. Each stage carries a render function
 * rather than a variant string, and a function cannot cross the server
 * boundary. Naming the sets by string and looking them up again would buy a
 * server component and cost the thing that makes this file readable.
 */
export default function Page() {
  return (
    <Compare
      description="Same five rows, same 20px box. Only the set changes."
      stages={ICON_SETS.map((set) => ({
        label: set.id,
        note: set.note,
        node: (
          <PatternFrame>
            <IconSetPane set={set} />
          </PatternFrame>
        ),
      }))}
      title="Choosing an icon set"
      width="max-w-xl"
    />
  );
}
