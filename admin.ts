import { createClient } from "@/lib/supabase/server";
export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, supabase, error: "Unauthorized" as const };
  const { data: admin } = await supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!admin) return { user: null, supabase, error: "Forbidden" as const };
  return { user, supabase, error: null };
}
