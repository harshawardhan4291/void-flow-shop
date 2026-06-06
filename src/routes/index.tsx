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
          alt="Elite athlete in VØID performance gear"
          width={1920}
          height={1080}
          className="absolute inset-0 z-0 h-full w-full object-cover object-right opacity-90"
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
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

      {/* STRAVA REWARD — flagship benefit */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-background via-background to-[oklch(0.18_0.05_27_/_0.4)] px-6 py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,oklch(0.58_0.22_27_/_0.15),transparent_60%)]" />
        <div className="container relative z-10 mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
              <span className="h-1.5 w-1.5 animate-pulse bg-accent" />
              VØID × Strava
            </span>
            <h2 className="mb-6 text-balance text-4xl font-extrabold tracking-tighter md:text-6xl">
              Every <span className="font-serif italic font-light text-accent">10 km</span> earns
              you <span className="font-serif italic font-light">5% off.</span>
            </h2>
            <p className="mb-8 max-w-md text-pretty text-base font-light text-muted-foreground">
              Connect your Strava. Every 10 kilometers you log — running, trail, or marathon —
              compounds into a discount on your next order. The harder you train, the less you pay.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-3 bg-accent px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-foreground transition-all hover:opacity-90"
              >
                Connect Strava →
              </a>
              <Link
                to="/shop"
                className="inline-block border border-border px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground transition-all hover:border-foreground hover:text-foreground"
              >
                Browse Gear
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-px border border-border bg-border">
            {[
              { km: "10", label: "First Threshold", off: "5% off" },
              { km: "50", label: "Steady Pursuit", off: "25% off" },
              { km: "100", label: "Centurion", off: "50% off" },
            ].map((tier) => (
              <div
                key={tier.km}
                className="flex flex-col items-start gap-3 bg-background p-6 transition-colors hover:bg-card"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {tier.label}
                </span>
                <span className="font-serif text-5xl font-light italic leading-none">
                  {tier.km}
                  <span className="text-base text-muted-foreground"> km</span>
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
                  {tier.off}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="container relative z-10 mx-auto mt-12 max-w-6xl border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Why VØID — the only luxury store that pays you to move.
        </p>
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
