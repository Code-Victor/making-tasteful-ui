import { Compare } from "@/components/compare";
import { PatternFrame } from "@/components/pattern-frame";
import { PairingAfter, PairingBefore } from "@/patterns/pairing";

export default function Page() {
  return (
    <Compare
      after={
        <PatternFrame>
          <PairingAfter />
        </PatternFrame>
      }
      afterPending
      before={
        <PatternFrame>
          <PairingBefore />
        </PatternFrame>
      }
      description="--font-heading is aliased to --font-sans. Breaking it is one line."
      title="Font pairing"
    />
  );
}
