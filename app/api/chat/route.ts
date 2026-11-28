import { ApiError, FinishReason, GoogleGenAI, ThinkingLevel } from "@google/genai";
import { fallbackReply } from "@/lib/chatFallback";
import { CHAT_SYSTEM_PROMPT } from "@/lib/chatPrompt";

export const runtime = "nodejs";
export const maxDuration = 60;

// Free-tier Gemini models tried in order before falling back to Groq (if configured) or local content replies.
const DEFAULT_GEMINI_MODELS = ["gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.8-flash"];
const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile";
const MAX_MESSAGES = 12;
const MAX_CHARS = 800;
const RATE_LIMIT = 15;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const PROVIDER_TIMEOUT_MS = 12_000;

type ChatMessage = { role: "user" | "assistant"; content: string };

// Best-effort, per-instance limiter that keeps one visitor from using up the free daily quota.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

function parseMessages(body: unknown): ChatMessage[] | null {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const parsed: ChatMessage[] = [];
  for (const m of raw.slice(-MAX_MESSAGES)) {
    const role = (m as { role?: unknown })?.role;
    const content = (m as { content?: unknown })?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, role === "user" ? MAX_CHARS : 4000);
    if (!text) return null;
    parsed.push({ role, content: text });
  }
  while (parsed.length && parsed[0].role !== "user") parsed.shift();
  if (!parsed.length || parsed[parsed.length - 1].role !== "user") return null;
  return parsed;
}

function geminiModels(): string[] {
  const candidates = [process.env.GEMINI_MODEL?.trim(), ...DEFAULT_GEMINI_MODELS];
  return [...new Set(candidates.filter((m): m is string => Boolean(m)))];
}

async function streamGeminiModel(
  ai: GoogleGenAI,
  model: string,
  messages: ChatMessage[],
  reqSignal: AbortSignal,
  onChunk: (text: string) => void,
): Promise<boolean> {
  let streamed = false;
  const timeout = AbortSignal.timeout(PROVIDER_TIMEOUT_MS);
  const stream = await ai.models.generateContentStream({
    model,
    contents: messages.map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    })),
    config: {
      systemInstruction: CHAT_SYSTEM_PROMPT,
      maxOutputTokens: 2048,
      ...(model.includes("flash-lite") ? {} : { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }),
      abortSignal: AbortSignal.any([reqSignal, timeout]),
    },
  });

  let finish: FinishReason | undefined;
  for await (const chunk of stream) {
    if (chunk.text) {
      streamed = true;
      onChunk(chunk.text);
    }
    finish = chunk.candidates?.[0]?.finishReason ?? finish;
  }

  if (finish === FinishReason.SAFETY || finish === FinishReason.PROHIBITED_CONTENT) {
    streamed = true;
    onChunk("\n\nSorry, I can't help with that one. Try asking about Manuel's projects or skills.");
  } else if (finish === FinishReason.MAX_TOKENS && streamed) {
    onChunk("…");
  }
  return streamed;
}

async function streamGroq(
  apiKey: string,
  messages: ChatMessage[],
  reqSignal: AbortSignal,
  onChunk: (text: string) => void,
): Promise<boolean> {
  let streamed = false;
  const timeout = AbortSignal.timeout(PROVIDER_TIMEOUT_MS);
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_MODEL,
      stream: true,
      max_tokens: 512,
      temperature: 0.4,
      messages: [{ role: "system", content: CHAT_SYSTEM_PROMPT }, ...messages],
    }),
    signal: AbortSignal.any([reqSignal, timeout]),
  });

  if (!res.ok || !res.body) throw new Error(`groq_${res.status}`);

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("data:")) continue;
      const payload = trimmed.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;
      try {
        const json = JSON.parse(payload) as { choices?: { delta?: { content?: string } }[] };
        const delta = json.choices?.[0]?.delta?.content;
        if (delta) {
          streamed = true;
          onChunk(delta);
        }
      } catch {}
    }
  }
  return streamed;
}

async function streamFallback(text: string, reqSignal: AbortSignal, write: (chunk: string) => void) {
  const tokens = text.match(/\S+\s*|\n+/g) ?? [text];
  for (const token of tokens) {
    if (reqSignal.aborted) return;
    write(token);
    await new Promise((resolve) => setTimeout(resolve, 18));
  }
}

const json = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return json(429, "rate_limited");

  let messages: ChatMessage[] | null = null;
  try {
    messages = parseMessages(await req.json());
  } catch {}
  if (!messages) return json(400, "bad_request");

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const lastQuestion = messages[messages.length - 1].content;
  const encoder = new TextEncoder();

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let streamed = false;
      const write = (text: string) => {
        streamed = true;
        controller.enqueue(encoder.encode(text));
      };

      // Tier 1: Gemini models in priority order.
      if (geminiKey) {
        const ai = new GoogleGenAI({ apiKey: geminiKey });
        for (const model of geminiModels()) {
          if (req.signal.aborted || streamed) break;
          try {
            const ok = await streamGeminiModel(ai, model, messages, req.signal, write);
            if (ok) break;
          } catch (error) {
            if (req.signal.aborted) return controller.close();
            console.warn(
              "chat gemini fallback",
              model,
              error instanceof ApiError ? `${error.status} ${error.message}` : (error as Error).message,
            );
            if (streamed) break;
          }
        }
      }

      // Tier 2: Optional Groq free tier when Gemini didn't respond.
      if (!streamed && !req.signal.aborted && groqKey) {
        try {
          await streamGroq(groqKey, messages, req.signal, write);
        } catch (error) {
          if (req.signal.aborted) return controller.close();
          console.warn("chat groq fallback", (error as Error).message);
        }
      }

      // Tier 3: Deterministic portfolio-content fallback streamed smoothly so the assistant always answers.
      if (!streamed && !req.signal.aborted) {
        await streamFallback(fallbackReply(lastQuestion), req.signal, write);
      }

      controller.close();
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
