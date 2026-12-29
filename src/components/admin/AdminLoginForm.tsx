"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Loader2, AlertCircle, ShieldAlert, ArrowLeft } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AdminLoginForm({
  supabaseConfigured,
}: {
  supabaseConfigured: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (signInError || !data.user) {
        setError(signInError?.message || "Invalid email or password.");
        return;
      }

      if (data.user.app_metadata?.role !== "admin") {
        await supabase.auth.signOut();
        setError(
          "Your account does not have admin permission. Set app_metadata.role = 'admin' in Supabase Auth to grant access."
        );
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not reach Supabase Auth. Verify your environment configuration.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-edu-band px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-border-soft bg-white p-8 shadow-[var(--shadow-card-hover)]">
        <div className="text-center">
          <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full bg-white">
            <Image
              src="/images/purple-eduhive-logo.jpeg"
              alt="Purple Eduhive official logo"
              fill
              sizes="80px"
              className="object-contain"
            />
          </div>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-deep-purple">
            Admin Portal
          </h1>
          <p className="mt-1 text-xs text-muted-ink">
            Purple Eduhive International Institute
          </p>
        </div>

        {!supabaseConfigured ? (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div className="min-w-0 space-y-2 break-words">
                <p className="font-semibold">Supabase Not Connected Yet</p>
                <p>
                  To protect enquiries and admin content with real server-side
                  authentication, configure these values in{" "}
                  <code className="rounded bg-amber-100 px-1 py-0.5 break-all">.env.local</code>:
                </p>
                <ul className="list-disc space-y-1 pl-4">
                  <li>
                    <code className="break-all">NEXT_PUBLIC_SUPABASE_URL</code>
                  </li>
                  <li>
                    <code className="break-all">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
                  </li>
                </ul>
                <p>
                  Then run{" "}
                  <code className="rounded bg-amber-100 px-1 py-0.5 break-all">
                    supabase/migrations/20261229000000_initial_schema.sql
                  </code>{" "}
                  and assign <code className="break-all">{`{"role":"admin"}`}</code> in your admin
                  user&apos;s <strong>app_metadata</strong>. Full steps are in{" "}
                  <strong>README.md</strong>.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold text-plum-ink"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              disabled={!supabaseConfigured || loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourdomain.com"
              className="mt-1.5 w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-plum-ink focus:border-royal-purple focus:outline-none disabled:bg-warm-cream"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-plum-ink"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              disabled={!supabaseConfigured || loading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-border-soft bg-white px-4 py-3 text-sm text-plum-ink focus:border-royal-purple focus:outline-none disabled:bg-warm-cream"
            />
          </div>

          {error ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={!supabaseConfigured || loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-deep-purple px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal-purple disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In to Admin Dashboard"
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-ink hover:text-deep-purple"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
