import { createClient } from "@supabase/supabase-js";

import { getClientEnv } from "@/lib/env";

export function createRequestSupabaseClient(request: Request) {
  const env = getClientEnv();
  const authorization = request.headers.get("authorization");

  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false,
    },
    global: {
      headers: authorization ? { Authorization: authorization } : {},
    },
  });
}

export async function requireUser(request: Request) {
  const supabase = createRequestSupabaseClient(request);
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { error: "Sesi login tidak valid.", supabase, user: null };
  }

  return { error: null, supabase, user };
}
