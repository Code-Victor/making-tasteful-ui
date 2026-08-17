"use client";

import { useMemo, useState } from "react";
import { FilterRow, type Filter } from "@/components/app/filter-row";
import { MonthHeader } from "@/components/app/month-header";
import { TransactionList } from "@/components/app/transaction-list";
import { Card } from "@/components/ui/card";
import {
  currentBalance,
  netChange,
  SEED_MONTH,
  transactions,
} from "@/data/transactions";
import { cn } from "@/lib/utils";

export function filterTransactions(filter: Filter) {
  if (filter === "All") return transactions;
  return transactions.filter((tx) => tx.category === filter);
}

export function TransactionsScreen({ className }: { className?: string }) {
  const [filter, setFilter] = useState<Filter>("All");
  const items = useMemo(() => filterTransactions(filter), [filter]);

  return (
    <Card className={cn("mx-auto w-full max-w-2xl p-4", className)}>
      <MonthHeader
        balance={currentBalance}
        change={netChange}
        month={SEED_MONTH}
      />
      <FilterRow className="mt-5" onValueChange={setFilter} value={filter} />
      <TransactionList className="mt-1" items={items} />
    </Card>
  );
}
