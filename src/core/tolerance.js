/**
 * Tolerance and comparison utilities for numeric grading.
 */

/**
 * Default absolute tolerance for floating-point comparisons.
 */
export const DEFAULT_ABS_EPSILON = 1e-3;

/**
 * Default relative tolerance (0.5%).
 */
export const DEFAULT_REL_EPSILON = 0.005;

/**
 * Default phase tolerance in degrees.
 */
export const DEFAULT_PHASE_TOLERANCE_DEG = 1.0;

/**
 * Check if two numbers are approximately equal using absolute and relative tolerance.
 * @param {number} a
 * @param {number} b
 * @param {number} [absEpsilon=DEFAULT_ABS_EPSILON]
 * @param {number} [relEpsilon=DEFAULT_REL_EPSILON]
 * @returns {boolean}
 */
export function approxEqual(a, b, absEpsilon = DEFAULT_ABS_EPSILON, relEpsilon = DEFAULT_REL_EPSILON) {
  const diff = Math.abs(a - b);
  if (diff <= absEpsilon) return true;
  const maxAbs = Math.max(Math.abs(a), Math.abs(b));
  return diff <= relEpsilon * maxAbs;
}

/**
 * Wrap phase angle to (-180, 180] degrees.
 * @param {number} phaseDeg
 * @returns {number}
 */
export function wrapPhase(phaseDeg) {
  let wrapped = phaseDeg % 360;
  if (wrapped > 180) wrapped -= 360;
  if (wrapped <= -180) wrapped += 360;
  return wrapped;
}

/**
 * Check if two phase angles are approximately equal (accounting for wrap-around).
 * @param {number} phaseA - degrees
 * @param {number} phaseB - degrees
 * @param {number} [tolerance=DEFAULT_PHASE_TOLERANCE_DEG]
 * @returns {boolean}
 */
export function approxEqualPhase(phaseA, phaseB, tolerance = DEFAULT_PHASE_TOLERANCE_DEG) {
  const diff = Math.abs(wrapPhase(phaseA - phaseB));
  return diff <= tolerance;
}

/**
 * Validate that a value is a finite number.
 * @param {number} value
 * @param {string} [name="value"]
 * @throws {Error} If value is not finite
 */
export function assertFinite(value, name = "value") {
  if (!Number.isFinite(value)) {
    throw new Error(`${name} must be a finite number, got ${value}`);
  }
}

/**
 * Validate that a value is positive.
 * @param {number} value
 * @param {string} [name="value"]
 * @throws {Error} If value is not positive
 */
export function assertPositive(value, name = "value") {
  assertFinite(value, name);
  if (value <= 0) {
    throw new Error(`${name} must be positive, got ${value}`);
  }
}

/**
 * Validate that a value is non-negative.
 * @param {number} value
 * @param {string} [name="value"]
 * @throws {Error} If value is negative
 */
export function assertNonNegative(value, name = "value") {
  assertFinite(value, name);
  if (value < 0) {
    throw new Error(`${name} must be non-negative, got ${value}`);
  }
}

