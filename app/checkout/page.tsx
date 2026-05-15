import Link from "next/link";
import { ArrowLeft, CreditCard, Lock, ShieldCheck, Truck } from "lucide-react";
import { assetPath } from "@/lib/paths";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-noir px-5 py-8 text-porcelain sm:px-8">
      <div className="grain" />
      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link href="/" className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-white/65 hover:text-champagne">
            <ArrowLeft className="h-4 w-4" /> ELANE
          </Link>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-champagne">
            <Lock className="h-4 w-4" /> Secure checkout
          </div>
        </header>

        <section className="grid gap-8 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Private Purchase</p>
            <h1 className="mt-4 max-w-3xl font-display text-6xl leading-none sm:text-8xl">
              Complete your acquisition.
            </h1>

            <form className="mt-12 space-y-8">
              <div className="bg-[#0c0a08] p-6 luxury-border">
                <h2 className="font-display text-3xl">Contact</h2>
                <div className="mt-5 grid gap-4">
                  <input className="h-14 border border-white/10 bg-black/30 px-4 text-sm outline-none transition placeholder:text-white/35 focus:border-champagne/60" placeholder="Email address" />
                  <label className="flex items-center gap-3 text-sm text-white/60">
                    <input type="checkbox" className="h-4 w-4 accent-champagne" />
                    Send me private collection access and atelier notes
                  </label>
                </div>
              </div>

              <div className="bg-[#0c0a08] p-6 luxury-border">
                <h2 className="font-display text-3xl">Delivery</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {["First name", "Last name", "Address", "Apartment", "City", "Postal code"].map((label) => (
                    <input
                      key={label}
                      className="h-14 border border-white/10 bg-black/30 px-4 text-sm outline-none transition placeholder:text-white/35 focus:border-champagne/60"
                      placeholder={label}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-[#0c0a08] p-6 luxury-border">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-3xl">Payment</h2>
                  <CreditCard className="h-5 w-5 text-champagne" />
                </div>
                <div className="mt-5 grid gap-4">
                  <input className="h-14 border border-white/10 bg-black/30 px-4 text-sm outline-none transition placeholder:text-white/35 focus:border-champagne/60" placeholder="Card number" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input className="h-14 border border-white/10 bg-black/30 px-4 text-sm outline-none transition placeholder:text-white/35 focus:border-champagne/60" placeholder="MM / YY" />
                    <input className="h-14 border border-white/10 bg-black/30 px-4 text-sm outline-none transition placeholder:text-white/35 focus:border-champagne/60" placeholder="CVC" />
                  </div>
                </div>
              </div>

              <button className="w-full bg-porcelain px-7 py-5 text-sm font-semibold uppercase tracking-[0.24em] text-noir transition hover:bg-champagne">
                Place Order
              </button>
            </form>
          </div>

          <aside className="h-fit bg-[#0c0a08]/90 p-6 shadow-velvet backdrop-blur luxury-border lg:sticky lg:top-8">
            <h2 className="font-display text-3xl">Order Summary</h2>
            <div className="mt-8 flex gap-4 border-b border-white/10 pb-8">
              <img
                src={assetPath("/images/elane-collection.png")}
                alt="Nocturne 32 handbag"
                className="h-28 w-28 shrink-0 object-cover object-left shadow-glow"
              />
              <div className="flex-1">
                <p className="font-display text-2xl">Nocturne 32</p>
                <p className="mt-1 text-sm text-smoke">Patent black calfskin</p>
                <p className="mt-5 text-sm text-porcelain">$4,850</p>
              </div>
            </div>

            <div className="space-y-4 border-b border-white/10 py-6 text-sm">
              <div className="flex justify-between text-white/60"><span>Subtotal</span><span>$4,850</span></div>
              <div className="flex justify-between text-white/60"><span>White-glove delivery</span><span>Included</span></div>
              <div className="flex justify-between text-white/60"><span>Estimated duties</span><span>Calculated next</span></div>
            </div>
            <div className="flex justify-between py-6">
              <span className="text-sm uppercase tracking-[0.22em] text-white/60">Total</span>
              <span className="font-display text-4xl">$4,850</span>
            </div>

            <div className="grid gap-3 text-sm text-white/60">
              <div className="flex items-center gap-3"><Truck className="h-4 w-4 text-champagne" /> Complimentary insured express delivery</div>
              <div className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-champagne" /> Authentication card and atelier packaging</div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
