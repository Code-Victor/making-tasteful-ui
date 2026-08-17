import { createLibrary, defineComponent } from "@openuidev/lang-core";
import { z } from "zod/v4";

/**
 * The dashboard's layout, as a grammar. React-free, for the same reason as
 * `answer-schema.ts`: the route handler generates the prompt from this file.
 *
 * The copilot never writes markup and never touches a panel's insides. It
 * writes one line per panel and one line listing them in order, and that list
 * is the layout. "Put the table above the chart" is a three word request and a
 * one line diff, which is why it lands in under a second and why it cannot
 * produce a dashboard that looks wrong.
 */

/**
 * Duplicated from `section-cards.tsx` rather than imported, so this module
 * pulls in no React. If a fifth card is ever added there, it has to be added
 * here too or the model will not know it exists.
 */
export const METRIC_IDS = [
  "revenue",
  "customers",
  "accounts",
  "growth",
] as const;

const NO_VIEW = null;

const spanSchema = z
  .enum(["full", "half"])
  .describe("full spans the grid, half sits beside its neighbour");

const kpiRowProps = z.object({
  metrics: z.array(z.enum(METRIC_IDS)).optional(),
});

export const KpiRowDef = defineComponent({
  component: NO_VIEW,
  description:
    "The row of headline metric cards. `metrics` is the order they appear in; omit it for all four.",
  name: "KpiRow",
  props: kpiRowProps,
});

const chartPanelProps = z.object({
  range: z.enum(["7d", "30d", "90d"]).optional(),
  span: spanSchema.optional(),
});

export const ChartPanelDef = defineComponent({
  component: NO_VIEW,
  description:
    "The visitors area chart. `range` sets the window shown: 7d, 30d or 90d.",
  name: "ChartPanel",
  props: chartPanelProps,
});

const tablePanelProps = z.object({
  filter: z.enum(["all", "done", "in-process"]).optional(),
  span: spanSchema.optional(),
});

export const TablePanelDef = defineComponent({
  component: NO_VIEW,
  description:
    "The documents table. `filter` narrows it to one status: done or in-process.",
  name: "TablePanel",
  props: tablePanelProps,
});

const noteProps = z.object({
  text: z.string(),
  variant: z.enum(["info", "success", "warning"]).optional(),
});

export const DashNoteDef = defineComponent({
  component: NO_VIEW,
  description:
    "A one line banner pinned into the layout. Use sparingly, for something the person asked to be reminded of.",
  name: "Note",
  props: noteProps,
});

const dashboardProps = z.object({
  sections: z.array(
    z.union([
      KpiRowDef.ref,
      ChartPanelDef.ref,
      TablePanelDef.ref,
      DashNoteDef.ref,
    ]),
  ),
});

export const DashboardDef = defineComponent({
  component: NO_VIEW,
  description:
    "The root. Its children array IS the vertical order of the dashboard.",
  name: "Dashboard",
  props: dashboardProps,
});

export const DASHBOARD_DEFS = [
  DashboardDef,
  KpiRowDef,
  ChartPanelDef,
  TablePanelDef,
  DashNoteDef,
];

export const DASHBOARD_GROUPS = [
  {
    name: "Layout",
    components: ["Dashboard"],
    notes: [
      "- The order of `sections` is the order on screen. Reordering is the whole job.",
      "- To hide a panel, leave it out of `sections`. Do not delete its statement.",
      "- To bring a hidden panel back, put its name back in `sections`.",
    ],
  },
  {
    name: "Panels",
    components: ["KpiRow", "ChartPanel", "TablePanel", "Note"],
    notes: [
      "- One of each, at most. There is only one chart and one table.",
      `- KpiRow metrics are exactly: ${METRIC_IDS.join(", ")}. No others exist.`,
      "- span is only worth setting when two panels should share a row.",
    ],
  },
];

/** Prompt generation only. Never rendered; every component here has no view. */
export const dashboardSpec = createLibrary({
  componentGroups: DASHBOARD_GROUPS,
  components: DASHBOARD_DEFS,
  root: "Dashboard",
});

/** The layout the page opens on, and the baseline every patch merges into. */
export const INITIAL_DASHBOARD = `root = Dashboard([kpis, chart, table])
kpis = KpiRow()
chart = ChartPanel("90d")
table = TablePanel("all")`;

export type KpiRowProps = z.infer<typeof kpiRowProps>;
export type ChartPanelProps = z.infer<typeof chartPanelProps>;
export type TablePanelProps = z.infer<typeof tablePanelProps>;
export type DashNoteProps = z.infer<typeof noteProps>;
export type DashboardProps = z.infer<typeof dashboardProps>;
