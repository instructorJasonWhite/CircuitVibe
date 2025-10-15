/**
 * Enhanced Solve screen with real challenge data, SVG diagrams, and grading.
 */

import { navigateTo } from "../../router.js";
import { getState, setState } from "../../state/store.js";
import { Button } from "../components/Button.js";
import { Card } from "../components/Card.js";
import { getChallengesByTopic } from "../../challengeLoader.js";
import { renderCircuitDiagram } from "../diagram/circuitRenderer.js";
import { gradeMultipart, allCorrect } from "../../../core/grading/grade.js";
import { solveDCSeries } from "../../../core/solvers/dcSeries.js";
import { solveDCParallel } from "../../../core/solvers/dcParallel.js";
import { recordCompletion } from "../../gamification.js";

/**
 * Render Solve screen.
 * @returns {HTMLElement}
 */
export function renderSolve() {
  console.log("=== Rendering Solve Screen ===");
  const container = document.createElement("div");
  container.className = "screen solve-screen";

  const state = getState();
  
  if (!state.selectedTopic) {
    navigateTo("topic-select");
    return container;
  }

  // Use challenges from state (already shuffled when topic was selected)
  // Fallback to loading if state is empty (shouldn't happen in normal flow)
  let challenges = state.topicChallenges;
  if (!challenges || challenges.length === 0) {
    challenges = getChallengesByTopic(state.selectedTopic, true);
    setState({ topicChallenges: challenges });
  }
  
  console.log("Loaded challenges:", challenges.length);
  if (challenges.length === 0) {
    container.innerHTML = `
      <p>No challenges available for this topic yet.</p>
      <button class="btn btn-secondary" onclick="window.location.hash='#topic-select'">← Back</button>
    `;
    return container;
  }

  // Get current challenge index from state, default to 0
  const currentIndex = state.currentChallengeIndex || 0;
  
  // Check if we've completed all challenges
  if (currentIndex >= challenges.length) {
    container.innerHTML = `
      <div class="card">
        <h2>🎉 Topic Complete!</h2>
        <p>You've completed all ${challenges.length} challenges for this topic.</p>
        <button class="btn btn-primary" onclick="window.location.hash='#topic-select'">Choose Another Topic</button>
      </div>
    `;
    return container;
  }

  const challenge = challenges[currentIndex];
  console.log("Challenge:", challenge.title, `(${currentIndex + 1}/${challenges.length})`);
  
  // Reset hints counter for new challenge (only if challenge index changed)
  // Use setTimeout to avoid re-render during render
  if (state.lastChallengeIndex !== currentIndex) {
    setTimeout(() => {
      setState({ hintsUsed: 0, lastChallengeIndex: currentIndex });
    }, 0);
  }

  const header = document.createElement("header");
  header.innerHTML = `
    <h2>${challenge.title}</h2>
    <p class="challenge-progress">Challenge ${currentIndex + 1} of ${challenges.length}</p>
    <p class="skip-counter">Skips: ${state.skipsUsed || 0}/${state.maxSkips || 2}</p>
  `;

  const backBtn = Button({
    label: "← Topics",
    onClick: () => navigateTo("topic-select"),
    variant: "secondary",
  });

  // Circuit diagram
  const diagramCard = Card({
    title: "Circuit Diagram",
    content: "",
  });
  const diagram = renderCircuitDiagram(challenge);
  if (diagram) {
    diagramCard.querySelector(".card-content").appendChild(diagram);
  }

  // Given values
  const givenCard = Card({
    title: "Given",
    content: formatGivenValues(challenge.given),
  });

  // Input section
  const inputSection = createInputSection(challenge);

  const submitBtn = Button({
    label: "Submit Answer",
    onClick: () => handleSubmit(challenge),
    variant: "primary",
  });

  const hintBtn = Button({
    label: "💡 Show Hint",
    onClick: () => showHint(challenge),
    variant: "secondary",
  });

  const skipBtn = Button({
    label: "⏭️ Skip Problem",
    onClick: () => handleSkip(challenges),
    variant: "secondary",
    disabled: (state.skipsUsed || 0) >= (state.maxSkips || 2),
  });

  const feedbackArea = document.createElement("div");
  feedbackArea.id = "feedback-area";
  feedbackArea.className = "feedback-area";

  container.appendChild(backBtn);
  container.appendChild(header);
  container.appendChild(diagramCard);
  container.appendChild(givenCard);
  container.appendChild(inputSection);
  const btnGroup = document.createElement("div");
  btnGroup.className = "btn-group";
  btnGroup.appendChild(submitBtn);
  btnGroup.appendChild(hintBtn);
  btnGroup.appendChild(skipBtn);
  container.appendChild(btnGroup);
  container.appendChild(feedbackArea);

  return container;
}

