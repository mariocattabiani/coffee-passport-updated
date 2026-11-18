"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { isSameUsername, usernameFormatError } from "@/lib/profile/username-rules";
import type { ShopPreferenceStatus } from "@/lib/supabase/types";

export interface CompleteOnboardingInput {
  firstName: string;
  lastName: string;
  username: string;
  city: string;
  state: string;
  bio: string;
  avatarUrl: string | null;
  favoriteDrinks: string[];
  shopPreferences: { shopId: string; shopName: string; status: ShopPreferenceStatus }[];
}

// Postgres's code for "unique constraint violation." We check for this
// specifically so a username collision (for example, two people submitting
// the same username within moments of each other, after the availability
// check already said it was free) gets a friendly message instead of a
// raw database error.
const UNIQUE_VIOLATION = "23505";
const CHECK_VIOLATION = "23514";

export async function completeOnboarding(input: CompleteOnboardingInput) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Username rules apply when a username is set or changed (usernames
  // created before the rules are kept as they are).
  const username = input.username.trim();
  const { data: existingProfile } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", user.id)
    .maybeSingle<{ username: string | null }>();
  const usernameError =
    username.length > 0 && isSameUsername(username, existingProfile?.username)
      ? null
      : usernameFormatError(username);
  if (usernameError) {
    return { error: usernameError };
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      first_name: input.firstName,
      last_name: input.lastName || null,
      username,
      city: input.city,
      state: input.state,
      bio: input.bio || null,
      avatar_url: input.avatarUrl,
      favorite_drinks: input.favoriteDrinks,
      onboarding_completed: true,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (profileError) {
    if (profileError.code === UNIQUE_VIOLATION) {
      return { error: "That username was just taken. Please choose another." };
    }
    if (profileError.code === CHECK_VIOLATION) {
      return { error: "Use 3–20 letters, numbers, underscores (_) or periods (.) for your username." };
    }
    // Never surface raw Supabase/Postgres error text to the person.
    return { error: "Something went wrong saving your profile. Please try again." };
  }

  // Replace any existing shop preferences with the ones just selected.
  await supabase.from("user_shop_preferences").delete().eq("profile_id", user.id);

  if (input.shopPreferences.length > 0) {
    const { error: shopsError } = await supabase.from("user_shop_preferences").insert(
      input.shopPreferences.map((pref) => ({
        profile_id: user.id,
        shop_id: pref.shopId,
        shop_name: pref.shopName,
        status: pref.status,
      }))
    );

    if (shopsError) {
      return { error: "Something went wrong saving your favorite shops. Please try again." };
    }
  }

  redirect("/dashboard");
}
