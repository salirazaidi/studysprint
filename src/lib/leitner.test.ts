import { describe, expect, it } from "vitest";
import { countByBox, nextBox, orderForStudy } from "./leitner";

describe("nextBox", () => {
  it("moves a card up one box on a correct answer", () => {
    expect(nextBox(1, true)).toBe(2);
    expect(nextBox(2, true)).toBe(3);
    expect(nextBox(3, true)).toBe(4);
    expect(nextBox(4, true)).toBe(5);
  });

  it("keeps a card in box 5 on a correct answer", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a card back to box 1 on a wrong answer, from any box", () => {
    for (const box of [1, 2, 3, 4, 5]) {
      expect(nextBox(box, false)).toBe(1);
    }
  });
});

const card = (id: string, box: number, created_at: string) => ({
  id,
  box,
  created_at,
});

describe("orderForStudy", () => {
  it("puts cards in lower boxes first", () => {
    const cards = [
      card("a", 3, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-02T00:00:00Z"),
      card("c", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["b", "c", "a"]);
  });

  it("puts the oldest card first within the same box", () => {
    const cards = [
      card("new", 2, "2026-03-01T00:00:00Z"),
      card("old", 2, "2026-01-01T00:00:00Z"),
      card("mid", 2, "2026-02-01T00:00:00Z"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["old", "mid", "new"]);
  });

  it("compares timestamps by instant, not by text, across UTC offsets", () => {
    const cards = [
      // 11:00 UTC: the later instant, though its text sorts first
      card("later", 1, "2026-01-01T09:00:00-02:00"),
      // 10:30 UTC: the earlier instant
      card("earlier", 1, "2026-01-01T10:30:00Z"),
    ];
    expect(orderForStudy(cards).map((c) => c.id)).toEqual(["earlier", "later"]);
  });

  it("returns an empty list for an empty deck", () => {
    expect(orderForStudy([])).toEqual([]);
  });

  it("returns a new list and leaves the input untouched", () => {
    const cards = [
      card("a", 3, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-02T00:00:00Z"),
    ];
    const result = orderForStudy(cards);
    expect(result).not.toBe(cards);
    expect(cards.map((c) => c.id)).toEqual(["a", "b"]);
  });
});

describe("countByBox", () => {
  it("returns five zeros for an empty deck", () => {
    expect(countByBox([])).toEqual([0, 0, 0, 0, 0]);
  });

  it("counts cards per box, with box 1 first", () => {
    const cards = [{ box: 1 }, { box: 1 }, { box: 3 }, { box: 5 }, { box: 1 }];
    expect(countByBox(cards)).toEqual([3, 0, 1, 0, 1]);
  });

  it("leaves a card with a box outside 1 to 5 out of the counts", () => {
    expect(countByBox([{ box: 0 }, { box: 6 }, { box: 2 }])).toEqual([0, 1, 0, 0, 0]);
  });
});
