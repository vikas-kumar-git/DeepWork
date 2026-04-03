const Analytics = require('../models/Analytics');
const Gamification = require('../models/Gamification');

exports.getAnalytics = async (req, res) => {
  try {
    const user_id = req.user_id;

    const analytics = await Analytics.findOne({ user_id });
    const gamification = await Gamification.findOne({ user_id });

    if (!analytics) {
      return res.status(404).json({ message: 'Analytics not found' });
    }

    res.json({
      analytics: {
        total_focus_time: analytics.total_focus_time,
        total_sessions: analytics.total_sessions,
        sessions_completed: analytics.sessions_completed,
        current_streak: analytics.current_streak,
        longest_streak: analytics.longest_streak,
        average_session_duration: analytics.average_session_duration.toFixed(2),
      },
      gamification: {
        xp_points: gamification?.xp_points || 0,
        level: gamification?.level || 1,
        badges: gamification?.badges || [],
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const user_id = req.user_id;

    const analytics = await Analytics.findOne({ user_id });
    const gamification = await Gamification.findOne({ user_id });

    if (!analytics) {
      return res.status(404).json({ message: 'Analytics not found' });
    }

    res.json({
      dashboard: {
        user_id,
        analytics: {
          total_focus_time: analytics.total_focus_time,
          total_sessions: analytics.total_sessions,
          sessions_completed: analytics.sessions_completed,
          current_streak: analytics.current_streak,
          longest_streak: analytics.longest_streak,
          average_session_duration: analytics.average_session_duration.toFixed(2),
          last_session_date: analytics.last_session_date,
          created_at: analytics.created_at,
        },
        gamification: {
          xp_points: gamification?.xp_points || 0,
          level: gamification?.level || 1,
          badges: gamification?.badges || [],
        },
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.resetStreak = async (req, res) => {
  try {
    const user_id = req.user_id;

    const analytics = await Analytics.findOne({ user_id });
    if (!analytics) {
      return res.status(404).json({ message: 'Analytics not found' });
    }

    // Reset current streak if last session was more than 1 day ago
    const lastSession = new Date(analytics.last_session_date);
    const today = new Date();
    const dayDiff = Math.floor((today - lastSession) / (1000 * 60 * 60 * 24));

    if (dayDiff > 1) {
      analytics.current_streak = 0;
      await analytics.save();
    }

    res.json({ message: 'Streak updated', current_streak: analytics.current_streak });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
