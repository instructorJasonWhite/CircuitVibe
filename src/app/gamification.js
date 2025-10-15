/**
 * Gamification system: XP, streaks, achievements.
 */

import { getProgress, setProgress, getSettings, setSettings } from "../storage/db.js";

/**
 * Award XP for completing a challenge.
 * @param {number} baseXP
 * @param {number} hintsUsed
 * @returns {number} - XP awarded
 */
export function awardXP(baseXP = 10, hintsUsed = 0) {
  // Reduce XP slightly for each hint used
  const penalty = Math.min(hintsUsed * 2, 5);
  return Math.max(baseXP - penalty, 1);
}

/**
 * Update streak based on last completion date.
 * @param {Object} userProgress
 * @returns {number} - New streak
 */
export async function updateStreak(userProgress = {}) {
  const today = new Date().toDateString();
  const lastDate = userProgress.lastCompletionDate;

  if (!lastDate) {
    // First completion
    return 1;
  }

  const last = new Date(lastDate);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (last.toDateString() === today) {
    // Already completed today
    return userProgress.streak || 1;
  } else if (last.toDateString() === yesterday.toDateString()) {
    // Consecutive day
    return (userProgress.streak || 1) + 1;
  } else {
    // Streak broken
    return 1;
  }
}

/**
 * Check and award achievements.
 * @param {Object} userProgress
 * @returns {string[]} - New achievements unlocked
 */
export function checkAchievements(userProgress) {
  const newAchievements = [];
  const achievements = userProgress.achievements || [];

  const checks = [
    { id: "first_solve", condition: userProgress.totalSolved >= 1, name: "First Circuit Solved!" },
    { id: "ten_solves", condition: userProgress.totalSolved >= 10, name: "Circuit Enthusiast" },
    { id: "streak_3", condition: userProgress.streak >= 3, name: "3-Day Streak" },
    { id: "streak_7", condition: userProgress.streak >= 7, name: "Week Warrior" },
    { id: "perfectionist", condition: userProgress.perfectSolves >= 5, name: "Perfectionist (5 no-hint solves)" },
  ];

  for (const check of checks) {
    if (check.condition && !achievements.includes(check.id)) {
      newAchievements.push({ id: check.id, name: check.name });
      achievements.push(check.id);
    }
  }

  return newAchievements;
}

/**
 * Record challenge completion and update gamification stats.
 * @param {string} challengeId
 * @param {boolean} correct
 * @param {number} hintsUsed
 * @returns {Promise<Object>} - Updated progress
 */
export async function recordCompletion(challengeId, correct, hintsUsed = 0) {
  // Get current progress
  const settings = (await getSettings()) || {
    xp: 0,
    streak: 0,
    totalSolved: 0,
    perfectSolves: 0,
    achievements: [],
    lastCompletionDate: null,
  };

  if (correct) {
    // Award XP
    const xpEarned = awardXP(10, hintsUsed);
    settings.xp += xpEarned;
    settings.totalSolved = (settings.totalSolved || 0) + 1;

    if (hintsUsed === 0) {
      settings.perfectSolves = (settings.perfectSolves || 0) + 1;
    }

    // Update streak
    settings.streak = await updateStreak(settings);
    settings.lastCompletionDate = new Date().toDateString();

    // Check achievements
    const newAchievements = checkAchievements(settings);
    settings.newAchievements = newAchievements; // Temporary field for UI

    // Save settings
    await setSettings(settings);

    // Save challenge-specific progress
    await setProgress(challengeId, {
      status: "solved",
      hintsUsed,
      timestamp: Date.now(),
    });

    return { ...settings, xpEarned, newAchievements };
  }

  return settings;
}

/**
 * Get user progress stats.
 * @returns {Promise<Object>}
 */
export async function getProgressStats() {
  const settings = (await getSettings()) || {
    xp: 0,
    streak: 0,
    totalSolved: 0,
    perfectSolves: 0,
    achievements: [],
  };
  return settings;
}

