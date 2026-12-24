import type { Picture } from "./art";

export interface Game {
  slug: string;
  title: string;
  line: string;
  pic: Picture;
}
export const games: Game[] = [
  { slug: "spend", title: "Spend a lakh crore", line: "Your great-aunt left you ₹1,00,000 crore. Buy things until it's gone.", pic: "aunt" },
  { slug: "auto", title: "The auto problem", line: "A runaway auto-rickshaw, two roads and one handle. Sixteen terrible choices.", pic: "auto" },
  { slug: "offers", title: "Would you take it?", line: "₹5 crore, but your phone is stuck at 11% for ever.", pic: "cash" },
  { slug: "costs", title: "Which costs more?", line: "A thousand scooters or one kilometre of road? Pick until you're wrong.", pic: "road" },
  { slug: "nothing", title: "Do nothing", line: "You own shares for 20 years. There's one button. Don't press it.", pic: "button" },
];
