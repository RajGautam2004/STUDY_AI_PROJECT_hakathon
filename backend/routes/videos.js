import express from "express";
import axios from "axios";
import db from "../db.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { generateText } from "../services/aiProvider.js";

const router = express.Router();
router.use(requireAuth);

// Recommend videos for a topic (interest area or a weak topic from a quiz attempt).
// If YOUTUBE_API_KEY is set, fetches real YouTube results; otherwise builds
// direct YouTube search links (no key required) plus AI-suggested search phrases.
router.post("/recommend", async (req, res) => {
  try {
    const { topic, useWeakTopics } = req.body;

    let topics = topic ? [topic] : [];

    if (useWeakTopics) {
      const attempts = db
        .prepare("SELECT weakTopics FROM quiz_attempts WHERE userId = ? ORDER BY createdAt DESC LIMIT 5")
        .all(req.userId);
      const weak = new Set();
      attempts.forEach((a) => JSON.parse(a.weakTopics || "[]").forEach((t) => weak.add(t)));
      topics = [...weak];
    }

    if (!topics.length) {
      return res.status(400).json({ error: "Provide a topic, or have quiz attempts with weak areas." });
    }

    const youtubeKey = process.env.YOUTUBE_API_KEY;
    const results = [];

    for (const t of topics.slice(0, 6)) {
      if (youtubeKey && !youtubeKey.includes("your_")) {
        try {
          const ytRes = await axios.get("https://www.googleapis.com/youtube/v3/search", {
            params: {
              part: "snippet",
              q: `${t} tutorial`,
              maxResults: 3,
              type: "video",
              key: youtubeKey
            }
          });
          const videos = ytRes.data.items.map((item) => ({
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
            url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
            thumbnail: item.snippet.thumbnails?.medium?.url
          }));
          results.push({ topic: t, videos });
          continue;
        } catch (e) {
          // fall through to link-based fallback
        }
      }

      results.push({
        topic: t,
        videos: [],
        searchUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(t + " tutorial")}`
      });
    }

    res.json({ topics, results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
