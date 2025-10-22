// src/services/youtubeService.js

const axios = require('axios');

class YouTubeService {
  constructor() {
    this.apiKey = process.env.YOUTUBE_API_KEY;
    this.channelId = process.env.YOUTUBE_CHANNEL_ID;
    this.baseUrl = 'https://www.googleapis.com/youtube/v3';
  }

  async getChannelVideos(maxResults = 12) {
    try {
      const response = await axios.get(`${this.baseUrl}/search`, {
        params: {
          key: this.apiKey,
          channelId: this.channelId,
          part: 'snippet',
          order: 'date',
          maxResults: maxResults,
          type: 'video'
        }
      });
      console.log(response)
      return response.data.items;
    } catch (error) {
      console.error('Error obteniendo videos:', error.message);
      throw error;
    }
  }

  async getVideoDetails(videoId) {
    try {
      const response = await axios.get(`${this.baseUrl}/videos`, {
        params: {
          key: this.apiKey,
          id: videoId,
          part: 'snippet,statistics,contentDetails'
        }
      });
      return response.data.items;
    } catch (error) {
      console.error('Error obteniendo detalles del video:', error.message);
      throw error;
    }
  }

  async getPlaylists() {
    try {
      const response = await axios.get(`${this.baseUrl}/playlists`, {
        params: {
          key: this.apiKey,
          channelId: this.channelId,
          part: 'snippet,contentDetails',
          maxResults: 25
        }
      });
      return response.data.items;
    } catch (error) {
      console.error('Error obteniendo playlists:', error.message);
      throw error;
    }
  }
}

module.exports = new YouTubeService();
