/**
 * Challenge loader: fetches and manages challenge packs.
 */

// Import challenge packs
import introPack from "../data/challenges/pack_intro.json";
import dcPack from "../data/challenges/pack_dc.json";
import acPack from "../data/challenges/pack_ac.json";

const packs = {
  intro: introPack,
  dc_circuits: dcPack,
  ac_circuits: acPack,
};

/**
 * Get all available challenge packs.
 * @returns {Object[]}
 */
export function getAllPacks() {
  return Object.values(packs);
}

/**
 * Get a specific pack by ID.
 * @param {string} packId
 * @returns {Object | null}
 */
export function getPack(packId) {
  return packs[packId] || null;
}

/**
 * Shuffle array using Fisher-Yates algorithm.
 * @param {Array} array
 * @returns {Array} shuffled copy
 */
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Get challenges by topic.
 * @param {string} topic
 * @param {boolean} shuffle - Whether to randomize the order
 * @returns {Object[]}
 */
export function getChallengesByTopic(topic, shuffle = false) {
  const allChallenges = [];
  for (const pack of Object.values(packs)) {
    const filtered = pack.challenges.filter((c) => c.topic === topic);
    allChallenges.push(...filtered);
  }
  return shuffle ? shuffleArray(allChallenges) : allChallenges;
}

/**
 * Get a specific challenge by ID.
 * @param {string} challengeId
 * @returns {Object | null}
 */
export function getChallengeById(challengeId) {
  for (const pack of Object.values(packs)) {
    const challenge = pack.challenges.find((c) => c.id === challengeId);
    if (challenge) {
      return challenge;
    }
  }
  return null;
}

