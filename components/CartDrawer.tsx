"use client";

import React from "react";
import Image from "next/image";
import { X, Trash2, ArrowRight, Bookmark } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    cartCount,
    clearCart,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-lg bg-[#f8f6f2] text-neutral-900 shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-neutral-200/80 flex items-center justify-between bg-white/60 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#2d3329] text-white flex items-center justify-center">
              <Bookmark className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-neutral-900">
                Saved Product Inquiry List
              </h2>
              <p className="text-xs text-neutral-500 font-medium">
                {cartCount} {cartCount === 1 ? "Product" : "Products"} Selected
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Saved Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-neutral-200/60 flex items-center justify-center text-neutral-400 mb-4">
                <Bookmark className="w-8 h-8" />
              </div>
              <h3 className="text-base font-semibold text-neutral-800">
                No Products Saved Yet
              </h3>
              <p className="text-xs text-neutral-500 max-w-xs mt-1">
                Browse our product focus categories and save items if you represent a brand or distributor looking to connect.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#2d3329] hover:bg-[#1f241c] text-white text-xs font-semibold tracking-wide"
              >
                Explore Products
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-sm flex gap-4 items-center"
              >
                {/* Thumbnail */}
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0 border border-neutral-200">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-contain p-1"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block">
                    {item.product.brand} • {item.product.category}
                  </span>
                  <h4 className="text-xs font-bold text-neutral-900 truncate mt-0.5 capitalize">
                    {item.product.name}
                  </h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    {item.product.specs.size}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-neutral-400 hover:text-rose-600 transition-colors p-1.5"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-neutral-200/80 bg-white/80 backdrop-blur-md flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setIsCartOpen(false)}
              className="w-full py-3.5 rounded-full bg-[#2d3329] hover:bg-[#1e231b] text-white text-xs sm:text-sm font-bold tracking-wide shadow-md flex items-center justify-center gap-2 transition-all hover:shadow-lg"
            >
              <span>Proceed to Contact Form</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={clearCart}
              className="text-[11px] font-semibold text-neutral-400 hover:text-neutral-600 text-center transition-colors"
            >
              Clear List
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
