/**
 * Username rules, shared by onboarding, edit profile and the server
 * actions (and mirrored by the database trigger
 * supabase/username_rules.sql and the mobile app).
 *
 *   3–20 characters: letters, numbers, underscore (_) and period (.)
 *   Case-insensitive uniqueness (already enforced by the database).
 *
 * Existing usernames created before these rules are kept as they are:
 * a rule only applies when a username is set or CHANGED (a change in
 * capitalisation only does not count as a change).
 */
export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 20;

const USERNAME_PATTERN = /^[A-Za-z0-9_.]+$/;

/** Friendly message describing what's wrong, or null when valid. */
export function usernameFormatError(username: string): string | null {
  if (username.length < USERNAME_MIN_LENGTH) {
    return `Username must be at least ${USERNAME_MIN_LENGTH} characters.`;
  }
  if (username.length > USERNAME_MAX_LENGTH) {
    return `Username can be at most ${USERNAME_MAX_LENGTH} characters.`;
  }
  if (!USERNAME_PATTERN.test(username)) {
    return "Use only letters, numbers, underscores (_) and periods (.).";
  }
  return null;
}

/** True when two usernames are the same ignoring spaces at the ends and capitalisation. */
export function isSameUsername(a: string | null | undefined, b: string | null | undefined): boolean {
  return (a ?? "").trim().toLowerCase() === (b ?? "").trim().toLowerCase();
}
