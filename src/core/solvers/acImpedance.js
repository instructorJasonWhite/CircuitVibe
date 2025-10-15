/**
 * AC Impedance Solver (Steady-State Sinusoidal Analysis)
 * 
 * Handles R, RC, RL, and RLC circuits using phasor algebra.
 * 
 * Impedances:
 * - Z_R = R (real)
 * - Z_C = 1/(jωC) = -j/(ωC)
 * - Z_L = jωL
 * 
 * All values in SI units (V, A, Ω, F, H, Hz).
 */

import {
  complex,
  add,
  multiply,
  divide,
  reciprocal,
  magnitude,
  phaseDeg,
} from "../math/complex.js";
import { assertPositive } from "../tolerance.js";

/**
 * @typedef {"resistor" | "capacitor" | "inductor"} ComponentType
 */

/**
 * @typedef {Object} Component
 * @property {ComponentType} type
 * @property {number} value - R in ohms, C in farads, L in henries
 */

/**
 * @typedef {"series" | "parallel"} Topology
 */

/**
 * @typedef {Object} ACImpedanceInput
 * @property {Component[]} components
 * @property {Topology} topology
 * @property {number} frequency - Frequency in Hz
 * @property {number} [V_magnitude] - Voltage magnitude (optional)
 * @property {number} [V_phase] - Voltage phase in degrees (optional)
 * @property {number} [I_magnitude] - Current magnitude (optional)
 * @property {number} [I_phase] - Current phase in degrees (optional)
 */

/**
 * @typedef {Object} ACImpedanceResult
 * @property {Object} Z_total - Total impedance {re, im, magnitude, phaseDeg}
 * @property {Object} V - Voltage {magnitude, phaseDeg, re, im}
 * @property {Object} I - Current {magnitude, phaseDeg, re, im}
 * @property {string[]} steps - Human-readable solution steps
 */

/**
 * Compute impedance for a single component at given angular frequency.
 * @param {Component} comp
 * @param {number} omega - Angular frequency (rad/s)
 * @returns {{re: number, im: number}}
 */
function componentImpedance(comp, omega) {
  const { type, value } = comp;
  assertPositive(value, `${type} value`);

  switch (type) {
    case "resistor":
      return complex(value, 0); // Z_R = R
    case "capacitor": {
      // Z_C = 1/(jωC) = -j/(ωC)
      const Xc = 1 / (omega * value);
      return complex(0, -Xc);
    }
    case "inductor": {
      // Z_L = jωL
      const Xl = omega * value;
      return complex(0, Xl);
    }
    default:
      throw new Error(`Unknown component type: ${type}`);
  }
}

/**
 * Solve an AC impedance circuit.
 * 
 * Given components, topology, frequency, and voltage/current phasor info, compute the rest.
 * 
 * @param {ACImpedanceInput} input
 * @returns {ACImpedanceResult}
 * @throws {Error} If inputs are invalid or insufficient
 */
