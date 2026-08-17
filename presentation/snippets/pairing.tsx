const COPY = `Two families only start earning their keep when they disagree
about something. If the heading and the body share a skeleton, the pairing is
decoration. If they disagree on structure but agree on mood, it reads as a
decision someone made on purpose.`;

// #region pairing-before
export function PairingBefore() {
  return (
    <div className="max-w-prose p-4">
      <p className="text-muted-foreground text-sm">July 2026</p>
      <h2 className="mt-1 font-heading font-semibold text-3xl">Money moved</h2>
      <p className="mt-3 text-sm leading-6">{COPY}</p>
    </div>
  );
}
// #endregion pairing-before

// Shell. --font-heading is aliased to --font-sans in globals.css, so both
// blocks are Inter today. Breaking that alias is the one-line change.
// #region pairing-after
export function PairingAfter() {
  return (
    <div className="max-w-prose p-4">
      <p className="text-muted-foreground text-sm">July 2026</p>
      <h2 className="mt-1 font-heading font-semibold text-3xl">Money moved</h2>
      <p className="mt-3 text-sm leading-6">{COPY}</p>
    </div>
  );
}
// #endregion pairing-after
