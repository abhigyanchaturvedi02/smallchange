import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { adClient } from "./src/ads.ts";
import { games } from "./src/games.ts";

const site = "https://abhigyanchaturvedi02.github.io/smallchange/";
const author = {
  "@type": "Person",
  name: "Abhigyan Chaturvedi",
  url: "https://abhigyanchaturvedi.vercel.app/",
  sameAs: ["https://github.com/abhigyanchaturvedi02", "https://www.linkedin.com/in/abhigyan-chaturvedi02/", "https://www.fiverr.com/abhigyanchat510"],
};

/** Gives every game its own page with its own title, so links and search results make sense, and lists them in a sitemap. */
const pages = (): Plugin => ({
  name: "game-pages",
  apply: "build",
  closeBundle() {
    const html = readFileSync("dist/index.html", "utf8");
    const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
    for (const game of games) {
      const url = `${site}${game.slug}/`;
      const schema = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "VideoGame",
        name: game.title,
        description: game.line,
        url,
        image: `${site}card.png`,
        genre: "Casual",
        gamePlatform: "Web browser",
        applicationCategory: "Game",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        inLanguage: "en-IN",
        isPartOf: { "@type": "WebSite", name: "Small Change", url: site },
        author,
      }).replaceAll("<", "\\u003c");
      const page = html
        .replace(/<title>.*?<\/title>/, () => `<title>${escape(game.title)} | Small Change</title>`)
        .replace(/(name="description" content=")[^"]*/, (_, start: string) => start + escape(game.line))
        .replace(/(property="og:title" content=")[^"]*/, (_, start: string) => start + escape(game.title))
        .replace(/(property="og:description" content=")[^"]*/, (_, start: string) => start + escape(game.line))
        .replace(/(rel="canonical" href=")[^"]*/, (_, start: string) => start + url)
        .replace(/(property="og:url" content=")[^"]*/, (_, start: string) => start + url)
        .replace(/(<script type="application\/ld\+json" id="schema">)[\s\S]*?(<\/script>)/, (_, open: string, close: string) => open + schema + close);
      mkdirSync(`dist/${game.slug}`, { recursive: true });
      writeFileSync(`dist/${game.slug}/index.html`, page);
    }
    const privacy = `${site}privacy/`;
    mkdirSync("dist/privacy", { recursive: true });
    writeFileSync(
      "dist/privacy/index.html",
      html
        .replace(/<title>.*?<\/title>/, () => "<title>Privacy | Small Change</title>")
        .replace(/(name="description" content=")[^"]*/, (_, start: string) => start + "What Small Change keeps on your device, and how its adverts work.")
        .replace(/(property="og:title" content=")[^"]*/, (_, start: string) => start + "Privacy")
        .replace(/(property="og:description" content=")[^"]*/, (_, start: string) => start + "What Small Change keeps on your device, and how its adverts work.")
        .replace(/(rel="canonical" href=")[^"]*/, (_, start: string) => start + privacy)
        .replace(/(property="og:url" content=")[^"]*/, (_, start: string) => start + privacy)
        .replace(/\s*<script type="application\/ld\+json" id="schema">[\s\S]*?<\/script>/, ""),
    );
    writeFileSync("dist/404.html", html.replace(/\s*<link rel="canonical"[^>]*>/, "").replace("<title>", '<meta name="robots" content="noindex" /><title>'));
    const urls = [site, ...games.map((game) => `${site}${game.slug}/`), privacy];
    writeFileSync(
      "dist/sitemap.xml",
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join("\n")}\n</urlset>\n`,
    );
  },
});

/** Adds Google's AdSense tag to every page once a publisher ID is set in src/ads.ts. Until then it adds nothing. */
const adsense = (): Plugin => ({
  name: "adsense",
  transformIndexHtml() {
    if (!/^ca-pub-\d{10,20}$/.test(adClient)) {
      if (adClient) throw new Error(`adClient in src/ads.ts should look like ca-pub-1234567890123456, not ${adClient}`);
      return [];
    }
    return [
      { tag: "meta", attrs: { name: "google-adsense-account", content: adClient }, injectTo: "head" },
      { tag: "script", attrs: { async: true, src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`, crossorigin: "anonymous" }, injectTo: "head" },
    ];
  },
});

export default defineConfig({ base: "/smallchange/", plugins: [react(), pages(), adsense()] });
