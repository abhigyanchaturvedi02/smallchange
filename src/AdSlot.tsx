import { useEffect, useRef } from "react";
import { adClient } from "./ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const filled = new WeakSet<Element>();

/** One AdSense ad box. Renders nothing until both the publisher ID and this slot's ID are set in ads.ts. */
export function AdSlot({ slot }: { slot: string }) {
  const box = useRef<HTMLModElement>(null);
  const on = adClient !== "" && slot !== "";
  useEffect(() => {
    const el = box.current;
    if (!on || !el || filled.has(el)) return;
    filled.add(el);
    try {
      (window.adsbygoogle ??= []).push({});
    } catch {
      // A blocker stopped the ad. The game carries on without it.
    }
  }, [on]);
  if (!on) return null;
  return (
    <aside className="ad" aria-label="Advertisement">
      <ins ref={box} className="adsbygoogle" style={{ display: "block" }} data-ad-client={adClient} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  );
}