export function solveACImpedance(input) {
  const { components, topology, frequency, V_magnitude, V_phase, I_magnitude, I_phase } = input;
  const steps = [];

  // Validate inputs
  if (!components || components.length === 0) {
    throw new Error("At least one component is required");
  }
  assertPositive(frequency, "frequency");

  const omega = 2 * Math.PI * frequency;
  steps.push(`ω = 2πf = 2π × ${frequency.toFixed(2)} = ${omega.toFixed(3)} rad/s`);

  // Compute individual impedances
  const impedances = components.map((comp) => componentImpedance(comp, omega));
  steps.push("Individual impedances:");
  components.forEach((comp, i) => {
    const Z = impedances[i];
    const mag = magnitude(Z);
    const phase = phaseDeg(Z);
    steps.push(
      `  Z[${i}] (${comp.type}, ${comp.value}): ${Z.re.toFixed(3)} ${Z.im >= 0 ? "+" : ""}${Z.im.toFixed(3)}j Ω = ${mag.toFixed(3)}∠${phase.toFixed(1)}°`
    );
  });

  // Combine impedances based on topology
  let Z_total;
  if (topology === "series") {
    Z_total = impedances.reduce((sum, Z) => add(sum, Z), complex(0, 0));
    steps.push(`Series: Z_total = ${impedances.map((_, i) => `Z[${i}]`).join(" + ")}`);
  } else if (topology === "parallel") {
    const reciprocalSum = impedances.reduce((sum, Z) => add(sum, reciprocal(Z)), complex(0, 0));
    Z_total = reciprocal(reciprocalSum);
    steps.push(`Parallel: 1/Z_total = ${impedances.map((_, i) => `1/Z[${i}]`).join(" + ")}`);
  } else {
    throw new Error(`Unknown topology: ${topology}`);
  }

  const Z_mag = magnitude(Z_total);
  const Z_phase = phaseDeg(Z_total);
  steps.push(
    `Z_total = ${Z_total.re.toFixed(3)} ${Z_total.im >= 0 ? "+" : ""}${Z_total.im.toFixed(3)}j Ω = ${Z_mag.toFixed(3)}∠${Z_phase.toFixed(1)}°`
  );

  // Determine voltage and current phasors
  let V_phasor;
  let I_phasor;

  if (V_magnitude !== undefined && I_magnitude !== undefined) {
    // Both given: validate consistency
    assertPositive(V_magnitude, "V_magnitude");
    assertPositive(I_magnitude, "I_magnitude");
    const V_phaseVal = V_phase !== undefined ? V_phase : 0;
    const I_phaseVal = I_phase !== undefined ? I_phase : 0;

    V_phasor = { magnitude: V_magnitude, phaseDeg: V_phaseVal };
    I_phasor = { magnitude: I_magnitude, phaseDeg: I_phaseVal };

    // Check V = I·Z
    const I_complex = complex(I_magnitude * Math.cos((I_phaseVal * Math.PI) / 180), I_magnitude * Math.sin((I_phaseVal * Math.PI) / 180));
    const V_check = multiply(I_complex, Z_total);
    const V_check_mag = magnitude(V_check);
    if (Math.abs(V_check_mag - V_magnitude) > 0.01 * V_magnitude) {
      throw new Error(
        `Inconsistent values: V_magnitude=${V_magnitude}, I_magnitude=${I_magnitude}, Z_total=${Z_mag} (expected V≈${V_check_mag.toFixed(3)})`
      );
    }
    steps.push(`Given: V = ${V_magnitude.toFixed(3)}∠${V_phaseVal.toFixed(1)}° V, I = ${I_magnitude.toFixed(6)}∠${I_phaseVal.toFixed(1)}° A`);
  } else if (V_magnitude !== undefined) {
    // Voltage given, compute current
    assertPositive(V_magnitude, "V_magnitude");
    const V_phaseVal = V_phase !== undefined ? V_phase : 0;
    V_phasor = { magnitude: V_magnitude, phaseDeg: V_phaseVal };

    const V_complex = complex(
      V_magnitude * Math.cos((V_phaseVal * Math.PI) / 180),
      V_magnitude * Math.sin((V_phaseVal * Math.PI) / 180)
    );
    const I_complex = divide(V_complex, Z_total);
    const I_mag = magnitude(I_complex);
    const I_ph = phaseDeg(I_complex);
    I_phasor = { magnitude: I_mag, phaseDeg: I_ph };

    steps.push(`Given: V = ${V_magnitude.toFixed(3)}∠${V_phaseVal.toFixed(1)}° V`);
    steps.push(`I = V / Z_total = ${I_mag.toFixed(6)}∠${I_ph.toFixed(1)}° A`);
  } else if (I_magnitude !== undefined) {
    // Current given, compute voltage
    assertPositive(I_magnitude, "I_magnitude");
    const I_phaseVal = I_phase !== undefined ? I_phase : 0;
    I_phasor = { magnitude: I_magnitude, phaseDeg: I_phaseVal };

    const I_complex = complex(
      I_magnitude * Math.cos((I_phaseVal * Math.PI) / 180),
      I_magnitude * Math.sin((I_phaseVal * Math.PI) / 180)
    );
    const V_complex = multiply(I_complex, Z_total);
    const V_mag = magnitude(V_complex);
    const V_ph = phaseDeg(V_complex);
    V_phasor = { magnitude: V_mag, phaseDeg: V_ph };

    steps.push(`Given: I = ${I_magnitude.toFixed(6)}∠${I_phaseVal.toFixed(1)}° A`);
    steps.push(`V = I × Z_total = ${V_mag.toFixed(3)}∠${V_ph.toFixed(1)}° V`);
  } else {
    throw new Error("Insufficient data: provide at least one of {V_magnitude, I_magnitude}");
  }

  // Convert phasors to rectangular for output
  const V_rect = complex(
    V_phasor.magnitude * Math.cos((V_phasor.phaseDeg * Math.PI) / 180),
    V_phasor.magnitude * Math.sin((V_phasor.phaseDeg * Math.PI) / 180)
  );
  const I_rect = complex(
    I_phasor.magnitude * Math.cos((I_phasor.phaseDeg * Math.PI) / 180),
    I_phasor.magnitude * Math.sin((I_phasor.phaseDeg * Math.PI) / 180)
  );

  return {
    Z_total: {
      re: Z_total.re,
      im: Z_total.im,
      magnitude: Z_mag,
      phaseDeg: Z_phase,
    },
    V: {
      magnitude: V_phasor.magnitude,
      phaseDeg: V_phasor.phaseDeg,
      re: V_rect.re,
      im: V_rect.im,
    },
    I: {
      magnitude: I_phasor.magnitude,
      phaseDeg: I_phasor.phaseDeg,
      re: I_rect.re,
      im: I_rect.im,
    },
    steps,
  };
}

