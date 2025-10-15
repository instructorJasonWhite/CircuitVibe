/**
 * Review screen (after completing a challenge).
 */

import { navigateTo } from "../../router.js";
import { Button } from "../components/Button.js";
import { Card } from "../components/Card.js";

/**
 * Render Review screen.
 * @returns {HTMLElement}
 */
export function renderReview() {
  const container = document.createElement("div");
  container.className = "screen review-screen";

  const header = document.createElement("header");
  header.innerHTML = `<h2>Challenge Complete!</h2>`;

  const summaryCard = Card({
    title: "Summary",
    content: `
      <div class="review-summary">
        <p><strong>Challenge:</strong> DC Series Circuit #1</p>
        <p><strong>Result:</strong> ✓ Correct</p>
        <p><strong>Hints Used:</strong> 0</p>
        <p><strong>XP Earned:</strong> +10</p>
      </div>
      <div class="steps">
        <h4>Solution Steps:</h4>
        <ol>
          <li>R_total = 100 + 200 = 300 Ω</li>
          <li>I = V_total / R_total = 12 / 300 = 0.04 A</li>
        </ol>
      </div>
    `,
  });

  const btnGroup = document.createElement("div");
  btnGroup.className = "btn-group";

  const nextBtn = Button({
    label: "Next Challenge",
    onClick: () => navigateTo("solve"),
    variant: "primary",
  });

  const topicsBtn = Button({
    label: "Choose Another Topic",
    onClick: () => navigateTo("topic-select"),
    variant: "secondary",
  });

  btnGroup.appendChild(nextBtn);
  btnGroup.appendChild(topicsBtn);

  container.appendChild(header);
  container.appendChild(summaryCard);
  container.appendChild(btnGroup);

  return container;
}

