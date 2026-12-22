import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";

import { FREE_SHIPPING_ABOVE, formatINR, shippingFor } from "@/lib/pricing";
import { getProduct, toneBg } from "@/lib/products";
import { setQty, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — VÉLORA" },
      { name: "description", content: "Review the VÉLORA pieces in your cart." },
      { property: "og:title", content: "Your Cart — VÉLORA" },
      { property: "og:description", content: "Review the VÉLORA pieces in your cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

const qtyButton =
  "grid size-9 place-items-center rounded-full transition-colors hover:bg-sun focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

function CartPage() {
  const { bag } = useStore();
  const lines = bag.flatMap((item) => {
    const product = getProduct(item.id);
    return product ? [{ item, product }] : [];
  });
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.item.qty, 0);
  const shipping = shippingFor(subtotal);
  const toFree = FREE_SHIPPING_ABOVE + 1 - subtotal;

  return (
    <main className="shell py-12 md:py-16">
      <p className="eyebrow text-muted-foreground">Almost yours</p>
      <h1 className="display mt-3 text-[clamp(3rem,8vw,7rem)]">Your cart</h1>

      {lines.length === 0 ? (
        <div className="mt-10 rounded-[2.5rem] bg-mint p-10 text-center md:p-20">
          <p className="display text-3xl md:text-5xl">Your cart is empty</p>
          <p className="mx-auto mt-4 max-w-md">Find something that matches today's mood.</p>
          <Link
            to="/shop"
            className="eyebrow mt-8 inline-flex h-14 items-center rounded-full bg-charcoal px-8 text-cream transition-colors hover:bg-coral hover:text-charcoal"
          >
            Shop the collection
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-start">
          <ul className="space-y-4">
            {lines.map(({ item, product }) => (
              <li
                key={`${item.id}-${item.size}`}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-3xl bg-card p-3 shadow-soft md:gap-6 md:p-4"
              >
                <Link
                  to="/product/$id"
                  params={{ id: product.id }}
                  className={cn("block w-24 shrink-0 overflow-hidden rounded-2xl md:w-32", toneBg[product.tone])}
                >
                  <img src={product.image} alt={product.name} className="aspect-[4/5] w-full object-cover" />
                </Link>
                <div className="flex min-w-0 flex-col justify-between py-1">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg font-semibold tracking-tight md:text-xl">
                        {product.name}
                      </p>
                      <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => setQty(item.id, item.size, 0)}
                      className={qtyButton}
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1 rounded-full border border-input p-1">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => setQty(item.id, item.size, item.qty - 1)}
                        className={qtyButton}
                      >
                        <Minus className="size-4" />
                      </button>
                      <span className="w-6 text-center font-semibold" aria-live="polite">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => setQty(item.id, item.size, item.qty + 1)}
                        className={qtyButton}
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                    <p className="font-display text-lg font-bold">
                      {formatINR(product.price * item.qty)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="rounded-[2rem] bg-sun p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="display text-3xl">Summary</h2>
            <dl className="mt-6 space-y-3">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-semibold">{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd className="font-semibold">{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t-2 border-charcoal pt-4 font-display text-2xl font-bold">
                <dt>Total</dt>
                <dd>{formatINR(subtotal + shipping)}</dd>
              </div>
            </dl>
            <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-sm font-medium">
              {shipping === 0
                ? "You've unlocked free shipping."
                : `Add ${formatINR(toFree)} more for free shipping.`}
            </p>
            <button
              type="button"
              disabled
              className="eyebrow mt-6 h-14 w-full cursor-not-allowed rounded-full bg-charcoal/40 px-8 text-cream"
            >
              Checkout
            </button>
            <p className="mt-3 text-sm">
              Demo: checkout isn't connected yet, so no order is placed and no payment is taken.
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}
