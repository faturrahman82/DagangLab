import { fail, ok } from "@/lib/api-response";
import { requireUser } from "@/lib/supabase/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data, error } = await supabase
    .from("simulations")
    .select("*, scenarios(*)")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error) return fail("Simulasi tidak ditemukan.", 404);

  return ok(data);
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data: simulation, error: findError } = await supabase
    .from("simulations")
    .select("id")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (findError) return fail(findError.message, 500);
  if (!simulation) return fail("Simulasi tidak ditemukan.", 404);

  const deleteSteps = [
    supabase.from("leaderboard_entries").delete().eq("simulation_id", id),
    supabase.from("mentor_messages").delete().eq("simulation_id", id).eq("user_id", user.id),
    supabase.from("user_achievements").delete().eq("simulation_id", id).eq("user_id", user.id),
    supabase.from("round_results").delete().eq("simulation_id", id),
    supabase.from("decisions").delete().eq("simulation_id", id),
    supabase.from("simulation_days").delete().eq("simulation_id", id),
    supabase.from("simulations").delete().eq("id", id).eq("user_id", user.id),
  ];

  for (const step of deleteSteps) {
    const { error } = await step;
    if (error) return fail(error.message, 500);
  }

  return ok({ deleted: true });
}
