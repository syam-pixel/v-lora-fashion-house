import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage } from "@/components/CollectionPage";
import { byCategory } from "@/lib/products";

export const Route = createFileRoute("/men")({
  head: () => ({
    meta: [
      { title: "Men's Clothing — VÉLORA" },
      { name: "description", content: "Shop VÉLORA men's overshirts, hoodies, linen shirts and chinos in fresh seasonal colour." },
      { property: "og:title", content: "Men's Clothing — VÉLORA" },
      { property: "og:description", content: "Shop VÉLORA men's overshirts, hoodies, linen shirts and chinos in fresh seasonal colour." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <CollectionPage
      eyebrow="For him"
      title="Men"
      blurb="Easy shirts, heavyweight layers and relaxed trousers with a confident hit of colour."
      tone="mint"
      items={byCategory("men")}
    />
  );
}
