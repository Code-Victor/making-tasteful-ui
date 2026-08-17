export type Demo = {
  href: string;
  label: string;
  section: string;
};

/**
 * Running order of the talk. This is the only source of order: the dropdown
 * lists it, and previous/next walk it. Adding a route here is the whole job of
 * putting it in the demo flow.
 */
export const DEMOS: Demo[] = [
  { href: "/", label: "Opener", section: "App" },

  { href: "/motion/clicking", label: "Am I clicking?", section: "Motion" },
  { href: "/motion/layout", label: "No sudden movements", section: "Motion" },
  { href: "/motion/stagger-cap", label: "Stagger, capped", section: "Motion" },
  { href: "/motion/stagger", label: "Stagger, a hero", section: "Motion" },
  { href: "/motion/feel", label: "Feel, live tuning", section: "Motion" },
  { href: "/motion/dont", label: "The six don'ts", section: "Motion" },
  { href: "/motion/hit-target", label: "44px hit target", section: "Motion" },

  { href: "/motion/icon-response", label: "Micro interaction", section: "Icons" },
  { href: "/motion/icon-verb", label: "Animate the meaning", section: "Icons" },
  { href: "/motion/icon-swap", label: "The swap needs a bridge", section: "Icons" },
  { href: "/motion/icon-fatigue", label: "The cost", section: "Icons" },
  { href: "/motion/icons", label: "lucide-animated", section: "Icons" },

  // The deck's type section cues this one by URL, so it has to be reachable
  // from the bar like everything else. Off the list, demoIndex returns -1,
  // which disables both arrows and empties the picker: a dead end on stage.
  { href: "/type", label: "Type, one scroll", section: "Type" },
  { href: "/type/figures", label: "Tabular figures", section: "Type" },
  { href: "/type/measure", label: "Measure and leading", section: "Type" },
  { href: "/type/pairing", label: "Font pairing", section: "Type" },

  { href: "/craft/states", label: "Loading and empty", section: "Craft" },
  { href: "/craft/tooltip", label: "Instant tooltips", section: "Craft" },

  { href: "/craft/favicon", label: "Favicon in two themes", section: "Details" },
  { href: "/craft/og", label: "Link preview", section: "Details" },
  {
    href: "/craft/icon-sets",
    label: "Choosing an icon set",
    section: "Details",
  },

  { href: "/scroll", label: "Scroll padding", section: "Scroll" },

  { href: "/layout/container", label: "Container queries", section: "Layout" },

  { href: "/generated", label: "UI on demand", section: "Generated" },
  { href: "/generated/dashboard", label: "Ask it to move", section: "Generated" },
];

export const DEMO_SECTIONS: string[] = [
  ...new Set(DEMOS.map((demo) => demo.section)),
];

export function demoIndex(pathname: string): number {
  return DEMOS.findIndex((demo) => demo.href === pathname);
}
