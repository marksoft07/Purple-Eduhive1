"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, X, Send, ArrowUpRight, RotateCcw } from "lucide-react";

interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  actions?: ChatAction[];
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "lyra-welcome",
  role: "assistant",
  content:
    "Hi, I'm Lyra — your admissions assistant for Purple Eduhive International Institute. Ask me about courses, fees, Montessori training, Child Psychology, or our Trichy campus!",
  actions: [
    { label: "View All Courses", href: "/courses" },
    { label: "Enquire Now", href: "/contact#enquiry-form" },
  ],
};

const QUICK_PROMPTS = [
  "Course fees & installments?",
  "Montessori training details?",
  "Autism & ADHD coaching?",
  "Campus location & contact?",
];

export function LyraWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idRef = useRef(0);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    idRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${idRef.current}`,
      role: "user",
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/lyra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory
            .filter((m) => m.id !== "lyra-welcome")
            .slice(-6)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const payload = await res.json().catch(() => ({}));

      if (!res.ok) {
        idRef.current += 1;
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${idRef.current}`,
            role: "assistant",
            content:
              payload.error ||
              "I had trouble answering just now. Feel free to ask again or reach our team on WhatsApp.",
          },
        ]);
        return;
      }

      idRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${idRef.current}`,
          role: "assistant",
          content: payload.message || "Please enquire with our admissions team for more details.",
          actions: Array.isArray(payload.actions) ? payload.actions : [],
        },
      ]);
    } catch {
      idRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${idRef.current}`,
          role: "assistant",
          content:
            "Connection interrupted. Please try again or reach us at +91 93633 46212.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="print-hidden fixed bottom-4 left-4 z-40 sm:bottom-5 sm:left-5">
      {/* Chat Window */}
      {open ? (
        <section
          role="dialog"
          aria-label="Chat with Lyra, Purple Eduhive Admissions Assistant"
          className="mb-3 flex h-[min(520px,calc(100vh-110px))] w-[min(370px,calc(100vw-32px))] flex-col overflow-hidden rounded-xl border border-border-soft bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#1F242D] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-crest-gold/70">
                <Sparkles className="h-4.5 w-4.5 text-crest-gold" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-deep-purple bg-emerald-400" />
              </div>
              <div>
                <h2 className="font-serif text-base font-bold leading-none">
                  Lyra
                </h2>
                <p className="mt-1 text-[11px] text-white/80">
                  Admissions Assistant · Purple Eduhive
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages([WELCOME_MESSAGE])}
                aria-label="Reset chat with Lyra"
                className="rounded p-1.5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Lyra chat"
                className="rounded p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-pale-lavender/45 px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs ${
                    msg.role === "user"
                      ? "bg-brand-purple text-white"
                      : "border border-border-soft bg-white text-plum-ink"
                  }`}
                >
                  {msg.content}
                </div>

                {msg.role === "assistant" && msg.actions && msg.actions.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.actions.map((action) =>
                      action.external ? (
                        <a
                          key={action.label}
                          href={action.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-botanical-green/35 bg-sage-mist px-3 py-1 text-[11px] font-semibold text-botanical-green transition-colors hover:bg-botanical-green hover:text-white"
                        >
                          {action.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <Link
                          key={action.label}
                          href={action.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-royal-purple/30 bg-white px-3 py-1 text-[11px] font-semibold text-royal-purple transition-colors hover:bg-soft-lavender"
                        >
                          {action.label}
                        </Link>
                      )
                    )}
                  </div>
                ) : null}
              </div>
            ))}

            {messages.length === 1 && !loading ? (
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-semibold text-muted-ink">
                  Quick questions:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="rounded-full border border-border-soft bg-white px-3 py-1.5 text-[11.5px] font-medium text-deep-purple transition-colors hover:border-royal-purple hover:bg-soft-lavender"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {loading ? (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-border-soft bg-white px-4 py-3 shadow-xs">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-royal-purple" />
                <span
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-royal-purple"
                  style={{ animationDelay: "120ms" }}
                />
                <span
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-royal-purple"
                  style={{ animationDelay: "240ms" }}
                />
              </div>
            ) : null}
            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-border-soft bg-white p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={600}
              placeholder="Ask Lyra a question..."
              aria-label="Message Lyra"
              className="flex-1 rounded-full border border-border-soft bg-pale-lavender/60 px-4 py-2 text-[13px] text-plum-ink placeholder:text-muted-ink/70 focus:border-royal-purple focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message to Lyra"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-purple text-white transition-colors hover:bg-royal-purple disabled:opacity-45"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      ) : null}

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close Lyra assistant" : "Ask Lyra AI Assistant"}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#1F242D] px-4 py-3 text-sm font-bold text-white shadow-lg ring-2 ring-white/90 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-purple"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
          {open ? (
            <X className="h-4 w-4 text-white" />
          ) : (
            <Sparkles className="h-4 w-4 text-crest-gold" />
          )}
          {!open ? (
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-1 ring-deep-purple" />
          ) : null}
        </span>
        <span className="hidden sm:inline">{open ? "Close Lyra" : "Ask Lyra"}</span>
      </button>
    </div>
  );
}
