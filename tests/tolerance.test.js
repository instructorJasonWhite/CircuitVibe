import { describe, it, expect } from "vitest";
import {
  approxEqual,
  wrapPhase,
  approxEqualPhase,
  assertFinite,
  assertPositive,
  assertNonNegative,
} from "../src/core/tolerance.js";

describe("Tolerance utilities", () => {
  it("checks approximate equality", () => {
    expect(approxEqual(1.0001, 1.0002, 1e-3)).toBe(true);
    expect(approxEqual(1.0, 1.01, 1e-3)).toBe(false);
  });

  it("wraps phase angles", () => {
    expect(wrapPhase(0)).toBe(0);
    expect(wrapPhase(180)).toBe(180);
    expect(wrapPhase(181)).toBe(-179);
    expect(wrapPhase(-180)).toBe(180);
    expect(wrapPhase(-181)).toBe(179);
    expect(wrapPhase(360)).toBe(0);
  });

  it("checks approximate phase equality", () => {
    expect(approxEqualPhase(0, 360)).toBe(true);
    expect(approxEqualPhase(179, -179, 2)).toBe(true); // 2° diff, needs 2° tolerance
    expect(approxEqualPhase(0, 2, 1)).toBe(false);
  });

  it("asserts finite numbers", () => {
    expect(() => assertFinite(42)).not.toThrow();
    expect(() => assertFinite(Infinity)).toThrow("must be a finite number");
    expect(() => assertFinite(NaN)).toThrow("must be a finite number");
  });

  it("asserts positive numbers", () => {
    expect(() => assertPositive(5)).not.toThrow();
    expect(() => assertPositive(0)).toThrow("must be positive");
    expect(() => assertPositive(-1)).toThrow("must be positive");
  });

  it("asserts non-negative numbers", () => {
    expect(() => assertNonNegative(0)).not.toThrow();
    expect(() => assertNonNegative(5)).not.toThrow();
    expect(() => assertNonNegative(-1)).toThrow("must be non-negative");
  });
});

