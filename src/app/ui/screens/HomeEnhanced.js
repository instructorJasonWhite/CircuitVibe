/**
 * Enhanced Home screen with real progress stats.
 */

import { navigateTo } from "../../router.js";
import { Button } from "../components/Button.js";
import { Card } from "../components/Card.js";
import { getProgressStats } from "../../gamification.js";

/**
 * Render Home screen.
 * @returns {Promise<HTMLElement>}
 */
export async function renderHome() {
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

  // Get real progress stats
  const stats = await getProgressStats();

  const statsCard = Card({
    title: "Your Progress",
    content: `
      <div class="stats">
        <div class="stat-item">
          <span class="stat-label">XP</span>
          <span class="stat-value">${stats.xp || 0}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Streak</span>
          <span class="stat-value">${stats.streak || 0} day${stats.streak === 1 ? "" : "s"}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">Solved</span>
          <span class="stat-value">${stats.totalSolved || 0}</span>
        </div>
      </div>
      ${stats.achievements && stats.achievements.length > 0 ? `
        <div class="achievements">
          <h4>🏆 Achievements (${stats.achievements.length})</h4>
        </div>
      ` : ""}
    `,
  });

  container.appendChild(header);
  container.appendChild(welcomeCard);
  container.appendChild(startBtn);
  container.appendChild(statsCard);

  return container;
}