/**
 * Format given values for display.
 * @param {Object} given
 * @returns {string}
 */
function formatGivenValues(given) {
  let html = "<ul>";
  for (const [key, value] of Object.entries(given)) {
    if (key === "resistances") {
      value.forEach((r, i) => {
        html += `<li>R${i + 1} = ${r.value} ${r.unit}</li>`;
      });
    } else if (typeof value === "object" && value.value !== undefined) {
      html += `<li>${key} = ${value.value} ${value.unit}</li>`;
    }
  }
  html += "</ul>";
  return html;
}

/**
 * Create input section for masked answers.
 * @param {Object} challenge
 * @returns {HTMLElement}
 */
function createInputSection(challenge) {
  const section = document.createElement("div");
  section.className = "input-section";

  const title = document.createElement("h3");
  title.textContent = "Find:";
  section.appendChild(title);

  challenge.masked.forEach((key) => {
    const inputGroup = document.createElement("div");
    inputGroup.className = "input-group";
    inputGroup.style.marginBottom = "1rem";

    const label = document.createElement("label");
    label.htmlFor = `answer-${key}`;
    label.textContent = `${key}:`;
    label.style.display = "block";
    label.style.marginBottom = "0.5rem";

    const inputWithUnit = document.createElement("div");
    inputWithUnit.className = "input-with-unit";

    const input = document.createElement("input");
    input.type = "number";
    input.id = `answer-${key}`;
    input.step = "any";
    input.placeholder = "Enter value";

    const unitSelect = document.createElement("select");
    unitSelect.id = `unit-${key}`;
    
    // Populate unit options based on answer type
    const correctAnswer = challenge.correctAnswers[key];
    const unitOptions = getUnitOptions(correctAnswer.unit);
    unitOptions.forEach((unit) => {
      const option = document.createElement("option");
      option.value = unit;
      option.textContent = unit;
      if (unit === correctAnswer.unit) option.selected = true;
      unitSelect.appendChild(option);
    });

    inputWithUnit.appendChild(input);
    inputWithUnit.appendChild(unitSelect);

    inputGroup.appendChild(label);
    inputGroup.appendChild(inputWithUnit);
    section.appendChild(inputGroup);
  });

  return section;
}

/**
 * Get appropriate unit options for a base unit.
 * @param {string} baseUnit
 * @returns {string[]}
 */
function getUnitOptions(baseUnit) {
  const unitGroups = {
    V: ["V", "mV", "kV"],
    A: ["A", "mA", "µA"],
    ohm: ["ohm", "kohm", "Mohm"],
    deg: ["deg"],
  };
  return unitGroups[baseUnit] || [baseUnit];
}

/**
 * Handle answer submission.
 * @param {Object} challenge
 */
async function handleSubmit(challenge) {
  const feedbackArea = document.getElementById("feedback-area");
  const studentAnswers = {};

  // Collect answers
  for (const key of challenge.masked) {
    const valueInput = document.getElementById(`answer-${key}`);
    const unitSelect = document.getElementById(`unit-${key}`);
    const value = parseFloat(valueInput.value);
    const unit = unitSelect.value;

    if (isNaN(value)) {
      feedbackArea.innerHTML = `<div class="feedback error">Please enter a valid number for ${key}.</div>`;
      return;
    }

    studentAnswers[key] = { value, unit };
  }

  // Grade answers
  const gradeResults = gradeMultipart(studentAnswers, challenge.correctAnswers);
  const correct = allCorrect(gradeResults);

  // Get solution steps
  const steps = getSolutionSteps(challenge);

  if (correct) {
    const state = getState();
    
    // Record completion with gamification (await to prevent re-render)
    const progress = await recordCompletion(challenge.id, correct, state.hintsUsed || 0);
    
    // Build achievement HTML
    let achievementHTML = "";
    if (progress.newAchievements && progress.newAchievements.length > 0) {
      achievementHTML = `
        <div class="achievements-unlocked">
          <h4>🎉 New Achievements!</h4>
          <ul>${progress.newAchievements.map((a) => `<li>${a.name}</li>`).join("")}</ul>
        </div>
      `;
    }

    feedbackArea.innerHTML = `
      <div class="feedback success">
        <h3>✓ Correct!</h3>
        <p>Excellent work! You earned +${progress.xpEarned || 10} XP.</p>
        ${achievementHTML}
        <div class="steps">
          <h4>Solution Steps:</h4>
          <ol>${steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        </div>
        <button class="btn btn-primary" id="next-challenge-btn">Continue</button>
      </div>
    `;
    
    // Add event listener to advance to next challenge
    const nextBtn = document.getElementById("next-challenge-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const state = getState();
        const newIndex = (state.currentChallengeIndex || 0) + 1;
        setState({ currentChallengeIndex: newIndex });
        navigateTo("solve");
      });
    }
  } else {
    const errors = Object.entries(gradeResults)
      .filter(([_, result]) => !result.correct)
      .map(([key, result]) => `<li>${key}: ${result.feedback}</li>`)
      .join("");

    feedbackArea.innerHTML = `
      <div class="feedback error">
        <h3>✗ Not quite right</h3>
        <p>Check your answers:</p>
        <ul>${errors}</ul>
        <p><strong>Hint:</strong> ${challenge.hints[0]}</p>
      </div>
    `;
  }
}

