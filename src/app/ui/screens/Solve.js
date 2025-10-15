/**
 * Solve screen (challenge interface).
 */

import { navigateTo } from "../../router.js";
import { getState, setState } from "../../state/store.js";
import { Button } from "../components/Button.js";
import { Card } from "../components/Card.js";

/**
 * Render Solve screen.
 * @returns {HTMLElement}
 */
export function renderSolve() {
  const container = document.createElement("div");
  container.className = "screen solve-screen";

  const state = getState();
  
  if (!state.selectedTopic) {
    // No topic selected, redirect
    navigateTo("topic-select");
    return container;
  }

  const header = document.createElement("header");
  header.innerHTML = `<h2>${state.selectedTopic.replace(/_/g, " ").toUpperCase()}</h2>`;

  const backBtn = Button({
    label: "← Topics",
    onClick: () => navigateTo("topic-select"),
    variant: "secondary",
  });

  // Placeholder challenge UI
  const challengeCard = Card({
    title: "Challenge #1",
    content: `
      <p><strong>Given:</strong></p>
      <ul>
        <li>V_total = 12 V</li>
        <li>R1 = 100 Ω</li>
        <li>R2 = 200 Ω</li>
      </ul>
      <p><strong>Find:</strong> Current I</p>
    `,
  });

  const inputSection = document.createElement("div");
  inputSection.className = "input-section";
  inputSection.innerHTML = `
    <label for="answer-I">Current I:</label>
    <div class="input-with-unit">
      <input type="number" id="answer-I" step="any" placeholder="Enter value" />
      <select id="unit-I">
        <option value="A">A</option>
        <option value="mA">mA</option>
      </select>
    </div>
  `;

  const submitBtn = Button({
    label: "Submit Answer",
    onClick: handleSubmit,
    variant: "primary",
  });

  const hintBtn = Button({
    label: "💡 Show Hint",
    onClick: showHint,
    variant: "secondary",
  });

  const feedbackArea = document.createElement("div");
  feedbackArea.id = "feedback-area";
  feedbackArea.className = "feedback-area";

  container.appendChild(backBtn);
  container.appendChild(header);
  container.appendChild(challengeCard);
  container.appendChild(inputSection);
  const btnGroup = document.createElement("div");
  btnGroup.className = "btn-group";
  btnGroup.appendChild(submitBtn);
  btnGroup.appendChild(hintBtn);
  container.appendChild(btnGroup);
  container.appendChild(feedbackArea);

  return container;
}

/**
 * Handle answer submission.
 */
function handleSubmit() {
  const valueInput = document.getElementById("answer-I");
  const unitSelect = document.getElementById("unit-I");
  const feedbackArea = document.getElementById("feedback-area");

  const value = parseFloat(valueInput.value);
  const unit = unitSelect.value;

  if (isNaN(value)) {
    feedbackArea.innerHTML = `<div class="feedback error">Please enter a valid number.</div>`;
    return;
  }

  // Placeholder grading (actual grading will use grading module)
  const correctValue = 0.04; // 12V / 300Ω = 0.04 A
  const isCorrect = Math.abs(value - correctValue) < 0.001;

  if (isCorrect) {
    feedbackArea.innerHTML = `
      <div class="feedback success">
        <h3>✓ Correct!</h3>
        <p>Great work! The current is 0.04 A (40 mA).</p>
        <button class="btn btn-primary" onclick="window.location.hash='#review'">Next Challenge</button>
      </div>
    `;
  } else {
    feedbackArea.innerHTML = `
      <div class="feedback error">
        <h3>✗ Not quite right</h3>
        <p>Expected: 0.04 A, Got: ${value} ${unit}</p>
        <p>Hint: Remember R_total = R1 + R2, then I = V / R_total</p>
      </div>
    `;
  }
}

/**
 * Show hint.
 */
function showHint() {
  const feedbackArea = document.getElementById("feedback-area");
  const state = getState();
  
  feedbackArea.innerHTML = `
    <div class="feedback hint">
      <h3>💡 Hint</h3>
      <p>In a series circuit, the same current flows through all components.</p>
      <p>First, find the total resistance: R_total = R1 + R2</p>
    </div>
  `;

  setState({ hintsUsed: state.hintsUsed + 1, showHints: true });
}

