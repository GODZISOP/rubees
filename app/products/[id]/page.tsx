"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronRight,
  Mail,
  Minus,
  Package,
  Plus,
} from "lucide-react";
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

type DetailTab = "overview" | "wholesale" | "sourcing" | "contact";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const rawId = decodeURIComponent(String(params?.id || ""));
  const { config } = useSiteConfig();
  const { addToCart, cart } = useCart();

  const [qty, setQty] = useState(1);
  const [purchaseMode, setPurchaseMode] = useState<"single" | "bulk">("single");
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");

  const companyName = config.companyName || "AKR RUBIS LLC";
  const email = config.email || "info@akrubisllc.com";
  const phone = config.phonePrimary || "+1 (310) 555-0194";

  const allProducts: CatalogProduct[] = Array.isArray(config.products) ? config.products : [];
  const product = allProducts.find((p) => p.id === rawId);
  const relatedProducts = allProducts.filter((p) => p.id !== rawId).slice(0, 4);

  const numericPrice = Number(String(product?.price ?? "").replace(/[^0-9.]/g, "")) || 0;
  const bulkPrice = numericPrice > 0 ? Math.max(1, numericPrice * 0.9) : 0;

  const handleSave = (item: CatalogProduct) => {
    const unitPrice = purchaseMode === "bulk" && bulkPrice > 0 ? bulkPrice : numericPrice;
    addToCart(
      {
        id: item.id,
        name: item.name,
        brand: companyName,
        category: "sets",
        wholesalePrice: unitPrice,
        msrp: numericPrice,
        asin: item.sku || "Catalog",
        upc: item.category || "Beauty",
        moq: 1,
        rating: 0,
        reviewsCount: 0,
        image: item.image || "/images/cat-body.jpg",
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
      },
      qty
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#141414] flex flex-col justify-between pb-20 lg:pb-0">
      <div>
        <Navbar />

        <main className="max-w-[1220px] mx-auto px-4 sm:px-8 md:px-12 py-8 sm:py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-[#5C5958] mb-7 flex-wrap">
            <Link href="/" className="hover:text-[#141414] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-[#141414] transition-colors">
              Catalog
            </Link>
            {product && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-[#141414] font-medium truncate max-w-[260px]">
                  {product.name}
                </span>
              </>
            )}
          </nav>

          {!product ? (
            <div className="p-12 rounded-3xl bg-[#F3F2F0] border border-[#0F0F10]/15 text-center flex flex-col items-center gap-3">
              <Package className="w-10 h-10 text-[#9B0F23]" />
              <h1 className="text-xl font-semibold">Product Not Found</h1>
              <p className="text-sm text-[#5C5958]">
                This product may have been removed or updated in the catalog.
              </p>
              <Link
                href="/products"
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F0F10] text-white text-xs font-semibold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Catalog</span>
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* LEFT COLUMN: Framed Image */}
                <div className="lg:col-span-6">
                  <div className="p-3 sm:p-4 rounded-3xl bg-[#F3F2F0] border border-[#0F0F10]/10">
                    <div className="relative w-full aspect-square rounded-2xl bg-[#F3E8EA] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image || "/images/cat-body.jpg"}
                        alt={product.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Product Details */}
                <div className="lg:col-span-6 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <h1
                      className="text-2xl sm:text-3xl lg:text-[34px] font-serif font-normal tracking-tight text-[#141414] leading-tight uppercase"
                      style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                    >
                      {product.name}
                    </h1>
                    {product.featured && (
                      <span className="px-3 py-1 rounded-full bg-[#9B0F23] text-white text-[11px] font-medium flex-shrink-0">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-xs text-[#5C5958]">
                    <span>{product.category || "Beauty & Care"}</span>
                    {product.sku && (
                      <>
                        <span className="text-[#0F0F10]/30">|</span>
                        <span className="font-mono">SKU: {product.sku}</span>
                      </>
                    )}
                  </div>

                  {formatUsd(product.price) && (
                    <div className="mt-4 flex items-baseline gap-2.5">
                      <span className="text-3xl font-normal text-[#141414]">
                        {formatUsd(product.price)}
                      </span>
                      <span className="text-xs text-[#5C5958]">USD</span>
                    </div>
                  )}

                  {/* Quantity */}
                  <div className="mt-6">
                    <div className="text-xs font-medium text-[#0F0F10] mb-2">Quantity</div>
                    <div className="inline-flex items-center gap-4 px-3 py-1.5 rounded-full bg-[#F3F2F0] border border-[#0F0F10]/15">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="w-6 h-6 flex items-center justify-center text-[#0F0F10]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        className="w-6 h-6 flex items-center justify-center text-[#0F0F10]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Purchase Mode */}
                  <div className="mt-5 flex flex-col gap-2.5 text-xs">
                    <label className="flex items-center justify-between cursor-pointer py-1">
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="purchaseMode"
                          checked={purchaseMode === "single"}
                          onChange={() => setPurchaseMode("single")}
                          className="accent-[#0F0F10]"
                        />
                        <span className="font-medium">Standard Order</span>
                      </span>
                      {formatUsd(numericPrice) && (
                        <span className="font-semibold">{formatUsd(numericPrice)}</span>
                      )}
                    </label>

                    <label className="flex items-center justify-between cursor-pointer py-1">
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="purchaseMode"
                          checked={purchaseMode === "bulk"}
                          onChange={() => setPurchaseMode("bulk")}
                          className="accent-[#0F0F10]"
                        />
                        <span className="text-[#5C5958]">Wholesale / Case Inquiry (10% Est.)</span>
                      </span>
                      {formatUsd(bulkPrice) && (
                        <span className="font-semibold text-[#5C5958]">{formatUsd(bulkPrice)}</span>
                      )}
                    </label>
                  </div>

                  {/* Buttons */}
                  <div className="mt-6 flex flex-col gap-2.5">
                    {(() => {
                      const isAdded = cart.some((i) => i.product.id === product.id);
                      return (
                        <button
                          type="button"
                          onClick={() => handleSave(product)}
                          className={`w-full py-3.5 px-5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-colors flex items-center justify-center gap-2 ${
                            isAdded
                              ? "bg-[#9B0F23] text-white"
                              : "bg-[#0F0F10] hover:bg-[#9B0F23] text-white"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Added to Bag</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-4 h-4" />
                              <span>Add to Bag</span>
                            </>
                          )}
                        </button>
                      );
                    })()}

                    <Link
                      href="/#contact"
                      className="w-full py-3.5 px-5 rounded-full border border-[#0F0F10] hover:bg-white text-[#0F0F10] text-xs sm:text-sm font-medium tracking-wide transition-colors flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send Direct Inquiry</span>
                    </Link>
                  </div>

                  {/* Tabbed Details */}
                  <div className="mt-8">
                    <div className="grid grid-cols-4 border-b border-[#0F0F10]/15 text-xs">
                      {(
                        [
                          { id: "overview", label: "Overview" },
                          { id: "wholesale", label: "Wholesale" },
                          { id: "sourcing", label: "Quality" },
                          { id: "contact", label: "Contact" },
                        ] as { id: DetailTab; label: string }[]
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`pb-2.5 text-center transition-colors border-b-2 -mb-px ${
                            activeTab === tab.id
                              ? "border-[#9B0F23] text-[#141414] font-semibold"
                              : "border-transparent text-[#5C5958] hover:text-[#141414]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <div className="pt-4 text-xs sm:text-[13px] text-[#4a3529] leading-relaxed space-y-3">
                      {activeTab === "overview" && (
                        <p>
                          {product.description ||
                            `${product.name} is part of ${companyName}'s curated catalog.`}
                        </p>
                      )}
                      {activeTab === "wholesale" && (
                        <p>
                          Available for retail and wholesale partnerships. Add items to your inquiry bag or contact our team for volume pricing.
                        </p>
                      )}
                      {activeTab === "sourcing" && (
                        <p>
                          Crafted and sourced with clean, thoughtful ingredients and verified quality standards.
                        </p>
                      )}
                      {activeTab === "contact" && (
                        <>
                          <p>
                            Email:{" "}
                            <a href={`mailto:${email}`} className="underline font-medium">
                              {email}
                            </a>
                          </p>
                          <p>Phone: {phone}</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Products */}
              {relatedProducts.length > 0 && (
                <div className="mt-16 pt-10 border-t border-[#0F0F10]/15">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg sm:text-xl font-semibold text-[#141414]">
                      More Products
                    </h2>
                    <Link href="/products" className="text-xs font-medium text-[#9B0F23] hover:underline">
                      View All &rarr;
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {relatedProducts.map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/products/${encodeURIComponent(rel.id)}`}
                        className="bg-[#F3F2F0] rounded-2xl border border-[#0F0F10]/10 p-3 block group hover:shadow-md transition-shadow"
                      >
                        <div className="aspect-[4/3] rounded-xl bg-[#F3E8EA] overflow-hidden mb-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={rel.image || "/images/cat-body.jpg"}
                            alt={rel.name}
                            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#5C5958]">{rel.category}</span>
                          {formatUsd(rel.price) && (
                            <span className="font-semibold text-[#0F0F10]">
                              {formatUsd(rel.price)}
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-medium text-[#141414] mt-1 line-clamp-1 group-hover:underline">
                          {rel.name}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      <Footer />
      <MobileQuickBar />
    </div>
  );
}
