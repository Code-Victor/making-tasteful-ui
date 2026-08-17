import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

import { Badge } from "@/components/dash/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/dash/card"

/**
 * Same four cards the block ships with, lifted out of the JSX into data.
 *
 * The markup below is what dashboard-01 renders, unchanged. The only
 * difference is that the copy now lives in an array, which is what lets the
 * copilot say "put growth first" and have it mean something. A model cannot
 * reorder four hand-written <Card> blocks. It can reorder a list of ids.
 */
export const METRICS = [
  {
    id: "revenue",
    description: "Total Revenue",
    value: "$1,250.00",
    delta: "+12.5%",
    up: true,
    headline: "Trending up this month",
    footnote: "Visitors for the last 6 months",
  },
  {
    id: "customers",
    description: "New Customers",
    value: "1,234",
    delta: "-20%",
    up: false,
    headline: "Down 20% this period",
    footnote: "Acquisition needs attention",
  },
  {
    id: "accounts",
    description: "Active Accounts",
    value: "45,678",
    delta: "+12.5%",
    up: true,
    headline: "Strong user retention",
    footnote: "Engagement exceed targets",
  },
  {
    id: "growth",
    description: "Growth Rate",
    value: "4.5%",
    delta: "+4.5%",
    up: true,
    headline: "Steady performance increase",
    footnote: "Meets growth projections",
  },
] as const

export type MetricId = (typeof METRICS)[number]["id"]

export const METRIC_IDS: MetricId[] = METRICS.map((metric) => metric.id)

export function SectionCards({ metrics }: { metrics?: string[] }) {
  // Unknown ids are dropped rather than rendered as a hole. The model is told
  // the four names; if it invents a fifth, the row comes back one card short
  // instead of showing an empty slot with a question mark in it.
  const shown = (metrics?.length ? metrics : METRIC_IDS)
    .map((id) => METRICS.find((metric) => metric.id === id))
    .filter((metric) => metric !== undefined)

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {shown.map((metric) => {
        const Trend = metric.up ? IconTrendingUp : IconTrendingDown
        return (
          <Card className="@container/card" key={metric.id}>
            <CardHeader>
              <CardDescription>{metric.description}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {metric.value}
              </CardTitle>
              <CardAction>
                <Badge variant="outline">
                  <Trend />
                  {metric.delta}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {metric.headline} <Trend className="size-4" />
              </div>
              <div className="text-muted-foreground">{metric.footnote}</div>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
