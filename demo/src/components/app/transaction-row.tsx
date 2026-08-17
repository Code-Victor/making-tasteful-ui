import type { Transaction } from "@/data/transactions";
import { formatAmount, formatDayHeading } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type TransactionRowProps = {
  tx: Transaction;
  /** Off inside day-grouped lists, where the day heading already says it. */
  showDate?: boolean;
  className?: string;
};

export function TransactionRow({
  tx,
  showDate = true,
  className,
}: TransactionRowProps) {
  const incoming = tx.amount > 0;
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg px-3 py-2.5 hover:bg-accent/50",
        className,
      )}
      data-slot="transaction-row"
    >
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-sm">{tx.merchant}</p>
        {/* min-h-4 is the line box, held whether or not there is a note. A row
            that changes height when an optional field is missing gives the list
            a ragged rhythm, and makes a matching skeleton impossible to draw. */}
        <p className="min-h-4 truncate text-muted-foreground text-xs">
          {[showDate ? formatDayHeading(tx.date) : null, tx.note]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <Badge size="sm" variant="secondary">
        {tx.category}
      </Badge>
      <span
        className={cn(
          "w-32 shrink-0 text-right text-sm",
          incoming ? "text-success-foreground" : "text-foreground",
        )}
      >
        {formatAmount(tx.amount)}
      </span>
    </div>
  );
}
