import express from "express";
import { v4 as uuidv4 } from "uuid";
import db from "../db.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { generateText } from "../services/aiProvider.js";

const router = express.Router();
router.use(requireAuth);

// Generate a day-by-day / week-by-week study plan based on goal + deadline
router.post("/generate", async (req, res) => {
  try {
    const { examName, goal, deadline, todos, goalId } = req.body;

    const today = new Date().toISOString().slice(0, 10);

    const messages = [
      {
        role: "system",
        content:
          "You are an expert academic study planner. You always respond with strict JSON only, no prose, no markdown fences."
      },
      {
        role: "user",
        content: `Create a detailed study plan.
Exam / Goal: ${examName || goal}
Student's stated goal: ${goal}
Today's date: ${today}
Target deadline: ${deadline}
Existing to-do items: ${JSON.stringify(todos || [])}

Return JSON with this exact shape:
{
  "summary": "short motivating summary of the plan",
  "totalDays": number,
  "weeks": [
    {
      "weekNumber": 1,
      "theme": "short theme for the week",
      "days": [
        { "date": "YYYY-MM-DD", "focus": "topic to study", "tasks": ["task1","task2"], "hours": 2 }
      ]
    }
  ]
}
Keep it realistic, spread across the time available until the deadline. Only return JSON.`
      }
    ];

    const plan = await generateText(messages, { json: true });

    const id = uuidv4();
    db.prepare(
      "INSERT INTO study_plans (id, userId, goalId, planJson, createdAt) VALUES (?, ?, ?, ?, ?)"
    ).run(id, req.userId, goalId || null, JSON.stringify(plan), new Date().toISOString());

    res.json({ id, plan });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/latest", (req, res) => {
  const row = db
    .prepare("SELECT * FROM study_plans WHERE userId = ? ORDER BY createdAt DESC LIMIT 1")
    .get(req.userId);
  if (!row) return res.json(null);
  res.json({ id: row.id, plan: JSON.parse(row.planJson) });
});

export default router;
