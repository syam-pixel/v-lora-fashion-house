import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductGrid } from "@/components/ProductCard";
import { useAccount } from "@/lib/account";
import { products } from "@/lib/products";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your Wishlist — VÉLORA" },
      { name: "description", content: "The VÉLORA pieces you've saved for later." },
      { property: "og:title", content: "Your Wishlist — VÉLORA" },
      { property: "og:description", content: "The VÉLORA pieces you've saved for later." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: WishlistPage,
});

const cta =
  "eyebrow mt-8 inline-flex h-14 items-center rounded-full bg-charcoal px-8 text-cream transition-colors hover:bg-coral hover:text-charcoal";

function WishlistPage() {
  const account = useAccount();
  const { wishlist, wishlistLoading } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="shell py-12 md:py-16">
      <p className="eyebrow text-muted-foreground">Saved for later</p>
      <h1 className="display mt-3 text-[clamp(3rem,8vw,7rem)]">Wishlist</h1>
      {!account.ready || wishlistLoading ? (
        <p className="mt-10 text-muted-foreground" role="status">
          Loading your wishlist…
        </p>
      ) : !account.user ? (
        <div className="mt-10 rounded-[2.5rem] bg-lavender p-10 text-center md:p-20">
          <p className="display text-3xl md:text-5xl">Sign in to save pieces</p>
          <p className="mx-auto mt-4 max-w-md">
            Your wishlist is private to your account. Sign in to save pieces and find them again
            on any device.
          </p>
          <Link to="/auth" className={cta}>
            Sign in
          </Link>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-[2.5rem] bg-lavender p-10 text-center md:p-20">
          <p className="display text-3xl md:text-5xl">Nothing saved yet</p>
          <p className="mx-auto mt-4 max-w-md">
            Tap the heart on any piece to keep it here. Saved pieces stay with your account.
          </p>
          <Link to="/shop" className={cta}>
            Shop the collection
          </Link>
        </div>
      ) : (
        <div className="mt-10">
          <ProductGrid items={items} />
        </div>
      )}
    </main>
  );
}
