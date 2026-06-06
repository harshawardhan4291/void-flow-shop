import shorts from "@/assets/product-shorts.jpg";
import grips from "@/assets/product-grips.jpg";
import tee from "@/assets/product-tee.jpg";
import flask from "@/assets/product-flask.jpg";

export type Product = {
  slug: string;
  name: string;
  category: string;
  activity: "Endurance" | "Strength" | "Mobility";
  level: "Beginner" | "Advanced";
  equipment: "Apparel" | "Equipment" | "Accessory";
  price: number;
  image: string;
  tagline: string;
  description: string;
  micro_quote: string;
  specs: { label: string; value: string }[];
  sizes?: string[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "aero-shell-shorts",
    name: "Aero-Shell Shorts",
    category: "Matte Black / Performance",
    activity: "Endurance",
    level: "Advanced",
    equipment: "Apparel",
    price: 85,
    image: shorts,
    tagline: "Built for the daily grind.",
    description:
      "Four-way stretch micro-ripstop with bonded seams. Engineered for athletes who measure progress in millimeters and milliseconds.",
    micro_quote: "Discipline is the distance between intention and result.",
    specs: [
      { label: "Material", value: "78% Recycled Nylon / 22% Elastane" },
      { label: "Weight", value: "118g (Size M)" },
      { label: "Origin", value: "Cut & sewn in Portugal" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    slug: "titanium-grips",
    name: "Titanium Grips",
    category: "Brushed Steel / Equipment",
    activity: "Strength",
    level: "Advanced",
    equipment: "Equipment",
    price: 120,
    image: grips,
    tagline: "The handshake between you and the iron.",
    description:
      "CNC-machined aerospace-grade titanium with diamond-knurled grip pattern. Lifetime guaranteed.",
    micro_quote: "The bar does not lie.",
    specs: [
      { label: "Material", value: "Grade 5 Titanium" },
      { label: "Diameter", value: "28mm Olympic" },
      { label: "Warranty", value: "Lifetime" },
    ],
  },
  {
    slug: "compression-tee",
    name: "Compression Tee",
    category: "Optical White / Apparel",
    activity: "Mobility",
    level: "Beginner",
    equipment: "Apparel",
    price: 65,
    image: tee,
    tagline: "A second skin, designed in silence.",
    description:
      "Seamless circular-knit jersey with graduated compression mapping. The starting point of every disciplined wardrobe.",
    micro_quote: "Begin where you stand.",
    specs: [
      { label: "Material", value: "Tencel Modal Blend" },
      { label: "Weight", value: "165 GSM" },
      { label: "Care", value: "Machine wash cold" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    slug: "iso-chalk-flask",
    name: "Iso-Chalk Flask",
    category: "Charcoal / 800ml",
    activity: "Endurance",
    level: "Beginner",
    equipment: "Accessory",
    price: 45,
    image: flask,
    tagline: "Hydration as ritual.",
    description:
      "Double-walled vacuum-insulated 18/8 stainless steel. Holds temperature for 24 hours. Engineered for the long session.",
    micro_quote: "The water you carry is the time you earn.",
    specs: [
      { label: "Capacity", value: "800ml" },
      { label: "Finish", value: "Matte ceramic coating" },
      { label: "Insulation", value: "24h cold / 12h hot" },
    ],
  },
];

export const QUOTES = [
  "The loudest scream is the iron touching the floor.",
  "Discipline is the distance between intention and result.",
  "What you carry becomes who you are.",
  "Strength is the quietest language we speak.",
  "Built for the daily grind.",
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
