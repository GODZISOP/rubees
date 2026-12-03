"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function FolderPocketSection() {
  const { config } = useSiteConfig();
  const [activeIndex, setActiveIndex] = useState<number | null>(1);

  const configCards = Array.isArray(config.about?.cards) ? config.about.cards : [];
  const defaultCards = [
    {
      title: "Wholesale Trade & Distribution",
      description:
        "Authorized brand and supplier partnerships for retail-ready consumer goods and skincare.",
      badge: "Amazon FBA Wholesale",
    },
    {
      title: "Product Sourcing & General Trading",
      description:
        "Verified supply-channel sourcing, import, export, and general trading operations.",
      badge: "Verified Channels",
    },
    {
      title: "E-Commerce & Amazon FBA Retail",
      description:
        "Scaling retail velocity on Amazon under the Amazon FBA Wholesale model.",
      badge: "FBA Compliant",
    },
    {
      title: "Private Label & Brand Growth",
      description:
        "Building curated consumer product branding alongside wholesale distribution.",
      badge: "Brand Strategy",
    },
  ];

  const cards = (configCards.length > 0 ? configCards : defaultCards).slice(0, 4).map((c, idx) => ({
    title: c.title || defaultCards[idx].title,
    description: c.description || defaultCards[idx].description,
    badge: c.badge || defaultCards[idx].badge,
    metric: ["100% Authorized", "FBA Ready", "24/7 Fulfillment", "Global Reach"][idx] || "Amazon FBA",
    code: `0${idx + 1}`,
  }));

  return (
    <section className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20 overflow-hidden">
      {/* Top Split Header matching reference */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9B0F23] block mb-2">
            {config.about?.servicesEyebrow || "Scope of Operations"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141414] tracking-tight">
            How We Help Brands Grow
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-[#5C5958] max-w-md leading-relaxed">
          {config.about?.b2bNote ||
            "Our team specializes in Amazon FBA Wholesale, authorized brand sourcing, and e-commerce distribution built for sustainable growth."}
        </p>
      </div>

      {/* Interactive Folder Pocket Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 pt-10">
        {cards.map((card, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div
              key={idx}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() => setActiveIndex(isActive ? null : idx)}
              className="relative pt-14 cursor-pointer group select-none"
            >
              {/* Soft Crimson Ambient Glow Behind Active Folder */}
              <div
                className={`absolute -inset-4 rounded-full bg-[#F25C54]/20 blur-2xl transition-opacity duration-500 pointer-events-none ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />

              {/* Folder Back Tab */}
              <div className="absolute top-8 left-0 w-28 h-8 rounded-t-2xl bg-[#7A0B1B] shadow-sm transition-colors duration-300" />
              <div className="absolute top-11 left-0 right-0 h-10 rounded-t-3xl bg-[#7A0B1B]" />

              {/* Inner Document / Card Sliding Out of Pocket */}
              <motion.div
                initial={false}
                animate={
                  isActive
                    ? { y: -58, rotate: idx % 2 === 0 ? 2 : -2, scale: 1.02 }
                    : { y: -10, rotate: 0, scale: 0.96 }
                }
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="relative z-10 mx-3 rounded-2xl bg-white border border-[#141414]/10 shadow-xl p-4 sm:p-5 pointer-events-none"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F3E8EA] text-[#9B0F23] text-[10px] font-bold">
                    <Sparkles className="w-3 h-3" />
                    <span>{card.metric}</span>
                  </span>
                  <span className="text-[10px] font-semibold text-[#5C5958]">
                    {card.code}
                  </span>
                </div>

                {/* Mini Visual Chart / Bar Accent matching reference inner card */}
                <div className="h-12 flex items-end gap-1.5 px-2 py-1.5 rounded-xl bg-[#FAF9F7] border border-[#141414]/5 mb-2">
                  <div className="flex-1 h-4 rounded-sm bg-[#F3E8EA]" />
                  <div className="flex-1 h-7 rounded-sm bg-[#E8A0AA]" />
                  <div className="flex-1 h-5 rounded-sm bg-[#F25C54]/70" />
                  <div className="flex-1 h-9 rounded-sm bg-[#9B0F23]" />
                </div>

                <p className="text-[11px] text-[#5C5958] line-clamp-2 leading-relaxed">
                  {card.description}
                </p>
              </motion.div>

              {/* Front Crimson Folder Pocket */}
              <Link
                href="/#contact"
                className="relative z-20 -mt-12 block rounded-3xl bg-gradient-to-br from-[#F25C54] via-[#D92638] to-[#9B0F23] text-white p-6 min-h-[195px] flex flex-col justify-between shadow-lg border border-white/20 transition-transform duration-300 group-hover:translate-y-0.5"
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug">
                    {card.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/15">
                  <span className="text-[11px] font-medium text-white/90 truncate">
                    {card.badge}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-white/40 bg-white/10 group-hover:bg-white group-hover:text-[#9B0F23] flex items-center justify-center flex-shrink-0 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
