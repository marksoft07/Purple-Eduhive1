import { NextResponse } from "next/server";
import { z } from "zod";
import { generateLyraReply } from "@/lib/lyra";

const lyraRequestSchema = z.object({
  message: z.string().trim().min(1, "Please type a question.").max(600),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(1200),
      })
    )
    .max(10)
    .optional()
    .default([]),
});

// Simple per-IP rate limiter for chat requests
const WINDOW_MS = 5 * 60 * 1000;
const MAX_MESSAGES = 30;
const buckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (buckets.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_MESSAGES) {
    buckets.set(ip, hits);
    return true;
  }
  hits.push(now);
  buckets.set(ip, hits);
  return false;
}

export async function POST(request: Request) {
  try {
    const ip = (request.headers.get("x-forwarded-for") || "local")
      .split(",")[0]
      .trim();

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "You've sent quite a few messages quickly. Please pause for a moment or chat directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = lyraRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid chat message." },
        { status: 400 }
      );
    }

    const reply = await generateLyraReply(
      parsed.data.message,
      parsed.data.history
    );

    return NextResponse.json(reply, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        error:
          "Lyra couldn't respond right now. Please try again or reach our team via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
