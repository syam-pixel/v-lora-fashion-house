import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import campaign from "@/assets/campaign-friends.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";
import catMen from "@/assets/cat-men.jpg";
import catWomen from "@/assets/cat-women.jpg";
import storyKnit from "@/assets/p-knit.jpg";
import { HeroMedia } from "@/components/HeroMedia";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ProductGrid } from "@/components/ProductCard";
import { formatINR } from "@/lib/pricing";
import { products } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VÉLORA — Wear Your Mood. Own Your Style." },
      {
        name: "description",
        content:
          "Fashion that speaks before you do. Shop VÉLORA's colour-first collection for women and men, with free shipping on orders above ₹1,999.",
      },
      { property: "og:title", content: "VÉLORA — Wear Your Mood. Own Your Style." },
      {
        property: "og:description",
        content: "Fashion that speaks before you do. Discover pieces that feel like you.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CATEGORIES = [
  { to: "/women", label: "Women", note: "Dresses, tailoring, knits", image: catWomen },
  { to: "/men", label: "Men", note: "Shirts, layers, trousers", image: catMen },
  { to: "/accessories", label: "Accessories", note: "Bags, shades, scarves", image: catAccessories },
] as const;

const VALUES = [
  { title: "Made to mix", text: "Every colour is chosen to clash beautifully with the rest.", tone: "bg-mint" },
  { title: "Made to move", text: "Easy cuts and soft fabrics you can live a whole day in.", tone: "bg-sun" },
  { title: "Made for you", text: "No rules, no dress codes. Just pieces that feel like you.", tone: "bg-lavender" },
] as const;

const pillDark =
  "eyebrow inline-flex h-14 items-center justify-center gap-3 rounded-full bg-charcoal px-8 text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-coral hover:text-charcoal focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";
const pillLight =
  "eyebrow inline-flex h-14 items-center justify-center gap-3 rounded-full border-2 border-charcoal px-8 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sun focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

