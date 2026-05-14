import { fail, ok } from "@/lib/api-response";
import { requireUser } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data: simulations, error: simulationsError } = await supabase
    .from("simulations")
    .select("id, status, total_revenue, total_profit, customer_rating, final_score, decision_score, current_day")
    .eq("user_id", user.id);

  if (simulationsError) return fail(simulationsError.message, 500);

  const simulationIds = (simulations ?? []).map((simulation) => simulation.id);
  const { data: days, error: daysError } = simulationIds.length
    ? await supabase
        .from("simulation_days")
        .select("day_number, revenue, profit, customer_rating, simulation_id")
        .in("simulation_id", simulationIds)
        .order("day_number", { ascending: true })
    : { data: [], error: null };

  if (daysError) return fail(daysError.message, 500);

  const totalRevenue = (simulations ?? []).reduce(
    (sum, simulation) => sum + Number(simulation.total_revenue),
    0,
  );
  const totalProfit = (simulations ?? []).reduce(
    (sum, simulation) => sum + Number(simulation.total_profit),
    0,
  );
  const averageRating = simulations?.length
    ? (simulations ?? []).reduce((sum, simulation) => sum + Number(simulation.customer_rating), 0) /
      simulations.length
    : 0;

  return ok({
    active_count: (simulations ?? []).filter((simulation) => simulation.status === "active").length,
    average_rating: averageRating,
    best_score: Math.max(
      0,
      ...(simulations ?? []).map(
        (simulation) => Number(simulation.final_score ?? simulation.decision_score ?? 0),
      ),
    ),
    chart: (days ?? []).map((day) => ({
      customer_rating: Number(day.customer_rating),
      day: `Hari ${day.day_number}`,
      profit: Number(day.profit),
      revenue: Number(day.revenue),
    })),
    simulations_count: simulations?.length ?? 0,
    total_profit: totalProfit,
    total_revenue: totalRevenue,
  });
}
