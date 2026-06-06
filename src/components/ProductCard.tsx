import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group block bg-background p-6 transition-colors hover:bg-muted/40"
    >
      <div className="mb-6 aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          width={600}
          height={800}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
        />
      </div>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="mb-1 text-xs font-medium uppercase tracking-wider">{product.name}</h3>
          <p className="font-mono text-[10px] text-muted-foreground">{product.category}</p>
        </div>
        <span className="font-mono text-[10px]">${product.price.toFixed(2)}</span>
      </div>
    </Link>
  );
}
