import { supabase } from "@/lib/supabase"

export const updateProfile = async (updates: {
  name?: string
  username?: string
  bio?: string
  focus?: string
  avatar_url?: string
}) => {
  const { name, username, bio, focus, avatar_url } = updates

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) throw new Error("Unauthorized")
  
  const focusArray = focus
    ? focus.split(",").map(f => f.trim()).filter(Boolean)
    : []


  const { error } = await supabase.from("profiles").update({
    name,
    username,
    bio,
    focus: focusArray,
    avatar_url
  }).eq("id", user.id)

  if (error) throw error
}