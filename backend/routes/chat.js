import express from "express";
import { v4 as uuidv4 } from "uuid";
import db from "../db.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { generateText } from "../services/aiProvider.js";
import { chunkText, retrieveRelevantChunks } from "../services/textChunk.js";

const router = express.Router();
router.use(requireAuth);

router.post("/ask", async (req, res) => {
  try {
    const { question, materialIds } = req.body;
    if (!question) return res.status(400).json({ error: "question is required" });

    let materials;
    if (materialIds && materialIds.length) {
      const placeholders = materialIds.map(() => "?").join(",");
      materials = db
        .prepare(
          `SELECT * FROM materials WHERE userId = ? AND id IN (${placeholders})`
        )
        .all(req.userId, ...materialIds);
    } else {
      materials = db
        .prepare("SELECT * FROM materials WHERE userId = ? ORDER BY createdAt DESC LIMIT 5")
        .all(req.userId);
    }

    if (!materials.length) {
      return res.status(400).json({
        error: "No study material found. Upload a PDF/text or fetch AI resources first."
      });
    }

    // Build a labelled source list, chunk each, retrieve top relevant chunks per source
    let sourceBlocks = [];
    materials.forEach((m, i) => {
      const chunks = chunkText(m.content || "");
      const relevant = retrieveRelevantChunks(chunks, question, 3);
      relevant.forEach((c) => {
        sourceBlocks.push({
          label: `[S${i + 1}]`,
          title: m.title,
          text: c.text
        });
      });
    });

    const contextText = sourceBlocks
      .map((b) => `${b.label} (${b.title}): ${b.text}`)
      .join("\n\n");

    const messages = [
      {
        role: "system",
        content:
          "You are a helpful study tutor. Answer ONLY using the provided sources. Always cite the source labels like [S1], [S2] inline after the relevant sentence. If the sources don't contain the answer, say so honestly."
      },
      {
        role: "user",
        content: `Sources:\n${contextText}\n\nQuestion: ${question}\n\nAnswer clearly and cite sources inline.`
      }
    ];

    const answer = await generateText(messages, { json: false });

    const citations = materials.map((m, i) => ({ label: `[S${i + 1}]`, title: m.title, id: m.id }));

    db.prepare(
      `INSERT INTO chat_messages (id, userId, role, content, citations, createdAt) VALUES (?, ?, 'user', ?, NULL, ?)`
    ).run(uuidv4(), req.userId, question, new Date().toISOString());

    db.prepare(
      `INSERT INTO chat_messages (id, userId, role, content, citations, createdAt) VALUES (?, ?, 'assistant', ?, ?, ?)`
    ).run(uuidv4(), req.userId, answer, JSON.stringify(citations), new Date().toISOString());

    res.json({ answer, citations });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/history", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM chat_messages WHERE userId = ? ORDER BY createdAt ASC")
    .all(req.userId);
  res.json(
    rows.map((r) => ({ ...r, citations: r.citations ? JSON.parse(r.citations) : null }))
  );
});

export default router;
