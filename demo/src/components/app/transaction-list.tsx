import { TransactionRow } from "@/components/app/transaction-row";
import { groupByDate, type Transaction } from "@/data/transactions";
import { formatDayHeading } from "@/lib/format";
import { cn } from "@/lib/utils";

export function DayHeading({ date }: { date: string }) {
  return (
    <h2 className="px-3 pt-6 pb-2 font-medium text-muted-foreground text-xs uppercase tracking-widest">
      {formatDayHeading(date)}
    </h2>
  );
}

export function TransactionList({
  items,
  className,
}: {
  items: Transaction[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)} data-slot="transaction-list">
      {groupByDate(items).map((group) => (
        <div key={group.date}>
          <DayHeading date={group.date} />
          {group.items.map((tx) => (
            <TransactionRow key={tx.id} showDate={false} tx={tx} />
          ))}
        </div>
      ))}
    </div>
  );
}
