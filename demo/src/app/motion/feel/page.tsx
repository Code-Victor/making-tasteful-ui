import { FeelCard } from "@/patterns/feel";

/**
 * Exists purely as a live tuning demo. No Compare harness: the whole point is
 * one card and one panel, projected, tuned while the room watches.
 * The panel is inline here, pinned right at 320px. See components/dev-panel.tsx.
 */
export default function Page() {
  return (
    <div className="flex flex-1 items-center justify-center pr-80">
      <FeelCard />
    </div>
  );
}
