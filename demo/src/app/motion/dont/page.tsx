import { DontBefore } from "@/patterns/dont";
import { PatternFrame } from "@/components/pattern-frame";

/**
 * No Compare harness. Each switch IS the before and after, applied live, so
 * the room sees the cost of the mistake rather than reading about it.
 */
export default function Page() {
  return (
    <div className="flex flex-1 flex-col px-6 py-8">
      <header className="pb-6">
        <h1 className="font-heading font-semibold text-2xl tracking-tight">
          The six don&apos;ts
        </h1>
        <p className="text-muted-foreground text-sm">
          Flip a switch to break that rule on the specimen beside it.
        </p>
      </header>
      <PatternFrame className="mx-auto w-full max-w-3xl">
        <DontBefore />
      </PatternFrame>
    </div>
  );
}
