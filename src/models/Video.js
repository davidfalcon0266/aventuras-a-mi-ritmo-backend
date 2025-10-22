// src/models/Video.js

const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  videoId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  thumbnail: String,
  publishedAt: Date,
  views: Number,
  likes: Number,
  category: {
    type: String,
    enum: ['beach', 'city', 'adventure', 'other'],
    default: 'other'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Video', videoSchema);
