import { fail, ok, parseJson } from "@/lib/api-response";
import { settingsUpdateSchema } from "@/lib/schemas";
import { requireUser } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data, error } = await supabase
    .from("profiles")
    .select("settings")
    .eq("id", user.id)
    .maybeSingle();

  if (error) return fail(error.message, 500);

  return ok(data?.settings ?? {});
}

export async function PATCH(request: Request) {
  const parsed = await parseJson(request, settingsUpdateSchema);
  if (!parsed.success) return fail("Pengaturan tidak valid.", 422, parsed.error.flatten());

  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      settings: {
        mentorIntensity: parsed.data.mentorIntensity,
        notificationEnabled: parsed.data.notificationEnabled,
        themePreference: parsed.data.themePreference,
      },
    },
    { onConflict: "id" },
  );

  if (error) return fail(error.message, 500);

  return ok({ saved: true });
}
