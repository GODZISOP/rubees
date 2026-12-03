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
  imgUrl?: string;
  title?: string;
  description?: string;
  badge?: string;
  href?: string;
  variant?: "stone" | "crimson" | "blush" | "dark";
  index?: number;
  total?: number;
  progress?: MotionValue<number>;
  range?: [number, number];
  targetScale?: number;
}

const VARIANT_STYLES = {
  stone: {
    card: "bg-[#F3F2F0] text-[#141414] border-[#141414]/10",
    badge: "bg-[#9B0F23] text-white",
    counter: "bg-[#141414]/8 text-[#141414]/70",
    desc: "text-[#5C5958]",
    num: "text-[#9B0F23]/20",
    cta: "bg-[#0F0F10] text-white group-hover:bg-[#9B0F23]",
  },
  crimson: {
    card: "bg-[#9B0F23] text-white border-white/15",
    badge: "bg-white/20 text-white",
    counter: "bg-white/15 text-white/90",
    desc: "text-white/85",
    num: "text-white/20",
    cta: "bg-white text-[#141414] group-hover:bg-[#0F0F10] group-hover:text-white",
  },
  blush: {
    card: "bg-[#F3E8EA] text-[#141414] border-[#9B0F23]/15",
    badge: "bg-[#9B0F23] text-white",
    counter: "bg-[#9B0F23]/10 text-[#9B0F23]",
    desc: "text-[#4A383B]",
    num: "text-[#9B0F23]/20",
    cta: "bg-[#9B0F23] text-white group-hover:bg-[#0F0F10]",
  },
  dark: {
    card: "bg-[#0F0F10] text-white border-white/12",
    badge: "bg-[#9B0F23] text-white",
    counter: "bg-white/10 text-white/80",
    desc: "text-white/75",
    num: "text-[#E8A0AA]/20",
    cta: "bg-white text-[#141414] group-hover:bg-[#9B0F23] group-hover:text-white",
  },
} as const;

export function StickyCard_003({
  title,
  description,
  badge,
  href = "/#contact",
  variant = "stone",
  index = 0,
  total = 4,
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
    shouldReduceMotion ? [0, 0] : [0, index % 2 === 0 ? -1.6 : 1.6]
  );

  const topOffsetMobile = 76 + index * 14;
  const styles = VARIANT_STYLES[variant];
  const stepNumber = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={cardRef}
      style={{ top: `clamp(72px, ${topOffsetMobile}px, 148px)` }}
      className="sticky w-full flex items-center justify-center py-2 sm:py-3"
    >
      <motion.div
        style={{
          scale,
          rotate,
          transformOrigin: "top center",
        }}
        className={`relative w-full max-w-[1000px] min-h-[270px] sm:min-h-[330px] lg:min-h-[360px] rounded-3xl border shadow-2xl group will-change-transform p-6 sm:p-10 lg:p-12 flex flex-col justify-between overflow-hidden ${styles.card}`}
      >
        {/* Top Bar: Badge + Step Counter */}
        <div className="flex items-center justify-between gap-2 relative z-10">
          <span
            className={`px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${styles.badge}`}
          >
            {badge || "Amazon FBA Wholesale"}
          </span>
          <span
            className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${styles.counter}`}
          >
            {stepNumber} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Middle Content: Title + Description */}
        <div className="my-6 sm:my-8 max-w-2xl relative z-10">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight">
            {title || "Wholesale Trade & Distribution"}
          </h3>
          <p className={`mt-3 text-xs sm:text-sm lg:text-base leading-relaxed ${styles.desc}`}>
            {description ||
              "Engaging in wholesale trade and Amazon FBA distribution with authorized brand and supplier partners."}
          </p>
        </div>

        {/* Bottom Row: CTA Link + Giant Editorial Number */}
        <div className="flex items-end justify-between gap-4 relative z-10">
          <Link
            href={href}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${styles.cta}`}
          >
            <span>Partner With Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <span
            aria-hidden="true"
            className={`text-6xl sm:text-8xl font-light leading-none select-none ${styles.num}`}
          >
            {stepNumber}
          </span>
        </div>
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

  const configCards = Array.isArray(config.about?.cards) ? config.about.cards : [];
  const defaultServices = [
    {
      title: "Wholesale Trade & Distribution",
      description:
        "Engaging in wholesale trade and distribution of clinical skincare, beauty, and consumer goods with authorized brand and supplier partners.",
      badge: "Amazon FBA Wholesale",
    },
    {
      title: "Product Sourcing & General Trading",
      description:
        "Product sourcing, import, export, and general trading of consumer goods across verified Amazon FBA wholesale supply channels.",
      badge: "Amazon FBA Wholesale",
    },
    {
      title: "E-Commerce & Amazon FBA Retail",
      description:
        "Operating e-commerce and retail sales on Amazon under the Amazon FBA Wholesale model using inventory sourced directly from authorized brands.",
      badge: "Amazon FBA Wholesale",
    },
    {
      title: "Private Label & Brand Growth",
      description:
        "Building and managing curated consumer product branding alongside our Amazon FBA wholesale trade, import, and export operations.",
      badge: "Amazon FBA Wholesale",
    },
  ];

  const variants: Array<"stone" | "crimson" | "blush" | "dark"> = [
    "stone",
    "crimson",
    "blush",
    "dark",
  ];

  const cards = (configCards.length > 0 ? configCards : defaultServices).map((item, idx) => ({
    title: item.title || defaultServices[idx % defaultServices.length].title,
    description: item.description || defaultServices[idx % defaultServices.length].description,
    badge: item.badge || "Amazon FBA Wholesale",
    variant: variants[idx % variants.length],
  }));

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16"
    >
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9B0F23] block mb-1.5">
          {config.about?.servicesEyebrow || "Scope of Operations"}
        </span>
        <h2 className="text-2xl sm:text-4xl font-semibold text-[#141414] tracking-tight">
          {config.about?.servicesHeading || "Our Services"}
        </h2>
        <p className="text-xs sm:text-sm text-[#5C5958] mt-2">
          {config.about?.b2bNote ||
            "Wholesale trade, authorized brand sourcing, and Amazon FBA distribution across verified supply channels."}
        </p>
      </div>

      <div className="relative flex w-full flex-col items-center gap-[6vh] sm:gap-[8vh] pb-[4vh]">
        {cards.map((card, idx) => {
          const targetScale = Math.max(0.86, 1 - (cards.length - idx) * 0.03);
          const start = idx / cards.length;
          return (
            <StickyCard_003
              key={idx}
              index={idx}
              total={cards.length}
              title={card.title}
              description={card.description}
              badge={card.badge}
              variant={card.variant}
              href="/#contact"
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
