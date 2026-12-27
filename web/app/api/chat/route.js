import Anthropic from "@anthropic-ai/sdk";
import { CHAT_LIMITS } from "@/lib/chatLimits";
import { SYSTEM_PROMPT } from "@/lib/chatPrompt";

const MAX_BODY_CHARS = 20_000;
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

/**
 * Question limits, kept in memory: each running copy of the site counts on its own and starts
 * again after a deploy. They slow misuse down. The spend limit on the API key is the hard stop.
 */
const PER_VISITOR = [
  { max: 8, window: MINUTE },
  { max: 40, window: DAY },
];
const EVERYONE = [{ max: 300, window: DAY }];
const history = new Map();

function overLimit(key, limits, now) {
  const times = (history.get(key) ?? []).filter((time) => now - time < DAY);
  history.set(key, times);
  return limits.some(({ max, window }) => times.filter((time) => now - time < window).length >= max);
}

function isRateLimited(request) {
  const now = Date.now();
  const visitor = `ip:${request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"}`;

  if (history.size > 5000) {
    for (const [key, times] of history) if (now - times.at(-1) > DAY || !times.length) history.delete(key);
  }
  if (overLimit("everyone", EVERYONE, now) || overLimit(visitor, PER_VISITOR, now)) return true;
  history.get("everyone").push(now);
  history.get(visitor).push(now);
  return false;
}

/** Only the site's own pages may ask. */
function isSameSite(request) {
  try {
    return new URL(request.headers.get("origin")).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Keeps role and text only. Returns null unless it is a short chat that starts and ends with a question. */
function readMessages(body) {
  let messages;
  try {
    messages = JSON.parse(body).messages;
  } catch {
    return null;
  }
  if (!Array.isArray(messages) || messages.length % 2 === 0 || messages.length > CHAT_LIMITS.messages) return null;

  const clean = [];
  for (const [index, message] of messages.entries()) {
    const role = index % 2 === 0 ? "user" : "assistant";
    const max = role === "user" ? CHAT_LIMITS.question : CHAT_LIMITS.answer;
    if (message?.role !== role || typeof message.content !== "string") return null;
    if (!message.content.trim() || message.content.length > max) return null;
    clean.push({ role, content: message.content });
  }
  return clean;
}

export async function POST(request) {
  if (!isSameSite(request)) return Response.json({ error: "Not allowed" }, { status: 403 });
  if (Number(request.headers.get("content-length")) > MAX_BODY_CHARS) {
    return Response.json({ error: "Too long" }, { status: 413 });
  }

  const messages = readMessages(await request.text());
  if (!messages) return Response.json({ error: "Invalid chat" }, { status: 400 });
  if (isRateLimited(request)) return Response.json({ error: "Too many questions" }, { status: 429 });

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 30_000 });
    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      // Cached, so follow-up questions don't pay full price for the instructions again
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages,
    });
    const reply = response.content.find((block) => block.type === "text")?.text;
    if (!reply) throw new Error(`No answer, stop reason: ${response.stop_reason}`);
    return Response.json({ reply });
  } catch (error) {
    console.error("Chat failed:", error?.status ?? "", error?.message);
    return Response.json({ error: "Chat is unavailable" }, { status: 502 });
  }
}
