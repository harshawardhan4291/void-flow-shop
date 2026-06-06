import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-store";
import { useEffect } from "react";

export function CartDrawer() {
  const { isOpen, close, detailed, subtotal, updateQty, remove } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-background/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-background transition-transform duration-500 ease-[var(--ease-out-expo)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.3em]">Your Selection</h3>
          <button onClick={close} className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground">
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {detailed.length === 0 ? (
            <p className="mt-24 px-6 text-center font-serif text-sm italic text-muted-foreground">
              "Begin where you stand." <br />
              Your bag awaits its first commitment.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {detailed.map(({ line, product }) => (
                <li key={`${product.slug}-${line.size ?? "_"}`} className="flex gap-4 p-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    width={80}
                    height={107}
                    loading="lazy"
                    className="h-28 w-20 flex-shrink-0 object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between text-xs font-medium uppercase tracking-wider">
                      <span>{product.name}</span>
                      <span className="font-mono">${(product.price * line.qty).toFixed(2)}</span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                      {product.category}
                      {line.size ? ` · ${line.size}` : ""}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQty(product.slug, line.size, line.qty - 1)}
                          className="px-3 py-1 text-xs hover:text-accent"
                        >
                          −
                        </button>
                        <span className="px-3 font-mono text-[10px]">{line.qty}</span>
                        <button
                          onClick={() => updateQty(product.slug, line.size, line.qty + 1)}
                          className="px-3 py-1 text-xs hover:text-accent"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => remove(product.slug, line.size)}
                        className="text-[9px] uppercase tracking-widest text-muted-foreground hover:text-accent"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-border p-6">
          <div className="mb-2 flex justify-between text-[10px] font-bold uppercase tracking-widest">
            <span>Subtotal</span>
            <span className="font-mono">${subtotal.toFixed(2)}</span>
          </div>
          <p className="mb-6 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
            Shipping & taxes calculated at checkout
          </p>
          <Link
            to="/checkout"
            onClick={close}
            className={`block border border-foreground py-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
              detailed.length === 0
                ? "pointer-events-none opacity-30"
                : "hover:bg-foreground hover:text-background"
            }`}
          >
            Proceed to Checkout
          </Link>
        </div>
      </aside>
    </>
  );
}
