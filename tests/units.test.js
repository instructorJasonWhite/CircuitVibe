import { describe, it, expect } from "vitest";
import {
  parseUnit,
  toSI,
  fromSI,
  normalize,
  sameBaseUnit,
  formatWithPrefix,
} from "../src/core/units.js";

describe("Unit utilities", () => {
  it("parses SI prefixes", () => {
    const kV = parseUnit("kV");
    expect(kV.prefix).toBe("k");
    expect(kV.base).toBe("V");
    expect(kV.multiplier).toBe(1e3);

    const mA = parseUnit("mA");
    expect(mA.prefix).toBe("m");
    expect(mA.base).toBe("A");
    expect(mA.multiplier).toBe(1e-3);

    const uF = parseUnit("µF");
    expect(uF.prefix).toBe("µ");
    expect(uF.base).toBe("F");
    expect(uF.multiplier).toBe(1e-6);
  });

  it("converts to SI", () => {
    expect(toSI(5, "kV")).toBe(5000);
    expect(toSI(100, "mA")).toBeCloseTo(0.1, 6);
    expect(toSI(10, "µF")).toBeCloseTo(10e-6, 12);
  });

  it("converts from SI", () => {
    expect(fromSI(5000, "kV")).toBe(5);
    expect(fromSI(0.1, "mA")).toBeCloseTo(100, 6);
  });

  it("normalizes quantities", () => {
    const q = { value: 12, unit: "kV" };
    const norm = normalize(q);
    expect(norm.value).toBe(12000);
    expect(norm.unit).toBe("V");
  });

  it("checks same base unit", () => {
    expect(sameBaseUnit("kV", "mV")).toBe(true);
    expect(sameBaseUnit("V", "A")).toBe(false);
    expect(sameBaseUnit("µF", "F")).toBe(true);
  });

  it("formats with appropriate prefix", () => {
    const result = formatWithPrefix(5000, "V");
    expect(result).toMatch(/5\.00\s+kV/);

    const result2 = formatWithPrefix(0.001, "A");
    expect(result2).toMatch(/1\.00\s+mA/);
  });
});

