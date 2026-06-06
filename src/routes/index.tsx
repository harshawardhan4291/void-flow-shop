import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import ascentImg from "@/assets/path-ascent.jpg";
import pinnacleImg from "@/assets/path-pinnacle.jpg";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VØID — Strength in Silence" },
      {
        name: "description",
        content:
          "Premium minimalist sports apparel and equipment. Cinematic design, technical performance, built for the disciplined few.",
      },
      { property: "og:title", content: "VØID — Strength in Silence" },
      {
        property: "og:description",
        content: "Premium minimalist sports apparel and equipment for the disciplined few.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[90vh] items-center overflow-hidden border-b border-border">
        <img
          src={heroImg}
          alt=""
          width={1920}
          height={1080}
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        <div className="container relative z-10 mx-auto max-w-5xl px-6">
          <div className="max-w-2xl">
            <span className="animate-reveal mb-4 block font-mono text-[10px] tracking-[0.3em] text-accent">
              EST. 2026
            </span>
            <h1 className="animate-reveal mb-6 text-balance text-5xl font-extrabold tracking-tighter md:text-7xl [animation-delay:100ms]">
              STRENGTH IN <span className="font-serif font-light italic">Silence.</span>
            </h1>
            <p className="animate-reveal mb-8 max-w-md text-pretty text-lg font-light text-muted-foreground [animation-delay:200ms]">
              "The loudest scream is the iron touching the floor."
            </p>
            <div className="animate-reveal flex flex-wrap gap-4 [animation-delay:300ms]">
              <Link
                to="/shop"
                className="inline-block border border-foreground px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-foreground hover:text-background"
              >
                Explore the Core
              </Link>
              <Link
                to="/shop"
                className="inline-block border border-border px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground transition-all duration-300 hover:border-accent hover:text-accent"
              >
                Start Your Journey
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SPLIT PATHING */}
      <section className="grid border-b border-border md:grid-cols-2">
        <PathBlock
          eyebrow="THE ASCENT"
          title="For those finding their rhythm."
          cta="Start Journey"
          image={ascentImg}
          to="/shop"
          search={{ level: "Beginner" }}
        />
        <PathBlock
          eyebrow="THE PINNACLE"
          title="Tools for the elite pursuit."
          cta="Level Up Gear"
          image={pinnacleImg}
          to="/shop"
          search={{ level: "Advanced" }}
          rightBorder
        />
      </section>

      {/* BESTSELLERS */}
      <section className="px-6 py-24">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-accent">
              Inventory
            </span>
            <h2 className="text-3xl font-bold tracking-tighter">BESTSELLERS</h2>
          </div>
          <Link
            to="/shop"
            className="border-b border-muted-foreground py-1 text-[10px] font-bold uppercase tracking-widest hover:border-foreground"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-px border-y border-border bg-border lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section id="manifesto" className="bg-foreground px-6 py-32 text-background">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-balance font-serif text-3xl italic leading-tight md:text-5xl">
            "The gear we choose is the silent contract we sign with our future selves."
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <div className="h-px w-12 self-center bg-background/20" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">The VØID Ethos</span>
            <div className="h-px w-12 self-center bg-background/20" />
          </div>
        </div>
      </section>
    </>
  );
}

function PathBlock({
  eyebrow,
  title,
  cta,
  image,
  to,
  search,
  rightBorder,
}: {
  eyebrow: string;
  title: string;
  cta: string;
  image: string;
  to: string;
  search?: Record<string, string>;
  rightBorder?: boolean;
}) {
  return (
    <Link
      to={to}
      search={search as never}
      className={`group relative block h-[600px] overflow-hidden ${
        rightBorder ? "" : "border-border md:border-r"
      }`}
    >
      <img
        src={image}
        alt=""
        width={1000}
        height={1200}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105 group-hover:opacity-70"
      />
      <div className="relative z-10 flex h-full flex-col justify-end p-12">
        <h2 className="mb-2 text-3xl font-bold tracking-tight">{eyebrow}</h2>
        <p className="mb-6 text-sm text-muted-foreground">{title}</p>
        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] group-hover:text-accent">
          {cta} →
        </span>
      </div>
    </Link>
  );
}
