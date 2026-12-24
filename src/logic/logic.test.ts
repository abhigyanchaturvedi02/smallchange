import { describe, expect, test } from "vitest";
import { agreed, packAnswers, readAnswers } from "./answers";
import { problems, verdict } from "./auto";
import { nextPair, plural } from "./costs";
import { short } from "./money";
import { begin, market, months, mood } from "./nothing";
import { earned, offers } from "./offers";
import { seeded } from "./random";
import { canBuy, copies, fortune, interest, items } from "./spend";

test("big amounts read the Indian way", () => {
  expect([999, 150_000, 15_000_000, 1e12].map(short)).toEqual(["₹999", "₹1.5 lakh", "₹1.5 crore", "₹1 lakh crore"]);
});

describe("spend a lakh crore", () => {
  test("it can be won: the limited things alone can use up the money, and the last rupee can be spent", () => {
    expect(items.filter((i) => i.stock !== Infinity).reduce((sum, i) => sum + i.price * i.stock, 0)).toBeGreaterThan(fortune);
    expect(items[0]!.price).toBe(1);
  });
  test("a second of thinking earns over ₹2,000, and stock runs out", () => {
    expect(Math.round(interest(fortune, 1))).toBe(2220);
    const lunch = items.at(-1)!;
    expect([canBuy(lunch, {}, fortune), canBuy(lunch, { lunch: 1 }, fortune), canBuy(lunch, {}, 100)]).toEqual([1, 0, 0]);
  });
  test("the city fills up as you buy, without running out of room", () => {
    expect([0, 1, 3, 4, 12, 100_000].map((n) => copies(n, 9))).toEqual([0, 1, 3, 3, 5, 9]);
  });
});

describe("do nothing", () => {
  test("every market has a crash bad enough to scare you", () => {
    for (let seed = 0; seed < 300; seed++) {
      const values = market(seeded(seed));
      expect([values.length, values[0]]).toEqual([months + 1, begin]);
      expect(Math.max(...values.map((_, m) => mood(values, m).fear))).toBeGreaterThanOrEqual(3);
    }
  });
  test("holding on usually pays, but not always, because that's true of markets", () => {
    const ends = Array.from({ length: 1000 }, (_, seed) => market(seeded(seed)).at(-1)!);
    const beat = ends.filter((end) => end > begin * 1.06 ** 20).length;
    expect(beat).toBeGreaterThan(550);
    expect(beat).toBeLessThan(1000);
  });
});

describe("which costs more", () => {
  test("there's always a clear answer, the two things differ, and it gets closer as you go", () => {
    const random = seeded(3);
    for (let i = 0; i < 4000; i++) {
      const streak = i % 20;
      const [a, b] = nextPair(streak, random);
      const gap = Math.max(a.total, b.total) / Math.min(a.total, b.total);
      expect(a.item.id).not.toBe(b.item.id);
      expect(gap).toBeGreaterThanOrEqual(1.3);
      if (streak >= 8) expect(gap).toBeLessThanOrEqual(4);
      expect(a.count).toBeLessThanOrEqual(a.item.stock);
    }
  });
  test("things are counted in words", () => {
    const bus = items.find((i) => i.id === "bus")!;
    expect([plural({ item: bus, count: 1, total: 0 }), plural({ item: bus, count: 1000, total: 0 })]).toEqual(["City bus", "1,000 city buses"]);
  });
});

describe("playing against a friend", () => {
  test("any set of answers survives the trip through a link", () => {
    const random = seeded(6);
    for (let i = 0; i < 500; i++) {
      const count = 1 + (i % 20);
      const answers = Array.from({ length: count }, () => random() < 0.5);
      expect(readAnswers(packAnswers(answers), count)).toEqual(answers);
    }
  });
  test("a damaged link is ignored", () => {
    expect([readAnswers("", 16), readAnswers("!!!!", 16), readAnswers("aaaaa", 16), readAnswers("aaa7", 16)]).toEqual([null, null, null, null]);
  });
  test("agreement counts matching answers", () => {
    expect(agreed([true, false, true], [true, true, true])).toBe(2);
  });
});

test("every problem and offer is complete, and every ending can be reached", () => {
  expect(new Set(problems.map((p) => p.name)).size).toBe(problems.length);
  for (const p of problems) for (const text of [p.text, p.stay, p.turn, p.ahead.label, p.side.label]) expect(text.length).toBeGreaterThan(3);
  expect(new Set(Array.from({ length: problems.length + 1 }, (_, n) => verdict(n).title)).size).toBe(5);
  expect(earned(offers.map(() => false))).toBe(0);
  expect(short(earned(offers.map(() => true)))).toBe("₹701 crore");
});
