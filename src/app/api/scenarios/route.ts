import { fail, ok } from "@/lib/api-response";
import { createRequestSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const supabase = createRequestSupabaseClient(request);
  const { data, error } = await supabase
    .from("scenarios")
    .select("*")
    .eq("is_published", true)
    .order("difficulty", { ascending: true });

  if (error) return fail(error.message, 500);

  return ok(data);
}
