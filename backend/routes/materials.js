import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import db from "../db.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { extractPdfText } from "../services/pdfExtract.js";
import { generateText } from "../services/aiProvider.js";

const router = express.Router();
router.use(requireAuth);

const UPLOAD_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => cb(null, `${uuidv4()}-${file.originalname}`)
});
const upload = multer({ storage, limits: { fileSize: 25 * 1024 * 1024 } });

// Upload a PDF or text file as study material
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    let content = "";
    if (req.file.mimetype === "application/pdf") {
      content = await extractPdfText(req.file.path);
    } else {
      content = fs.readFileSync(req.file.path, "utf-8");
    }

    const id = uuidv4();
    db.prepare(
      `INSERT INTO materials (id, userId, title, source, filePath, content, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      req.userId,
      req.body.title || req.file.originalname,
      "upload",
      req.file.path,
      content,
      new Date().toISOString()
    );

    res.json({ id, title: req.body.title || req.file.originalname, chars: content.length });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Save a plain-text / pasted note as material
router.post("/text", (req, res) => {
  const { title, content } = req.body;
  if (!content) return res.status(400).json({ error: "content is required" });
  const id = uuidv4();
  db.prepare(
    `INSERT INTO materials (id, userId, title, source, filePath, content, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(id, req.userId, title || "Untitled note", "text", null, content, new Date().toISOString());
  res.json({ id, title: title || "Untitled note" });
});

// AI fetches / recommends study material and resources for the exam topic.
// If SERPER_API_KEY is set in .env, it also pulls real web search results;
// otherwise it falls back to the AI model's own knowledge of good resources.
router.post("/fetch-online", async (req, res) => {
  try {
    const { topic, examName } = req.body;
    const subject = topic || examName;
    if (!subject) return res.status(400).json({ error: "topic or examName is required" });

    let searchSnippets = "";
    const serperKey = process.env.SERPER_API_KEY;
    if (serperKey && !serperKey.includes("your_")) {
      try {
        const searchRes = await axios.post(
          "https://google.serper.dev/search",
          { q: `best study resources for ${subject}` },
          { headers: { "X-API-KEY": serperKey, "Content-Type": "application/json" } }
        );
        const organic = searchRes.data.organic || [];
        searchSnippets = organic
          .slice(0, 6)
          .map((r) => `- ${r.title}: ${r.link} — ${r.snippet || ""}`)
          .join("\n");
      } catch (err) {
        searchSnippets = "";
      }
    }

    const messages = [
      {
        role: "system",
        content:
          "You are a study resource curator. Respond with strict JSON only, no markdown fences."
      },
      {
        role: "user",
        content: `Subject / exam: ${subject}

${searchSnippets ? `Here are live web search results to base your picks on:\n${searchSnippets}\n` : ""}
Return JSON:
{
  "topicsToCover": ["topic1","topic2", "..."],
  "resources": [
    { "title": "resource title", "type": "article|video|book|course", "url": "https://... (use real known URLs, or homepage of the resource if unsure)", "description": "1 sentence why it helps" }
  ],
  "studyTips": ["tip1","tip2"]
}
Only return JSON, provide 6-10 resources.`
      }
    ];

    const data = await generateText(messages, { json: true });

    // Also store as a material entry so it can be used in chat/quiz/flashcards
    const id = uuidv4();
    const content = JSON.stringify(data, null, 2);
    db.prepare(
      `INSERT INTO materials (id, userId, title, source, filePath, content, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(id, req.userId, `AI-fetched resources: ${subject}`, "ai-fetch", null, content, new Date().toISOString());

    res.json({ id, ...data });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/", (req, res) => {
  const rows = db
    .prepare("SELECT id, title, source, createdAt, length(content) as chars FROM materials WHERE userId = ? ORDER BY createdAt DESC")
    .all(req.userId);
  res.json(rows);
});

router.get("/:id", (req, res) => {
  const row = db
    .prepare("SELECT * FROM materials WHERE id = ? AND userId = ?")
    .get(req.params.id, req.userId);
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
});

router.delete("/:id", (req, res) => {
  db.prepare("DELETE FROM materials WHERE id = ? AND userId = ?").run(req.params.id, req.userId);
  res.json({ success: true });
});

export default router;
