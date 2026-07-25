import express from "express";
import { v4 as uuidv4 } from "uuid";
import db from "../db.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { generateText } from "../services/aiProvider.js";

const router = express.Router();
router.use(requireAuth);

router.post("/generate", async (req, res) => {
  try {
    const { materialId, topic, numCards = 12 } = req.body;

    let sourceText = "";
    let cardTopic = topic || "General interview prep";

    if (materialId) {
      const material = db
        .prepare("SELECT * FROM materials WHERE id = ? AND userId = ?")
        .get(materialId, req.userId);
      if (!material) return res.status(404).json({ error: "Material not found" });
      sourceText = (material.content || "").slice(0, 6000);
      cardTopic = material.title;
    }

    const messages = [
      {
        role: "system",
        content: "You create flashcards for interview and exam prep. Respond with strict JSON only."
      },
      {
        role: "user",
        content: `Create ${numCards} flashcards (front = question/term, back = concise answer/definition).
${sourceText ? `Base them on this material:\n${sourceText}` : `Topic: ${cardTopic}`}

Return JSON:
{ "topic": "${cardTopic}", "cards": [ { "front": "...", "back": "..." } ] }
Only return JSON.`
      }
    ];

    const data = await generateText(messages, { json: true });
    const id = uuidv4();
    db.prepare(
      `INSERT INTO flashcards (id, userId, materialId, topic, cardsJson, createdAt)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(id, req.userId, materialId || null, data.topic || cardTopic, JSON.stringify(data.cards), new Date().toISOString());

    res.json({ id, topic: data.topic || cardTopic, cards: data.cards });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/", (req, res) => {
  const rows = db
    .prepare("SELECT id, topic, materialId, createdAt FROM flashcards WHERE userId = ? ORDER BY createdAt DESC")
    .all(req.userId);
  res.json(rows);
});

router.get("/:id", (req, res) => {
  const row = db
    .prepare("SELECT * FROM flashcards WHERE id = ? AND userId = ?")
    .get(req.params.id, req.userId);
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ id: row.id, topic: row.topic, cards: JSON.parse(row.cardsJson) });
});

export default router;
