import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/CollectionPage";
import { byCategory } from "@/lib/products";

export const Route = createFileRoute("/women")({
  head: () => ({
    meta: [
      { title: "Women's Clothing — VÉLORA" },
      { name: "description", content: "Shop VÉLORA women's blazers, dresses, knits and trousers in bold, wearable colour." },
      { property: "og:title", content: "Women's Clothing — VÉLORA" },
      { property: "og:description", content: "Shop VÉLORA women's blazers, dresses, knits and trousers in bold, wearable colour." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <CollectionPage
      eyebrow="For her"
      title="Women"
      blurb="Soft tailoring, fluid dresses and knits that glow. Dress for the mood you are in."
      tone="coral"
      items={byCategory("women")}
    />
  );
}
