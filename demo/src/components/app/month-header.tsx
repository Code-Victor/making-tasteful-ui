import { formatAmount, formatBalance } from "@/lib/format";
import { cn } from "@/lib/utils";

export function MonthHeader({
  month,
  balance,
  change,
  className,
  balanceClassName,
}: {
  month: string;
  balance: number;
  change: number;
  className?: string;
  /** Hook for the tabular-figures section to swap the numeric style. */
  balanceClassName?: string;
}) {
  return (
    <header className={cn("px-3", className)}>
      <p className="text-muted-foreground text-sm">{month}</p>
      <p
        className={cn(
          "mt-1 font-heading font-semibold text-3xl tracking-tight",
          balanceClassName,
        )}
      >
        {formatBalance(balance)}
      </p>
      <p className="mt-1 text-muted-foreground text-sm">
        {formatAmount(change)} this month
      </p>
    </header>
  );
}
