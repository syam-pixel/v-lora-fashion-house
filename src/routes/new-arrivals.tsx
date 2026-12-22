import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/CollectionPage";
import { products } from "@/lib/products";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: [
      { title: "New Arrivals — VÉLORA" },
      { name: "description", content: "Discover the newest VÉLORA pieces of the season, fresh in for women and men." },
      { property: "og:title", content: "New Arrivals — VÉLORA" },
      { property: "og:description", content: "Discover the newest VÉLORA pieces of the season, fresh in for women and men." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <CollectionPage
      eyebrow="Just landed"
      title="New arrivals"
      blurb="Fresh in this season. The pieces everyone will be asking you about."
      tone="sun"
      items={products.filter((p) => p.isNew)}
    />
  );
}
