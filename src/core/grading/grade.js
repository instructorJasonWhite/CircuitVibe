/**
 * Grading module for student answers with tolerance checking and unit normalization.
 */

import { toSI, sameBaseUnit } from "../units.js";
import { approxEqual, approxEqualPhase } from "../tolerance.js";

/**
 * @typedef {Object} AnswerSpec
 * @property {number} value - Expected numeric value
 * @property {string} unit - Expected unit
 * @property {"magnitude" | "phase" | "scalar"} [type="scalar"] - Type of value
 */

/**
 * @typedef {Object} StudentAnswer
 * @property {number} value - Student's numeric value
 * @property {string} unit - Student's unit
 */

/**
 * @typedef {Object} GradeResult
 * @property {boolean} correct - Whether the answer is correct
 * @property {number} [error] - Absolute error (if applicable)
 * @property {string} [feedback] - Human-readable feedback
 */

/**
 * Grade a single numeric answer with unit.
 * 
 * @param {StudentAnswer} studentAnswer
 * @param {AnswerSpec} correctAnswer
 * @param {Object} [options]
 * @param {number} [options.absEpsilon=1e-3]
 * @param {number} [options.relEpsilon=0.005]
 * @param {number} [options.phaseToleranceDeg=1.0]
 * @returns {GradeResult}
 */
export function gradeAnswer(studentAnswer, correctAnswer, options = {}) {
  const { absEpsilon = 1e-3, relEpsilon = 0.005, phaseToleranceDeg = 1.0 } = options;
  const type = correctAnswer.type || "scalar";

  // Check unit compatibility
  if (!sameBaseUnit(studentAnswer.unit, correctAnswer.unit)) {
    return {
      correct: false,
      feedback: `Unit mismatch: expected ${correctAnswer.unit}, got ${studentAnswer.unit}`,
    };
  }

  // Normalize both to SI
  const studentSI = toSI(studentAnswer.value, studentAnswer.unit);
  const correctSI = toSI(correctAnswer.value, correctAnswer.unit);

  // Grade based on type
  if (type === "phase") {
    // Phase angles in degrees (no unit conversion needed, just value comparison)
    const correct = approxEqualPhase(studentAnswer.value, correctAnswer.value, phaseToleranceDeg);
    const error = Math.abs(studentAnswer.value - correctAnswer.value);
    return {
      correct,
      error,
      feedback: correct
        ? "Correct!"
        : `Phase error: expected ${correctAnswer.value.toFixed(1)}°, got ${studentAnswer.value.toFixed(1)}° (error: ${error.toFixed(2)}°)`,
    };
  } else {
    // Magnitude or scalar: use numeric tolerance
    const correct = approxEqual(studentSI, correctSI, absEpsilon, relEpsilon);
    const error = Math.abs(studentSI - correctSI);
    return {
      correct,
      error,
      feedback: correct
        ? "Correct!"
        : `Value error: expected ${correctAnswer.value} ${correctAnswer.unit}, got ${studentAnswer.value} ${studentAnswer.unit} (error: ${error.toExponential(2)} SI)`,
    };
  }
}

/**
 * Grade multiple answers (multi-part problem).
 * 
 * @param {Object<string, StudentAnswer>} studentAnswers - Keyed by answer ID
 * @param {Object<string, AnswerSpec>} correctAnswers - Keyed by answer ID
 * @param {Object} [options]
 * @returns {Object<string, GradeResult>} - Keyed by answer ID
 */
export function gradeMultipart(studentAnswers, correctAnswers, options = {}) {
  const results = {};
  for (const [key, correctAnswer] of Object.entries(correctAnswers)) {
    const studentAnswer = studentAnswers[key];
    if (!studentAnswer) {
      results[key] = {
        correct: false,
        feedback: "No answer provided",
      };
    } else {
      results[key] = gradeAnswer(studentAnswer, correctAnswer, options);
    }
  }
  return results;
}

/**
 * Check if all parts of a multipart grade are correct.
 * 
 * @param {Object<string, GradeResult>} gradeResults
 * @returns {boolean}
 */
export function allCorrect(gradeResults) {
  return Object.values(gradeResults).every((result) => result.correct);
}

/**
 * Count how many parts are correct.
 * 
 * @param {Object<string, GradeResult>} gradeResults
 * @returns {number}
 */
export function countCorrect(gradeResults) {
  return Object.values(gradeResults).filter((result) => result.correct).length;
}

