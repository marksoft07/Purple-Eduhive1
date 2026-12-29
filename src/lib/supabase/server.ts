import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "./config";

export async function createSupabaseServerClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Safe to ignore when called from a Server Component.
          }
        },
      },
    }
  );
}

export interface VerifiedAdmin {
  id: string;
  email: string;
}

/**
 * Verifies the authenticated user on the server using Supabase Auth `getUser()`
 * and checks `app_metadata.role === 'admin'` (never user-editable `user_metadata`).
 */
export async function getVerifiedAdmin(): Promise<VerifiedAdmin | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  const role = user.app_metadata?.role;
  if (role !== "admin") return null;

  return {
    id: user.id,
    email: user.email || "admin",
  };
}
