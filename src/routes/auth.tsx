import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthShell, Field, FormError, FormNote, SubmitButton, textLink } from "@/components/AuthForm";
import { supabase } from "@/integrations/supabase/client";
import { landedWithLinkError, takeLandingType, useAccount } from "@/lib/account";
import { authMessage, MIN_PASSWORD_LENGTH, passwordProblem } from "@/lib/auth-rules";

export const Route = createFileRoute("/auth")({
  validateSearch: (s: Record<string, unknown>): { mode?: "signup" } =>
    s["mode"] === "signup" ? { mode: "signup" } : {},
  head: () => ({
    meta: [
      { title: "Sign in — VÉLORA" },
      { name: "description", content: "Sign in to your VÉLORA account or create a new one." },
      { property: "og:title", content: "Sign in — VÉLORA" },
      { property: "og:description", content: "Sign in to your VÉLORA account or create a new one." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

const confirmRedirect = () => `${window.location.origin}/auth`;

async function resendConfirmation(email: string) {
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: confirmRedirect() },
  });
  if (error) toast.error(authMessage(error));
  else toast.success("Confirmation email sent again.");
}

function ResendButton({ email }: { email: string }) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await resendConfirmation(email);
        setBusy(false);
      }}
      className={`${textLink} disabled:opacity-60`}
    >
      {busy ? "Sending…" : "Resend the confirmation email"}
    </button>
  );
}

function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unconfirmed, setUnconfirmed] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setUnconfirmed(null);
    const address = email.trim();
    const { error: failure } = await supabase.auth.signInWithPassword({ email: address, password });
    setBusy(false);
    if (!failure) return; // the page moves on once the session arrives
    setError(authMessage(failure));
    if (failure.code === "email_not_confirmed") setUnconfirmed(address);
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <h2 className="display text-3xl md:text-4xl">Sign in</h2>
      <Field
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Field
        label="Password"
        type="password"
        name="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <FormError>{error}</FormError>
      {unconfirmed && <ResendButton email={unconfirmed} />}
      <SubmitButton busy={busy}>Sign in</SubmitButton>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link to="/forgot-password" className={textLink}>
          Forgot your password?
        </Link>
        <Link to="/auth" search={{ mode: "signup" }} className={textLink}>
          Create an account
        </Link>
      </div>
    </form>
  );
}

function SignUpForm({ onSent }: { onSent: (email: string) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const problem = passwordProblem(password);
    if (problem) {
      setError(problem);
      return;
    }
    setBusy(true);
    setError(null);
    const address = email.trim();
    const { data, error: failure } = await supabase.auth.signUp({
      email: address,
      password,
      options: { emailRedirectTo: confirmRedirect(), data: { full_name: name.trim() } },
    });
    setBusy(false);
    if (failure) {
      setError(authMessage(failure));
      return;
    }
    // No session until the emailed link is opened.
    if (!data.session) onSent(address);
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <h2 className="display text-3xl md:text-4xl">Create account</h2>
      <Field
        label="Full name"
        type="text"
        name="name"
        autoComplete="name"
        required
        maxLength={120}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Field
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Field
        label="Password"
        type="password"
        name="password"
        autoComplete="new-password"
        required
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <FormError>{error}</FormError>
      <SubmitButton busy={busy}>Create account</SubmitButton>
      <p className="text-sm">
        Already have an account?{" "}
        <Link to="/auth" className={textLink}>
          Sign in
        </Link>
      </p>
    </form>
  );
}

function CheckEmail({ email, onBack }: { email: string; onBack: () => void }) {
  return (
    <div className="space-y-5">
      <h2 className="display text-3xl md:text-4xl">Check your email</h2>
      <FormNote>
        We sent a confirmation link to <span className="break-all font-bold">{email}</span>.
      </FormNote>
      <p>
        Open the link to confirm your address — you'll be brought back here and signed in. It can take
        a minute to arrive; check your spam folder too.
      </p>
      <div className="flex flex-col items-start gap-3 text-sm">
        <ResendButton email={email} />
        <button type="button" onClick={onBack} className={textLink}>
          Use a different email
        </button>
      </div>
    </div>
  );
}

function AuthPage() {
  const { mode } = Route.useSearch();
  const account = useAccount();
  const navigate = useNavigate();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [linkError, setLinkError] = useState(false);
  const signup = mode === "signup";

  useEffect(() => {
    setLinkError(landedWithLinkError());
  }, []);

  useEffect(() => {
    if (!account.user) return;
    toast.success(
      takeLandingType() === "signup" ? "Email confirmed — you're signed in." : "You're signed in.",
    );
    void navigate({ to: "/account", replace: true });
  }, [account.user, navigate]);

  return (
    <AuthShell
      tone={signup ? "mint" : "lavender"}
      eyebrow="Your VÉLORA"
      title={signup ? "Join the mood." : "Welcome back."}
      intro={
        signup
          ? "Create an account to check out faster and keep track of your orders."
          : "Sign in to pick up where you left off."
      }
    >
      {sentTo ? (
        <CheckEmail email={sentTo} onBack={() => setSentTo(null)} />
      ) : (
        <div className="space-y-5">
          {linkError && !account.user && (
            <FormError>
              That email link has expired or was already used. Sign in below, or ask for a new link.
            </FormError>
          )}
          {signup ? <SignUpForm onSent={setSentTo} /> : <SignInForm />}
        </div>
      )}
    </AuthShell>
  );
}
