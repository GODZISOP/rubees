"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Check, ArrowUpRight, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

export interface CatalogProduct {
  id: string;
  name: string;
  category?: string;
  sku?: string;
  price?: string | number;
  description?: string;
  image?: string;
  featured?: boolean;
}

function formatUsd(price?: string | number) {
  const num = Number(String(price ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return null;
  return `$${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

export default function ProductShowcaseSection() {
  const { config } = useSiteConfig();
  const { addToCart, cart } = useCart();

  const allProducts: CatalogProduct[] = Array.isArray(config.products) ? config.products : [];
  const featuredProducts = allProducts.filter((p) => p.featured);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : allProducts.slice(0, 4);

  const handleSave = (item: CatalogProduct) => {
    const numericPrice = Number(String(item.price ?? "").replace(/[^0-9.]/g, "")) || 0;
    addToCart({
      id: item.id,
      name: item.name,
      brand: config.companyName || "AKR RUBIS LLC",
      category: "sets",
      wholesalePrice: numericPrice,
      msrp: numericPrice,
      asin: item.sku || "Catalog",
      upc: item.category || "Skincare",
      moq: 1,
      rating: 0,
      reviewsCount: 0,
      image: item.image || "/images/spotlight-serum.jpg",
      description: item.description || "",
      inStock: true,
      fbaReady: true,
      ungatingGuaranteed: false,
      specs: {
        size: item.sku || "Standard",
        caseWeight: "Standard Pack",
        unitsPerCase: 1,
        shelfLife: "Standard",
      },
    });
  };

  return (
    <section
      id="featured"
      className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9B0F23] block mb-1.5">
            Curated Selection
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#141414] tracking-tight">
            Global Bestsellers
          </h2>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 pl-5 pr-2.5 py-2 rounded-full bg-[#0F0F10] hover:bg-[#9B0F23] text-white text-xs font-medium transition-colors self-start sm:self-auto"
        >
          <span>Explore Catalog ({allProducts.length})</span>
          <span className="w-6 h-6 rounded-full bg-white text-[#0F0F10] flex items-center justify-center">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>

      {displayProducts.length === 0 ? (
        <div className="p-10 rounded-3xl bg-[#F3F2F0] border border-[#141414]/8 text-center text-sm text-[#5C5958] flex flex-col items-center gap-2">
          <Package className="w-8 h-8 text-[#9B0F23]" />
          <p>No featured products yet. Add products in the Admin Panel.</p>
        </div>
      ) : (
        <div data-gsap-stagger-group className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayProducts.map((item) => {
            const isAdded = cart.some((i) => i.product.id === item.id);
            const detailHref = `/products/${encodeURIComponent(item.id)}`;
            const priceLabel = formatUsd(item.price);
            return (
              <div
                key={item.id}
                data-gsap-stagger-item
                className="bg-[#F3F2F0] rounded-3xl border border-[#141414]/6 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#9B0F23] text-white text-[10px] font-semibold tracking-wide uppercase">
                      {item.category || "Skincare"}
                    </span>
                    {item.sku && (
                      <span className="text-[10px] font-medium text-[#5C5958]">
                        {item.sku}
                      </span>
                    )}
                  </div>

                  <Link href={detailHref} className="block">
                    <div className="relative aspect-[4/4.2] w-full rounded-2xl overflow-hidden bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image || "/images/spotlight-serum.jpg"}
                        alt={item.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <Link href={detailHref} className="block">
                    <h3 className="text-sm sm:text-base font-semibold text-[#141414] group-hover:text-[#9B0F23] transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-[#5C5958] mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </Link>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#141414]/8">
                    <span className="text-sm font-bold text-[#9B0F23]">
                      {priceLabel || "Wholesale"}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleSave(item)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-medium transition-colors ${
                        isAdded
                          ? "bg-[#9B0F23] text-white"
                          : "bg-[#0F0F10] hover:bg-[#9B0F23] text-white"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3 h-3" />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
