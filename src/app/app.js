/**
 * Main app controller: wires router, state, and screens together.
 */

import { initRouter } from "./router.js";
import { getState, subscribe } from "./state/store.js";
import { renderHome } from "./ui/screens/HomeEnhanced.js";
import { renderTopicSelect } from "./ui/screens/TopicSelect.js";
import { renderSolve } from "./ui/screens/SolveEnhanced.js";
import { renderReview } from "./ui/screens/Review.js";

/**
 * Initialize the app.
 * @param {HTMLElement} rootElement
 */
export function initApp(rootElement) {
  // Initialize router
  initRouter();

  // Subscribe to state changes and re-render
  subscribe((state) => {
    render(rootElement, state);
  });

  // Initial render
  render(rootElement, getState());
}

/**
 * Render the app based on current state.
 * @param {HTMLElement} rootElement
 * @param {Object} state
 */
async function render(rootElement, state) {
  // Clear current content
  rootElement.innerHTML = "";

  // Render appropriate screen
  let screen;
  switch (state.currentScreen) {
    case "home":
      screen = await renderHome();
      break;
    case "topic-select":
      screen = renderTopicSelect();
      break;
    case "solve":
      screen = renderSolve();
      break;
    case "review":
      screen = renderReview();
      break;
    default:
      screen = await renderHome();
  }

  rootElement.appendChild(screen);
}

