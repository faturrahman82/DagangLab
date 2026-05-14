import { fail, ok, parseJson } from "@/lib/api-response";
import { simulationSetupSchema } from "@/lib/schemas";
import { requireUser } from "@/lib/supabase/server";
import { ensureProfile } from "@/server/profile";

export async function GET(request: Request) {
  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data, error } = await supabase
    .from("simulations")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  if (error) return fail(error.message, 500);

  return ok(data);
}

export async function POST(request: Request) {
  const parsed = await parseJson(request, simulationSetupSchema);
  if (!parsed.success) {
    return fail("Pengaturan simulasi tidak valid.", 422, parsed.error.flatten());
  }

  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  await ensureProfile(supabase, user);

  let scenarioQuery = supabase.from("scenarios").select("*").limit(1);
  if (parsed.data.scenarioSlug) {
    scenarioQuery = scenarioQuery.eq("slug", parsed.data.scenarioSlug);
  }

  const { data: scenarios, error: scenarioError } = await scenarioQuery;
  if (scenarioError || !scenarios?.[0]) return fail("Skenario tidak ditemukan.", 404);

  const scenario = scenarios[0];
  const { data, error } = await supabase
    .from("simulations")
    .insert({
      cash_balance: parsed.data.startingCapital,
      difficulty: parsed.data.difficulty,
      mentor_intensity: parsed.data.mentorIntensity,
      mode: parsed.data.mode,
      name: parsed.data.name,
      scenario_id: scenario.id,
      settings: {
        initialStock: scenario.initial_stock,
        parameters: scenario.parameters,
        scenarioSlug: scenario.slug,
      },
      starting_capital: parsed.data.startingCapital,
      total_days: parsed.data.totalDays,
      user_id: user.id,
    })
    .select("id")
    .single();

  if (error) return fail(error.message, 500);

  return ok(data);
}
