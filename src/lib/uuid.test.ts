import { describe, expect, it } from "vitest";
import { isUuid } from "./uuid";

describe("isUuid", () => {
  it("accepts a standard uuid, in either case", () => {
    expect(isUuid("3f2b8c1e-9a4d-4e6b-8c2a-1d5f7e9a0b3c")).toBe(true);
    expect(isUuid("3F2B8C1E-9A4D-4E6B-8C2A-1D5F7E9A0B3C")).toBe(true);
  });

  it("rejects text that is not a uuid", () => {
    expect(isUuid("abc")).toBe(false);
    expect(isUuid("")).toBe(false);
    expect(isUuid("3f2b8c1e-9a4d-4e6b-8c2a-1d5f7e9a0b3")).toBe(false);
    expect(isUuid("3f2b8c1e-9a4d-4e6b-8c2a-1d5f7e9a0b3c-extra")).toBe(false);
    expect(isUuid("3f2b8c1e9a4d4e6b8c2a1d5f7e9a0b3c")).toBe(false);
  });
});
