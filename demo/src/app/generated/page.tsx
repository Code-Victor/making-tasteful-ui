import { GeneratedAnswer } from "@/patterns/generated";

/**
 * UI on demand. One input, and the answer arrives as components rather than
 * as a paragraph describing them.
 */
export default function GeneratedPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-12">
      <GeneratedAnswer />
    </div>
  );
}
