/**
 * Topic selection screen.
 */

import { navigateTo } from "../../router.js";
import { setState } from "../../state/store.js";
import { Button } from "../components/Button.js";
import { Card } from "../components/Card.js";
import { getChallengesByTopic } from "../../challengeLoader.js";

const topics = [
  { id: "dc_series", name: "DC Series Circuits", difficulty: "Beginner", icon: "⚡" },
  { id: "dc_parallel", name: "DC Parallel Circuits", difficulty: "Beginner", icon: "🔌" },
  { id: "ac_resistive", name: "AC Resistive Circuits", difficulty: "Intermediate", icon: "〜" },
  { id: "ac_rc", name: "RC Circuits (AC)", difficulty: "Intermediate", icon: "📊" },
  { id: "ac_rl", name: "RL Circuits (AC)", difficulty: "Intermediate", icon: "🧲" },
  { id: "ac_rlc", name: "RLC Circuits (AC)", difficulty: "Advanced", icon: "🎚️" },
];

/**
 * Render Topic Select screen.
 * @returns {HTMLElement}
 */
export function renderTopicSelect() {
  const container = document.createElement("div");
  container.className = "screen topic-select-screen";

  const header = document.createElement("header");
  header.innerHTML = `<h2>Choose a Topic</h2>`;

  const backBtn = Button({
    label: "← Back",
    onClick: () => navigateTo("home"),
    variant: "secondary",
  });

  const topicsGrid = document.createElement("div");
  topicsGrid.className = "topics-grid";

  topics.forEach((topic) => {
    const topicCard = document.createElement("div");
    topicCard.className = "topic-card";
    topicCard.innerHTML = `
      <div class="topic-icon">${topic.icon}</div>
      <h3>${topic.name}</h3>
      <span class="topic-difficulty">${topic.difficulty}</span>
    `;
    topicCard.onclick = () => selectTopic(topic.id);
    topicsGrid.appendChild(topicCard);
  });

  container.appendChild(backBtn);
  container.appendChild(header);
  container.appendChild(topicsGrid);

  return container;
}

/**
 * Handle topic selection.
 * @param {string} topicId
 */
async function selectTopic(topicId) {
  // Load and shuffle challenges for this topic
  const challenges = getChallengesByTopic(topicId, true); // true = shuffle
  
  setState({ 
    selectedTopic: topicId, 
    currentChallengeIndex: 0,
    topicChallenges: challenges, // Store shuffled challenges
    skipsUsed: 0, // Reset skips for new topic
    hintsUsed: 0 // Reset hints for new topic
  });
  
  navigateTo("solve");
}

