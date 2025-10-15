/**
 * Minimal event-driven store for app state.
 */

const initialState = {
  currentScreen: "home", // home | topic-select | solve | review
  selectedTopic: null, // dc_series | dc_parallel | ac_resistive | ac_rc | ac_rl | rlc
  currentChallenge: null,
  currentPack: null,
  currentChallengeIndex: 0,
  lastChallengeIndex: -1,
  topicChallenges: [], // Shuffled challenges for current topic
  userAnswers: {},
  gradeResults: null,
  showHints: false,
  hintsUsed: 0,
  skipsUsed: 0,
  maxSkips: 2,
  xp: 0,
  streak: 0,
  achievements: [],
};

let state = { ...initialState };
const listeners = new Set();

/**
 * Get current state (read-only).
 */
export function getState() {
  return { ...state };
}

/**
 * Update state and notify listeners.
 * @param {Partial<typeof state>} updates
 */
export function setState(updates) {
  state = { ...state, ...updates };
  notifyListeners();
}

/**
 * Subscribe to state changes.
 * @param {Function} callback
 * @returns {Function} unsubscribe function
 */
export function subscribe(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

/**
 * Notify all listeners of state change.
 */
function notifyListeners() {
  listeners.forEach((callback) => callback(state));
}

/**
 * Reset state to initial.
 */
export function resetState() {
  state = { ...initialState };
  notifyListeners();
}

