/** Rules and wording for sign-in forms; kept free of the Supabase client so they can be tested. */
export const MIN_PASSWORD_LENGTH = 8;

export function passwordProblem(password: string, confirm?: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Use at least ${MIN_PASSWORD_LENGTH} characters for your password.`;
  }
  if (confirm !== undefined && confirm !== password) return "The two passwords don't match.";
  return null;
}

const MESSAGES: Record<string, string> = {
  invalid_credentials: "That email and password don't match. Please try again.",
  email_not_confirmed: "Please confirm your email first — open the link we sent you.",
  over_email_send_rate_limit: "Too many emails were requested. Wait a few minutes and try again.",
  over_request_rate_limit: "Too many attempts. Wait a few minutes and try again.",
  weak_password: "That password is too easy to guess. Try a longer one.",
  same_password: "Choose a password you haven't used here before.",
  user_already_exists: "An account with this email already exists. Try signing in.",
  email_exists: "An account with this email already exists. Try signing in.",
  signup_disabled: "New accounts can't be created right now.",
  email_address_invalid: "That email address doesn't look right.",
  session_not_found: "Your session has ended. Please sign in again.",
};

export function authMessage(error: { code?: string | undefined }): string {
  const known = error.code ? MESSAGES[error.code] : undefined;
  return known ?? "Something went wrong. Please try again.";
}
