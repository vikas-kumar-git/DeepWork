const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  total_focus_time: {
    type: Number,
    default: 0,
    description: 'Total focus time in minutes',
  },
  total_sessions: {
    type: Number,
    default: 0,
  },
  current_streak: {
    type: Number,
    default: 0,
    description: 'Current consecutive days with focus sessions',
  },
  longest_streak: {
    type: Number,
    default: 0,
  },
  sessions_completed: {
    type: Number,
    default: 0,
  },
  average_session_duration: {
    type: Number,
    default: 0,
  },
  last_session_date: {
    type: Date,
    default: null,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Analytics', analyticsSchema);
