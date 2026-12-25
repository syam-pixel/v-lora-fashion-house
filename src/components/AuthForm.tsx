import { useId, type ComponentProps, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const tones = { lavender: "bg-lavender", mint: "bg-mint", sun: "bg-sun" } as const;

export const textLink =
  "font-semibold underline underline-offset-4 transition-colors hover:text-coral focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring rounded-sm";

export function AuthShell({
  tone,
  eyebrow,
  title,
  intro,
  children,
}: {
  tone: keyof typeof tones;
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="shell py-10 md:py-16">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
        <section className={cn("flex flex-col justify-between gap-10 rounded-[2.5rem] p-8 md:p-12", tones[tone])}>
          <p className="eyebrow">{eyebrow}</p>
          <div>
            <h1 className="display text-[clamp(2.75rem,6vw,5.5rem)]">{title}</h1>
            <p className="mt-5 max-w-md text-lg">{intro}</p>
          </div>
        </section>
        <section className="rounded-[2.5rem] bg-card p-6 shadow-soft md:p-12">{children}</section>
      </div>
    </main>
  );
}

export function Field({
  label,
  hint,
  className,
  ...input
}: { label: string; hint?: string } & ComponentProps<"input">) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="eyebrow block text-[0.7rem]">
        {label}
      </label>
      <input
        id={id}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={cn(
          "mt-2 h-14 w-full rounded-full border border-input bg-background px-6 text-base focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40 disabled:opacity-60",
          className,
        )}
        {...input}
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-2 px-2 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

export function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="eyebrow h-14 w-full rounded-full bg-charcoal px-8 text-cream transition-colors duration-300 hover:bg-coral hover:text-charcoal focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-wait disabled:opacity-60 disabled:hover:bg-charcoal disabled:hover:text-cream"
    >
      {busy ? "One moment…" : children}
    </button>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <p role="alert" className="rounded-2xl bg-coral/20 px-4 py-3 text-sm font-medium">
      {children}
    </p>
  );
}

export function FormNote({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="rounded-2xl bg-mint px-4 py-3 text-sm font-medium">
      {children}
    </p>
  );
}
