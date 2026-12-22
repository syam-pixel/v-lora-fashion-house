import { useState } from "react";

/**
 * Demo only: there is nowhere to send sign-ups yet, so this never claims an email was saved.
 */
export function NewsletterForm() {
  const [tried, setTried] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
      }}
      className="w-full"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="you@example.com"
          className="h-14 min-w-0 flex-1 rounded-full border border-cream/25 bg-cream/10 px-6 text-cream placeholder:text-cream/50 focus-visible:border-sun focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-sun/40"
        />
        <button
          type="submit"
          className="eyebrow h-14 shrink-0 rounded-full bg-sun px-8 text-charcoal transition-transform duration-300 hover:-translate-y-0.5"
        >
          Subscribe
        </button>
      </div>
      <p role="status" className="mt-4 text-sm text-cream/70">
        {tried
          ? "This sign-up is a demo and isn't connected yet — your email was not saved."
          : "Demo: this sign-up isn't connected yet, so emails aren't saved."}
      </p>
    </form>
  );
}
