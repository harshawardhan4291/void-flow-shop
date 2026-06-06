import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PRODUCTS, type Product } from "./products";

export type CartLine = { slug: string; size?: string; qty: number };

type CartCtx = {
  lines: CartLine[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (slug: string, size?: string) => void;
  remove: (slug: string, size?: string) => void;
  updateQty: (slug: string, size: string | undefined, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  detailed: { line: CartLine; product: Product }[];
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = "void-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const value = useMemo<CartCtx>(() => {
    const detailed = lines
      .map((line) => {
        const product = PRODUCTS.find((p) => p.slug === line.slug);
        return product ? { line, product } : null;
      })
      .filter((x): x is { line: CartLine; product: Product } => !!x);

    return {
      lines,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      toggle: () => setOpen((v) => !v),
      add: (slug, size) => {
        setLines((prev) => {
          const idx = prev.findIndex((l) => l.slug === slug && l.size === size);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
            return next;
          }
          return [...prev, { slug, size, qty: 1 }];
        });
        setOpen(true);
      },
      remove: (slug, size) =>
        setLines((prev) => prev.filter((l) => !(l.slug === slug && l.size === size))),
      updateQty: (slug, size, qty) =>
        setLines((prev) =>
          prev
            .map((l) => (l.slug === slug && l.size === size ? { ...l, qty } : l))
            .filter((l) => l.qty > 0),
        ),
      clear: () => setLines([]),
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal: detailed.reduce((s, { line, product }) => s + line.qty * product.price, 0),
      detailed,
    };
  }, [lines, isOpen]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