/**
 * Get solution steps for a challenge.
 * @param {Object} challenge
 * @returns {string[]}
 */
function getSolutionSteps(challenge) {
  const { topic, given } = challenge;

  try {
    if (topic === "dc_series") {
      const resistances = given.resistances.map((r) => r.value);
      const input = {
        resistances,
        V_total: given.V_total?.value,
        I: given.I?.value,
      };
      const result = solveDCSeries(input);
      return result.steps;
    } else if (topic === "dc_parallel") {
      const resistances = given.resistances.map((r) => r.value);
      const input = {
        resistances,
        V: given.V?.value,
        I_total: given.I_total?.value,
      };
      const result = solveDCParallel(input);
      return result.steps;
    }
  } catch (error) {
    console.error("Error generating solution steps:", error);
  }

  return ["Solution steps will be shown here."];
}

/**
 * Show hint.
 * @param {Object} challenge
 */
function showHint(challenge) {
  console.log("showHint called", challenge);
  
  const state = getState();
  const hintsUsed = state.hintsUsed || 0;
  
  // Check if we have hints available
  if (!challenge.hints || challenge.hints.length === 0) {
    console.log("No hints available");
    return;
  }
  
  // Check if we've used all hints
  if (hintsUsed >= challenge.hints.length) {
    console.log("All hints already used");
  }
  
  const hintIndex = Math.min(hintsUsed, challenge.hints.length - 1);
  
  // Update state first (this will trigger re-render)
  setState({ hintsUsed: hintsUsed + 1, showHints: true });
  
  // Use setTimeout to update feedback AFTER the re-render completes
  setTimeout(() => {
    const feedbackArea = document.getElementById("feedback-area");
    if (!feedbackArea) {
      console.error("Feedback area not found after render!");
      return;
    }
    
    if (hintsUsed >= challenge.hints.length) {
      feedbackArea.innerHTML = `
        <div class="feedback hint">
          <h3>💡 All Hints Used</h3>
          <p>You've already seen all ${challenge.hints.length} hint${challenge.hints.length > 1 ? 's' : ''} for this challenge.</p>
          <div class="all-hints">
            <h4>Review hints:</h4>
            <ol>${challenge.hints.map((h) => formatHintWithSolution(h, true)).join("")}</ol>
          </div>
        </div>
      `;
    } else {
      const hintText = challenge.hints[hintIndex];
      const { clue, solution } = separateHintFromSolution(hintText);
      
      feedbackArea.innerHTML = `
        <div class="feedback hint">
          <h3>💡 Hint ${hintsUsed + 1} of ${challenge.hints.length}</h3>
          <p class="hint-clue">${clue}</p>
          ${solution ? `
            <div class="solution-container">
              <button class="btn btn-secondary btn-show-solution" id="show-solution-btn">
                🔓 Show Solution
              </button>
              <div class="hint-solution" id="hint-solution" style="display: none;">
                <strong>Solution:</strong> ${solution}
              </div>
            </div>
          ` : ''}
        </div>
      `;
      
      // Add event listener for show solution button
      const showSolutionBtn = document.getElementById("show-solution-btn");
      if (showSolutionBtn) {
        showSolutionBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const solutionDiv = document.getElementById("hint-solution");
          if (solutionDiv) {
            solutionDiv.style.display = "block";
            showSolutionBtn.style.display = "none";
          }
        });
      }
    }
  }, 0);
}

