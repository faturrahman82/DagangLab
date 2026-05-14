import { fail, ok, parseJson } from "@/lib/api-response";
import { mentorChatSchema } from "@/lib/schemas";
import { requireUser } from "@/lib/supabase/server";
import { buildMentorFeedback } from "@/server/mentor";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const parsed = await parseJson(request, mentorChatSchema);
  if (!parsed.success) {
    return fail("Pertanyaan mentor tidak valid.", 422, parsed.error.flatten());
  }

  const auth = await requireUser(request);
  let simulationContext: Record<string, unknown> = {};

  if (!auth.error && auth.user && id !== "demo") {
    const { data: simulation } = await auth.supabase
      .from("simulations")
      .select("id, name, current_day, total_days, cash_balance, total_revenue, total_profit, customer_rating, status, scenarios(title, business_type)")
      .eq("id", id)
      .eq("user_id", auth.user.id)
      .maybeSingle();

    const { data: latestDay } = await auth.supabase
      .from("simulation_days")
      .select("day_number, revenue, cost, profit, products_sold, customer_rating, event_title")
      .eq("simulation_id", id)
      .order("day_number", { ascending: false })
      .limit(1)
      .maybeSingle();

    simulationContext = {
      latestDay,
      simulation,
    };
  }

  const mentor = await buildMentorFeedback({
    message: parsed.data.message,
    simulationContext,
  });

  if (!auth.error && auth.user) {
    await auth.supabase.from("mentor_messages").insert([
      {
        content: parsed.data.message,
        context_type: "chat",
        role: "user",
        simulation_id: id === "demo" ? null : id,
        user_id: auth.user.id,
      },
      {
        ai_model: mentor.model,
        content: mentor.text,
        context_type: "chat",
        role: "assistant",
        simulation_id: id === "demo" ? null : id,
        user_id: auth.user.id,
      },
    ]);
  }

  return ok({ message: mentor.text, model: mentor.model });
}
