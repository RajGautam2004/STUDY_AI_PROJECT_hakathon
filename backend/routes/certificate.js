import express from "express";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import db from "../db.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { generateCertificate } from "../services/certGenerator.js";

const router = express.Router();
router.use(requireAuth);

router.post("/generate/:attemptId", async (req, res) => {
  try {
    const attempt = db
      .prepare("SELECT * FROM quiz_attempts WHERE id = ? AND userId = ?")
      .get(req.params.attemptId, req.userId);
    if (!attempt) return res.status(404).json({ error: "Quiz attempt not found" });

    const percentage = (attempt.score / attempt.total) * 100;
    if (percentage < 50) {
      return res.status(400).json({
        error: `Score too low for a certificate (${Math.round(percentage)}%). You need 50% or higher.`
      });
    }

    const quiz = db.prepare("SELECT * FROM quizzes WHERE id = ?").get(attempt.quizId);
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.userId);

    const id = uuidv4();
    const date = new Date().toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    const filePath = await generateCertificate({
      id,
      studentName: user.name,
      topic: quiz ? quiz.topic : "Study Quiz",
      score: attempt.score,
      total: attempt.total,
      date
    });

    db.prepare(
      `INSERT INTO certificates (id, userId, quizAttemptId, topic, score, total, filePath, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      req.userId,
      attempt.id,
      quiz ? quiz.topic : "Study Quiz",
      attempt.score,
      attempt.total,
      filePath,
      new Date().toISOString()
    );

    res.json({ id, downloadUrl: `/api/certificate/${id}/download` });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/:id/download", (req, res) => {
  const cert = db
    .prepare("SELECT * FROM certificates WHERE id = ? AND userId = ?")
    .get(req.params.id, req.userId);
  if (!cert) return res.status(404).json({ error: "Not found" });
  res.download(path.resolve(cert.filePath), `certificate-${cert.id}.pdf`);
});

router.get("/", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM certificates WHERE userId = ? ORDER BY createdAt DESC")
    .all(req.userId);
  res.json(rows);
});

export default router;
