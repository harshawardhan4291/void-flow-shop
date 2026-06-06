import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — VØID" },
      { name: "description", content: "Complete your VØID order. Secure, streamlined, premium." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { detailed, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | "done">(detailed.length === 0 ? "done" : 1);

  if (detailed.length === 0 && step !== "done") {
    return (
      <div className="px-6 py-32 text-center">
        <p className="mb-8 font-serif text-2xl italic text-muted-foreground">
          "Begin where you stand."
        </p>
        <Link
          to="/shop"
          className="inline-block border border-foreground px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-foreground hover:text-background"
        >
          Explore the Catalogue
        </Link>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          Order Confirmed
        </span>
        <h1 className="mb-8 text-balance font-serif text-4xl italic md:text-6xl">
          "What you carry becomes who you are."
        </h1>
        <p className="mb-12 max-w-md text-sm text-muted-foreground">
          A confirmation has been sent. Your objects ship within 48 hours via carbon-neutral
          courier.
        </p>
        <button
          onClick={() => navigate({ to: "/" })}
          className="border border-foreground px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-foreground hover:text-background"
        >
          Return Home
        </button>
      </div>
    );
  }

  const shipping = subtotal >= 150 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <div className="grid gap-px bg-border lg:grid-cols-[1fr_400px]">
      {/* Form side */}
      <div className="bg-background p-8 md:p-16">
        <Link to="/shop" className="mb-12 inline-block text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground">
          ← Continue Shopping
        </Link>

        {/* Steps */}
        <div className="mb-12 flex items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em]">
          <span className={step === 1 ? "text-accent" : "text-muted-foreground"}>
            01 · Contact & Shipping
          </span>
          <div className="h-px flex-1 bg-border" />
          <span className={step === 2 ? "text-accent" : "text-muted-foreground"}>02 · Payment</span>
        </div>

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="max-w-xl space-y-6"
          >
            <Field label="Email" name="email" type="email" />
            <div className="grid grid-cols-2 gap-4">
              <Field label="First Name" name="first" />
              <Field label="Last Name" name="last" />
            </div>
            <Field label="Address" name="address" />
            <div className="grid grid-cols-3 gap-4">
              <Field label="City" name="city" />
              <Field label="Postal Code" name="zip" />
              <Field label="Country" name="country" defaultValue="Denmark" />
            </div>
            <button
              type="submit"
              className="mt-4 w-full border border-foreground bg-foreground py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-background hover:bg-transparent hover:text-foreground"
            >
              Continue to Payment
            </button>
          </form>
        )}

        {step === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              clear();
              setStep("done");
            }}
            className="max-w-xl space-y-6"
          >
            <Field label="Card Number" name="card" placeholder="0000 0000 0000 0000" />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Expiry" name="exp" placeholder="MM / YY" />
              <Field label="CVC" name="cvc" placeholder="123" />
            </div>
            <Field label="Name on Card" name="cardname" />
            <button
              type="submit"
              className="mt-4 w-full border border-foreground bg-foreground py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-background hover:bg-transparent hover:text-foreground"
            >
              Place Order — ${total.toFixed(2)}
            </button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="block text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
            >
              ← Back to shipping
            </button>
          </form>
        )}

        <div className="mt-16 border-t border-border pt-8">
          <p className="font-serif text-lg italic text-muted-foreground">
            "Every stitch, every weld, every micron — measured against a standard we set ourselves."
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Lifetime guarantee · Carbon-neutral shipping · 60-day returns
          </p>
        </div>
      </div>

      {/* Summary side */}
      <aside className="bg-background p-8 md:p-12">
        <h2 className="mb-8 text-[10px] font-bold uppercase tracking-[0.3em]">Your Order</h2>
        <ul className="mb-8 divide-y divide-border">
          {detailed.map(({ line, product }) => (
            <li key={`${product.slug}-${line.size ?? "_"}`} className="flex gap-4 py-4">
              <img
                src={product.image}
                alt={product.name}
                width={64}
                height={85}
                loading="lazy"
                className="h-24 w-16 object-cover"
              />
              <div className="flex flex-1 flex-col">
                <span className="text-xs font-medium uppercase tracking-wider">{product.name}</span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {line.size ? `${line.size} · ` : ""}Qty {line.qty}
                </span>
                <span className="mt-auto font-mono text-[11px]">
                  ${(product.price * line.qty).toFixed(2)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <dl className="space-y-2 border-t border-border pt-4 font-mono text-[11px]">
          <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
          <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`} />
          <Row label="Total" value={`$${total.toFixed(2)}`} bold />
        </dl>
      </aside>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="w-full border-b border-border bg-transparent py-2 text-sm focus:border-foreground focus:outline-none"
      />
    </label>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "pt-3 text-sm font-bold uppercase tracking-widest" : "uppercase tracking-widest text-muted-foreground"}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
