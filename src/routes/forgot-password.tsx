import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AuthShell, Field, FormError, FormNote, SubmitButton, textLink } from "@/components/AuthForm";
import { supabase } from "@/integrations/supabase/client";
import { authMessage } from "@/lib/auth-rules";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot password — VÉLORA" },
      { name: "description", content: "Get a link to reset your VÉLORA password." },
      { property: "og:title", content: "Forgot password — VÉLORA" },
      { property: "og:description", content: "Get a link to reset your VÉLORA password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const address = email.trim();
    const { error: failure } = await supabase.auth.resetPasswordForEmail(address, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setBusy(false);
    if (failure) setError(authMessage(failure));
    else setSentTo(address);
  }

  return (
    <AuthShell
      tone="sun"
      eyebrow="Your VÉLORA"
      title="Forgot it?"
      intro="It happens. Tell us your email and we'll send a link to set a new password."
    >
      {sentTo ? (
        <div className="space-y-5">
          <h2 className="display text-3xl md:text-4xl">Check your email</h2>
          <FormNote>
            If there's an account for <span className="break-all font-bold">{sentTo}</span>, a reset
            link is on its way.
          </FormNote>
          <p>Open the link to choose a new password. It can take a minute; check spam too.</p>
          <Link to="/auth" className={`${textLink} text-sm`}>
            Back to sign in
          </Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <h2 className="display text-3xl md:text-4xl">Reset password</h2>
          <Field
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <FormError>{error}</FormError>
          <SubmitButton busy={busy}>Send reset link</SubmitButton>
          <Link to="/auth" className={`${textLink} inline-block text-sm`}>
            Back to sign in
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
