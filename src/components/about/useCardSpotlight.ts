"use client";

import { useCallback, useRef } from "react";
import type { PointerEvent } from "react";

/**
 * Tracks pointer coordinates relative to a card element via CSS custom properties
 * without triggering React re-renders.
 */
export function useCardSpotlight<T extends HTMLElement = HTMLElement>() {
  const cardRef = useRef<T | null>(null);

  const handlePointerMove = useCallback((event: PointerEvent<T>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    el.style.setProperty("--spot-opacity", "1");
  }, []);

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
  }, []);

  return { cardRef, handlePointerMove, handlePointerLeave };
}
