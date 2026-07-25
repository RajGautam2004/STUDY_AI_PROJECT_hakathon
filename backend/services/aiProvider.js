import axios from "axios";
import "dotenv/config";

/**
 * Unified AI text-generation helper.
 * Switch providers by changing AI_PROVIDER in .env to "gemini" or "groq".
 * Add your own API key in .env — no key is stored in this code.
 */

const PROVIDER = (process.env.AI_PROVIDER || "groq").toLowerCase();

async function callGroq(messages, { json = false } = {}) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey.includes("your_")) {
    throw new Error(
      "GROQ_API_KEY is not set. Add your key in backend/.env (get one free at https://console.groq.com/keys)"
    );
  }
  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

  const res = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model,
      messages,
      temperature: 0.4,
      response_format: json ? { type: "json_object" } : undefined
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      }
    }
  );

  return res.data.choices[0].message.content;
}

async function callGemini(messages, { json = false } = {}) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.includes("your_")) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add your key in backend/.env (get one free at https://aistudio.google.com/app/apikey)"
    );
  }
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  // Gemini uses a slightly different message format — convert OpenAI-style messages.
  const systemMsg = messages.find((m) => m.role === "system");
  const otherMsgs = messages.filter((m) => m.role !== "system");

  const contents = otherMsgs.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }]
  }));

  const body = {
    contents,
    ...(systemMsg
      ? { systemInstruction: { parts: [{ text: systemMsg.content }] } }
      : {}),
    generationConfig: {
      temperature: 0.4,
      ...(json ? { responseMimeType: "application/json" } : {})
    }
  };

  const res = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    body,
    { headers: { "Content-Type": "application/json" } }
  );

  return res.data.candidates[0].content.parts.map((p) => p.text).join("\n");
}

/**
 * generateText - main entry point used by every route.
 * messages: [{ role: "system"|"user"|"assistant", content: "..." }]
 * options.json: true -> ask the model to return raw JSON (parsed automatically)
 */
export async function generateText(messages, options = {}) {
  let raw;
  if (PROVIDER === "gemini") {
    raw = await callGemini(messages, options);
  } else {
    raw = await callGroq(messages, options);
  }

  if (options.json) {
    // Strip markdown code fences if the model added them anyway
    const cleaned = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
    try {
      return JSON.parse(cleaned);
    } catch (e) {
      throw new Error("AI did not return valid JSON: " + cleaned.slice(0, 300));
    }
  }
  return raw;
}

export function currentProvider() {
  return PROVIDER;
}
