"use client";

import * as React from "react";
import { Badge } from "@/components/badge";
import { Card } from "@/components/card";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };
type TwinOk = { message: string };
type TwinErr = { error: string };

const starters = [
  "Give me a quick overview of your career journey.",
  "What do you do at TCS on Honeywell’s B2B e-commerce platform?",
  "Tell me about your AI agents work and what you learned.",
  "What roles are you open to right now?",
];

export function DigitalTwinChat() {
  const [messages, setMessages] = React.useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi! I’m Shrishti’s digital twin. Ask me anything about my career journey, projects, or skills — I’ll answer based on my resume and LinkedIn.",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const listRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    setLoading(true);

    const nextMessages: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");

    try {
      const res = await fetch("/api/twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const dataUnknown: unknown = await res.json();
      const data =
        typeof dataUnknown === "object" && dataUnknown !== null
          ? (dataUnknown as TwinOk | TwinErr)
          : { error: "Invalid server response." };

      if (!res.ok) {
        throw new Error("error" in data ? data.error : "Request failed.");
      }

      setMessages((m) => [
        ...m,
        { role: "assistant", content: ("message" in data ? data.message : "").trim() },
      ]);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Something went wrong.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="relative overflow-hidden p-0">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,95,162,0.12),rgba(255,95,162,0)_45%),radial-gradient(circle_at_80%_40%,rgba(120,124,255,0.12),rgba(120,124,255,0)_55%),radial-gradient(circle_at_40%_90%,rgba(60,220,190,0.10),rgba(60,220,190,0)_55%)]"
      />

      <div className="relative flex items-center justify-between gap-3 border-b border-border/60 p-5">
        <div>
          <p className="text-sm font-semibold tracking-tight">Digital Twin</p>
          <p className="mt-1 text-sm text-foreground/65">
            Ask questions about my career — enterprise experience + AI agents.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-background/40">OpenRouter</Badge>
          <button
            type="button"
            onClick={() =>
              setMessages((m) => m.slice(0, 1)) /* keep greeting only */
            }
            className="rounded-full border border-border/60 bg-card/60 px-3 py-2 text-xs font-semibold text-foreground/75 backdrop-blur-sm transition hover:bg-card/80"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="relative grid gap-4 p-5 lg:grid-cols-[1fr,0.55fr]">
        <div className="order-2 lg:order-1">
          <div
            ref={listRef}
            className="h-[340px] overflow-auto rounded-2xl border border-border/60 bg-background/35 p-4"
          >
            <div className="space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[92%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6",
                    m.role === "user"
                      ? "ml-auto bg-foreground text-background"
                      : "bg-card/70 text-foreground",
                  )}
                >
                  {m.content}
                </div>
              ))}
              {loading ? (
                <div className="max-w-[92%] rounded-2xl bg-card/70 px-4 py-3 text-sm text-foreground/70">
                  Thinking…
                </div>
              ) : null}
            </div>
          </div>

          <form
            className="mt-3 flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about roles, projects, tech stack, impact…"
              className="h-12 flex-1 rounded-full border border-border/60 bg-background/40 px-4 text-sm outline-none backdrop-blur-sm placeholder:text-foreground/45 focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-background transition hover:bg-foreground/90 disabled:opacity-60"
            >
              Send
            </button>
          </form>

          {error ? (
            <p className="mt-2 text-sm font-semibold text-red-600 dark:text-red-400">
              {error}
            </p>
          ) : null}
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-xs font-semibold text-foreground/60">
            Try one of these
          </p>
          <div className="mt-3 grid gap-2">
            {starters.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => void send(s)}
                disabled={loading}
                className="text-left rounded-2xl border border-border/60 bg-background/35 p-3 text-sm font-semibold text-foreground/80 backdrop-blur-sm transition hover:bg-background/45 disabled:opacity-60"
              >
                {s}
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs leading-5 text-foreground/55">
            Note: I answer using Shrishti’s provided profile/resume context. If I
            don’t have enough info, I’ll say so.
          </p>
        </div>
      </div>
    </Card>
  );
}

