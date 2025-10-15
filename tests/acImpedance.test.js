import { describe, it, expect } from "vitest";
import { solveACImpedance } from "../src/core/solvers/acImpedance.js";

describe("AC Impedance Solver", () => {
  it("solves series resistors (pure resistive AC)", () => {
    const result = solveACImpedance({
      components: [
        { type: "resistor", value: 100 },
        { type: "resistor", value: 200 },
      ],
      topology: "series",
      frequency: 60,
      V_magnitude: 120,
      V_phase: 0,
    });

    expect(result.Z_total.magnitude).toBeCloseTo(300, 2);
    expect(result.Z_total.phaseDeg).toBeCloseTo(0, 1);
    expect(result.I.magnitude).toBeCloseTo(0.4, 4);
    expect(result.I.phaseDeg).toBeCloseTo(0, 1);
  });

  it("solves parallel resistors (pure resistive AC)", () => {
    const result = solveACImpedance({
      components: [
        { type: "resistor", value: 100 },
        { type: "resistor", value: 100 },
      ],
      topology: "parallel",
      frequency: 60,
      V_magnitude: 10,
      V_phase: 0,
    });

    expect(result.Z_total.magnitude).toBeCloseTo(50, 2);
    expect(result.I.magnitude).toBeCloseTo(0.2, 4);
  });

  it("solves series RC circuit", () => {
    const result = solveACImpedance({
      components: [
        { type: "resistor", value: 100 },
        { type: "capacitor", value: 100e-6 }, // 100 µF
      ],
      topology: "series",
      frequency: 60,
      V_magnitude: 10,
      V_phase: 0,
    });

    // Z_C = 1/(2π·60·100e-6) ≈ 26.53 Ω (capacitive, -j)
    // Z_total = 100 - j26.53
    expect(result.Z_total.re).toBeCloseTo(100, 1);
    expect(result.Z_total.im).toBeCloseTo(-26.53, 1);
    expect(result.Z_total.magnitude).toBeCloseTo(103.5, 1);
    expect(result.Z_total.phaseDeg).toBeCloseTo(-14.87, 1);

    // I = V / Z
    expect(result.I.magnitude).toBeCloseTo(0.0966, 3);
    expect(result.I.phaseDeg).toBeCloseTo(14.87, 1); // Current leads voltage in capacitive circuit
  });

  it("solves series RL circuit", () => {
    const result = solveACImpedance({
      components: [
        { type: "resistor", value: 50 },
        { type: "inductor", value: 0.1 }, // 0.1 H
      ],
      topology: "series",
      frequency: 60,
      V_magnitude: 120,
    });

    // Z_L = 2π·60·0.1 ≈ 37.7 Ω (inductive, +j)
    // Z_total = 50 + j37.7
    expect(result.Z_total.re).toBeCloseTo(50, 1);
    expect(result.Z_total.im).toBeCloseTo(37.7, 1);
    expect(result.Z_total.magnitude).toBeCloseTo(62.66, 1);
    expect(result.Z_total.phaseDeg).toBeCloseTo(37, 1);

    // I = V / Z
    expect(result.I.magnitude).toBeCloseTo(1.915, 2);
    expect(result.I.phaseDeg).toBeCloseTo(-37, 1); // Current lags voltage in inductive circuit
  });

  it("solves series RLC circuit", () => {
    const result = solveACImpedance({
      components: [
        { type: "resistor", value: 10 },
        { type: "inductor", value: 0.05 }, // 50 mH
        { type: "capacitor", value: 100e-6 }, // 100 µF
      ],
      topology: "series",
      frequency: 60,
      I_magnitude: 1.0,
      I_phase: 0,
    });

    // Z_L = 2π·60·0.05 ≈ 18.85 Ω
    // Z_C = 1/(2π·60·100e-6) ≈ 26.53 Ω
    // Z_total = 10 + j(18.85 - 26.53) = 10 - j7.68
    expect(result.Z_total.re).toBeCloseTo(10, 1);
    expect(result.Z_total.im).toBeCloseTo(-7.68, 1);
    expect(result.Z_total.magnitude).toBeCloseTo(12.62, 1);

    // V = I × Z
    expect(result.V.magnitude).toBeCloseTo(12.62, 1);
    expect(result.V.phaseDeg).toBeCloseTo(-37.5, 1);
  });

  it("solves parallel RC circuit", () => {
    const result = solveACImpedance({
      components: [
        { type: "resistor", value: 100 },
        { type: "capacitor", value: 50e-6 }, // 50 µF
      ],
      topology: "parallel",
      frequency: 60,
      V_magnitude: 10,
    });

    // Z_C = -j/(2π·60·50e-6) ≈ -j53.05
    // 1/Z_total = 1/100 + 1/(-j53.05) = 0.01 + j0.01885
    // Z_total ≈ 46.86 Ω (computed accurately)
    expect(result.Z_total.magnitude).toBeCloseTo(46.86, 1);
    expect(result.I.magnitude).toBeCloseTo(0.213, 2);
  });

  it("throws on missing components", () => {
    expect(() => {
      solveACImpedance({
        components: [],
        topology: "series",
        frequency: 60,
        V_magnitude: 10,
      });
    }).toThrow("At least one component is required");
  });

  it("throws on non-positive frequency", () => {
    expect(() => {
      solveACImpedance({
        components: [{ type: "resistor", value: 100 }],
        topology: "series",
        frequency: 0,
        V_magnitude: 10,
      });
    }).toThrow("must be positive");
  });

  it("throws on non-positive component values", () => {
    expect(() => {
      solveACImpedance({
        components: [{ type: "resistor", value: -10 }],
        topology: "series",
        frequency: 60,
        V_magnitude: 10,
      });
    }).toThrow("must be positive");
  });

  it("throws on insufficient data", () => {
    expect(() => {
      solveACImpedance({
        components: [{ type: "resistor", value: 100 }],
        topology: "series",
        frequency: 60,
      });
    }).toThrow("Insufficient data");
  });

  it("validates consistency when both V and I are given", () => {
    const result = solveACImpedance({
      components: [{ type: "resistor", value: 100 }],
      topology: "series",
      frequency: 60,
      V_magnitude: 10,
      V_phase: 0,
      I_magnitude: 0.1,
      I_phase: 0,
    });

    expect(result.V.magnitude).toBeCloseTo(10, 2);
    expect(result.I.magnitude).toBeCloseTo(0.1, 4);
  });

  it("includes solution steps", () => {
    const result = solveACImpedance({
      components: [{ type: "resistor", value: 50 }],
      topology: "series",
      frequency: 60,
      V_magnitude: 10,
    });

    expect(result.steps.length).toBeGreaterThan(0);
    expect(result.steps[0]).toContain("ω");
  });
});

