"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check, Search, Package, ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileQuickBar from "@/components/MobileQuickBar";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { useCart } from "@/context/CartContext";
import type { CatalogProduct } from "@/components/ProductShowcaseSection";

function formatUsd(price?: string | number) {
  const num = Number(String(price ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return null;
  return `$${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

export default function ProductsPage() {
  const { config } = useSiteConfig();
  const { addToCart, cart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat) setSelectedCategory(cat);
  }, []);

  const allProducts: CatalogProduct[] = useMemo(
    () => (Array.isArray(config.products) ? config.products : []),
    [config.products]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    allProducts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProducts.filter((p) => {
      const catMatch = selectedCategory === "All" || p.category === selectedCategory;
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.sku || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [allProducts, selectedCategory, searchQuery]);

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
      upc: item.category || "Wholesale",
      moq: 1,
      rating: 0,
      reviewsCount: 0,
      image: item.image || "/images/prod-tumbler.jpg",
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
    <div className="min-h-screen bg-[#FAF9F7] text-[#141414] flex flex-col justify-between pb-20 lg:pb-0">
      <div>
        <Navbar />

        <main className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-10">
          {/* Top Page Title matching Screenshot 2 */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5958] hover:text-[#9B0F23] mb-3 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-3xl sm:text-5xl font-normal text-[#141414] tracking-tight">
              Product catalog
            </h1>
            <p className="text-xs sm:text-sm text-[#5C5958] mt-2">
              Authorized multi-category brands &amp; Amazon FBA wholesale catalog by {config.companyName || "AKR RUBIS LLC"}.
            </p>
          </div>

          {/* Promo Split Banner matching Screenshot 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12">
            <div className="lg:col-span-5 rounded-3xl bg-[#9B0F23] text-white p-8 sm:p-10 flex flex-col items-center justify-center text-center min-h-[220px]">
              <span className="text-4xl sm:text-5xl font-light tracking-tight">-10%</span>
              <p className="text-xs sm:text-sm text-white/85 mt-2 max-w-xs">
                Wholesale volume &amp; first-order partner pricing across all authorized brand lines.
              </p>
              <Link
                href="/#contact"
                className="mt-5 inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-[#0F0F10] hover:bg-white hover:text-[#0F0F10] text-white text-xs font-medium transition-colors"
              >
                <span>Request Pricing</span>
                <span className="w-6 h-6 rounded-full bg-white text-[#0F0F10] flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
            <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-[#F3F2F0] min-h-[220px] max-h-[300px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={config.heroImage || "/images/hero-wholesale.jpg"}
                alt="Wholesale Brand Catalog"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Filter Pills & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#141414]/10">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#9B0F23] text-white"
                        : "bg-[#F3F2F0] text-[#141414] hover:bg-[#141414]/10"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#5C5958] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products or SKU..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F3F2F0] border border-[#141414]/10 text-xs text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#9B0F23]"
              />
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="p-14 rounded-3xl bg-[#F3F2F0] text-center flex flex-col items-center gap-2 text-sm text-[#5C5958]">
              <Package className="w-8 h-8 text-[#9B0F23]" />
              <p>No products match your filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((item) => {
                const isAdded = cart.some((i) => i.product.id === item.id);
                const detailHref = `/products/${encodeURIComponent(item.id)}`;
                const priceLabel = formatUsd(item.price);
                return (
                  <div
                    key={item.id}
                    className="bg-[#F3F2F0] rounded-3xl border border-[#141414]/6 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-full bg-[#9B0F23] text-white text-[10px] font-semibold tracking-wide uppercase">
                          {item.category || "Wholesale"}
                        </span>
                        {item.featured && (
                          <span className="text-[10px] font-semibold text-[#9B0F23]">
                            ★ Bestseller
                          </span>
                        )}
                      </div>

                      <Link href={detailHref} className="block">
                        <div className="relative aspect-[4/4.2] w-full rounded-2xl overflow-hidden bg-white">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image || "/images/prod-tumbler.jpg"}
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
        </main>
      </div>

      <Footer />
      <MobileQuickBar />
    </div>
  );
}
