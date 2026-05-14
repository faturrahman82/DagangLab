import { fail, ok, parseJson } from "@/lib/api-response";
import { onboardingSchema } from "@/lib/schemas";
import { requireUser } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const parsed = await parseJson(request, onboardingSchema);
  if (!parsed.success) {
    return fail("Data onboarding tidak valid.", 422, parsed.error.flatten());
  }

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
