import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import { formatINR } from "@/lib/pricing";
import { categoryLabels, toneBg, type Product } from "@/lib/products";
import { toggleWishlist, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist } = useStore();
  const saved = wishlist.includes(product.id);

  return (
    <article className="group relative">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className={cn(
          "relative block aspect-[4/5] overflow-hidden rounded-3xl shadow-soft transition-shadow duration-500 group-hover:shadow-lift",
          toneBg[product.tone],
        )}
        aria-label={product.name}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={900}
          height={1125}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.isNew && (
          <span className="eyebrow absolute left-3 top-3 rounded-full bg-cream px-3 py-1.5 text-charcoal">
            New
          </span>
        )}
        <span className="eyebrow absolute inset-x-3 bottom-3 hidden translate-y-3 rounded-full bg-charcoal py-3 text-center text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          View piece
        </span>
      </Link>
      <button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        onClick={() => {
          const now = toggleWishlist(product.id);
          toast(now ? "Saved to your wishlist" : "Removed from your wishlist", {
            description: product.name,
          });
        }}
        className={cn(
          "absolute right-3 top-3 grid size-10 place-items-center rounded-full shadow-soft transition-all duration-300 hover:scale-110 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
          saved ? "bg-coral text-charcoal" : "bg-cream text-charcoal",
        )}
      >
        <Heart className="size-[18px]" fill={saved ? "currentColor" : "none"} />
      </button>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 px-1">
        <div className="min-w-0">
          <p className="eyebrow text-muted-foreground">{categoryLabels[product.category]}</p>
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="mt-1 block truncate font-display text-lg font-semibold tracking-tight hover:text-coral"
          >
            {product.name}
          </Link>
        </div>
        <p className="shrink-0 pt-5 font-display text-lg font-bold">{formatINR(product.price)}</p>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
