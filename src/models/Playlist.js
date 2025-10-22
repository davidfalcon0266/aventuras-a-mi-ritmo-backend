// src/models/Playlist.js

const mongoose = require('mongoose');

const playlistSchema = new mongoose.Schema({
  playlistId: {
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
  videoCount: Number
}, {
  timestamps: true
});

module.exports = mongoose.model('Playlist', playlistSchema);
