"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Box, Check, Bookmark, ArrowUpRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductDetailModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useCart();
  const [addedNotice, setAddedNotice] = useState(false);

  if (!selectedProduct) return null;

  const handleAdd = () => {
    addToCart(selectedProduct, 1);
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
      setSelectedProduct(null);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-md transition-opacity"
        onClick={() => setSelectedProduct(null)}
      />

      {/* Modal Box */}
      <div className="relative z-10 w-full max-w-3xl bg-[#f7f5f0] text-neutral-900 rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl border border-white/80 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-neutral-700 shadow-sm border border-neutral-200/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
          
          {/* Left: Product Image & Category Info */}
          <div className="md:col-span-5 relative bg-white p-6 sm:p-8 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-neutral-200/80">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#f8f6f2]">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                className="object-contain object-center p-4"
              />
            </div>

            <div className="w-full mt-4 grid grid-cols-2 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/70">
                <span className="block text-[10px] text-neutral-400 font-semibold uppercase">Category</span>
                <span className="text-xs font-bold text-neutral-800 capitalize">{selectedProduct.category}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/70">
                <span className="block text-[10px] text-neutral-400 font-semibold uppercase">Format</span>
                <span className="text-xs font-bold text-neutral-800">{selectedProduct.specs.size}</span>
              </div>
            </div>
          </div>

          {/* Right: Product Overview & Inquiry Action */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Brand & Channel */}
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-full bg-[#3d4537] text-white text-[10px] font-bold uppercase tracking-wider">
                  {selectedProduct.brand}
                </span>
                <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                  Amazon FBA Wholesale
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 leading-tight capitalize">
                {selectedProduct.name}
              </h2>

              {/* Description */}
              <p className="mt-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Info Row */}
              <div className="mt-5 p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-sm space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                  <Box className="w-4 h-4 text-neutral-600 flex-shrink-0" />
                  <span>Rehman Global Trading LLC — Sourcing for Amazon FBA Retail</span>
                </div>
                <p className="text-[11px] text-neutral-500 leading-relaxed">
                  Are you a brand or authorized distributor supplying this product line? Save this item or contact our sourcing team directly.
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={handleAdd}
                disabled={addedNotice}
                className={`flex-1 w-full py-3 px-6 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-md flex items-center justify-center gap-2 transition-all ${
                  addedNotice
                    ? "bg-emerald-600 text-white"
                    : "bg-[#2d3329] hover:bg-[#1d221a] text-white hover:shadow-lg active:scale-[0.98]"
                }`}
              >
                {addedNotice ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved to Inquiry List</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    <span>Save to Inquiry List</span>
                  </>
                )}
              </button>

              <a
                href="#contact"
                onClick={() => setSelectedProduct(null)}
                className="w-full sm:w-auto py-3 px-6 rounded-full border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Contact Team</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
