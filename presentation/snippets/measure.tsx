const COPY = `Every transaction in trackdd is a small act of memory. You paid
someone, somewhere, for something, and three weeks later the only thing left is
a line in a list. The job of this screen is to make that line legible enough
that you recognise the moment without having to reconstruct it. That is a
typography problem before it is a product problem: the eye needs a line short
enough to return to reliably, and enough room between lines to find its way
back to the left margin without landing on the one it just read.`;

// #region measure-before
export function MeasureBefore() {
  return (
    <div className="p-4">
      <h2 className="font-heading font-semibold text-xl">About this month</h2>
      <p className="mt-3 text-sm">{COPY}</p>
    </div>
  );
}
// #endregion measure-before

// Shell. The paragraph runs the full width of the pane at default leading.
// A later prompt caps the measure and opens the line height up.
// #region measure-after
export function MeasureAfter() {
  return (
    <div className="p-4">
      <h2 className="font-heading font-semibold text-xl">About this month</h2>
      <p className="mt-3 text-sm">{COPY}</p>
    </div>
  );
}
// #endregion measure-after
