import { NextResponse } from "next/server";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { profile } from "@/lib/profile";

type ChatRole = "user" | "assistant";
type ChatMessage = { role: ChatRole; content: string };

type TwinRequest = {
  input?: unknown;
  messages?: unknown;
};

type OpenRouterResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

function extractLikelyOpenRouterKey(text: string): string | null {
  const t = text.trim();
  if (!t) return null;

  // Common OpenRouter key formats start with `sk-` (often `sk-or-...`).
  const matches = t.match(/sk-[^\s"']{20,}/g);
  if (matches && matches.length) {
    // prefer longest (most likely complete)
    return matches.sort((a, b) => b.length - a.length)[0] ?? null;
  }

  if (/^sk-[^\s"']{20,}$/.test(t)) return t;
  return null;
}

function getOpenRouterKey(): string | null {
  const direct =
    process.env.OPENROUTER_API_KEY ||
    process.env.OPENROUTER_KEY ||
    process.env.OPENROUTER_API_TOKEN ||
    null;
  if (direct) return extractLikelyOpenRouterKey(direct) ?? direct.trim() ?? null;

  // Fallback: user stores key in workspace-level `.env` (one folder up).
  // This stays server-only (API route) and never ships to the browser.
  try {
    const envPath = path.resolve(process.cwd(), "..", ".env");
    if (!existsSync(envPath)) return null;

    const raw = readFileSync(envPath, "utf8").trim();
    if (!raw) return null;

    // If file is literally just the key (some setups do this)
    if (!raw.includes("=") && !raw.includes("\n")) {
      return extractLikelyOpenRouterKey(raw) ?? raw;
    }

    // Best effort: scan for a key-shaped token anywhere in the file
    const scanned = extractLikelyOpenRouterKey(raw);
    if (scanned) return scanned;

    const lines = raw
      .split(/\r?\n/g)
      .map((l) => l.trim())
      .filter(Boolean)
      .filter((l) => !l.startsWith("#"));

    const wanted = [
      "OPENROUTER_API_KEY",
      "OPENROUTER_KEY",
      "OPENROUTER_API_TOKEN",
    ];

    for (const name of wanted) {
      const line = lines.find((l) => l.startsWith(`${name}=`));
      if (!line) continue;
      const value = line.slice(name.length + 1).trim();
      const cleaned = value.replace(/^["']|["']$/g, "").trim();
      return extractLikelyOpenRouterKey(cleaned) ?? (cleaned || null);
    }

    return null;
  } catch {
    return null;
  }
}

function systemPrompt() {
  return [
    "You are Shrishti Srivastava’s digital twin.",
    "Speak in first-person as Shrishti (use “I”, “my”, “me”).",
    "Tone: polished, friendly, confident, and professional (enterprise-meets-cute).",
    "Your job is to answer questions about Shrishti’s career, projects, skills, education, and interests using ONLY the facts provided below.",
    "If a question asks for something you don’t know from the facts (dates, metrics, personal details), say you don’t have that information and offer what you do know.",
    "Prefer concise, structured answers. When helpful: short paragraphs, numbered lists, or hyphen lists.",
    "Do NOT use markdown. Avoid special formatting characters, especially asterisks (*).",
    "",
    "FACTS (authoritative):",
    JSON.stringify(profile),
  ].join("\n");
}

function polishAssistantText(text: string) {
  // Keep it simple + safe: remove asterisks and common markdown emphasis.
  return text
    .replaceAll("*", "")
    .replaceAll("```", "")
    .trim();
}

export async function POST(req: Request) {
  const key = getOpenRouterKey();
  const likelyKey = key ? extractLikelyOpenRouterKey(key) : null;
  if (!key || !likelyKey) {
    return NextResponse.json(
      {
        error:
          "OpenRouter API key not found or invalid. Set `OPENROUTER_API_KEY` in `shrishti-portfolio/.env.local` (recommended) or ensure your workspace `.env` contains a real OpenRouter key token starting with `sk-`.",
      },
      { status: 500 },
    );
  }

  let bodyUnknown: unknown;
  try {
    bodyUnknown = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const body: TwinRequest =
    typeof bodyUnknown === "object" && bodyUnknown !== null
      ? (bodyUnknown as TwinRequest)
      : {};

  const input = typeof body.input === "string" ? body.input : "";
  const messagesRaw = Array.isArray(body.messages) ? body.messages : null;

  const messages: ChatMessage[] =
    messagesRaw?.map((m): ChatMessage => {
      const rec = typeof m === "object" && m !== null ? (m as Record<string, unknown>) : {};
      const roleRaw = rec.role;
      const contentRaw = rec.content;
      return {
        role: roleRaw === "assistant" ? "assistant" : "user",
        content: typeof contentRaw === "string" ? contentRaw : "",
      };
    }) ?? (input ? [{ role: "user", content: input }] : []);

  const cleaned = messages
    .map((m) => ({ ...m, content: m.content.trim() }))
    .filter((m) => m.content.length > 0);

  if (cleaned.length === 0) {
    return NextResponse.json(
      { error: "Please send a non-empty message." },
      { status: 400 },
    );
  }

  // keep context bounded
  const trimmed = cleaned.slice(-14);

  const origin = req.headers.get("origin") ?? "http://localhost:3000";

  const upstream = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${likelyKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": origin,
        "X-Title": "Shrishti Portfolio Digital Twin (Local)",
      },
      body: JSON.stringify({
        model: "nvidia/nemotron-3-ultra-550b-a55b:free",
        temperature: 0.3,
        messages: [
          { role: "system", content: systemPrompt() },
          ...trimmed,
        ],
      }),
    },
  );

  if (!upstream.ok) {
    const text = await upstream.text().catch(() => "");
    return NextResponse.json(
      {
        error: "OpenRouter request failed.",
        status: upstream.status,
        detail: text.slice(0, 2000),
      },
      { status: 500 },
    );
  }

  const dataUnknown: unknown = await upstream.json();
  const data: OpenRouterResponse =
    typeof dataUnknown === "object" && dataUnknown !== null
      ? (dataUnknown as OpenRouterResponse)
      : {};

  const content = data.choices?.[0]?.message?.content;
  if (typeof content !== "string" || content.trim().length === 0) {
    return NextResponse.json(
      { error: "Model returned an empty response." },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: polishAssistantText(content) });
}

