import { describe, it, expect } from "vitest";
import { solveDCParallel } from "../src/core/solvers/dcParallel.js";

describe("DC Parallel Solver", () => {
  it("solves with V and resistances given", () => {
    const result = solveDCParallel({
      resistances: [100, 100],
      V: 10,
    });
    expect(result.R_total).toBeCloseTo(50, 3);
    expect(result.V).toBe(10);
    expect(result.I_total).toBeCloseTo(0.2, 6);
    expect(result.currents[0]).toBeCloseTo(0.1, 6);
    expect(result.currents[1]).toBeCloseTo(0.1, 6);
  });

  it("solves with I_total and resistances given", () => {
    const result = solveDCParallel({
      resistances: [10, 10, 10],
      I_total: 1.5,
    });
    // R_total = 1 / (1/10 + 1/10 + 1/10) = 10/3
    expect(result.R_total).toBeCloseTo(10 / 3, 3);
    expect(result.I_total).toBe(1.5);
    expect(result.V).toBeCloseTo(5, 3);
    expect(result.currents[0]).toBeCloseTo(0.5, 6);
  });

  it("validates consistency when both V and I_total are given", () => {
    const result = solveDCParallel({
      resistances: [100],
      V: 10,
      I_total: 0.1,
    });
    expect(result.V).toBe(10);
    expect(result.I_total).toBe(0.1);
  });

  it("throws on inconsistent V and I_total", () => {
    expect(() => {
      solveDCParallel({
        resistances: [100],
        V: 10,
        I_total: 0.2, // should be 0.1
      });
    }).toThrow("Inconsistent values");
  });

  it("throws on missing inputs", () => {
    expect(() => {
      solveDCParallel({ resistances: [100] });
    }).toThrow("Insufficient data");
  });

  it("throws on non-positive resistances", () => {
    expect(() => {
      solveDCParallel({ resistances: [100, 0], V: 10 });
    }).toThrow("must be positive");
  });

  it("throws on empty resistances array", () => {
    expect(() => {
      solveDCParallel({ resistances: [], V: 10 });
    }).toThrow("At least one resistor is required");
  });

  it("includes solution steps", () => {
    const result = solveDCParallel({
      resistances: [50, 50],
      V: 10,
    });
    expect(result.steps.length).toBeGreaterThan(0);
    expect(result.steps[0]).toContain("1/R_total");
  });

  it("handles unequal parallel resistances", () => {
    const result = solveDCParallel({
      resistances: [100, 200, 300],
      V: 12,
    });
    // 1/R_total = 1/100 + 1/200 + 1/300 = (6+3+2)/600 = 11/600
    // R_total ≈ 54.545
    expect(result.R_total).toBeCloseTo(54.545, 2);
    expect(result.I_total).toBeCloseTo(12 / 54.545, 4);
    expect(result.currents[0]).toBeCloseTo(0.12, 4);
    expect(result.currents[1]).toBeCloseTo(0.06, 4);
    expect(result.currents[2]).toBeCloseTo(0.04, 4);
  });
});

