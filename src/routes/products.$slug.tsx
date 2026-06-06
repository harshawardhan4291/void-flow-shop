import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { getProduct, PRODUCTS } from "@/lib/products";
import { useCart } from "@/lib/cart-store";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.product.name} — VØID` },
            { name: "description", content: loaderData.product.description },
            { property: "og:title", content: `${loaderData.product.name} — VØID` },
            { property: "og:description", content: loaderData.product.description },
            { property: "og:image", content: loaderData.product.image },
          ],
        }
      : {},
  component: ProductPage,
  notFoundComponent: () => (
    <div className="px-6 py-32 text-center font-serif italic text-muted-foreground">
      This object does not exist.
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="px-6 py-32 text-center text-sm text-muted-foreground">
      Could not load product. {error.message}
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [size, setSize] = useState<string | undefined>(product.sizes?.[2]);
  const [openSpec, setOpenSpec] = useState<string | null>("specs");

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <article className="grid gap-px border-b border-border bg-border md:grid-cols-2">
        <div className="bg-background">
          <div className="aspect-[4/5] overflow-hidden bg-muted">
            <img
              src={product.image}
              alt={product.name}
              width={1200}
              height={1500}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center bg-background p-8 md:p-16">
          <span className="mb-3 font-mono text-[10px] uppercase tracking-widest text-accent">
            {product.equipment}
          </span>
          <h1 className="mb-2 text-4xl font-bold tracking-tighter md:text-5xl">{product.name}</h1>
          <p className="mb-8 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {product.category} · ${product.price.toFixed(2)}
          </p>

          <p className="mb-8 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <p className="mb-10 font-serif text-lg italic text-accent">"{product.micro_quote}"</p>

          {product.sizes && (
            <div className="mb-8">
              <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Size
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s: string) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`min-w-12 border px-4 py-2 text-[11px] font-medium uppercase tracking-wider transition-colors ${
                      size === s
                        ? "border-foreground bg-foreground text-background"
                        : "border-border hover:border-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => add(product.slug, size)}
            className="mb-10 w-full border border-foreground bg-foreground py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-background transition-all duration-300 hover:bg-transparent hover:text-foreground"
          >
            Add to Bag — ${product.price.toFixed(2)}
          </button>

          {/* Dropdowns */}
          <div className="divide-y divide-border border-y border-border">
            {[
              { id: "specs", label: "Technical Specifications" },
              { id: "size", label: "Sizing Guide" },
              { id: "reviews", label: "Reviews" },
            ].map((sec) => {
              const open = openSpec === sec.id;
              return (
                <div key={sec.id}>
                  <button
                    onClick={() => setOpenSpec(open ? null : sec.id)}
                    className="flex w-full items-center justify-between py-4 text-left text-[11px] font-bold uppercase tracking-[0.2em] hover:text-accent"
                  >
                    {sec.label}
                    <span className={`transition-transform ${open ? "rotate-45" : ""}`}>+</span>
                  </button>
                  {open && (
                    <div className="pb-6 text-xs text-muted-foreground">
                      {sec.id === "specs" && (
                        <dl className="space-y-2">
                          {product.specs.map((s: { label: string; value: string }) => (
                            <div key={s.label} className="flex justify-between gap-4">
                              <dt className="font-mono uppercase tracking-wider">{s.label}</dt>
                              <dd className="text-right">{s.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      {sec.id === "size" &&
                        "True to size. Models wear size M. For between sizes, choose down for compression fit, up for relaxed fit."}
                      {sec.id === "reviews" &&
                        "4.9 / 5 from 312 verified buyers. Praised for build quality, fit, and lasting performance."}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="px-6 py-24">
        <h2 className="mb-12 text-2xl font-bold tracking-tighter">Continue the Pursuit</h2>
        <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/shop"
            className="inline-block border border-border px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:border-foreground"
          >
            View All Objects
          </Link>
        </div>
      </section>
    </>
  );
}
