import { supabase, supabaseAdmin } from "@/lib/supabase";

// --- REGISTER ---
export const register = async (email: string, password: string, name: string) => {
  const { data, error } = await supabaseAdmin.auth.signUp({
    email,
    password,
    options: {
        data: { name },
      },
  })
  if (error) throw new Error(error.message)

  const user = data.user
  if (!user) throw new Error("User not created")

  // ✅ Generate avatar (initials)
  const initials = name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()

  const avatarUrl = `https://api.dicebear.com/7.x/initials/png?seed=${initials}`
  
  // Insert into profiles table
  const { error: profileError } = await supabaseAdmin
    .from("profiles")
    .insert({
      id: user.id,
      name: name,
      avatar_url: avatarUrl,
    })

  if (profileError) throw new Error(profileError.message)

  return data
}

// --- LOGIN ---
export const login = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  if (error) throw new Error(error.message)
  return data
}

// --- LOGOUT ---
export const logout = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw new Error(error.message)
}

// --- GET CURRENT USER ---
export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) throw new Error(error.message);
  if (!user) return null;

  // fetch profile
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError) throw new Error(profileError.message);

  // fetch onboarding
  const { data: onboarding, error: onboardingError } = await supabase
    .from("user_onboarding")
    .select("*")
    .eq("user_id", user.id)
    .single();

  // 👇 don't hard crash if onboarding doesn't exist yet
  if (onboardingError && onboardingError.code !== "PGRST116") {
    throw new Error(onboardingError.message);
  }

  return {
    ...user,
    profile,
    onboarding: onboarding || null,
  };
};