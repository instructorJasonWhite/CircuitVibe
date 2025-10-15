/**
 * Home screen.
 */

import { navigateTo } from "../../router.js";
import { Button } from "../components/Button.js";
import { Card } from "../components/Card.js";

/**
 * Render Home screen.
 * @returns {HTMLElement}
 */
export function renderHome() {
  const container = document.createElement("div");
  container.className = "screen home-screen";

  const header = document.createElement("header");
  header.className = "app-header";
  header.innerHTML = `
    <h1>🎛️ Circuit Learning</h1>
    <p class="subtitle">Master electrical circuits through practice</p>
  `;

  const welcomeCard = Card({
    title: "Welcome!",
    content: `
      <p>Practice solving DC and AC circuits with instant feedback.</p>
      <p>Choose from series, parallel, RC, RL, and RLC circuits.</p>
      <p>Progress at your own pace with hints and step-by-step explanations.</p>
    `,
  });

  const startBtn = Button({
    label: "Start Learning",
    onClick: () => navigateTo("topic-select"),
    variant: "primary",
  });

  const statsCard = Card({
    title: "Your Progress",
    content: `
      <div class="stats">
        <div class="stat-item">
          <span class="stat-label">XP</span>
          <span class="stat-value">0</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Streak</span>
          <span class="stat-value">0 days</span>
        </div>
      </div>
    `,
  });

  container.appendChild(header);
  container.appendChild(welcomeCard);
  container.appendChild(startBtn);
  container.appendChild(statsCard);

  return container;
}

