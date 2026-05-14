import { fail, ok, parseJson } from "@/lib/api-response";
import { profileUpdateSchema } from "@/lib/schemas";
import { requireUser } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error) return fail(error.message, 500);

  return ok(data);
}

export async function PATCH(request: Request) {
  const parsed = await parseJson(request, profileUpdateSchema);
  if (!parsed.success) return fail("Profil tidak valid.", 422, parsed.error.flatten());

  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { error } = await supabase.from("profiles").upsert(
    {
      experience_level: parsed.data.experienceLevel,
      full_name: parsed.data.fullName,
      goal: parsed.data.goal,
      id: user.id,
      preferred_business_type: parsed.data.preferredBusinessType,
      role: parsed.data.role,
    },
    { onConflict: "id" },
  );

  if (error) return fail(error.message, 500);

  return ok({ saved: true });
}
