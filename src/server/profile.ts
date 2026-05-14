import type { SupabaseClient, User } from "@supabase/supabase-js";

export async function ensureProfile(supabase: SupabaseClient, user: User) {
  const { error } = await supabase.from("profiles").upsert(
    {
      full_name: user.user_metadata?.full_name ?? user.email?.split("@")[0] ?? "User",
      id: user.id,
      role: user.user_metadata?.role ?? "pelajar",
    },
    { onConflict: "id" },
  );

  return { error };
}
