import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/CollectionPage";
import { products } from "@/lib/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All — VÉLORA" },
      { name: "description", content: "Browse the full VÉLORA collection: women, men and accessories in colour-first styles." },
      { property: "og:title", content: "Shop All — VÉLORA" },
      { property: "og:description", content: "Browse the full VÉLORA collection: women, men and accessories in colour-first styles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <CollectionPage
      eyebrow="The full collection"
      title="Shop all"
      blurb="Every piece of the season in one place. Mix the moods, clash the colours."
      tone="sun"
      items={products}
    />
  );
}