function SectionHeading({
  eyebrow,
  title,
  to,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  to: "/shop" | "/new-arrivals";
  linkLabel: string;
}) {
  return (
    <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 md:mb-12">
      <div className="min-w-0">
        <p className="eyebrow text-muted-foreground">{eyebrow}</p>
        <h2 className="display mt-3 text-[clamp(2.25rem,5.5vw,5rem)]">{title}</h2>
      </div>
      <Link
        to={to}
        className="eyebrow group inline-flex shrink-0 items-center gap-2 border-b-2 border-charcoal pb-1 transition-colors hover:border-coral hover:text-coral"
      >
        {linkLabel}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

function Index() {
  const featured = products.slice(0, 8);
  const spotlight = products[0];

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid lg:min-h-[min(calc(100svh-7.5rem),58rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="relative isolate flex flex-col justify-center px-5 py-14 md:px-10 md:py-20 lg:py-16 lg:pl-[max(2.5rem,calc((100vw-100rem)/2+2.5rem))] lg:pr-12">
            <span className="absolute -left-20 -top-20 -z-10 size-64 rounded-full bg-sun/70" aria-hidden />
            <span
              className="absolute -bottom-24 right-10 -z-10 size-56 rounded-full bg-lavender/60"
              aria-hidden
            />
            <p className="eyebrow inline-flex w-fit items-center gap-2 rounded-full bg-mint px-4 py-2">
              <span className="size-2 rounded-full bg-coral" /> New season · New energy
            </p>
            <h1 className="display mt-6 text-[clamp(3.75rem,10.5vw,10.5rem)]">
              Wear
              <br />
              your{" "}
              <span className="relative inline-block">
                <span
                  className="absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.3em] rounded-full bg-coral"
                  aria-hidden
                />
                mood.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground md:text-xl">
              Fashion that speaks before you do. Discover pieces that feel like you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/shop" className={pillDark}>
                Shop the collection <ArrowRight className="size-4" />
              </Link>
              <Link to="/new-arrivals" className={pillLight}>
                Explore new arrivals
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2" aria-hidden>
                {["bg-coral", "bg-sun", "bg-mint", "bg-lavender"].map((c) => (
                  <span key={c} className={`size-8 rounded-full border-2 border-cream ${c}`} />
                ))}
              </div>
              <p className="text-sm font-medium">Four moods. One wardrobe. Free shipping above ₹1,999.</p>
            </div>
          </div>

          <div className="relative min-h-[115vw] overflow-hidden rounded-t-[2.5rem] bg-mint sm:min-h-[80vw] lg:min-h-0 lg:rounded-none lg:rounded-l-[5rem]">
            <HeroMedia />
            <span className="eyebrow absolute right-5 top-5 grid size-24 rotate-12 place-items-center rounded-full bg-sun text-center leading-tight shadow-soft md:right-8 md:top-8 md:size-28">
              New
              <br />
              in
            </span>
            {spotlight && (
              <Link
                to="/product/$id"
                params={{ id: spotlight.id }}
                className="group absolute bottom-5 left-5 grid max-w-[calc(100%-2.5rem)] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-full bg-cream py-2 pl-2 pr-4 shadow-lift transition-transform duration-300 hover:-translate-y-1 md:bottom-8 md:left-8"
              >
                <img
                  src={spotlight.image}
                  alt=""
                  loading="lazy"
                  className="size-12 shrink-0 rounded-full object-cover"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{spotlight.name}</span>
                  <span className="text-sm text-muted-foreground">{formatINR(spotlight.price)}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:rotate-45" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="shell py-16 md:py-24">
        <SectionHeading eyebrow="Shop by section" title="Pick your mood" to="/shop" linkLabel="Shop all" />
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {CATEGORIES.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft transition-shadow duration-500 hover:shadow-lift md:aspect-[3/4]"
            >
              <img
                src={c.image}
                alt={`${c.label} collection`}
                loading="lazy"
                width={900}
                height={1200}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-x-4 bottom-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-3xl bg-cream p-4 pl-6">
                <span className="min-w-0">
                  <span className="display block truncate text-3xl md:text-4xl">{c.label}</span>
                  <span className="mt-1 block truncate text-sm text-muted-foreground">{c.note}</span>
                </span>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-charcoal text-cream transition-all duration-300 group-hover:rotate-45 group-hover:bg-coral group-hover:text-charcoal">
                  <ArrowUpRight className="size-5" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="shell pb-16 md:pb-24">
        <SectionHeading
          eyebrow="The collection"
          title="This season's favourites"
          to="/shop"
          linkLabel="View all"
        />
        <ProductGrid items={featured} />
      </section>

      {/* Promo */}
      <section className="shell pb-16 md:pb-24">
        <div className="grid overflow-hidden rounded-[2.5rem] bg-lavender lg:grid-cols-2">
          <div className="relative flex flex-col justify-center p-8 md:p-14 lg:p-16">
            <p className="eyebrow w-fit rounded-full bg-cream px-4 py-2">New season. New energy.</p>
            <h2 className="display mt-6 text-[clamp(2.5rem,6vw,5.5rem)]">
              Free shipping
              <br />
              above{" "}
              <span className="font-serif font-normal italic tracking-normal">₹1,999</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              Build the outfit, we'll cover the delivery. Fresh colour drops are landing all season.
            </p>
            <Link to="/new-arrivals" className={`${pillDark} mt-8 w-full sm:w-fit`}>
              Shop new arrivals <ArrowRight className="size-4" />
            </Link>
          </div>
          <img
            src={campaign}
            alt="Three friends in mint, yellow and lavender VÉLORA outfits"
            loading="lazy"
            width={1600}
            height={900}
            className="h-full min-h-64 w-full object-cover"
          />
        </div>
      </section>

      {/* Story */}
      <section className="bg-card">
        <div className="shell grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-stretch gap-4 md:gap-6">
            <img
              src={catWomen}
              alt="Model in a flowing coral VÉLORA dress"
              loading="lazy"
              width={900}
              height={1200}
              className="h-full min-h-0 w-full rounded-[2rem] object-cover shadow-soft"
            />
            <div className="space-y-4 md:space-y-6">
              <div className="grid aspect-square place-items-center rounded-[2rem] bg-coral p-4 text-center">
                <p className="display text-2xl md:text-4xl">
                  Own
                  <br />
                  your
                  <br />
                  style.
                </p>
              </div>
              <img
                src={storyKnit}
                alt="Sunshine yellow VÉLORA knit"
                loading="lazy"
                width={900}
                height={1125}
                className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft"
              />
            </div>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Our story</p>
            <h2 className="display mt-3 text-[clamp(2.25rem,5.5vw,5rem)]">
              Colour is a{" "}
              <span className="font-serif font-normal normal-case italic tracking-normal text-coral">
                feeling.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              VÉLORA started with a simple idea: getting dressed should feel like choosing a mood,
              not following a rule. We design in colour first — coral for bold days, mint for slow
              ones, lavender for everything in between.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Each piece is cut to be worn your way and to play well with the rest of your wardrobe.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {VALUES.map((v) => (
                <li key={v.title} className={`rounded-3xl p-5 ${v.tone}`}>
                  <p className="font-display text-lg font-bold tracking-tight">{v.title}</p>
                  <p className="mt-2 text-sm leading-relaxed">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="shell py-16 md:py-24">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-charcoal p-8 text-cream md:p-14 lg:grid-cols-2 lg:p-16">
          <span className="absolute -right-16 -top-16 size-56 rounded-full bg-coral/90" aria-hidden />
          <span className="absolute -bottom-20 left-1/3 size-40 rounded-full bg-mint/80" aria-hidden />
          <div className="relative">
            <p className="eyebrow text-sun">The VÉLORA letter</p>
            <h2 className="display mt-4 text-[clamp(2.25rem,5.5vw,5rem)]">
              Get the mood
              <br />
              first.
            </h2>
            <p className="mt-5 max-w-md text-lg text-cream/75">
              New drops, styling notes and early access — straight to your inbox.
            </p>
          </div>
          <div className="relative">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </main>
  );
}
