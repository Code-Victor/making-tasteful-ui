import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { SiteHeader } from "@/components/dashboard/site-header";
import { SidebarInset, SidebarProvider } from "@/components/dash/sidebar";
import { DashboardCopilot } from "@/patterns/copilot";

/**
 * dashboard-01, with one addition: a button in the bottom right corner.
 *
 * The sidebar, the header, the cards, the chart and the table are the block
 * exactly as it ships. What changed is that the order of the middle column is
 * a four line program instead of JSX, which is the only reason a sentence
 * typed into a chat box can rearrange it.
 */
export default function GeneratedDashboardPage() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <DashboardCopilot />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
