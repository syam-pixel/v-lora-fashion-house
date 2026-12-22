import { Link } from "@tanstack/react-router";

const SHOP = [
  { to: "/shop", label: "Shop all" },
  { to: "/women", label: "Women" },
  { to: "/men", label: "Men" },
  { to: "/accessories", label: "Accessories" },
  { to: "/new-arrivals", label: "New arrivals" },
] as const;

const YOURS = [
  { to: "/wishlist", label: "Wishlist" },
  { to: "/cart", label: "Cart" },
] as const;

const linkClass = "text-cream/75 transition-colors hover:text-sun";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <p className="display text-4xl md:text-6xl">
            Wear your mood.
            <br />
            <span className="font-serif font-normal normal-case italic tracking-normal text-coral">
              Own your style.
            </span>
          </p>
          <p className="mt-6 max-w-md text-cream/70">
            VÉLORA makes colour-first clothing for people who dress how they feel — playful,
            considered and made to be worn on repeat.
          </p>
        </div>
        <nav className="md:col-span-3" aria-label="Shop">
          <p className="eyebrow text-cream/50">Shop</p>
          <ul className="mt-5 space-y-3">
            {SHOP.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <nav aria-label="Your VÉLORA">
            <p className="eyebrow text-cream/50">Your VÉLORA</p>
            <ul className="mt-5 space-y-3">
              {YOURS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="eyebrow mt-10 text-cream/50">Delivery</p>
          <p className="mt-5 text-cream/75">Free shipping on orders above ₹1,999.</p>
        </div>
      </div>
      <div className="flex h-2">
        <span className="flex-1 bg-coral" />
        <span className="flex-1 bg-sun" />
        <span className="flex-1 bg-mint" />
        <span className="flex-1 bg-lavender" />
      </div>
      <div className="shell flex flex-col gap-2 py-6 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 VÉLORA. All rights reserved.</p>
        <p>Prices shown in Indian rupees (₹).</p>
      </div>
    </footer>
  );
}
