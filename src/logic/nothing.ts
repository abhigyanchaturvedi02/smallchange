import { between, normal, type Random } from "./random";

export const months = 240;
export const begin = 100_000;

/** Twenty years of an invented market: steady growth, bad months, and two real crashes. */
export function market(random: Random): number[] {
  const crashes = [Math.floor(between(30, 80, random)), Math.floor(between(125, 185, random))];
  const values = [begin];
  for (let month = 1; month <= months; month++) {
    const falling = crashes.some((start) => month >= start && month < start + 6);
    const healing = crashes.some((start) => month >= start + 6 && month < start + 24);
    const drift = falling ? -0.095 : healing ? 0.026 : 0.0095;
    values.push(Math.max(1000, values.at(-1)! * Math.exp(drift + 0.034 * normal(random))));
  }
  return values;
}

export interface Mood {
  headline: string;
  button: string;
  /** 0 is calm and 4 is begging. */
  fear: number;
}
const calm = ["Markets drift higher", "Quiet day, analysts bored", "Nothing happened again", "Fund manager takes a nap", "Shares up slightly, nobody sure why"];
const greedy = ["Your neighbour doubled his money", "New record high", "“This time it's different,” says man", "Taxi driver shares stock tip", "Everyone at the party is rich"];
const worry = ["Is this the top?", "Shares slip for a third week", "Expert says sell. Another says buy.", "Your cousin has moved everything to gold"];
const scared = ["MARKETS TUMBLE", "Worst week in years", "“I warned everyone,” says man who warns everyone", "Savings wiped out, says headline"];
const panic = ["IT'S ALL OVER", "EVERYTHING IS RED", "SELL WHILE YOU STILL CAN", "Newspaper prints only the word NO"];

/** What the news and the button say, from how far the value has dropped from its best. */
export function mood(values: number[], month: number): Mood {
  const now = values[month]!;
  const peak = Math.max(...values.slice(0, month + 1));
  const drop = 1 - now / peak;
  const say = (list: string[]) => list[Math.floor(month / 9) % list.length]!;
  if (drop > 0.35) return { headline: say(panic), button: "SELL! PLEASE!", fear: 4 };
  if (drop > 0.2) return { headline: say(scared), button: "Sell now?!", fear: 3 };
  if (drop > 0.08) return { headline: say(worry), button: "Maybe sell?", fear: 2 };
  const rise = month >= 12 ? now / values[month - 12]! : 1;
  return rise > 1.22 ? { headline: say(greedy), button: "Take the profit?", fear: 1 } : { headline: say(calm), button: "Sell", fear: 0 };
}
