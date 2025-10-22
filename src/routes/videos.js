// src/routes/videos.js

const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');

router.get('/', videoController.getVideos);
router.get('/cached', videoController.getCachedVideos);
router.get('/:id', videoController.getVideoById);

module.exports = router;
