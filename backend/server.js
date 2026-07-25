import express from "express";
import cors from "cors";
import "dotenv/config";

import authRoutes from "./routes/auth.js";
import goalsRoutes from "./routes/goals.js";
import studyPlanRoutes from "./routes/studyplan.js";
import materialsRoutes from "./routes/materials.js";
import chatRoutes from "./routes/chat.js";
import quizRoutes from "./routes/quiz.js";
import flashcardsRoutes from "./routes/flashcards.js";
import certificateRoutes from "./routes/certificate.js";
import videosRoutes from "./routes/videos.js";
import { currentProvider } from "./services/aiProvider.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", aiProvider: currentProvider() });
});

app.use("/api/auth", authRoutes);
app.use("/api/goals", goalsRoutes);
app.use("/api/studyplan", studyPlanRoutes);
app.use("/api/materials", materialsRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/flashcards", flashcardsRoutes);
app.use("/api/certificate", certificateRoutes);
app.use("/api/videos", videosRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Study AI backend running on http://localhost:${PORT}`);
  console.log(`   AI provider: ${currentProvider()}`);
});
