import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";

export function Nav() {
  const { count, toggle } = useCart();
  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur-md">
      <Link to="/" className="text-lg font-bold uppercase tracking-tighter">
        VØID
      </Link>
      <div className="hidden gap-8 text-[10px] font-medium uppercase tracking-[0.2em] md:flex">
        <Link to="/shop" className="transition-colors hover:text-accent" activeProps={{ className: "text-accent" }}>
          Shop
        </Link>
        <Link to="/" hash="manifesto" className="transition-colors hover:text-accent">
          Journal
        </Link>
        <Link to="/shop" search={{ level: "Advanced" } as never} className="transition-colors hover:text-accent">
          Collections
        </Link>
      </div>
      <div className="flex items-center gap-6 text-[10px] font-medium uppercase tracking-[0.2em]">
        <a href="#" className="hidden sm:inline">
          Account
        </a>
        <button onClick={toggle} className="group relative">
          Cart [{count}]
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all group-hover:w-full" />
        </button>
      </div>
    </nav>
  );
}