/**
 * Separate hint text into clue and solution parts.
 * Shows formulas with variables but hides numerical substitutions.
 * @param {string} hintText
 * @returns {{clue: string, solution: string}}
 */
function separateHintFromSolution(hintText) {
  // Strategy: Show formulas with variables, hide numerical substitutions
  // Example: "X_C = 1/(2πfC) = 1/(2π × 60 × 100×10⁻⁶) ≈ 26.5 Ω"
  // Show: "X_C = 1/(2πfC)"
  // Hide: "= 1/(2π × 60 × 100×10⁻⁶) ≈ 26.5 Ω"
  
  // Look for a second "=" or "≈" which typically indicates the numerical substitution
  // after the formula. This works for patterns like:
  // "Formula = Variables = Numbers ≈ Result"
  
  // First, find all equals signs and their positions
  const equalsPositions = [];
  for (let i = 0; i < hintText.length; i++) {
    if (hintText[i] === '=' || hintText[i] === '≈') {
      equalsPositions.push(i);
    }
  }
  
  // If we have multiple equals signs, the second one likely starts the substitution
  if (equalsPositions.length >= 2) {
    const splitPoint = equalsPositions[1];
    const clue = hintText.substring(0, splitPoint).trim();
    const solution = hintText.substring(splitPoint).trim();
    return { clue, solution };
  }
  
  // If only one equals, check if there are specific numbers being multiplied/divided
  // Pattern: Look for multiplication/division with numbers > 10 (likely given values)
  // e.g., "× 60" or "× 100" or "/ 150" after an equals sign
  const firstEquals = equalsPositions[0];
  if (firstEquals !== undefined) {
    const afterEquals = hintText.substring(firstEquals);
    // Look for patterns like "× 60" or "/ 100" or "+ 50" (given values, not constants)
    // But NOT "2π" or "10⁻⁶" which are constants
    const numericalSubPattern = /[×\/\+\-]\s*[1-9]\d+/;
    const match = afterEquals.match(numericalSubPattern);
    
    if (match && match.index) {
      // Found numerical substitution, split before it
      const splitPoint = firstEquals + match.index;
      const clue = hintText.substring(0, splitPoint).trim();
      const solution = hintText.substring(splitPoint).trim();
      
      // Only split if the clue contains the formula
      if (clue.length > 10 && clue.includes('=')) {
        return { clue, solution };
      }
    }
  }
  
  // No numerical substitution detected, show entire hint
  return { clue: hintText, solution: null };
}

/**
 * Format hint with solution for display in "all hints" view.
 * @param {string} hintText
 * @param {boolean} showSolution
 * @returns {string}
 */
function formatHintWithSolution(hintText, showSolution) {
  const { clue, solution } = separateHintFromSolution(hintText);
  if (solution && showSolution) {
    return `<li>${clue} <em>${solution}</em></li>`;
  }
  return `<li>${hintText}</li>`;
}

/**
 * Handle skipping a problem.
 * @param {Object[]} challenges - All challenges in current topic
 */
function handleSkip(challenges) {
  const state = getState();
  const skipsUsed = state.skipsUsed || 0;
  const maxSkips = state.maxSkips || 2;
  
  // Check if skips are available
  if (skipsUsed >= maxSkips) {
    console.log("No skips remaining");
    return;
  }
  
  const currentIndex = state.currentChallengeIndex || 0;
  const nextIndex = currentIndex + 1;
  
  // Update state to move to next challenge and increment skip counter
  setState({
    currentChallengeIndex: nextIndex,
    skipsUsed: skipsUsed + 1,
    userAnswers: {}, // Clear answers
    gradeResults: null, // Clear results
    hintsUsed: 0 // Reset hints for next challenge
  });
  
  // Provide feedback
  setTimeout(() => {
    const feedbackArea = document.getElementById("feedback-area");
    if (feedbackArea) {
      feedbackArea.innerHTML = `
        <div class="feedback info">
          <h3>⏭️ Problem Skipped</h3>
          <p>You've used ${skipsUsed + 1} of ${maxSkips} skips.</p>
          <p>${skipsUsed + 1 < maxSkips ? `You have ${maxSkips - skipsUsed - 1} skip(s) remaining.` : 'No skips remaining!'}</p>
        </div>
      `;
    }
  }, 100);
}

