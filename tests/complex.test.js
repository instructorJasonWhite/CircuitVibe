import { describe, it, expect } from "vitest";
import {
  complex,
  fromPolar,
  magnitude,
  phaseDeg,
  add,
  subtract,
  multiply,
  divide,
  reciprocal,
  scale,
  approxEqual,
} from "../src/core/math/complex.js";

describe("Complex number utilities", () => {
  it("creates complex numbers", () => {
    const z = complex(3, 4);
    expect(z.re).toBe(3);
    expect(z.im).toBe(4);
  });

  it("converts from polar form", () => {
    const z = fromPolar(5, 0); // 5∠0°
    expect(z.re).toBeCloseTo(5, 6);
    expect(z.im).toBeCloseTo(0, 6);

    const z2 = fromPolar(1, 90); // 1∠90°
    expect(z2.re).toBeCloseTo(0, 6);
    expect(z2.im).toBeCloseTo(1, 6);
  });

  it("computes magnitude", () => {
    const z = complex(3, 4);
    expect(magnitude(z)).toBeCloseTo(5, 6);
  });

  it("computes phase in degrees", () => {
    const z = complex(1, 1);
    expect(phaseDeg(z)).toBeCloseTo(45, 2);

    const z2 = complex(0, 1);
    expect(phaseDeg(z2)).toBeCloseTo(90, 2);

    const z3 = complex(-1, 0);
    expect(phaseDeg(z3)).toBeCloseTo(180, 2);
  });

  it("adds complex numbers", () => {
    const a = complex(1, 2);
    const b = complex(3, 4);
    const c = add(a, b);
    expect(c.re).toBe(4);
    expect(c.im).toBe(6);
  });

  it("subtracts complex numbers", () => {
    const a = complex(5, 7);
    const b = complex(2, 3);
    const c = subtract(a, b);
    expect(c.re).toBe(3);
    expect(c.im).toBe(4);
  });

  it("multiplies complex numbers", () => {
    const a = complex(1, 2);
    const b = complex(3, 4);
    const c = multiply(a, b);
    // (1+2i)(3+4i) = 3 + 4i + 6i + 8i² = 3 + 10i - 8 = -5 + 10i
    expect(c.re).toBe(-5);
    expect(c.im).toBe(10);
  });

  it("divides complex numbers", () => {
    const a = complex(2, 4);
    const b = complex(1, 1);
    const c = divide(a, b);
    // (2+4i)/(1+1i) = (2+4i)(1-i)/2 = (2-2i+4i-4i²)/2 = (6+2i)/2 = 3+i
    expect(c.re).toBeCloseTo(3, 6);
    expect(c.im).toBeCloseTo(1, 6);
  });

  it("throws on division by zero", () => {
    const a = complex(1, 2);
    const b = complex(0, 0);
    expect(() => divide(a, b)).toThrow("Division by zero");
  });

  it("computes reciprocal", () => {
    const z = complex(0, 1); // i
    const inv = reciprocal(z);
    // 1/i = -i
    expect(inv.re).toBeCloseTo(0, 6);
    expect(inv.im).toBeCloseTo(-1, 6);
  });

  it("scales complex numbers", () => {
    const z = complex(2, 3);
    const scaled = scale(z, 2.5);
    expect(scaled.re).toBe(5);
    expect(scaled.im).toBe(7.5);
  });

  it("checks approximate equality", () => {
    const a = complex(1.0000001, 2.0000002);
    const b = complex(1, 2);
    expect(approxEqual(a, b, 1e-5)).toBe(true);
    expect(approxEqual(a, b, 1e-9)).toBe(false);
  });
});

