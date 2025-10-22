// src/controllers/videoController.js

const youtubeService = require('../services/youtubeService');
const Video = require('../models/Video');

exports.getVideos = async (req, res) => {
  try {
    const videos = await youtubeService.getChannelVideos();
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getVideoById = async (req, res) => {
  try {
    const { id } = req.params;
    const video = await youtubeService.getVideoDetails(id);
    res.json(video);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCachedVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ publishedAt: -1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
