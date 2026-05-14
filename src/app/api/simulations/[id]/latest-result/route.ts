import { fail, ok } from "@/lib/api-response";
import { requireUser } from "@/lib/supabase/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data: simulation, error: simulationError } = await supabase
    .from("simulations")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (simulationError || !simulation) return fail("Simulasi tidak ditemukan.", 404);

  const { data: day, error: dayError } = await supabase
    .from("simulation_days")
    .select("*")
    .eq("simulation_id", id)
    .order("day_number", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (dayError) return fail(dayError.message, 500);

  const { data: result, error: resultError } = await supabase
    .from("round_results")
    .select("*")
    .eq("simulation_id", id)
    .order("day_number", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (resultError) return fail(resultError.message, 500);

  const { data: mentor } = await supabase
    .from("mentor_messages")
    .select("*")
    .eq("simulation_id", id)
    .eq("context_type", "daily_feedback")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const resultSummary = (day?.result_summary ?? {}) as Record<string, unknown>;
  const { data: allDays, error: allDaysError } = await supabase
    .from("simulation_days")
    .select("day_number, revenue, profit, products_sold, customer_rating")
    .eq("simulation_id", id)
    .order("day_number", { ascending: true });

  if (allDaysError) return fail(allDaysError.message, 500);

  const isCompleted = simulation.status === "completed" || simulation.current_day > simulation.total_days;
  const dailyHistory = allDays ?? [];
  const finalSummary = isCompleted
    ? {
        averageRating: dailyHistory.length
          ? dailyHistory.reduce((sum, item) => sum + Number(item.customer_rating), 0) /
            dailyHistory.length
          : 0,
        bestDay: dailyHistory.reduce(
          (best, item) => (!best || Number(item.profit) > Number(best.profit) ? item : best),
          dailyHistory[0] ?? null,
        ),
        dailyHistory,
        totalProductsSold: dailyHistory.reduce(
          (sum, item) => sum + Number(item.products_sold),
          0,
        ),
        totalProfit: dailyHistory.reduce((sum, item) => sum + Number(item.profit), 0),
        totalRevenue: dailyHistory.reduce((sum, item) => sum + Number(item.revenue), 0),
        worstDay: dailyHistory.reduce(
          (worst, item) => (!worst || Number(item.profit) < Number(worst.profit) ? item : worst),
          dailyHistory[0] ?? null,
        ),
      }
    : null;

  return ok({
    day,
    finalSummary,
    hiddenEffects: resultSummary.hiddenEffects ?? [],
    isCompleted,
    mentor,
    outcome: resultSummary.outcome ?? null,
    previousHiddenEffects: resultSummary.previousHiddenEffects ?? [],
    result,
    simulation,
  });
}
