const FocusSession = require('../models/Session');
const Analytics = require('../models/Analytics');
const Gamification = require('../models/Gamification');
const { calculateXP, calculateLevel, checkBadges } = require('../utils/xpCalculator');

exports.startSession = async (req, res) => {
  try {
    const { duration, environment, music_type, sound_settings } = req.body;
    const user_id = req.user_id;

    if (!duration || duration <= 0) {
      return res.status(400).json({ message: 'Duration must be greater than 0' });
    }

    const session = new FocusSession({
      user_id,
      duration,
      environment: environment || 'rain',
      music_type: music_type || 'lofi',
      sound_settings: sound_settings || {
        rain_volume: 50,
        music_volume: 50,
        ambient_volume: 50,
      },
      start_time: new Date(),
    });

    await session.save();

    res.status(201).json({
      message: 'Focus session started',
      session: {
        id: session._id,
        user_id: session.user_id,
        duration: session.duration,
        environment: session.environment,
        music_type: session.music_type,
        start_time: session.start_time,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.endSession = async (req, res) => {
  try {
    const { session_id } = req.body;
    const user_id = req.user_id;

    const session = await FocusSession.findById(session_id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    if (session.user_id.toString() !== user_id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    session.completed = true;
    session.end_time = new Date();

    // Calculate XP
    const xpEarned = calculateXP(session.duration, true);
    session.xp_earned = xpEarned;

    await session.save();

    // Update analytics
    const analytics = await Analytics.findOne({ user_id });
    if (analytics) {
      analytics.total_focus_time += session.duration;
      analytics.total_sessions += 1;
      analytics.sessions_completed += 1;
      analytics.last_session_date = new Date();
      analytics.updated_at = new Date();

      // Update average session duration
      analytics.average_session_duration =
        analytics.total_focus_time / analytics.sessions_completed;

      // Update streak (simplified - in production, use cron job)
      const lastDate = analytics.last_session_date;
      const today = new Date();
      if (lastDate && lastDate.toDateString() !== today.toDateString()) {
        analytics.current_streak += 1;
      }

      if (analytics.current_streak > analytics.longest_streak) {
        analytics.longest_streak = analytics.current_streak;
      }

      await analytics.save();
    }

    // Update gamification
    const gamification = await Gamification.findOne({ user_id });
    if (gamification) {
      gamification.xp_points += xpEarned;
      gamification.level = calculateLevel(gamification.xp_points);

      // Check for badges
      const earnedBadges = checkBadges(
        analytics,
        analytics.total_sessions,
        gamification.xp_points
      );

      earnedBadges.forEach((badge) => {
        const badgeExists = gamification.badges.some((b) => b.name === badge);
        if (!badgeExists) {
          gamification.badges.push({ name: badge });
        }
      });

      gamification.updated_at = new Date();
      await gamification.save();
    }

    res.json({
      message: 'Session completed successfully',
      session: {
        id: session._id,
        completed: session.completed,
        duration: session.duration,
        xp_earned: xpEarned,
        end_time: session.end_time,
      },
      rewards: {
        xp: xpEarned,
        level: gamification.level,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSessions = async (req, res) => {
  try {
    const user_id = req.user_id;

    const sessions = await FocusSession.find({ user_id }).sort({ start_time: -1 });

    res.json({
      sessions,
      count: sessions.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSession = async (req, res) => {
  try {
    const { session_id } = req.params;
    const user_id = req.user_id;

    const session = await FocusSession.findById(session_id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    if (session.user_id.toString() !== user_id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    res.json({ session });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
