import {
  createFileRoute,
  Link,
  notFound,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { Heart, ShoppingBag, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ProductGrid } from "@/components/ProductCard";
import { formatINR } from "@/lib/pricing";
import { categoryLabels, getProduct, products, toneBg } from "@/lib/products";
import { addToBag, toggleWishlist, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Piece not found — VÉLORA" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    const title = `${product.name} — VÉLORA`;
    return {
      meta: [
        { title },
        { name: "description", content: product.description },
        { property: "og:title", content: title },
        { property: "og:description", content: product.description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: Missing,
  errorComponent: Failed,
});

function Missing() {
  return (
    <main className="shell py-24 text-center">
      <h1 className="display text-5xl md:text-7xl">Piece not found</h1>
      <p className="mt-4 text-muted-foreground">This piece isn't in the collection any more.</p>
      <Link
        to="/shop"
        className="eyebrow mt-8 inline-flex h-14 items-center rounded-full bg-charcoal px-8 text-cream"
      >
        Back to the shop
      </Link>
    </main>
  );
}

function Failed({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <main className="shell py-24 text-center">
      <h1 className="display text-5xl">This page didn't load</h1>
      <Link to="/shop" className="eyebrow mt-8 inline-flex h-14 items-center rounded-full bg-charcoal px-8 text-cream">
        Back to the shop
      </Link>
    </main>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { wishlist } = useStore();
  const saved = wishlist.includes(product.id);
  const onlySize = product.sizes.length === 1 ? (product.sizes[0] ?? null) : null;
  const [picked, setPicked] = useState<string | null>(null);
  const size = onlySize ?? picked;

  const related = [
    ...products.filter((p) => p.category === product.category && p.id !== product.id),
    ...products.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  return (
    <main>
      <section className="shell grid gap-8 py-8 md:py-12 lg:grid-cols-2 lg:gap-16">
        <div className={cn("overflow-hidden rounded-[2.5rem] shadow-soft", toneBg[product.tone])}>
          <img
            src={product.image}
            alt={product.name}
            fetchPriority="high"
            width={900}
            height={1125}
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center lg:py-8">
          <p className="eyebrow text-muted-foreground">
            {categoryLabels[product.category]}
            {product.isNew && <span className="ml-3 rounded-full bg-sun px-3 py-1 text-charcoal">New</span>}
          </p>
          <h1 className="display mt-4 text-[clamp(2.5rem,5.5vw,5rem)]">{product.name}</h1>
          <p className="mt-5 font-display text-3xl font-bold">{formatINR(product.price)}</p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-8">
            <p className="eyebrow">Size</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Size">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => setPicked(s)}
                  className={cn(
                    "h-12 min-w-12 rounded-full border-2 border-charcoal px-4 text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
                    size === s ? "bg-charcoal text-cream" : "hover:bg-sun",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => {
                if (!size) {
                  toast("Pick a size first");
                  return;
                }
                addToBag(product.id, size);
                toast("Added to your cart", { description: `${product.name} · ${size}` });
              }}
              className="eyebrow inline-flex h-14 flex-1 items-center justify-center gap-3 rounded-full bg-charcoal px-8 text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral hover:text-charcoal focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
            >
              <ShoppingBag className="size-4" /> Add to cart
            </button>
            <button
              type="button"
              aria-pressed={saved}
              aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => {
                const now = toggleWishlist(product.id);
                toast(now ? "Saved to your wishlist" : "Removed from your wishlist");
              }}
              className={cn(
                "grid size-14 shrink-0 place-items-center rounded-full border-2 border-charcoal transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
                saved ? "bg-coral" : "hover:bg-sun",
              )}
            >
              <Heart className="size-5" fill={saved ? "currentColor" : "none"} />
            </button>
          </div>

          <p className="mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-mint px-5 py-3 text-sm font-medium">
            <Truck className="size-4 shrink-0" /> Free shipping on orders above ₹1,999
          </p>
        </div>
      </section>

      <section className="shell py-12 md:py-20">
        <h2 className="display mb-8 text-[clamp(2rem,4.5vw,4rem)]">Pairs well with</h2>
        <ProductGrid items={related} />
      </section>
    </main>
  );
}
