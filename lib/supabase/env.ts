// Supabase project settings (Project Settings → API keys in the Supabase dashboard).
// Set them in .env.local locally and in the Vercel project settings.
//
// Only server code (Server Components, Server Actions, proxy.ts) talks to Supabase,
// so these are plain server variables: no NEXT_PUBLIC_ prefix, nothing sent to the
// browser, and they're read at runtime rather than baked in at build time.
// The old NEXT_PUBLIC_ names still work as a fallback.
export function supabaseEnv() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase is not configured: set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (see .env.example).");
  }
  return { url, key };
}
