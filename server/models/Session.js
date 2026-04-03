const mongoose = require('mongoose');

const soundSettingSchema = new mongoose.Schema({
  rain_volume: {
    type: Number,
    default: 50,
    min: 0,
    max: 100,
  },
  music_volume: {
    type: Number,
    default: 50,
    min: 0,
    max: 100,
  },
  ambient_volume: {
    type: Number,
    default: 50,
    min: 0,
    max: 100,
  },
}, { _id: false });

const focusSessionSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  duration: {
    type: Number,
    required: true,
    description: 'Duration in minutes',
  },
  environment: {
    type: String,
    enum: ['rain', 'cafe', 'night'],
    default: 'rain',
  },
  music_type: {
    type: String,
    enum: ['lofi', 'white noise', 'classical'],
    default: 'lofi',
  },
  completed: {
    type: Boolean,
    default: false,
  },
  start_time: {
    type: Date,
    default: Date.now,
  },
  end_time: {
    type: Date,
    default: null,
  },
  sound_settings: soundSettingSchema,
  xp_earned: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model('FocusSession', focusSessionSchema);
