"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

gsap.registerPlugin(ScrollTrigger);

export interface StickyCard003Props {
  imgUrl: string;
  title?: string;
  badge?: string;
  href?: string;
  index?: number;
  total?: number;
  progress?: MotionValue<number>;
  range?: [number, number];
  targetScale?: number;
}

export function StickyCard_003({
  imgUrl,
  title,
  badge,
  href = "/products",
  index = 0,
  total = 1,
  progress,
  range = [0, 1],
  targetScale = 0.88,
}: StickyCard003Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: localProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const activeProgress = progress || localProgress;
  const scale = useTransform(
    activeProgress,
    range,
    shouldReduceMotion ? [1, 1] : [1, targetScale]
  );
  const rotate = useTransform(
    activeProgress,
    range,
    shouldReduceMotion ? [0, 0] : [0, index % 2 === 0 ? -2.2 : 2.2]
  );

  const topOffsetMobile = 72 + index * 12;

  return (
    <div
      ref={cardRef}
      style={{ top: `clamp(68px, ${topOffsetMobile}px, 140px)` }}
      className="sticky w-full flex items-center justify-center py-2 sm:py-4"
    >
      <motion.div
        style={{
          scale,
          rotate,
          transformOrigin: "top center",
        }}
        className="relative w-full max-w-[1040px] h-[320px] sm:h-[440px] lg:h-[520px] rounded-3xl overflow-hidden bg-[#141414] border border-white/15 shadow-2xl group will-change-transform"
      >
        <Link href={href} className="block w-full h-full relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgUrl}
            alt={title || `Skincare Collection ${index + 1}`}
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

          {/* Top Bar: Index + Category Badge */}
          <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-[#9B0F23] text-white text-[10px] sm:text-xs font-semibold uppercase tracking-wider shadow-sm">
              {badge || "AKR RUBIS Collection"}
            </span>
            <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white/90 text-[10px] sm:text-xs font-medium">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>

          {/* Bottom Bar: Title + Action Pill */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-7 sm:left-7 sm:right-7 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-lg sm:text-2xl lg:text-3xl font-semibold text-white tracking-tight truncate">
                {title || "Luxury Skincare Formulation"}
              </h3>
              <p className="text-[11px] sm:text-xs text-white/80 mt-0.5">
                Authorized Wholesale &amp; Retail Selection
              </p>
            </div>
            <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-[#141414] group-hover:bg-[#9B0F23] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors shadow-md">
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export default function StickyCardsShowcase() {
  const { config } = useSiteConfig();
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const products = Array.isArray(config.products) ? config.products : [];
  const cards = [
    ...products.slice(0, 4).map((p) => ({
      imgUrl: p.image || "/images/spotlight-serum.jpg",
      title: p.name,
      badge: p.category || "Bestseller",
      href: `/products/${encodeURIComponent(p.id)}`,
    })),
    {
      imgUrl: config.heroImage || "/images/hero-beauty.jpg",
      title: "Clinical Barrier & Hydration",
      badge: "Pro Care",
      href: "/products",
    },
    {
      imgUrl: "/images/cat-hair.jpg",
      title: "Botanical Hair & Body Care",
      badge: "Amazon FBA Wholesale",
      href: "/products",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16"
    >
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9B0F23] block mb-1.5">
          Interactive Lookbook
        </span>
        <h2 className="text-2xl sm:text-4xl font-semibold text-[#141414] tracking-tight">
          Curated Brand &amp; Product Stack
        </h2>
        <p className="text-xs sm:text-sm text-[#5C5958] mt-2">
          Scroll smoothly through our authorized skincare &amp; wholesale portfolio.
        </p>
      </div>

      <div className="relative flex w-full flex-col items-center gap-[8vh] sm:gap-[10vh] pb-[6vh]">
        {cards.map((card, idx) => {
          const targetScale = Math.max(0.82, 1 - (cards.length - idx) * 0.035);
          const start = idx / cards.length;
          return (
            <StickyCard_003
              key={idx}
              index={idx}
              total={cards.length}
              imgUrl={card.imgUrl}
              title={card.title}
              badge={card.badge}
              href={card.href}
              progress={scrollYProgress}
              range={[start, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}
