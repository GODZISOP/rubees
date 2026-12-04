"use client";

import React from "react";
import { ShoppingBag, ArrowUpRight, Phone } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function MobileQuickBar() {
  const { cartCount, setIsCartOpen } = useCart();
  const { config } = useSiteConfig();
  const waNum = config.whatsappNumber || "966545204158";

  return (
    <div className="fixed bottom-4 inset-x-4 z-40 lg:hidden flex items-center justify-between gap-2.5 p-2 rounded-full bg-[#0F0F10]/95 backdrop-blur-xl border border-white/15 shadow-2xl">
      <button
        type="button"
        onClick={() => setIsCartOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all active:scale-95"
      >
        <div className="relative">
          <ShoppingBag className="w-4 h-4 text-white" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#9B0F23] text-white text-[9px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span>Bag</span>
      </button>

      <a
        href={`https://wa.me/${waNum}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1.5"
      >
        <Phone className="w-3.5 h-3.5 text-[#E8A0AA]" />
        <span>WhatsApp</span>
      </a>

      <a
        href="#contact"
        className="flex-1 px-4 py-2.5 rounded-full bg-[#9B0F23] hover:bg-[#7A0B1B] text-white text-xs font-semibold tracking-wide text-center flex items-center justify-center gap-1 shadow-md active:scale-95"
      >
        <span>Contact Us</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
