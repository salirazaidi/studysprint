import { describe, expect, it } from "vitest";
import { textOrEmpty, validateText } from "./validation";

describe("validateText", () => {
  it("accepts a normal value and returns it", () => {
    expect(validateText("What is 2 + 2?")).toEqual({
      ok: true,
      value: "What is 2 + 2?",
    });
  });

  it("trims leading and trailing whitespace from the returned value", () => {
    expect(validateText("  four \n")).toEqual({ ok: true, value: "four" });
  });

  it("rejects empty and whitespace-only input as required", () => {
    const expected = { ok: false, error: "Front is required" };
    expect(validateText("", "Front")).toEqual(expected);
    expect(validateText("   \t\n", "Front")).toEqual(expected);
  });

  it("uses a generic label when none is given", () => {
    expect(validateText("")).toEqual({ ok: false, error: "Value is required" });
  });

  it("accepts exactly 200 characters", () => {
    const text = "a".repeat(200);
    expect(validateText(text)).toEqual({ ok: true, value: text });
  });

  it("rejects 201 characters as too long", () => {
    expect(validateText("a".repeat(201), "Back")).toEqual({
      ok: false,
      error: "Back must be 200 characters or fewer",
    });
  });

  it("treats non-string input as missing instead of throwing", () => {
    const file = new File(["x"], "x.txt");
    for (const input of [null, undefined, 42, {}, file]) {
      expect(validateText(input, "Front")).toEqual({
        ok: false,
        error: "Front is required",
      });
    }
  });

  it("measures length after trimming", () => {
    const text = "a".repeat(200);
    expect(validateText(`   ${text}   `)).toEqual({ ok: true, value: text });
  });
});

describe("textOrEmpty", () => {
  it("returns a string as it is, without trimming", () => {
    expect(textOrEmpty("  hi ")).toBe("  hi ");
  });

  it("returns an empty string for anything that is not a string", () => {
    const file = new File(["x"], "x.txt");
    for (const input of [null, undefined, 42, {}, file]) {
      expect(textOrEmpty(input)).toBe("");
    }
  });
});
