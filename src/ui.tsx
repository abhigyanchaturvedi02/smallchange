import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { games } from "./games";

const base = import.meta.env.BASE_URL;
const key = (slug: string) => `smallchange-${slug}`;

export function readBest(slug: string): { score: number; text: string } | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key(slug)) ?? "null") as { score?: unknown; text?: unknown } | null;
    return saved && typeof saved.score === "number" && typeof saved.text === "string" ? { score: saved.score, text: saved.text } : null;
  } catch {
    return null;
  }
}

interface EndProps {
  slug: string;
  /** Higher is better. Games where less is better pass a negative number. */
  score: number;
  /** How the score reads, such as "₹4,200" or "31 seconds". */
  text: string;
  title: string;
  children?: ReactNode;
  share: string;
  again: () => void;
  /** Added to the shared link, so a friend can play against these answers. */
  path?: string;
}
/** The end of every game: what happened, your best, and a line to send someone. */
export function End({ slug, score, text, title, children, share, again, path = "" }: EndProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [old] = useState(() => readBest(slug));
  const [said, setSaid] = useState("Copy my score");
  const record = !old || score > old.score;
  useEffect(() => {
    heading.current?.focus();
    if (!record) return;
    try {
      localStorage.setItem(key(slug), JSON.stringify({ score, text }));
    } catch {
      // Storage is blocked, so there's no best score to beat next time.
    }
  }, [record, score, slug, text]);
  const at = games.findIndex((game) => game.slug === slug);
  const next = games[(at + 1) % games.length]!;
  return (
    <section className="end">
      <h2 ref={heading} tabIndex={-1}>{title}</h2>
      {children}
      <p className="best">{record ? (old ? `New best. It was ${old.text}.` : "") : `Your best is ${old.text}.`}</p>
      <p className="line">
        <button type="button" className="main" onClick={again}>Play again</button>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(`${share}\n${location.origin}${base}${slug}/${path}`);
              setSaid("Copied");
            } catch {
              setSaid("Copying is blocked here");
            }
          }}
        >
          <span aria-live="polite">{said}</span>
        </button>
        <a href={`${base}${next.slug}/`}>Next: {next.title}</a>
      </p>
    </section>
  );
}

/** Calls back on every frame with the seconds since the last one, while `on` is true. */
export function useFrames(on: boolean, frame: (seconds: number) => void) {
  const latest = useRef(frame);
  useLayoutEffect(() => {
    latest.current = frame;
  });
  useEffect(() => {
    if (!on) return;
    let last = performance.now();
    let id = requestAnimationFrame(function tick(now) {
      // A hidden tab pauses the game instead of jumping ahead.
      latest.current(Math.min(0.1, (now - last) / 1000));
      last = now;
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [on]);
}
