import { fail, ok } from "@/lib/api-response";
import { createRequestSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const supabase = createRequestSupabaseClient(request);
  const { data, error } = await supabase
    .from("leaderboard_entries")
    .select("*, profiles(full_name), scenarios(title)")
    .order("score", { ascending: false })
    .limit(25);

  if (error) return fail(error.message, 500);

  return ok(
    (data ?? []).map((entry) => ({
      ...entry,
      display_name: entry.profiles?.full_name ?? `Player ${entry.user_id.slice(0, 6)}`,
      scenario_title: entry.scenarios?.title ?? null,
    })),
  );
}
