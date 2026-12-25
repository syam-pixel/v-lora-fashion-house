import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field, FormError, SubmitButton, textLink } from "@/components/AuthForm";
import { useSignOut } from "@/hooks/use-sign-out";
import { supabase } from "@/integrations/supabase/client";

const profileQuery = (userId: string) =>
  queryOptions({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, phone")
        .eq("id", userId)
        .maybeSingle();
      if (error) throw error;
      return { fullName: data?.full_name ?? "", phone: data?.phone ?? "" };
    },
  });

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({
    meta: [
      { title: "Your account — VÉLORA" },
      { name: "description", content: "Your VÉLORA account details." },
      { property: "og:title", content: "Your account — VÉLORA" },
      { property: "og:description", content: "Your VÉLORA account details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery(context.user.id)),
  component: AccountPage,
  errorComponent: AccountError,
  notFoundComponent: AccountMissing,
});

function AccountError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main className="shell py-12 md:py-16">
      <h1 className="display text-4xl md:text-6xl">Your account didn't load</h1>
      <p className="mt-4">Something went wrong on our side. Please try again.</p>
      <button
        type="button"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
        className="eyebrow mt-8 h-14 rounded-full bg-charcoal px-8 text-cream transition-colors hover:bg-coral hover:text-charcoal"
      >
        Try again
      </button>
    </main>
  );
}

function AccountMissing() {
  return (
    <main className="shell py-12 md:py-16">
      <h1 className="display text-4xl md:text-6xl">Account not found</h1>
      <Link to="/" className={`${textLink} mt-6 inline-block`}>
        Back to the shop
      </Link>
    </main>
  );
}

function AccountPage() {
  const { user } = Route.useRouteContext();
  const { data: profile } = useSuspenseQuery(profileQuery(user.id));
  const queryClient = useQueryClient();
  const signOut = useSignOut();
  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [error, setError] = useState<string | null>(null);

  const save = useMutation({
    mutationFn: async () => {
      const { data, error: failure } = await supabase
        .from("profiles")
        .update({ full_name: fullName.trim() || null, phone: phone.trim() || null })
        .eq("id", user.id)
        .select("id");
      if (failure) throw failure;
      if (data.length === 0) throw new Error("profile not saved");
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["profile", user.id] });
      toast.success("Your details are saved.");
    },
    onError: () => setError("We couldn't save your details. Please try again."),
  });

  function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    save.mutate();
  }

  return (
    <main className="shell py-12 md:py-16">
      <p className="eyebrow text-muted-foreground">Your VÉLORA</p>
      <h1 className="display mt-3 text-[clamp(3rem,8vw,7rem)]">Account</h1>

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-start lg:gap-10">
        <form onSubmit={submit} className="space-y-5 rounded-[2.5rem] bg-card p-6 shadow-soft md:p-10">
          <h2 className="display text-3xl">Your details</h2>
          <Field
            label="Full name"
            type="text"
            name="name"
            autoComplete="name"
            maxLength={120}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Field
            label="Phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            maxLength={20}
            pattern="[0-9+\-\s]*"
            title="Digits, spaces, + and - only"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <FormError>{error}</FormError>
          <SubmitButton busy={save.isPending}>Save details</SubmitButton>
        </form>

        <aside className="rounded-[2rem] bg-lavender p-6 md:p-8">
          <h2 className="display text-3xl">Signed in</h2>
          <p className="mt-4 text-sm">Email</p>
          <p className="break-all font-display text-lg font-semibold">{user.email}</p>
          <div className="mt-6 flex flex-col items-start gap-4">
            <Link to="/forgot-password" className={`${textLink} text-sm`}>
              Change password by email
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              className="eyebrow h-14 w-full rounded-full bg-charcoal px-8 text-cream transition-colors duration-300 hover:bg-coral hover:text-charcoal focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
            >
              Sign out
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
