import express from "express";
import { v4 as uuidv4 } from "uuid";
import db from "../db.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(requireAuth);

// Save onboarding goals + to-do list
router.post("/", (req, res) => {
  const { examName, goal, deadline, todos } = req.body;
  const id = uuidv4();
  db.prepare(
    `INSERT INTO goals (id, userId, examName, goal, deadline, todos, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    req.userId,
    examName || "",
    goal || "",
    deadline || "",
    JSON.stringify(todos || []),
    new Date().toISOString()
  );
  res.json({ id, examName, goal, deadline, todos });
});

router.get("/latest", (req, res) => {
  const row = db
    .prepare("SELECT * FROM goals WHERE userId = ? ORDER BY createdAt DESC LIMIT 1")
    .get(req.userId);
  if (!row) return res.json(null);
  res.json({ ...row, todos: JSON.parse(row.todos || "[]") });
});

export default router;
