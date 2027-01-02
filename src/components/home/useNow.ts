"use client";

import { useSyncExternalStore } from "react";

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};
const now = () => Math.floor(Date.now() / 1000);

/** Unix seconds, updating every second. Null while prerendering. */
export const useNow = () => useSyncExternalStore<number | null>(subscribe, now, () => null);
