import { TransactionsScreen } from "@/components/app/transactions-screen";

/**
 * The opener: the whole app, after-variant only, no Compare harness.
 * Nothing to toggle here — this is the thing the rest of the talk takes apart.
 */
export default function Home() {
  return (
    <div className="flex flex-1 flex-col px-6 py-12">
      <TransactionsScreen />
    </div>
  );
}
