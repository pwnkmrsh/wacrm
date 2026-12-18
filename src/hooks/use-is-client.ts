"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * Returns `false` during SSR and the initial hydration render, then `true`
 * once mounted on the client. Use this to gate browser-only values (like
 * `window.location.origin` or `localStorage`) so SSR and hydration match.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
