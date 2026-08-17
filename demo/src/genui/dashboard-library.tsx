import { createLibrary } from "@openuidev/react-lang";
import { withView } from "./attach";
import {
  ChartPanelDef,
  type ChartPanelProps,
  DASHBOARD_GROUPS,
  DashboardDef,
  type DashboardProps,
  DashNoteDef,
  type DashNoteProps,
  KpiRowDef,
  type KpiRowProps,
  TablePanelDef,
  type TablePanelProps,
} from "./dashboard-schema";
import {
  ChartPanel as ChartPanelView,
  DashboardGrid,
  KpiRowPanel,
  Panel,
  TablePanel as TablePanelView,
  useAnimate,
} from "./parts/dashboard";
import { Note as NoteView } from "./parts/shell";

/** Schemas live in `dashboard-schema.ts`. This file is only the wiring. */
export const dashboardLibrary = createLibrary({
  componentGroups: DASHBOARD_GROUPS,
  components: [
    withView<DashboardProps>(DashboardDef, ({ props, renderNode }) => (
      <DashboardGrid>{renderNode(props.sections)}</DashboardGrid>
    )),
    withView<KpiRowProps>(KpiRowDef, ({ props, statementId }) => (
      <Panel animate={useAnimate()} id={statementId}>
        <KpiRowPanel metrics={props.metrics} />
      </Panel>
    )),
    withView<ChartPanelProps>(ChartPanelDef, ({ props, statementId }) => (
      <Panel animate={useAnimate()} id={statementId} span={props.span}>
        <ChartPanelView range={props.range} />
      </Panel>
    )),
    withView<TablePanelProps>(TablePanelDef, ({ props, statementId }) => (
      <Panel animate={useAnimate()} id={statementId} span={props.span}>
        <TablePanelView
          filter={props.filter === "all" ? undefined : props.filter}
        />
      </Panel>
    )),
    withView<DashNoteProps>(DashNoteDef, ({ props, statementId }) => (
      <Panel animate={useAnimate()} id={statementId}>
        <div className="px-4 lg:px-6">
          <NoteView text={props.text} variant={props.variant} />
        </div>
      </Panel>
    )),
  ],
  root: "Dashboard",
});

export { INITIAL_DASHBOARD } from "./dashboard-schema";
