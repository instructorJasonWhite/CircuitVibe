/**
 * DC Series Circuit Solver
 * 
 * For N resistors in series:
 * - R_total = Σ R_i
 * - I is same through all resistors
 * - V_total = I · R_total
 * - V_i = I · R_i
 * 
 * All values in SI units (V, A, Ω).
 */

import { assertPositive, assertFinite } from "../tolerance.js";

/**
 * @typedef {Object} DCSeriesInput
 * @property {number[]} resistances - Array of resistance values in ohms
 * @property {number} [V_total] - Total voltage across series (optional)
 * @property {number} [I] - Current through series (optional)
 * @property {number} [R_total] - Total resistance (optional, usually computed)
 */

/**
 * @typedef {Object} DCSeriesResult
 * @property {number} R_total - Total resistance (ohms)
 * @property {number} I - Current (amperes)
 * @property {number} V_total - Total voltage (volts)
 * @property {number[]} voltages - Voltage across each resistor
 * @property {string[]} steps - Human-readable solution steps
 */

/**
 * Solve a DC series resistive circuit.
 * 
 * Given resistances and any two of {V_total, I, R_total}, compute the rest.
 * 
 * @param {DCSeriesInput} input
 * @returns {DCSeriesResult}
 * @throws {Error} If inputs are invalid or insufficient
 */
export function solveDCSeries(input) {
  const { resistances, V_total, I, R_total } = input;
  const steps = [];

  // Validate resistances
  if (!resistances || resistances.length === 0) {
    throw new Error("At least one resistor is required");
  }
  resistances.forEach((R, i) => {
    assertPositive(R, `R[${i}]`);
  });

  // Compute total resistance from individual resistances
  const R_total_computed = resistances.reduce((sum, R) => sum + R, 0);
  steps.push(`R_total = ${resistances.join(" + ")} = ${R_total_computed.toFixed(3)} Ω`);

  // Check consistency if R_total was provided
  if (R_total !== undefined) {
    assertPositive(R_total, "R_total");
    if (Math.abs(R_total - R_total_computed) > 1e-6) {
      throw new Error(
        `Provided R_total (${R_total}) does not match computed R_total (${R_total_computed})`
      );
    }
  }

  let current;
  let voltage;

  // Determine current and voltage from available inputs
  if (I !== undefined && V_total !== undefined) {
    // Both given: validate consistency
    assertPositive(I, "I");
    assertPositive(V_total, "V_total");
    const V_check = I * R_total_computed;
    if (Math.abs(V_total - V_check) > 1e-6) {
      throw new Error(
        `Inconsistent values: V_total=${V_total}, I=${I}, R_total=${R_total_computed} (expected V=${V_check})`
      );
    }
    current = I;
    voltage = V_total;
    steps.push(`Given: V_total = ${V_total.toFixed(3)} V, I = ${I.toFixed(6)} A`);
  } else if (I !== undefined) {
    // Current given, compute voltage
    assertPositive(I, "I");
    current = I;
    voltage = I * R_total_computed;
    steps.push(`Given: I = ${I.toFixed(6)} A`);
    steps.push(`V_total = I × R_total = ${I.toFixed(6)} × ${R_total_computed.toFixed(3)} = ${voltage.toFixed(3)} V`);
  } else if (V_total !== undefined) {
    // Voltage given, compute current
    assertPositive(V_total, "V_total");
    voltage = V_total;
    current = V_total / R_total_computed;
    steps.push(`Given: V_total = ${V_total.toFixed(3)} V`);
    steps.push(`I = V_total / R_total = ${V_total.toFixed(3)} / ${R_total_computed.toFixed(3)} = ${current.toFixed(6)} A`);
  } else {
    throw new Error("Insufficient data: provide at least one of {V_total, I}");
  }

  // Compute individual voltages
  const voltages = resistances.map((R) => current * R);
  steps.push("Individual voltages:");
  resistances.forEach((R, i) => {
    steps.push(`  V[${i}] = I × R[${i}] = ${current.toFixed(6)} × ${R.toFixed(3)} = ${voltages[i].toFixed(3)} V`);
  });

  return {
    R_total: R_total_computed,
    I: current,
    V_total: voltage,
    voltages,
    steps,
  };
}

