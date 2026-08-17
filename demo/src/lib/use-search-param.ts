"use client";

import { useSyncExternalStore } from "react";

/** The URL never changes under us here, so there is nothing to subscribe to. */
const noSubscribe = () => () => {};

/**
 * Read a URL search param without an effect.
 *
 * The obvious version is useState plus useEffect, but setting state
 * synchronously inside an effect cascades a second render on every mount.
 * useSyncExternalStore gives the server a null snapshot, so the first paint
 * matches the server and the real value arrives with hydration.
 */
export function useSearchParam(name: string): string | null {
  return useSyncExternalStore(
    noSubscribe,
    () => new URLSearchParams(window.location.search).get(name),
    () => null,
  );
}
