"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { assetPath } from "@/lib/paths";

type CartPanelProps = {
  open: boolean;
  onClose: () => void;
};

export function CartPanel({ open, onClose }: CartPanelProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ x: open ? 0 : "110%" }}
      transition={{ type: "spring", stiffness: 170, damping: 24 }}
      className="fixed right-4 top-4 z-50 flex h-[calc(100vh-2rem)] w-[min(420px,calc(100vw-2rem))] flex-col bg-[#0c0a08]/95 p-5 shadow-velvet backdrop-blur-xl luxury-border"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <ShoppingBag className="h-5 w-5 text-champagne" />
          <p className="text-sm uppercase tracking-[0.28em] text-porcelain">Shopping Bag</p>
        </div>
        <button
          aria-label="Close cart"
          onClick={onClose}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/70 transition hover:border-champagne/50 hover:text-champagne"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 py-6">
        <div className="flex gap-4">
          <img
            src={assetPath("/images/elane-collection.png")}
            alt="Nocturne 32 handbag"
            className="h-24 w-24 shrink-0 object-cover object-left shadow-glow"
          />
          <div className="min-w-0 flex-1">
            <p className="font-display text-2xl">Nocturne 32</p>
            <p className="mt-1 text-sm text-smoke">Patent black calfskin</p>
            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center border border-white/10">
                <button aria-label="Decrease quantity" className="grid h-8 w-8 place-items-center text-white/60">
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm">1</span>
                <button aria-label="Increase quantity" className="grid h-8 w-8 place-items-center text-white/60">
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="text-sm text-porcelain">$4,850</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-5">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="text-smoke">Estimated total</span>
          <span className="text-lg text-porcelain">$4,850</span>
        </div>
        <Link
          href="/checkout"
          className="block w-full bg-porcelain px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.24em] text-noir transition hover:bg-champagne"
        >
          Checkout
        </Link>
      </div>
    </motion.aside>
  );
}
