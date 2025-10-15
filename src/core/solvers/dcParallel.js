/**
 * DC Parallel Circuit Solver
 * 
 * For N resistors in parallel:
 * - 1/R_total = Σ (1/R_i)
 * - V is same across all resistors
 * - I_total = V / R_total = Σ I_i
 * - I_i = V / R_i
 * 
 * All values in SI units (V, A, Ω).
 */

import { assertPositive } from "../tolerance.js";

/**
 * @typedef {Object} DCParallelInput
 * @property {number[]} resistances - Array of resistance values in ohms
 * @property {number} [V] - Voltage across parallel network (optional)
 * @property {number} [I_total] - Total current into parallel network (optional)
 * @property {number} [R_total] - Total equivalent resistance (optional, usually computed)
 */

/**
 * @typedef {Object} DCParallelResult
 * @property {number} R_total - Total equivalent resistance (ohms)
 * @property {number} V - Voltage across parallel network (volts)
 * @property {number} I_total - Total current (amperes)
 * @property {number[]} currents - Current through each resistor
 * @property {string[]} steps - Human-readable solution steps
 */

/**
 * Solve a DC parallel resistive circuit.
 * 
 * Given resistances and any two of {V, I_total, R_total}, compute the rest.
 * 
 * @param {DCParallelInput} input
 * @returns {DCParallelResult}
 * @throws {Error} If inputs are invalid or insufficient
 */
export function solveDCParallel(input) {
  const { resistances, V, I_total, R_total } = input;
  const steps = [];

  // Validate resistances
  if (!resistances || resistances.length === 0) {
    throw new Error("At least one resistor is required");
  }
  resistances.forEach((R, i) => {
    assertPositive(R, `R[${i}]`);
  });

  // Compute total resistance: 1/R_total = Σ (1/R_i)
  const reciprocalSum = resistances.reduce((sum, R) => sum + 1 / R, 0);
  const R_total_computed = 1 / reciprocalSum;
  steps.push(
    `1/R_total = ${resistances.map((R) => `1/${R.toFixed(3)}`).join(" + ")} = ${reciprocalSum.toFixed(6)}`
  );
  steps.push(`R_total = ${R_total_computed.toFixed(3)} Ω`);

  // Check consistency if R_total was provided
  if (R_total !== undefined) {
    assertPositive(R_total, "R_total");
    if (Math.abs(R_total - R_total_computed) > 1e-6) {
      throw new Error(
        `Provided R_total (${R_total}) does not match computed R_total (${R_total_computed})`
      );
    }
  }

  let voltage;
  let totalCurrent;

  // Determine voltage and current from available inputs
  if (V !== undefined && I_total !== undefined) {
    // Both given: validate consistency
    assertPositive(V, "V");
    assertPositive(I_total, "I_total");
    const I_check = V / R_total_computed;
    if (Math.abs(I_total - I_check) > 1e-6) {
      throw new Error(
        `Inconsistent values: V=${V}, I_total=${I_total}, R_total=${R_total_computed} (expected I=${I_check})`
      );
    }
    voltage = V;
    totalCurrent = I_total;
    steps.push(`Given: V = ${V.toFixed(3)} V, I_total = ${I_total.toFixed(6)} A`);
  } else if (V !== undefined) {
    // Voltage given, compute total current
    assertPositive(V, "V");
    voltage = V;
    totalCurrent = V / R_total_computed;
    steps.push(`Given: V = ${V.toFixed(3)} V`);
    steps.push(
      `I_total = V / R_total = ${V.toFixed(3)} / ${R_total_computed.toFixed(3)} = ${totalCurrent.toFixed(6)} A`
    );
  } else if (I_total !== undefined) {
    // Total current given, compute voltage
    assertPositive(I_total, "I_total");
    totalCurrent = I_total;
    voltage = I_total * R_total_computed;
    steps.push(`Given: I_total = ${I_total.toFixed(6)} A`);
    steps.push(
      `V = I_total × R_total = ${I_total.toFixed(6)} × ${R_total_computed.toFixed(3)} = ${voltage.toFixed(3)} V`
    );
  } else {
    throw new Error("Insufficient data: provide at least one of {V, I_total}");
  }

  // Compute individual branch currents
  const currents = resistances.map((R) => voltage / R);
  steps.push("Individual currents:");
  resistances.forEach((R, i) => {
    steps.push(`  I[${i}] = V / R[${i}] = ${voltage.toFixed(3)} / ${R.toFixed(3)} = ${currents[i].toFixed(6)} A`);
  });

  return {
    R_total: R_total_computed,
    V: voltage,
    I_total: totalCurrent,
    currents,
    steps,
  };
}

