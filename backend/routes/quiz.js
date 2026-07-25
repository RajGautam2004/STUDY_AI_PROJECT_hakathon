import express from "express";
import { v4 as uuidv4 } from "uuid";
import db from "../db.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { generateText } from "../services/aiProvider.js";

const router = express.Router();
router.use(requireAuth);

// Generate a quiz from a material (or a free topic if no material given)
router.post("/generate", async (req, res) => {
  try {
    const { materialId, topic, numQuestions = 8, difficulty = "medium" } = req.body;

    let sourceText = "";
    let quizTopic = topic || "General knowledge";

    if (materialId) {
      const material = db
        .prepare("SELECT * FROM materials WHERE id = ? AND userId = ?")
        .get(materialId, req.userId);
      if (!material) return res.status(404).json({ error: "Material not found" });
      sourceText = (material.content || "").slice(0, 6000);
      quizTopic = material.title;
    }

    const messages = [
      {
        role: "system",
        content:
          "You are a quiz generator for students. Respond with strict JSON only, no markdown fences."
      },
      {
        role: "user",
        content: `Create ${numQuestions} multiple-choice questions at ${difficulty} difficulty.
${sourceText ? `Base the questions strictly on this study material:\n${sourceText}` : `Topic: ${quizTopic}`}

Return JSON:
{
  "topic": "${quizTopic}",
  "questions": [
    {
      "id": 1,
      "question": "text",
      "options": ["A text","B text","C text","D text"],
      "correctIndex": 0,
      "explanation": "short explanation",
      "subtopic": "short subtopic label for weak-area tracking"
    }
  ]
}
Only return JSON.`
      }
    ];

    const quizData = await generateText(messages, { json: true });
    const id = uuidv4();
    db.prepare(
      `INSERT INTO quizzes (id, userId, materialId, topic, questionsJson, createdAt)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(id, req.userId, materialId || null, quizData.topic || quizTopic, JSON.stringify(quizData.questions), new Date().toISOString());

    res.json({ id, topic: quizData.topic || quizTopic, questions: quizData.questions });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Submit answers, score, track weak topics
router.post("/:id/submit", (req, res) => {
  try {
    const quiz = db
      .prepare("SELECT * FROM quizzes WHERE id = ? AND userId = ?")
      .get(req.params.id, req.userId);
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });

    const questions = JSON.parse(quiz.questionsJson);
    const { answers } = req.body; // { questionId: selectedIndex }

    let score = 0;
    const weakTopics = new Set();
    const results = questions.map((q) => {
      const selected = answers ? answers[q.id] : undefined;
      const correct = selected === q.correctIndex;
      if (correct) score++;
      else if (q.subtopic) weakTopics.add(q.subtopic);
      return { id: q.id, correct, correctIndex: q.correctIndex, selected, explanation: q.explanation };
    });

    const attemptId = uuidv4();
    db.prepare(
      `INSERT INTO quiz_attempts (id, userId, quizId, score, total, weakTopics, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(
      attemptId,
      req.userId,
      quiz.id,
      score,
      questions.length,
      JSON.stringify([...weakTopics]),
      new Date().toISOString()
    );

    res.json({
      attemptId,
      score,
      total: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      passed: score / questions.length >= 0.5,
      weakTopics: [...weakTopics],
      results
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/", (req, res) => {
  const rows = db
    .prepare("SELECT id, topic, materialId, createdAt FROM quizzes WHERE userId = ? ORDER BY createdAt DESC")
    .all(req.userId);
  res.json(rows);
});

router.get("/attempts", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM quiz_attempts WHERE userId = ? ORDER BY createdAt DESC")
    .all(req.userId);
  res.json(rows.map((r) => ({ ...r, weakTopics: JSON.parse(r.weakTopics || "[]") })));
});

router.get("/:id", (req, res) => {
  const quiz = db
    .prepare("SELECT * FROM quizzes WHERE id = ? AND userId = ?")
    .get(req.params.id, req.userId);
  if (!quiz) return res.status(404).json({ error: "Not found" });
  res.json({ id: quiz.id, topic: quiz.topic, questions: JSON.parse(quiz.questionsJson) });
});

export default router;
