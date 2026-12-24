import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { games } from "./src/games.ts";

/** Gives every game its own page with its own title, so links and search results make sense. */
const pages = (): Plugin => ({
  name: "game-pages",
  apply: "build",
  closeBundle() {
    const html = readFileSync("dist/index.html", "utf8");
    const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    for (const game of games) {
      const page = html
        .replace(/<title>.*?<\/title>/, () => `<title>${escape(game.title)} | Small Change</title>`)
        .replace(/(name="description" content=")[^"]*/, (_, start: string) => start + escape(game.line))
        .replace(/(property="og:title" content=")[^"]*/, (_, start: string) => start + escape(game.title))
        .replace(/(property="og:description" content=")[^"]*/, (_, start: string) => start + escape(game.line));
      mkdirSync(`dist/${game.slug}`, { recursive: true });
      writeFileSync(`dist/${game.slug}/index.html`, page);
    }
    writeFileSync("dist/404.html", html.replace("<title>", '<meta name="robots" content="noindex" /><title>'));
  },
});

export default defineConfig({ base: "/smallchange/", plugins: [react(), pages()] });
