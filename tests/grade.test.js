import { describe, it, expect } from "vitest";
import {
  gradeAnswer,
  gradeMultipart,
  allCorrect,
  countCorrect,
} from "../src/core/grading/grade.js";

describe("Grading module", () => {
  describe("gradeAnswer", () => {
    it("grades correct scalar answers", () => {
      const result = gradeAnswer(
        { value: 10, unit: "V" },
        { value: 10, unit: "V", type: "scalar" }
      );
      expect(result.correct).toBe(true);
    });

    it("grades correct answers with unit conversion", () => {
      const result = gradeAnswer(
        { value: 1, unit: "kV" },
        { value: 1000, unit: "V", type: "scalar" }
      );
      expect(result.correct).toBe(true);
    });

    it("grades answers within tolerance", () => {
      const result = gradeAnswer(
        { value: 10.001, unit: "A" },
        { value: 10, unit: "A", type: "scalar" },
        { absEpsilon: 0.01 }
      );
      expect(result.correct).toBe(true);
    });

    it("rejects answers outside tolerance", () => {
      const result = gradeAnswer(
        { value: 10.1, unit: "A" },
        { value: 10, unit: "A", type: "scalar" },
        { absEpsilon: 0.01, relEpsilon: 0.001 }
      );
      expect(result.correct).toBe(false);
      expect(result.feedback).toContain("Value error");
    });

    it("rejects unit mismatches", () => {
      const result = gradeAnswer(
        { value: 10, unit: "V" },
        { value: 10, unit: "A", type: "scalar" }
      );
      expect(result.correct).toBe(false);
      expect(result.feedback).toContain("Unit mismatch");
    });

    it("grades phase angles", () => {
      const result = gradeAnswer(
        { value: 45, unit: "deg" },
        { value: 45, unit: "deg", type: "phase" }
      );
      expect(result.correct).toBe(true);
    });

    it("grades phase angles with wrap-around", () => {
      const result = gradeAnswer(
        { value: 179, unit: "deg" },
        { value: -179, unit: "deg", type: "phase" },
        { phaseToleranceDeg: 2.5 }
      );
      expect(result.correct).toBe(true);
    });

    it("rejects phase angles outside tolerance", () => {
      const result = gradeAnswer(
        { value: 45, unit: "deg" },
        { value: 50, unit: "deg", type: "phase" },
        { phaseToleranceDeg: 1 }
      );
      expect(result.correct).toBe(false);
      expect(result.feedback).toContain("Phase error");
    });

    it("grades magnitude values", () => {
      const result = gradeAnswer(
        { value: 5.01, unit: "A" },
        { value: 5, unit: "A", type: "magnitude" }
      );
      expect(result.correct).toBe(true);
    });
  });

  describe("gradeMultipart", () => {
    it("grades all correct answers", () => {
      const studentAnswers = {
        V: { value: 12, unit: "V" },
        I: { value: 0.5, unit: "A" },
      };
      const correctAnswers = {
        V: { value: 12, unit: "V" },
        I: { value: 0.5, unit: "A" },
      };

      const results = gradeMultipart(studentAnswers, correctAnswers);
      expect(results.V.correct).toBe(true);
      expect(results.I.correct).toBe(true);
    });

    it("grades mixed correct/incorrect answers", () => {
      const studentAnswers = {
        V: { value: 12, unit: "V" },
        I: { value: 0.6, unit: "A" },
      };
      const correctAnswers = {
        V: { value: 12, unit: "V" },
        I: { value: 0.5, unit: "A" },
      };

      const results = gradeMultipart(studentAnswers, correctAnswers);
      expect(results.V.correct).toBe(true);
      expect(results.I.correct).toBe(false);
    });

    it("handles missing student answers", () => {
      const studentAnswers = {
        V: { value: 12, unit: "V" },
      };
      const correctAnswers = {
        V: { value: 12, unit: "V" },
        I: { value: 0.5, unit: "A" },
      };

      const results = gradeMultipart(studentAnswers, correctAnswers);
      expect(results.V.correct).toBe(true);
      expect(results.I.correct).toBe(false);
      expect(results.I.feedback).toContain("No answer provided");
    });
  });

  describe("allCorrect", () => {
    it("returns true when all answers are correct", () => {
      const results = {
        V: { correct: true },
        I: { correct: true },
      };
      expect(allCorrect(results)).toBe(true);
    });

    it("returns false when any answer is incorrect", () => {
      const results = {
        V: { correct: true },
        I: { correct: false },
      };
      expect(allCorrect(results)).toBe(false);
    });
  });

  describe("countCorrect", () => {
    it("counts correct answers", () => {
      const results = {
        V: { correct: true },
        I: { correct: false },
        R: { correct: true },
      };
      expect(countCorrect(results)).toBe(2);
    });

    it("returns 0 when all are incorrect", () => {
      const results = {
        V: { correct: false },
        I: { correct: false },
      };
      expect(countCorrect(results)).toBe(0);
    });
  });
});

