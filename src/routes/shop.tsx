import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PRODUCTS, type Activity, type Equipment } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

const ACTIVITIES: readonly Activity[] = ["Marathon", "Running", "Trail", "Gym", "Casual"] as const;
const LEVELS = ["Beginner", "Advanced"] as const;
const EQUIPMENT: readonly Equipment[] = [
  "T-Shirts",
  "Shorts",
  "Shoes",
  "Bottles",
  "Grips",
  "Straps",
  "Socks",
] as const;

type SearchParams = {
  level?: "Beginner" | "Advanced";
  activity?: Activity;
  equipment?: Equipment;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): SearchParams => ({
    level: s.level === "Beginner" || s.level === "Advanced" ? s.level : undefined,
    activity: (ACTIVITIES as readonly string[]).includes(s.activity as string)
      ? (s.activity as Activity)
      : undefined,
    equipment: (EQUIPMENT as readonly string[]).includes(s.equipment as string)
      ? (s.equipment as Equipment)
      : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop — VØID" },
      {
        name: "description",
        content: "Browse VØID's full catalogue of premium sports apparel and technical equipment.",
      },
      { property: "og:title", content: "Shop — VØID" },
      {
        property: "og:description",
        content: "Premium sports apparel and technical equipment for every level.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const initial = Route.useSearch();
  const [level, setLevel] = useState<string | undefined>(initial.level);
  const [activity, setActivity] = useState<string | undefined>(initial.activity);
  const [equipment, setEquipment] = useState<string | undefined>(initial.equipment);
  const [maxPrice, setMaxPrice] = useState(150);

  const filtered = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (!level || p.level === level) &&
          (!activity || p.activity === activity) &&
          (!equipment || p.equipment === equipment) &&
          p.price <= maxPrice,
      ),
    [level, activity, equipment, maxPrice],
  );

  return (
    <div className="px-6 py-16">
      <header className="mb-12 max-w-3xl">
        <span className="mb-3 block font-mono text-[10px] uppercase tracking-widest text-accent">
          The Catalogue
        </span>
        <h1 className="text-4xl font-bold tracking-tighter md:text-6xl">
          Every Object, <span className="font-serif italic font-light">Intentional.</span>
        </h1>
      </header>

      <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
        {/* Filters */}
        <aside className="space-y-10">
          <FilterGroup
            label="Skill Level"
            options={LEVELS}
            value={level}
            onChange={setLevel}
          />
          <FilterGroup
            label="Activity"
            options={ACTIVITIES}
            value={activity}
            onChange={setActivity}
          />
          <FilterGroup
            label="Equipment Type"
            options={EQUIPMENT}
            value={equipment}
            onChange={setEquipment}
          />
          <div>
            <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em]">
              Price · max ${maxPrice}
            </h3>
            <input
              type="range"
              min={45}
              max={150}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[oklch(0.58_0.22_27)]"
            />
          </div>
          <button
            onClick={() => {
              setLevel(undefined);
              setActivity(undefined);
              setEquipment(undefined);
              setMaxPrice(150);
            }}
            className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-accent"
          >
            Reset filters
          </button>
        </aside>

        {/* Grid */}
        <div>
          <div className="mb-6 flex items-end justify-between border-b border-border pb-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "object" : "objects"}
            </span>
          </div>
          {filtered.length === 0 ? (
            <p className="mt-24 text-center font-serif italic text-muted-foreground">
              No objects match this discipline. Adjust your filters.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: string | undefined;
  onChange: (v: T | undefined) => void;
}) {
  return (
    <div>
      <h3 className="mb-4 border-b border-border pb-3 text-[10px] font-bold uppercase tracking-[0.2em]">
        {label}
      </h3>
      <ul className="space-y-3">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <li key={opt}>
              <button
                onClick={() => onChange(active ? undefined : opt)}
                className={`flex items-center gap-3 text-[11px] uppercase tracking-wider transition-colors ${
                  active ? "text-accent" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 border ${
                    active ? "border-accent bg-accent" : "border-border"
                  }`}
                />
                {opt}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
