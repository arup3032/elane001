"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronRight, Menu, ShoppingBag } from "lucide-react";
import { CartPanel } from "@/components/CartPanel";
import { collections, products } from "@/lib/products";
import { assetPath } from "@/lib/paths";

const HandbagScene = dynamic(
  () => import("@/components/HandbagScene").then((mod) => mod.HandbagScene),
  { ssr: false }
);

export function HomePage() {
  const [cartOpen, setCartOpen] = useState(false);
  const storyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => {
        gsap.fromTo(
          item,
          { y: 70, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 84%" }
          }
        );
      });

      const panels = gsap.utils.toArray<HTMLElement>(".story-panel");
      panels.forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0.22, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top 72%",
              end: "bottom 42%",
              scrub: true
            }
          }
        );
      });

      gsap.to(".hero-light", {
        yPercent: 35,
        scale: 1.18,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
      });

      gsap.utils.toArray<HTMLElement>("[data-image-parallax]").forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: image.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-float-image]").forEach((image, index) => {
        gsap.to(image, {
          y: index % 2 === 0 ? -28 : 24,
          rotate: index % 2 === 0 ? -1.5 : 1.5,
          duration: 3.8 + index,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-noir text-porcelain">
      <div className="grain" />
      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />

      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-noir/35 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="font-display text-3xl tracking-[0.22em] text-porcelain">
            ELANE
          </Link>
          <div className="hidden items-center gap-9 text-xs uppercase tracking-[0.24em] text-white/65 md:flex">
            <a href="#collections" className="transition hover:text-champagne">Collections</a>
            <a href="#atelier" className="transition hover:text-champagne">Atelier</a>
            <a href="#showcase" className="transition hover:text-champagne">Icons</a>
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Open cart"
              onClick={() => setCartOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white transition hover:border-champagne/60 hover:text-champagne"
            >
              <ShoppingBag className="h-5 w-5" />
            </button>
            <button
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <section className="hero relative flex min-h-screen items-center overflow-hidden px-5 pb-24 pt-32 sm:px-8">
        <img
          src={assetPath("/images/elane-hero.png")}
          alt="ELANE black luxury handbag campaign"
          data-image-parallax
          className="cinematic-image absolute inset-0 h-[118%] w-full object-cover object-[68%_42%] opacity-75"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.98)_0%,rgba(5,5,5,0.78)_38%,rgba(5,5,5,0.18)_72%),linear-gradient(180deg,rgba(5,5,5,0.58)_0%,rgba(5,5,5,0.08)_38%,#050505_100%)]" />
        <div className="hero-light absolute left-1/2 top-20 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(215,181,109,0.32),rgba(76,18,26,0.18)_36%,transparent_68%)] blur-2xl" />
        <div className="pointer-events-none absolute right-0 top-24 z-20 h-[48vh] min-h-[330px] w-[58vw] max-w-[760px] bg-[radial-gradient(circle_at_50%_54%,rgba(215,181,109,0.34),rgba(76,18,26,0.15)_42%,transparent_68%)] opacity-100 sm:right-6 lg:right-12 lg:top-28 lg:h-[58vh] lg:w-[48vw]">
          <HandbagScene />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-noir to-transparent" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <p className="mb-5 text-xs uppercase tracking-[0.38em] text-champagne">Maison of Modern Handbags</p>
            <h1 className="hero-title max-w-3xl font-display text-[clamp(4.6rem,11vw,11rem)] font-medium leading-[0.82] tracking-normal text-balance">
              Objects of desire, lit in motion.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
              A cinematic handbag maison with polished hardware, tactile leather,
              animated campaign imagery, and a floating 3D icon in the first frame.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#showcase"
                className="inline-flex items-center justify-center gap-3 bg-porcelain px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-noir transition hover:bg-champagne"
              >
                Explore Icons <ChevronRight className="h-4 w-4" />
              </a>
              <button
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center justify-center gap-3 border border-champagne/30 px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-porcelain transition hover:border-champagne hover:bg-champagne/10"
              >
                Add Nocturne <ShoppingBag className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1.2, ease: "easeOut" }}
            className="relative h-[56vh] min-h-[430px] lg:h-[76vh]"
          >
            <div className="absolute right-0 top-8 h-[72%] w-[82%] overflow-hidden border border-champagne/20 bg-black/25 shadow-glow backdrop-blur-sm image-sheen">
              <img
                src={assetPath("/images/elane-campaign.png")}
                alt="ELANE evening handbag campaign"
                data-float-image
                className="cinematic-image h-full w-full object-cover object-center opacity-85"
              />
            </div>
            <div className="absolute bottom-0 left-0 h-[70%] w-[76%]">
              <HandbagScene />
            </div>
            <div className="absolute bottom-8 right-0 w-[58%] border-t border-champagne/40 pt-4 text-right text-xs uppercase tracking-[0.28em] text-white/70">
              Animated 3D handbag
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-20 sm:px-8 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_42%,rgba(215,181,109,0.18),transparent_34%),linear-gradient(180deg,transparent,rgba(0,0,0,0.45),transparent)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div data-reveal>
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Interactive 3D Object</p>
            <h2 className="mt-4 max-w-xl font-display text-5xl leading-none sm:text-7xl">
              A real animated handbag stage.
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-white/62">
              This section is a live Three.js canvas. The handbag floats, rotates, and carries animated gold orbit rings over a lit studio background.
            </p>
          </div>
          <div data-reveal className="relative min-h-[560px] overflow-hidden bg-[#050403] shadow-glow luxury-border">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(215,181,109,0.34),rgba(76,18,26,0.18)_34%,rgba(0,0,0,0.86)_72%),linear-gradient(115deg,rgba(255,255,255,0.06),transparent_36%,rgba(215,181,109,0.08))]" />
            <div className="absolute inset-x-20 bottom-20 h-px bg-gradient-to-r from-transparent via-champagne/60 to-transparent" />
            <div className="absolute bottom-16 left-1/2 h-20 w-80 -translate-x-1/2 rounded-full bg-champagne/20 blur-3xl" />
            <div className="absolute inset-0">
              <HandbagScene />
            </div>
            <div className="pointer-events-none absolute left-6 top-6 border border-champagne/30 bg-black/35 px-4 py-3 text-xs uppercase tracking-[0.28em] text-champagne backdrop-blur">
              Live WebGL / R3F
            </div>
          </div>
        </div>
      </section>

      <section id="showcase" className="relative px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.34em] text-champagne">Luxury Product Showcase</p>
              <h2 className="mt-4 max-w-3xl font-display text-5xl leading-none sm:text-7xl">
                Icons shaped by shadow, polish, and restraint.
              </h2>
            </div>
            <Link href="/checkout" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-white/70 hover:text-champagne">
              Private purchase <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div data-reveal className="image-sheen relative mb-5 h-[58vh] min-h-[420px] overflow-hidden luxury-border">
            <img
              src={assetPath("/images/elane-collection.png")}
              alt="ELANE luxury handbag collection"
              data-image-parallax
              className="cinematic-image absolute inset-0 h-[118%] w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/8 to-transparent" />
            <div className="absolute bottom-8 left-6 right-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h3 className="max-w-3xl font-display text-5xl leading-none sm:text-7xl">
                The collection now has a campaign image, not a placeholder.
              </h3>
              <button
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center justify-center gap-3 bg-porcelain px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-noir transition hover:bg-champagne"
              >
                Add to Bag <ShoppingBag className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product, index) => (
              <article
                data-reveal
                key={product.name}
                className="group relative min-h-[520px] overflow-hidden bg-[#0e0c0a] p-5 luxury-border"
              >
                <div className="image-sheen absolute inset-x-5 top-5 h-80 overflow-hidden bg-black">
                  <img
                    src={assetPath(index === 1 ? "/images/elane-campaign.png" : index === 2 ? "/images/elane-atelier.png" : "/images/elane-collection.png")}
                    alt={`${product.name} handbag editorial`}
                    data-float-image
                    className="cinematic-image h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    style={{ objectPosition: product.position }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${product.accent} opacity-20 mix-blend-screen`} />
                </div>
                <div className="relative mt-96">
                  <p className="font-display text-3xl">{product.name}</p>
                  <p className="mt-2 text-sm text-smoke">{product.tone}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm text-porcelain">{product.price}</span>
                    <button
                      onClick={() => setCartOpen(true)}
                      className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-porcelain hover:text-noir"
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <ShoppingBag className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="atelier" ref={storyRef} className="relative px-5 py-24 sm:px-8 lg:py-36">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(76,18,26,0.18),transparent)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div data-reveal className="lg:sticky lg:top-32 lg:h-fit">
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Brand Storytelling</p>
            <h2 className="mt-4 font-display text-5xl leading-none sm:text-7xl">
              A maison you can actually see.
            </h2>
            <div className="image-sheen relative mt-10 h-[520px] overflow-hidden luxury-border">
              <img
                src={assetPath("/images/elane-atelier.png")}
                alt="ELANE atelier craftsmanship"
                data-image-parallax
                className="cinematic-image absolute inset-0 h-[116%] w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            </div>
          </div>
          <div className="space-y-8">
            {[
              ["01", "Leather is selected by surface tension, grain direction, and the way it catches a room's last light."],
              ["02", "Each clasp is polished by hand until it reflects like jewelry, then softened into daily ritual."],
              ["03", "The silhouette is architectural: composed, compact, and designed to hold attention without asking for it."]
            ].map(([kicker, copy]) => (
              <div key={kicker} className="story-panel min-h-[48vh] border-t border-champagne/20 py-12">
                <p className="text-sm text-champagne">{kicker}</p>
                <p className="mt-8 max-w-3xl font-display text-4xl leading-tight text-balance sm:text-6xl">
                  {copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="collections" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="mb-12">
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Featured Collections</p>
            <h2 className="mt-4 font-display text-5xl sm:text-7xl">Four moods. One signature.</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {collections.map((collection, index) => (
              <a
                data-reveal
                href="#showcase"
                key={collection}
                className="group image-sheen relative flex min-h-[420px] items-end overflow-hidden bg-[#0d0c0b] p-7 luxury-border"
              >
                <img
                  src={assetPath(index % 2 === 0 ? "/images/elane-collection.png" : "/images/elane-campaign.png")}
                  alt={`${collection} ELANE collection`}
                  data-float-image
                  className="cinematic-image absolute inset-0 h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                  style={{ objectPosition: index % 2 === 0 ? "center" : "60% center" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <div className="absolute right-8 top-8 font-display text-8xl text-white/[0.04]">0{index + 1}</div>
                <div className="relative flex w-full items-end justify-between gap-4">
                  <h3 className="max-w-xs font-display text-4xl leading-none sm:text-5xl">{collection}</h3>
                  <ArrowUpRight className="h-6 w-6 text-champagne transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-12 pt-20 sm:px-8">
        <div data-reveal className="image-sheen relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-between overflow-hidden p-8 luxury-border sm:p-12 lg:p-16">
          <img
            src={assetPath("/images/elane-campaign.png")}
            alt="ELANE private salon campaign"
            data-image-parallax
            className="cinematic-image absolute inset-0 h-[116%] w-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88),rgba(0,0,0,0.38),rgba(0,0,0,0.72))]" />
          <p className="relative text-xs uppercase tracking-[0.34em] text-champagne">ELANE Private Salon</p>
          <div className="relative">
            <h2 className="max-w-5xl font-display text-5xl leading-none text-balance sm:text-8xl">
              Reserve the Nocturne before the atelier releases the next edition.
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center justify-center gap-3 bg-porcelain px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-noir transition hover:bg-champagne"
              >
                Add to Bag <ShoppingBag className="h-4 w-4" />
              </button>
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center gap-3 border border-white/15 px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-porcelain transition hover:border-champagne"
              >
                Checkout <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
