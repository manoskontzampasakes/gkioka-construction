"use client";

import NextLink from "next/link";
import { useState, useSyncExternalStore, type ComponentProps } from "react";

/**
 * Internal link that lets the current page finish first. Other pages are fetched ahead only once this one
 * has loaded and settled, or straight away when the visitor points at, touches or focuses the link.
 */
let settled = false;
let waiting = false;
const listeners = new Set<() => void>();

function settle() {
  settled = true;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!waiting && !settled) {
    waiting = true;
    const later = () => window.setTimeout(settle, 5000);
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
  }
  return () => {
    listeners.delete(listener);
  };
}

export default function SiteLink({ onPointerEnter, onTouchStart, onFocus, ...props }: ComponentProps<typeof NextLink>) {
  const ready = useSyncExternalStore(subscribe, () => settled, () => false);
  const [wanted, setWanted] = useState(false);

  return (
    <NextLink
      prefetch={ready || wanted ? null : false}
      {...props}
      onPointerEnter={(e) => {
        setWanted(true);
        onPointerEnter?.(e);
      }}
      onTouchStart={(e) => {
        setWanted(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setWanted(true);
        onFocus?.(e);
      }}
    />
  );
}
