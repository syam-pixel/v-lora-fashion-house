import { ProductGrid } from "@/components/ProductCard";
import { toneBg, type Product, type Tone } from "@/lib/products";
import { cn } from "@/lib/utils";

export function CollectionPage({
  eyebrow,
  title,
  blurb,
  tone,
  items,
}: {
  eyebrow: string;
  title: string;
  blurb: string;
  tone: Tone;
  items: Product[];
}) {
  return (
    <main>
      <section className={cn(toneBg[tone])}>
        <div className="shell grid gap-6 py-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:py-20">
          <div className="min-w-0">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display mt-4 text-[clamp(3rem,9vw,8rem)]">{title}</h1>
          </div>
          <p className="max-w-sm text-base leading-relaxed md:pb-3 md:text-lg">{blurb}</p>
        </div>
      </section>
      <section className="shell py-12 md:py-16">
        <p className="eyebrow mb-8 text-muted-foreground">{items.length} pieces</p>
        <ProductGrid items={items} />
      </section>
    </main>
  );
}
