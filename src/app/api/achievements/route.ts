import { fail, ok } from "@/lib/api-response";
import { requireUser } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data: achievements, error } = await supabase
    .from("achievements")
    .select("*")
    .order("created_at");

  if (error) return fail(error.message, 500);

  const { data: unlockedRows, error: unlockedError } = await supabase
    .from("user_achievements")
    .select("achievement_id, earned_at")
    .eq("user_id", user.id);

  if (unlockedError) return fail(unlockedError.message, 500);

  const unlockedById = new Map(
    (unlockedRows ?? []).map((row) => [row.achievement_id, row.earned_at]),
  );

  return ok(
    (achievements ?? []).map((achievement) => ({
      ...achievement,
      earned_at: unlockedById.get(achievement.id) ?? null,
      unlocked: unlockedById.has(achievement.id),
    })),
  );
}
