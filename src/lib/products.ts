import shorts from "@/assets/product-shorts.jpg";
import grips from "@/assets/product-grips.jpg";
import tee from "@/assets/product-tee.jpg";
import flask from "@/assets/product-flask.jpg";
import shoes from "@/assets/product-shoes.jpg";
import straps from "@/assets/product-straps.jpg";
import socks from "@/assets/product-socks.jpg";
import polo from "@/assets/product-polo.jpg";
import trail from "@/assets/product-trail.jpg";

export type Activity =
  | "Marathon"
  | "Running"
  | "Trail"
  | "Gym"
  | "Casual";

export type Equipment =
  | "T-Shirts"
  | "Shorts"
  | "Shoes"
  | "Bottles"
  | "Grips"
  | "Straps"
  | "Socks";

export type Product = {
  slug: string;
  name: string;
  category: string;
  activity: Activity;
  level: "Beginner" | "Advanced";
  equipment: Equipment;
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
    slug: "carbon-plated-racer",
    name: "Carbon-Plated Racer",
    category: "Matte Black / Marathon",
    activity: "Marathon",
    level: "Advanced",
    equipment: "Shoes",
    price: 240,
    image: shoes,
    tagline: "Engineered for the finish line.",
    description:
      "Full-length carbon plate, supercritical foam midsole. Built for personal records measured in seconds.",
    micro_quote: "The road remembers everything.",
    specs: [
      { label: "Plate", value: "Continuous carbon fiber" },
      { label: "Drop", value: "8mm" },
      { label: "Weight", value: "198g (US 9)" },
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
  },
  {
    slug: "trail-vector-shoe",
    name: "Trail Vector",
    category: "Obsidian / Trail Running",
    activity: "Trail",
    level: "Advanced",
    equipment: "Shoes",
    price: 195,
    image: trail,
    tagline: "Where the road ends, we begin.",
    description:
      "Vibram Megagrip outsole, abrasion-resistant ripstop upper. Engineered for unpaved disciplines.",
    micro_quote: "The mountain teaches patience.",
    specs: [
      { label: "Outsole", value: "Vibram Megagrip" },
      { label: "Lug Depth", value: "4.5mm" },
      { label: "Protection", value: "Rock-plate forefoot" },
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
  },
  {
    slug: "aero-shell-shorts",
    name: "Aero-Shell 2-in-1 Shorts",
    category: "Matte Black / Performance",
    activity: "Running",
    level: "Advanced",
    equipment: "Shorts",
    price: 85,
    image: shorts,
    tagline: "Built for the daily grind.",
    description:
      "Four-way stretch micro-ripstop with bonded compression liner. Engineered for athletes who measure progress in millimeters.",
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
    activity: "Gym",
    level: "Advanced",
    equipment: "Grips",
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
    slug: "kevlar-lifting-straps",
    name: "Kevlar Lifting Straps",
    category: "Tactical Black / Strength",
    activity: "Gym",
    level: "Advanced",
    equipment: "Straps",
    price: 55,
    image: straps,
    tagline: "Hold what others drop.",
    description:
      "Kevlar-reinforced webbing with neoprene wrist padding. Tested to 500kg static load.",
    micro_quote: "Grip is a contract you sign with the bar.",
    specs: [
      { label: "Material", value: "Kevlar / Cotton blend" },
      { label: "Length", value: "53cm" },
      { label: "Load", value: "500kg static" },
    ],
  },
  {
    slug: "compression-tee",
    name: "Compression Tee",
    category: "Matte Black / Apparel",
    activity: "Gym",
    level: "Beginner",
    equipment: "T-Shirts",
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
    slug: "noir-performance-polo",
    name: "Noir Performance Polo",
    category: "Matte Black / Casual",
    activity: "Casual",
    level: "Beginner",
    equipment: "T-Shirts",
    price: 95,
    image: polo,
    tagline: "From the gym floor to the boardroom.",
    description:
      "Moisture-wicking pique with mother-of-pearl buttons. Cut for movement, finished for life.",
    micro_quote: "Discipline wears well.",
    specs: [
      { label: "Material", value: "Recycled Polyester Pique" },
      { label: "Fit", value: "Tailored athletic" },
      { label: "Care", value: "Machine wash cold" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    slug: "merino-crew-socks",
    name: "Merino Crew Socks",
    category: "Charcoal / 3-Pack",
    activity: "Running",
    level: "Beginner",
    equipment: "Socks",
    price: 38,
    image: socks,
    tagline: "The smallest detail. The longest mile.",
    description:
      "17.5 micron Merino wool blend with seamless toe and arch compression. Anti-blister engineered.",
    micro_quote: "The mile is won in the millimeter.",
    specs: [
      { label: "Material", value: "70% Merino / 25% Nylon / 5% Elastane" },
      { label: "Pack", value: "3 pairs" },
      { label: "Care", value: "Machine wash cold" },
    ],
    sizes: ["S", "M", "L"],
  },
  {
    slug: "iso-chalk-flask",
    name: "Iso-Chalk Flask",
    category: "Charcoal / 800ml",
    activity: "Running",
    level: "Beginner",
    equipment: "Bottles",
    price: 45,
    image: flask,
    tagline: "Hydration as ritual.",
    description:
      "Double-walled vacuum-insulated 18/8 stainless steel. Holds temperature for 24 hours.",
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
