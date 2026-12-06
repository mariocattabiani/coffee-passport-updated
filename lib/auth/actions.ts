"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { LEGAL } from "@/lib/legal";

export interface AuthFormState {
  error?: string;
}

export async function signUp(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const name = String(formData.get("name") || "").trim();
  const agreed = formData.get("agree") === "on";

  if (!email || !password) {
    return { error: "Please enter an email and password." };
  }
  if (!agreed) {
    return { error: "Please agree to the Terms of Service and Privacy Policy to create an account." };
  }
  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // Record which Terms version was accepted, and when (kept with the account).
      data: {
        full_name: name,
        terms_version: LEGAL.termsVersion,
        terms_accepted_at: new Date().toISOString(),
        // Checkbox says "I'm at least 18" (no birthday is stored).
        age_confirmed_min: LEGAL.minimumAge,
        age_confirmed_at: new Date().toISOString(),
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  // If email confirmation is turned on in Supabase, there's no session yet
  // — the person needs to click the link in their inbox first.
  if (!data.session) {
    return {
      error:
        "Account created! Check your email to confirm it, then log in.",
    };
  }

  redirect("/onboarding");
}

export async function signIn(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Please enter your email and password." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "Incorrect email or password." };
  }

  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
