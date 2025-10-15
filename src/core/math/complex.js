/**
 * Lightweight complex number utilities for AC phasor analysis.
 * Supports rectangular (re, im) and polar (magnitude, phase) forms.
 */

/**
 * @typedef {Object} Complex
 * @property {number} re - Real part
 * @property {number} im - Imaginary part
 */

/**
 * Create a complex number from real and imaginary parts.
 * @param {number} re - Real part
 * @param {number} im - Imaginary part
 * @returns {Complex}
 */
export function complex(re = 0, im = 0) {
  return { re, im };
}

/**
 * Create a complex number from polar form (magnitude and phase in degrees).
 * @param {number} magnitude
 * @param {number} phaseDeg - Phase angle in degrees
 * @returns {Complex}
 */
export function fromPolar(magnitude, phaseDeg) {
  const phaseRad = (phaseDeg * Math.PI) / 180;
  return {
    re: magnitude * Math.cos(phaseRad),
    im: magnitude * Math.sin(phaseRad),
  };
}

/**
 * Get magnitude (modulus) of a complex number.
 * @param {Complex} z
 * @returns {number}
 */
export function magnitude(z) {
  return Math.sqrt(z.re * z.re + z.im * z.im);
}

/**
 * Get phase angle in degrees, normalized to (-180, 180].
 * @param {Complex} z
 * @returns {number}
 */
export function phaseDeg(z) {
  const rad = Math.atan2(z.im, z.re);
  return (rad * 180) / Math.PI;
}

/**
 * Add two complex numbers.
 * @param {Complex} a
 * @param {Complex} b
 * @returns {Complex}
 */
export function add(a, b) {
  return { re: a.re + b.re, im: a.im + b.im };
}

/**
 * Subtract b from a.
 * @param {Complex} a
 * @param {Complex} b
 * @returns {Complex}
 */
export function subtract(a, b) {
  return { re: a.re - b.re, im: a.im - b.im };
}

/**
 * Multiply two complex numbers.
 * @param {Complex} a
 * @param {Complex} b
 * @returns {Complex}
 */
export function multiply(a, b) {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

/**
 * Divide a by b.
 * @param {Complex} a
 * @param {Complex} b
 * @returns {Complex}
 * @throws {Error} If b is zero
 */
export function divide(a, b) {
  const denom = b.re * b.re + b.im * b.im;
  if (denom === 0) {
    throw new Error("Division by zero complex number");
  }
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
}

/**
 * Reciprocal (1/z).
 * @param {Complex} z
 * @returns {Complex}
 * @throws {Error} If z is zero
 */
export function reciprocal(z) {
  return divide(complex(1, 0), z);
}

/**
 * Scale a complex number by a real scalar.
 * @param {Complex} z
 * @param {number} scalar
 * @returns {Complex}
 */
export function scale(z, scalar) {
  return { re: z.re * scalar, im: z.im * scalar };
}

/**
 * Check if two complex numbers are approximately equal.
 * @param {Complex} a
 * @param {Complex} b
 * @param {number} epsilon
 * @returns {boolean}
 */
export function approxEqual(a, b, epsilon = 1e-9) {
  return Math.abs(a.re - b.re) < epsilon && Math.abs(a.im - b.im) < epsilon;
}

