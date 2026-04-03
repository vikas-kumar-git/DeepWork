const mongoose = require('mongoose');

const gamificationSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  xp_points: {
    type: Number,
    default: 0,
  },
  level: {
    type: Number,
    default: 1,
  },
  badges: [
    {
      name: {
        type: String,
        enum: ['first_session', 'week_warrior', 'focus_master', '100_sessions', 'unstoppable'],
      },
      earned_at: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Gamification', gamificationSchema);
