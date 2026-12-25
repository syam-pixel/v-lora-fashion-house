import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthShell, Field, FormError, SubmitButton, textLink } from "@/components/AuthForm";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/lib/account";
import { authMessage, MIN_PASSWORD_LENGTH, passwordProblem } from "@/lib/auth-rules";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Choose a new password — VÉLORA" },
      { name: "description", content: "Set a new password for your VÉLORA account." },
      { property: "og:title", content: "Choose a new password — VÉLORA" },
      { property: "og:description", content: "Set a new password for your VÉLORA account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function NewPasswordForm() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const problem = passwordProblem(password, confirm);
    if (problem) {
      setError(problem);
      return;
    }
    setBusy(true);
    setError(null);
    const { error: failure } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (failure) {
      setError(authMessage(failure));
      return;
    }
    toast.success("Your password has been changed.");
    await navigate({ to: "/account", replace: true });
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <h2 className="display text-3xl md:text-4xl">New password</h2>
      <Field
        label="New password"
        type="password"
        name="new-password"
        autoComplete="new-password"
        required
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Field
        label="Repeat new password"
        type="password"
        name="confirm-password"
        autoComplete="new-password"
        required
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
      <FormError>{error}</FormError>
      <SubmitButton busy={busy}>Save new password</SubmitButton>
    </form>
  );
}

function ResetPasswordPage() {
  const account = useAccount();

  return (
    <AuthShell
      tone="mint"
      eyebrow="Your VÉLORA"
      title="Fresh start."
      intro="Choose a new password for your account."
    >
      {!account.ready ? (
        <p role="status">Checking your link…</p>
      ) : account.user ? (
        <NewPasswordForm />
      ) : (
        <div className="space-y-5">
          <h2 className="display text-3xl md:text-4xl">Link expired</h2>
          <FormError>This reset link has expired or was already used.</FormError>
          <Link to="/forgot-password" className={textLink}>
            Send me a new link
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
