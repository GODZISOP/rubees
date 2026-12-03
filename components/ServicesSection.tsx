"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function ServicesSection() {
  const { config } = useSiteConfig();
  const cards = config.about?.cards || [];

  const s1 = {
    title: cards[0]?.title || "Wholesale Trade & Distribution",
    desc:
      cards[0]?.description ||
      "Engaging in wholesale trade and distribution of clinical skincare, beauty, and consumer goods with authorized brand and supplier partners.",
  };

  const s2 = {
    title: cards[1]?.title || "Product Sourcing & General Trading",
    desc:
      cards[1]?.description ||
      "Product sourcing, import, export, and general trading of consumer goods across verified Amazon FBA wholesale supply channels.",
  };

  const s3 = {
    title: cards[2]?.title || "E-Commerce & Amazon FBA Retail",
    desc:
      cards[2]?.description ||
      "Operating e-commerce and retail sales on Amazon under the Amazon FBA Wholesale model using inventory sourced directly from authorized brands.",
  };

  const s4 = {
    title: cards[3]?.title || "Private Label & Brand Growth",
    desc:
      cards[3]?.description ||
      "Building and managing curated consumer product branding alongside our Amazon FBA wholesale trade, import, and export operations.",
  };

  const productImages = (Array.isArray(config.products) ? config.products : [])
    .map((p) => p.image)
    .filter((img): img is string => Boolean(img));
  const topServiceImage = productImages[0] || "/images/spotlight-serum.jpg";
  const bottomServiceImage = productImages[1] || "/images/safe-hands-serum.jpg";

  return (
    <section
      id="services"
      className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16"
    >
      <div data-gsap-stagger-group className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Top Row Left: Square Photo + Crimson Header Block */}
        <div data-gsap-stagger-item className="md:col-span-5 grid grid-cols-12 gap-4">
          <div className="col-span-4 rounded-3xl overflow-hidden bg-[#F3F2F0] aspect-square md:aspect-auto min-h-[110px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={topServiceImage}
              alt="Amazon FBA Wholesale Sourcing"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-8 rounded-3xl bg-[#9B0F23] text-white p-5 sm:p-6 flex flex-col justify-center">
            <span className="text-[11px] uppercase tracking-widest text-white/75 font-medium">
              {config.about?.servicesEyebrow || "Scope of Operations"}
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mt-1">
              {config.about?.servicesHeading || "Our Services"}
            </h2>
          </div>
        </div>

        {/* Top Row Right: Card 03 */}
        <div data-gsap-stagger-item className="md:col-span-7 rounded-3xl bg-[#F3F2F0] border border-[#141414]/6 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <span className="text-5xl sm:text-6xl font-light text-[#9B0F23] leading-none flex-shrink-0">
            03
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-[#141414]">{s3.title}</h3>
            <p className="text-xs sm:text-sm text-[#5C5958] mt-1.5 leading-relaxed">{s3.desc}</p>
          </div>
        </div>

        {/* Bottom Row Left: Card 01 */}
        <div data-gsap-stagger-item className="md:col-span-4 rounded-3xl bg-[#F3F2F0] border border-[#141414]/6 p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-[#141414]">{s1.title}</h3>
            <p className="text-xs sm:text-sm text-[#5C5958] mt-2 leading-relaxed">{s1.desc}</p>
          </div>
          <span className="text-5xl sm:text-6xl font-light text-[#9B0F23] leading-none">
            01
          </span>
        </div>

        {/* Bottom Row Center: Soft Blush-Crimson Tinted Card 02 */}
        <div data-gsap-stagger-item className="md:col-span-5 rounded-3xl bg-[#F3E8EA] border border-[#9B0F23]/12 p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-[#141414]">{s2.title}</h3>
            <p className="text-xs sm:text-sm text-[#4A383B] mt-2 leading-relaxed">{s2.desc}</p>
          </div>
          <div className="flex items-end justify-end">
            <span className="text-5xl sm:text-6xl font-light text-[#9B0F23] leading-none">
              02
            </span>
          </div>
        </div>

        {/* Bottom Row Right: Photo + Card 04 */}
        <div data-gsap-stagger-item className="md:col-span-3 flex flex-col gap-4">
          <div className="rounded-3xl overflow-hidden bg-[#F3F2F0] h-32">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bottomServiceImage}
              alt="Amazon FBA Brand Distribution"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 rounded-3xl bg-[#0F0F10] text-white p-6 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-white">{s4.title}</h3>
              <p className="text-xs text-white/75 mt-1.5 leading-relaxed">{s4.desc}</p>
            </div>
            <span className="text-4xl font-light text-[#E8A0AA] leading-none self-end">
              04
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
