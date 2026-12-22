import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/CollectionPage";
import { byCategory } from "@/lib/products";

export const Route = createFileRoute("/accessories")({
  head: () => ({
    meta: [
      { title: "Accessories — VÉLORA" },
      { name: "description", content: "Shop VÉLORA bags, sunglasses, hats and silk scarves to finish every look." },
      { property: "og:title", content: "Accessories — VÉLORA" },
      { property: "og:description", content: "Shop VÉLORA bags, sunglasses, hats and silk scarves to finish every look." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <CollectionPage
      eyebrow="Finishing touches"
      title="Accessories"
      blurb="Bags, shades, hats and scarves — small pieces that change the whole outfit."
      tone="lavender"
      items={byCategory("accessories")}
    />
  );
}
