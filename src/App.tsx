import { lazy, Suspense, useEffect, type ComponentType, type ReactNode } from "react";
import { Pic } from "./art";
import { games, type Game } from "./games";
import { AdSlot } from "./AdSlot";
import { adSlots, adsOn } from "./ads";
import { Privacy } from "./Privacy";
import { ThemeToggle } from "./ThemeToggle";
import { readBest } from "./ui";

const base = import.meta.env.BASE_URL;
const from = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) => lazy(async () => ({ default: (await load())[name] }));
const choices = () => import("./games/choices");
const views: Record<string, ComponentType> = {
  spend: from(() => import("./games/spend"), "Spend"),
  auto: from(choices, "Auto"),
  offers: from(choices, "Offers"),
  costs: from(choices, "Costs"),
  nothing: from(() => import("./games/nothing"), "Nothing"),
};

export function App() {
  const slug = location.pathname.slice(base.length).replace(/\/.*$/, "");
  const game = games.find((g) => g.slug === slug);
  useEffect(() => {
    if (game) document.documentElement.dataset.game = game.slug;
  }, [game]);
  if (slug === "privacy") return <Page title="Privacy"><Privacy /></Page>;
  return game ? <Play game={game} /> : <Home missing={slug !== ""} />;
}

function Play({ game }: { game: Game }) {
  const View = views[game.slug]!;
  return (
    <>
      <header className="bar"><a href={base}>All games</a><h1>{game.title}</h1><ThemeToggle /></header>
      <main className="play"><Suspense fallback={<p>Loading…</p>}><View /></Suspense></main>
      <AdSlot slot={adSlots.game} />
    </>
  );
}

function Home({ missing }: { missing: boolean }) {
  return (
    <>
      <header className="bar home-bar"><p className="logo">Small Change</p><ThemeToggle /></header>
      <main>
        <p className="lead">{missing ? "That page isn't here. These are:" : "Tiny games for when you should be doing something else."}</p>
        <ul className="bands">
          {games.map((game) => {
            const best = readBest(game.slug);
            return <li key={game.slug} data-game={game.slug}><a href={`${base}${game.slug}/`}><Pic name={game.pic} /><strong>{game.title}</strong><span>{game.line}{best && <b> Your best: {best.text}</b>}</span></a></li>;
          })}
        </ul>
        <AdSlot slot={adSlots.home} />
      </main>
      <Footer />
    </>
  );
}

function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className="bar"><a href={base}>All games</a><h1>{title}</h1><ThemeToggle /></header>
      <main className="play">{children}</main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer>
      <p>{adsOn ? "No accounts. Ads keep the games free." : "No accounts, no adverts."} Scores stay on your device. <a href={`${base}privacy/`}>Privacy</a></p>
      <p>Made by <a href="https://abhigyanchaturvedi.vercel.app">Abhigyan Chaturvedi</a></p>
    </footer>
  );
}
