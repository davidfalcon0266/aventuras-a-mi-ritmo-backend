// src/routes/playlists.js

const express = require('express');
const router = express.Router();
const youtubeService = require('../services/youtubeService');

router.get('/', async (req, res) => {
  try {
    const playlists = await youtubeService.getPlaylists();
    res.json(playlists);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
