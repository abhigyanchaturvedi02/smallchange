import type { Picture } from "../art";

export const fortune = 1_000_000_000_000;
const crore = 10_000_000;
const lakh = 100_000;

export interface Item {
  id: Picture;
  name: string;
  price: number;
  stock: number;
}
/** Prices are rounded. The README says which come from published figures. */
export const items: Item[] = [
  { id: "toffee", name: "Toffee", price: 1, stock: Infinity },
  { id: "chai", name: "Cup of chai", price: 15, stock: Infinity },
  { id: "ticket", name: "Film ticket", price: 300, stock: Infinity },
  { id: "cycle", name: "Bicycle", price: 8_000, stock: 1_000_000 },
  { id: "year", name: "A year of one city person's spending", price: 84_000, stock: 1_000_000 },
  { id: "scooter", name: "Scooter", price: lakh, stock: 100_000 },
  { id: "car", name: "Small car", price: 6 * lakh, stock: 100_000 },
  { id: "bus", name: "City bus", price: crore, stock: 10_000 },
  { id: "flat", name: "Three-bedroom flat", price: 1.5 * crore, stock: 5_000 },
  { id: "road", name: "Kilometre of expressway", price: 79 * crore, stock: 100 },
  { id: "train", name: "Express train", price: 115 * crore, stock: 60 },
  { id: "metro", name: "Kilometre of metro line", price: 327 * crore, stock: 50 },
  { id: "jet", name: "Private jet", price: 500 * crore, stock: 10 },
  { id: "moon", name: "Mission to the Moon", price: 615 * crore, stock: 3 },
  { id: "stadium", name: "Cricket stadium", price: 800 * crore, stock: 5 },
  { id: "airport", name: "Airport", price: 10_000 * crore, stock: 2 },
  { id: "lunch", name: "Lunch for everyone in India", price: 14_600 * crore, stock: 1 },
];

export const rate = 0.07;
const secondsInYear = 31_536_000;
/** What the balance earns while you make up your mind. */
export const interest = (balance: number, seconds: number) => (balance * rate * seconds) / secondsInYear;

export type Basket = Record<string, number>;
export const canBuy = (item: Item, basket: Basket, balance: number) => Math.max(0, Math.min(Math.floor(balance / item.price), item.stock - (basket[item.id] ?? 0)));

/** How many copies to draw: every one up to three, then slowly more. */
export const copies = (bought: number, room: number) => Math.min(room, bought <= 3 ? bought : 3 + Math.floor(Math.log2(bought / 3)));
