import bag from "@/assets/p-bag.jpg";
import blazer from "@/assets/p-blazer.jpg";
import chinos from "@/assets/p-chinos.jpg";
import hat from "@/assets/p-hat.jpg";
import hoodie from "@/assets/p-hoodie.jpg";
import knit from "@/assets/p-knit.jpg";
import linen from "@/assets/p-linen.jpg";
import overshirt from "@/assets/p-overshirt.jpg";
import scarf from "@/assets/p-scarf.jpg";
import slipdress from "@/assets/p-slipdress.jpg";
import sunglasses from "@/assets/p-sunglasses.jpg";
import trousers from "@/assets/p-trousers.jpg";

export type Category = "women" | "men" | "accessories";
export type Tone = "coral" | "sun" | "mint" | "lavender";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  isNew: boolean;
  tone: Tone;
  image: string;
  description: string;
  sizes: string[];
};

const APPAREL = ["XS", "S", "M", "L", "XL"];
const ONE = ["One size"];

/** Example catalogue. Replace with the real products when the store is connected. */
export const products: Product[] = [
  {
    id: "coral-crush-blazer",
    name: "Coral Crush Blazer",
    category: "women",
    price: 4499,
    isNew: true,
    tone: "coral",
    image: blazer,
    description:
      "An oversized, softly structured blazer in our signature coral. Throw it over a tee or tailor it up — it carries the whole outfit.",
    sizes: APPAREL,
  },
  {
    id: "golden-hour-overshirt",
    name: "Golden Hour Overshirt",
    category: "men",
    price: 3499,
    isNew: true,
    tone: "sun",
    image: overshirt,
    description:
      "Heavyweight cotton overshirt in sunshine yellow. Cut boxy, built to layer, and impossible to have a bad day in.",
    sizes: APPAREL,
  },
  {
    id: "lilac-hour-slip-dress",
    name: "Lilac Hour Slip Dress",
    category: "women",
    price: 3299,
    isNew: false,
    tone: "lavender",
    image: slipdress,
    description:
      "A bias-cut satin slip that moves when you do. Dress it down with sneakers or up with everything else.",
    sizes: APPAREL,
  },
  {
    id: "petite-lilac-top-handle",
    name: "Petite Lilac Top-Handle Bag",
    category: "accessories",
    price: 3999,
    isNew: true,
    tone: "lavender",
    image: bag,
    description:
      "A structured mini bag in soft lavender with brushed gold hardware. Small on size, big on mood.",
    sizes: ONE,
  },
  {
    id: "lavender-haze-hoodie",
    name: "Lavender Haze Hoodie",
    category: "men",
    price: 2899,
    isNew: true,
    tone: "lavender",
    image: hoodie,
    description:
      "A heavyweight, brushed-back hoodie with a relaxed drop shoulder. The comfort piece you will not take off.",
    sizes: APPAREL,
  },
  {
    id: "sunday-sun-knit",
    name: "Sunday Sun Knit",
    category: "women",
    price: 2799,
    isNew: true,
    tone: "sun",
    image: knit,
    description:
      "A chunky ribbed knit in sunshine yellow. Slouchy in the right places and bright enough to change the weather.",
    sizes: APPAREL,
  },
  {
    id: "easy-breeze-linen-shirt",
    name: "Easy Breeze Linen Shirt",
    category: "men",
    price: 2299,
    isNew: false,
    tone: "mint",
    image: linen,
    description:
      "A camp-collar shirt in washed mint linen. Light, breathable and made for long, slow afternoons.",
    sizes: APPAREL,
  },
  {
    id: "coral-reef-sunglasses",
    name: "Coral Reef Sunglasses",
    category: "accessories",
    price: 1499,
    isNew: false,
    tone: "coral",
    image: sunglasses,
    description:
      "Chunky acetate frames in coral with smoked lenses. Instant main-character energy.",
    sizes: ONE,
  },
  {
    id: "mint-condition-trousers",
    name: "Mint Condition Wide Trousers",
    category: "women",
    price: 2999,
    isNew: false,
    tone: "mint",
    image: trousers,
    description:
      "High-waisted, wide-leg trousers with a fluid drape. Tailored enough for work, easy enough for the weekend.",
    sizes: APPAREL,
  },
  {
    id: "off-duty-pleated-chinos",
    name: "Off-Duty Pleated Chinos",
    category: "men",
    price: 2699,
    isNew: false,
    tone: "coral",
    image: chinos,
    description:
      "Relaxed pleated chinos in cream cotton twill. The neutral that lets every colour in your wardrobe shine.",
    sizes: APPAREL,
  },
  {
    id: "mood-swing-silk-scarf",
    name: "Mood Swing Silk Scarf",
    category: "accessories",
    price: 1299,
    isNew: true,
    tone: "mint",
    image: scarf,
    description:
      "A silk square with a hand-painted brushstroke print. Wear it in your hair, on your bag or around your neck.",
    sizes: ONE,
  },
  {
    id: "sunny-side-bucket-hat",
    name: "Sunny Side Bucket Hat",
    category: "accessories",
    price: 999,
    isNew: false,
    tone: "sun",
    image: hat,
    description: "A cotton canvas bucket hat in sunshine yellow. Shade, but make it cheerful.",
    sizes: ONE,
  },
];

export const categoryLabels: Record<Category, string> = {
  women: "Women",
  men: "Men",
  accessories: "Accessories",
};

export const toneBg: Record<Tone, string> = {
  coral: "bg-coral",
  sun: "bg-sun",
  mint: "bg-mint",
  lavender: "bg-lavender",
};

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function byCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}
