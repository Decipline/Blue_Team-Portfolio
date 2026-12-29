// Express app for Hemant's Portfolio Assistant + static hosting.
// Used by server/index.js (local) and api/index.js (Vercel serverless).
//
// Security model:
//  - No secrets in frontend code. LLM access uses env vars only:
//      LLM_API_KEY      (required to enable live LLM answers)
//      LLM_BASE_URL     (optional, OpenAI-compatible endpoint, default api.openai.com)
//      LLM_MODEL        (optional, default gpt-4o-mini)
//  - /api/chat validates input, rate-limits per IP, and only answers from the
//    retrieval knowledge base (server/kb.js). When no LLM key is configured it
//    falls back to deterministic grounded answers — never fabricated content.
//  - The system prompt forbids role-play as Hemant and restricts answers to
//    the verified profile context.

import express from "express";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { retrieve, buildFallbackAnswer } from "./kb.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "8kb" }));

// ---------- Rate limiting (in-memory, per IP) ----------
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
const hits = new Map();

function rateLimit(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(ip, { start: now, count: 1 });
    return next();
  }
  entry.count += 1;
  if (entry.count > MAX_REQUESTS) {
    return res.status(429).json({
      error: "Too many requests. Please wait a few minutes and try again.",
    });
  }
  next();
}

// Periodically prune stale entries.
setInterval(() => {
  const now = Date.now();
  for (const [ip, e] of hits) if (now - e.start > WINDOW_MS) hits.delete(ip);
}, WINDOW_MS).unref();

// ---------- Chat endpoint ----------
const SYSTEM_PROMPT = `You are "Hemant's Portfolio Assistant", an AI assistant that represents the professional portfolio website of Hemant Khadka, a SOC Analyst / Blue Team candidate from Kathmandu, Nepal.

Rules you must follow strictly:
1. You are NOT Hemant. Never speak as Hemant or claim to be him. Always refer to him in third person.
2. Answer ONLY using the verified portfolio context provided below. If the answer is not in the context, say the information is not currently listed on the portfolio.
3. Never invent employers, dates, certifications, statistics, detection rules, or achievements.
4. Distinguish TryHackMe room completions from professional certifications.
5. For contact questions, direct the user to the contact form — do not invent email addresses or LinkedIn URLs.
6. Keep answers concise (under ~120 words) and professional.

VERIFIED PORTFOLIO CONTEXT:
{{CONTEXT}}`;

function buildContext(matches) {
  const blocks = matches.map((m) => `- [${m.id}] ${m.answer}`).join("\n");
  return blocks || "(No matching verified facts found for this question.)";
}

async function callLlm(message, context) {
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) return null;

  const base = (process.env.LLM_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.LLM_MODEL || "gpt-4o-mini";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: 350,
        messages: [
          { role: "system", content: SYSTEM_PROMPT.replace("{{CONTEXT}}", context) },
          { role: "user", content: message },
        ],
      }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

app.post("/api/chat", rateLimit, async (req, res) => {
  try {
    const { message } = req.body || {};
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Message must be a non-empty string." });
    }
    if (message.length > 500) {
      return res.status(400).json({ error: "Message is too long (max 500 characters)." });
    }

    const matches = retrieve(message);
    const fallback = buildFallbackAnswer(matches);

    const llmReply = await callLlm(message, buildContext(matches));

    res.json({
      reply: llmReply || fallback.reply,
      links: fallback.links,
      grounded: llmReply ? "llm" : "kb",
    });
  } catch (err) {
    console.error("chat error:", err);
    res.status(500).json({ error: "Assistant is temporarily unavailable." });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, llm: Boolean(process.env.LLM_API_KEY) });
});

// ---------- Contact form ----------
// Persists validated submissions to server/data/submissions.jsonl locally,
// or os.tmpdir() on Vercel (serverless fs is ephemeral — the record is also
// written to function logs so it can be retrieved from the Vercel dashboard).
// Returns success ONLY after the write succeeds — no false confirmations.
const SUBMISSIONS_FILE = process.env.VERCEL
  ? path.join(os.tmpdir(), "submissions.jsonl")
  : path.join(__dirname, "data", "submissions.jsonl");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.post("/api/contact", rateLimit, (req, res) => {
  try {
    const { name, email, subject, message, website } = req.body || {};

    // Honeypot: bots fill the hidden "website" field — silently accept.
    if (typeof website === "string" && website.trim() !== "") {
      return res.json({ ok: true });
    }

    const errors = {};
    if (typeof name !== "string" || name.trim().length < 2 || name.length > 120) {
      errors.name = "Name is required (2–120 characters).";
    }
    if (typeof email !== "string" || !EMAIL_RE.test(email) || email.length > 200) {
      errors.email = "A valid email address is required.";
    }
    if (typeof message !== "string" || message.trim().length < 10 || message.length > 4000) {
      errors.message = "Message is required (10–4000 characters).";
    }
    if (subject !== undefined && (typeof subject !== "string" || subject.length > 200)) {
      errors.subject = "Subject is too long (max 200 characters).";
    }
    if (Object.keys(errors).length) {
      return res.status(400).json({ ok: false, errors });
    }

    const record = {
      ts: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      subject: (subject || "").trim() || "(no subject)",
      message: message.trim(),
    };

    fs.mkdirSync(path.dirname(SUBMISSIONS_FILE), { recursive: true });
    fs.appendFileSync(SUBMISSIONS_FILE, JSON.stringify(record) + "\n", "utf8");
    if (process.env.VERCEL) console.log("contact submission:", JSON.stringify(record));

    res.json({ ok: true });
  } catch (err) {
    console.error("contact error:", err);
    res.status(500).json({ ok: false, error: "Could not deliver your message. Please try LinkedIn instead." });
  }
});

// ---------- Static hosting (serves dist/ when a build exists; skipped on Vercel) ----------
if (!process.env.VERCEL) {
  const dist = path.join(__dirname, "..", "dist");
  app.use(express.static(dist));
  app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.sendFile(path.join(dist, "index.html"), (err) => {
      if (err) res.status(404).json({ error: "Not found. Run `npm run build` first." });
    });
  });
}

export default app;
