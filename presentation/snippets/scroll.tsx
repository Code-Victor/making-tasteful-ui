"use client";

import { DayHeading } from "@/components/app/transaction-list";
import { TransactionRow } from "@/components/app/transaction-row";
import {
  groupByDate,
  transactions,
  type Transaction,
} from "@/data/transactions";
import { formatDayHeading } from "@/lib/format";

const groups = groupByDate(transactions);

function anchorId(date: string): string {
  return `day-${date}`;
}

function JumpBar() {
  return (
    <div className="sticky top-0 z-10 flex gap-2 border-b bg-background/92 px-3 py-2 backdrop-blur-sm">
      <span className="text-muted-foreground text-xs">Jump to</span>
      {groups.map((group) => (
        <a
          className="text-xs underline underline-offset-4 hover:text-foreground"
          href={`#${anchorId(group.date)}`}
          key={group.date}
        >
          {formatDayHeading(group.date).split(",")[0]}
        </a>
      ))}
    </div>
  );
}

function DaySection({ date, items }: { date: string; items: Transaction[] }) {
  return (
    <section id={anchorId(date)}>
      <DayHeading date={date} />
      {items.map((tx) => (
        <TransactionRow key={tx.id} showDate={false} tx={tx} />
      ))}
    </section>
  );
}

// #region scroll-padding-before
export function ScrollBefore() {
  return (
    <div className="h-[24rem] overflow-y-auto">
      <JumpBar />
      {groups.map((group) => (
        <DaySection date={group.date} items={group.items} key={group.date} />
      ))}
    </div>
  );
}
// #endregion scroll-padding-before

// Shell. Jumping to a day lands the heading underneath the sticky bar and
// arrives instantly. scroll-padding and scroll-behavior come later.
// #region scroll-padding-after
export function ScrollAfter() {
  return (
    <div className="h-[24rem] overflow-y-auto">
      <JumpBar />
      {groups.map((group) => (
        <DaySection date={group.date} items={group.items} key={group.date} />
      ))}
    </div>
  );
}
// #endregion scroll-padding-after
