import { describe, it, expect } from "vitest";
import { solveDCSeries } from "../src/core/solvers/dcSeries.js";

describe("DC Series Solver", () => {
  it("solves with V_total and resistances given", () => {
    const result = solveDCSeries({
      resistances: [100, 200],
      V_total: 12,
    });
    expect(result.R_total).toBe(300);
    expect(result.V_total).toBe(12);
    expect(result.I).toBeCloseTo(0.04, 6);
    expect(result.voltages[0]).toBeCloseTo(4, 3);
    expect(result.voltages[1]).toBeCloseTo(8, 3);
  });

  it("solves with I and resistances given", () => {
    const result = solveDCSeries({
      resistances: [10, 20, 30],
      I: 0.5,
    });
    expect(result.R_total).toBe(60);
    expect(result.I).toBe(0.5);
    expect(result.V_total).toBeCloseTo(30, 3);
    expect(result.voltages).toEqual([5, 10, 15]);
  });

  it("validates consistency when both V_total and I are given", () => {
    const result = solveDCSeries({
      resistances: [100],
      V_total: 10,
      I: 0.1,
    });
    expect(result.V_total).toBe(10);
    expect(result.I).toBe(0.1);
  });

  it("throws on inconsistent V_total and I", () => {
    expect(() => {
      solveDCSeries({
        resistances: [100],
        V_total: 10,
        I: 0.2, // should be 0.1
      });
    }).toThrow("Inconsistent values");
  });

  it("throws on missing inputs", () => {
    expect(() => {
      solveDCSeries({ resistances: [100] });
    }).toThrow("Insufficient data");
  });

  it("throws on non-positive resistances", () => {
    expect(() => {
      solveDCSeries({ resistances: [100, 0], V_total: 10 });
    }).toThrow("must be positive");

    expect(() => {
      solveDCSeries({ resistances: [-10], V_total: 10 });
    }).toThrow("must be positive");
  });

  it("throws on empty resistances array", () => {
    expect(() => {
      solveDCSeries({ resistances: [], V_total: 10 });
    }).toThrow("At least one resistor is required");
  });

  it("includes solution steps", () => {
    const result = solveDCSeries({
      resistances: [50, 150],
      V_total: 20,
    });
    expect(result.steps.length).toBeGreaterThan(0);
    expect(result.steps[0]).toContain("R_total");
  });
});

