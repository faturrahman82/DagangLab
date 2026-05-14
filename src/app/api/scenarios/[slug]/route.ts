import { fail, ok } from "@/lib/api-response";
import { createRequestSupabaseClient } from "@/lib/supabase/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const supabase = createRequestSupabaseClient(request);
  const { data, error } = await supabase
    .from("scenarios")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (error) return fail("Skenario tidak ditemukan.", 404);

  return ok(data);
}
