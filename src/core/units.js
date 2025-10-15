/**
 * Unit conversion and normalization utilities.
 * All internal computations use SI base units.
 */

/**
 * SI prefixes with their multipliers.
 */
const SI_PREFIXES = {
  T: 1e12,
  G: 1e9,
  M: 1e6,
  k: 1e3,
  "": 1,
  m: 1e-3,
  u: 1e-6, // micro (μ)
  µ: 1e-6,
  n: 1e-9,
  p: 1e-12,
};

/**
 * Base unit names (lowercase canonical forms).
 */
const BASE_UNITS = {
  V: "V", // Volt
  A: "A", // Ampere
  ohm: "ohm", // Ohm (Ω)
  Ω: "ohm",
  F: "F", // Farad
  H: "H", // Henry
  Hz: "Hz", // Hertz
  s: "s", // Second
  deg: "deg", // Degree (angle)
  rad: "rad", // Radian
};

/**
 * Parse a unit string into prefix and base unit.
 * @param {string} unitStr - e.g., "kV", "mA", "µF"
 * @returns {{prefix: string, base: string, multiplier: number}}
 */
export function parseUnit(unitStr) {
  if (!unitStr) return { prefix: "", base: "", multiplier: 1 };

  // Try to match SI prefix + base unit
  for (const [prefix, multiplier] of Object.entries(SI_PREFIXES)) {
    if (prefix && unitStr.startsWith(prefix)) {
      const base = unitStr.slice(prefix.length);
      if (BASE_UNITS[base]) {
        return { prefix, base: BASE_UNITS[base], multiplier };
      }
    }
  }

  // No prefix, check if it's a base unit
  const normalized = BASE_UNITS[unitStr];
  if (normalized) {
    return { prefix: "", base: normalized, multiplier: 1 };
  }

  // Unknown unit
  return { prefix: "", base: unitStr, multiplier: 1 };
}

/**
 * Convert value with unit to SI base value.
 * @param {number} value
 * @param {string} unitStr
 * @returns {number}
 */
export function toSI(value, unitStr) {
  const { multiplier } = parseUnit(unitStr);
  return value * multiplier;
}

/**
 * Convert SI base value to a given unit.
 * @param {number} siValue
 * @param {string} unitStr
 * @returns {number}
 */
export function fromSI(siValue, unitStr) {
  const { multiplier } = parseUnit(unitStr);
  return siValue / multiplier;
}

/**
 * Normalize a quantity to SI base units.
 * @param {{value: number, unit: string}} quantity
 * @returns {{value: number, unit: string}}
 */
export function normalize(quantity) {
  const parsed = parseUnit(quantity.unit);
  return {
    value: quantity.value * parsed.multiplier,
    unit: parsed.base,
  };
}

/**
 * Check if two unit strings represent the same base unit.
 * @param {string} unitA
 * @param {string} unitB
 * @returns {boolean}
 */
export function sameBaseUnit(unitA, unitB) {
  const a = parseUnit(unitA);
  const b = parseUnit(unitB);
  return a.base === b.base;
}

/**
 * Format a value with an appropriate SI prefix for display.
 * @param {number} siValue
 * @param {string} baseUnit
 * @param {number} [decimals=2]
 * @returns {string}
 */
export function formatWithPrefix(siValue, baseUnit, decimals = 2) {
  const abs = Math.abs(siValue);
  let bestPrefix = "";
  let bestMultiplier = 1;

  // Find the best prefix
  for (const [prefix, multiplier] of Object.entries(SI_PREFIXES)) {
    const scaled = abs / multiplier;
    if (scaled >= 1 && scaled < 1000) {
      bestPrefix = prefix;
      bestMultiplier = multiplier;
      break;
    }
  }

  const scaled = siValue / bestMultiplier;
  return `${scaled.toFixed(decimals)} ${bestPrefix}${baseUnit}`;
}

