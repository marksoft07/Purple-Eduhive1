import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient, getVerifiedAdmin } from "@/lib/supabase/server";

// Lightweight per-IP sliding-window rate limiter (deters automated spam bursts)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;
const submissionBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (submissionBuckets.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    submissionBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  submissionBuckets.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || "local";
    const ip = forwardedFor.split(",")[0].trim();

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many enquiries sent recently from this connection. Please wait a few minutes or message us directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      // Silently succeed for bots tripping the honeypot
      if (parsed.error.issues.some((i) => i.path.includes("website_url"))) {
        return NextResponse.json({ success: true }, { status: 200 });
      }
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check the form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "Database storage is not connected yet. Please configure Supabase in .env.local to save enquiries, or use the WhatsApp button to send this enquiry right away.",
          code: "SUPABASE_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Unable to connect to enquiry database." },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("enquiries").insert({
      full_name: parsed.data.full_name,
      mobile_number: parsed.data.mobile_number,
      email: parsed.data.email || null,
      course_interested_in: parsed.data.course_interested_in,
      preferred_learning_mode: parsed.data.preferred_learning_mode,
      message: parsed.data.message || null,
      source: parsed.data.source || "website",
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            "We could not record your enquiry right now. Please try again or reach us via WhatsApp or phone.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for your enquiry. Our admissions team at Purple Eduhive will reach out to you soon.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unexpected error submitting enquiry." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}
