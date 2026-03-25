import { supabase } from "./supabase"

export async function checkOnboarding() {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data } = await supabase
    .from("user_onboarding")
    .select("completed")
    .eq("user_id", user.id)
    .single()

  return data?.completed
}