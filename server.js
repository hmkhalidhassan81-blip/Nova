import express from "express";
import { GoogleGenAI } from "@google/genai";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = process.env.PORT || 3000;
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;
const here = path.dirname(fileURLToPath(import.meta.url));

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));

app.get("/", async (_req, res) => {
  try {
    const html = await readFile(path.join(here, "index.html"), "utf8");
    res.type("html").send(html);
  } catch {
    res.status(500).send("NOVA AI could not load its interface.");
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(ai) });
});

app.post("/api/chat", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

  if (!message) {
    return res.status(400).json({ error: "Please enter a message." });
  }
  if (message.length > 4000) {
    return res.status(400).json({ error: "Please keep messages under 4,000 characters." });
  }
  if (!ai) {
    return res.status(503).json({
      error: "NOVA is not connected yet. The server administrator needs to configure GEMINI_API_KEY."
    });
  }

  try {
    const response = await ai.interactions.create({
      model: "gemini-3.8-flash",
      system_instruction: "You are NOVA, a helpful, friendly personal AI assistant. Give clear, age-appropriate answers. If you are unsure, say so.",
      input: message,
      store: false
    });

    const reply = response.output_text?.trim();
    if (!reply) {
      return res.status(502).json({ error: "The AI returned an empty response. Please try again." });
    }
    return res.json({ reply });
  } catch (error) {
    console.error("Gemini request failed:", error?.message || "Unknown error");
    return res.status(502).json({
      error: "NOVA could not get a response right now. Please try again later."
    });
  }
});

app.listen(port, () => {
  console.log(`NOVA AI server listening on port ${port}`);
});
