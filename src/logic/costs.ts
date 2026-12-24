import { pick, type Random } from "./random";
import { items, type Item } from "./spend";

export interface Side {
  item: Item;
  count: number;
  total: number;
}
export type Pair = [Side, Side];
const counts = [1, 1, 1, 2, 5, 10, 50, 100, 500, 1000];
const choices = items.filter((item) => item.id !== "toffee");

/** Two different things whose totals are far enough apart to be fair, and closer the longer you last. */
export function nextPair(streak: number, random: Random): Pair {
  const [near, far] = streak < 3 ? [2.5, 40] : streak < 8 ? [1.7, 9] : [1.3, 4];
  for (;;) {
    const make = (): Side => {
      const item = pick(choices, random);
      const count = Math.min(item.stock, pick(counts, random));
      return { item, count, total: item.price * count };
    };
    const [a, b] = [make(), make()];
    const gap = Math.max(a.total, b.total) / Math.min(a.total, b.total);
    // Something must be plural on at least one side, or the answer never surprises anyone.
    if (a.item !== b.item && gap >= near && gap <= far) return [a, b];
  }
}
export const plural = ({ item, count }: Side) => {
  if (count === 1) return item.name;
  const names: Partial<Record<Item["id"], string>> = { chai: "cups of chai", ticket: "film tickets", cycle: "bicycles", year: "years of one city person's spending", scooter: "scooters", car: "small cars", bus: "city buses", flat: "three-bedroom flats", road: "kilometres of expressway", train: "express trains", metro: "kilometres of metro line", jet: "private jets", moon: "missions to the Moon", stadium: "cricket stadiums", airport: "airports" };
  return `${count.toLocaleString("en-IN")} ${names[item.id] ?? item.name}`;
};
