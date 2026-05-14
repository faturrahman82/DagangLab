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
    .from("simulation_days")
    .select("*")
    .eq("simulation_id", id)
    .order("day_number", { ascending: true });

  if (error) return fail(error.message, 500);

  return ok(data);
}
