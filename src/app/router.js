/**
 * Simple hash-based router for SPA navigation.
 */

import { setState } from "./state/store.js";

const routes = {
  "": "home",
  "#home": "home",
  "#topic-select": "topic-select",
  "#solve": "solve",
  "#review": "review",
};

/**
 * Initialize router: listen to hash changes and navigate to initial route.
 */
export function initRouter() {
  window.addEventListener("hashchange", handleRouteChange);
  handleRouteChange(); // Initial route
}

/**
 * Handle route change from hash.
 */
function handleRouteChange() {
  const hash = window.location.hash || "";
  const screen = routes[hash] || "home";
  setState({ currentScreen: screen });
}

/**
 * Navigate to a route.
 * @param {string} screenName
 */
export function navigateTo(screenName) {
  console.log("Navigating to:", screenName);
  // Find the hash, preferring ones that start with # over empty string
  const hash = Object.keys(routes)
    .filter((key) => routes[key] === screenName)
    .sort((a, b) => (a.startsWith("#") ? -1 : 1))[0];
  
  if (hash !== undefined) {
    console.log("Setting hash to:", hash);
    window.location.hash = hash;
  } else {
    console.error("No route found for:", screenName);
  }
}

