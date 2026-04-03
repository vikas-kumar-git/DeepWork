/**
 * Calculate XP based on session duration
 * Base: 10 XP per minute
 * Bonus: 50% extra if session completed
 */
const calculateXP = (durationMinutes, completed) => {
  const baseXP = durationMinutes * 10;
  const bonus = completed ? baseXP * 0.5 : 0;
  return Math.floor(baseXP + bonus);
};

/**
 * Calculate level based on XP points
 * Level = Math.floor(XP / 1000) + 1
 */
const calculateLevel = (xpPoints) => {
  return Math.floor(xpPoints / 1000) + 1;
};

/**
 * Check if user earned a badge
 */
const checkBadges = (analytics, totalSessions, xpPoints) => {
  const badges = [];

  if (totalSessions === 1) {
    badges.push('first_session');
  }
  if (totalSessions === 7) {
    badges.push('week_warrior');
  }
  if (totalSessions === 100) {
    badges.push('100_sessions');
  }
  if (xpPoints >= 10000) {
    badges.push('focus_master');
  }
  if (analytics.current_streak >= 30) {
    badges.push('unstoppable');
  }

  return badges;
};

module.exports = {
  calculateXP,
  calculateLevel,
  checkBadges,
};
