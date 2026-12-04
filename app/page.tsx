"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import CinematicMotion from "@/components/CinematicMotion";
import StickyCardsShowcase from "@/components/v1/skiper34";
import FolderPocketSection from "@/components/FolderPocketSection";
import { MultiDirectionSlideText } from "@/components/eldoraui/multi-direction-slide-text";
import ScrollHighlightText from "@/components/ScrollHighlightText";
import ProductShowcaseSection, { CatalogProduct } from "@/components/ProductShowcaseSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MobileQuickBar from "@/components/MobileQuickBar";
import AdminPanel from "@/admin/AdminPanel";
import { useSiteConfig } from "@/context/SiteConfigContext";

function checkIsAdminHashOrQuery() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.toLowerCase();
  return hash.startsWith("#admin") || hash.startsWith("#/admin") || params.has("admin");
}

export default function Home() {
  const { config, refresh } = useSiteConfig();
  const [isAdminHash, setIsAdminHash] = useState(false);

  useEffect(() => {
    setIsAdminHash(checkIsAdminHashOrQuery());
    const onRoute = () => setIsAdminHash(checkIsAdminHashOrQuery());
    window.addEventListener("hashchange", onRoute);
    window.addEventListener("popstate", onRoute);
    return () => {
      window.removeEventListener("hashchange", onRoute);
      window.removeEventListener("popstate", onRoute);
    };
  }, []);

  if (isAdminHash) {
    return (
      <AdminPanel
        onExitAdmin={(targetSlug?: string) => {
          const nextUrl = targetSlug ? `/?site=${encodeURIComponent(targetSlug)}` : "/";
          window.history.pushState({}, "", nextUrl);
          setIsAdminHash(false);
          refresh();
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  const companyName = config.companyName || "AKR RUBIS LLC";
  const allProducts: CatalogProduct[] = useMemo(
    () => (Array.isArray(config.products) ? config.products : []),
    [config.products]
  );
  const heroFeatured = allProducts.find((p) => p.featured) || allProducts[0];
  const heroProductHref = heroFeatured
    ? `/products/${encodeURIComponent(heroFeatured.id)}`
    : "/products";

  const categoryCards = [
    {
      label: config.categoryCards?.[0]?.label || "Home & Kitchen",
      image: config.categoryCards?.[0]?.image || "/images/prod-tumbler.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[1]?.label || "Electronics",
      image: config.categoryCards?.[1]?.image || "/images/prod-earbuds.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[2]?.label || "Personal Care",
      image: config.categoryCards?.[2]?.image || "/images/prod-serum.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[3]?.label || "Home & Wellness",
      image: config.categoryCards?.[3]?.image || "/images/prod-diffuser.jpg",
      href: "/products",
    },
  ];

  const heroTags = [
    config.heroCards?.[0]?.title || "Wholesale Trade",
    config.heroCards?.[1]?.title || "Amazon FBA",
    config.heroCards?.[2]?.title || "Authorized Brands",
  ];

  const spotlightHeading =
    config.about?.heading || "Your Brand Growth Doesn't Stop at Sourcing";

  return (
    <div className="w-full min-h-screen bg-[#FAF9F7] text-[#141414] pb-20 lg:pb-0">
      <CinematicMotion />
      {/* Top Navbar */}
      <Navbar />

      {/* SECTION 1: FULL-BLEED EDITORIAL HERO WITH FLOATING SERVICE PILLS */}
      <section className="w-full pb-6">
        <div className="relative w-full min-h-[580px] sm:min-h-[680px] lg:min-h-[740px] overflow-hidden bg-[#141414] text-white flex flex-col justify-end pb-12 sm:pb-16 lg:pb-20 pt-24">
          {/* Full-Bleed Portrait Background */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={config.heroImage || "/images/hero-wholesale.jpg"}
            alt={companyName}
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
          />

          {/* Crimson + Charcoal Atmospheric Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/35 via-[#9B0F23]/25 to-[#0F0F10]/88" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#9B0F23]/45 via-transparent to-transparent" />

          {/* Floating Glassmorphic Service Pills (Desktop Organic Positions) */}
          <div className="hidden md:block absolute inset-0 max-w-[1200px] mx-auto pointer-events-none">
            <div
              data-gsap-float
              className="absolute top-[24%] left-[12%] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium shadow-lg"
            >
              <span className="w-4 h-4 rounded-full bg-[#F25C54] flex items-center justify-center text-[9px] font-bold">
                ↗
              </span>
              <span>{heroTags[0]}</span>
            </div>

            <div
              data-gsap-float
              className="absolute top-[28%] right-[14%] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium shadow-lg"
            >
              <span className="w-4 h-4 rounded-full bg-[#9B0F23] flex items-center justify-center text-[9px] font-bold">
                ↗
              </span>
              <span>Amazon FBA Wholesale</span>
            </div>

            <div
              data-gsap-float
              className="absolute bottom-[30%] left-[6%] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium shadow-lg"
            >
              <span className="w-4 h-4 rounded-full bg-white text-[#9B0F23] flex items-center justify-center text-[9px] font-bold">
                ↗
              </span>
              <span>{heroTags[1]}</span>
            </div>

            <div
              data-gsap-float
              className="absolute bottom-[32%] right-[6%] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium shadow-lg"
            >
              <span className="w-4 h-4 rounded-full bg-[#E8A0AA] text-[#141414] flex items-center justify-center text-[9px] font-bold">
                ↗
              </span>
              <span>Authorized Sourcing</span>
            </div>

            <div
              data-gsap-float
              className="absolute bottom-[14%] right-[16%] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium shadow-lg"
            >
              <span className="w-4 h-4 rounded-full bg-[#F25C54] flex items-center justify-center text-[9px] font-bold">
                ↗
              </span>
              <span>{heroTags[2]}</span>
            </div>
          </div>

          {/* Centered Editorial Headline + Subtitle + Dual Pill CTAs */}
          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8 text-center flex flex-col items-center">
            {/* Mobile Pill Strip */}
            <div data-gsap-hero-item className="flex md:hidden flex-wrap items-center justify-center gap-2 mb-5">
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-medium">
                {heroTags[0]}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-medium">
                Amazon FBA Wholesale
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-medium">
                {heroTags[2]}
              </span>
            </div>

            <h1
              data-gsap-hero-item
              className="text-4xl sm:text-5xl lg:text-[3.75rem] font-normal tracking-tight leading-[1.08] text-white"
            >
              {config.heroTitle || "Authorized Brand Wholesale"}
            </h1>

            <p
              data-gsap-hero-item
              className="mt-4 text-xs sm:text-base text-white/85 max-w-xl leading-relaxed"
            >
              {config.heroSubtitle ||
                "We partner directly with authorized brands, manufacturers, and verified distributors across all consumer categories for Amazon FBA wholesale and retail growth."}
            </p>

            {/* Dual Centered Action Pills */}
            <div data-gsap-hero-item className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/products"
                className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Explore Catalog
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9B0F23] hover:bg-[#D92638] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-lg"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CENTERED PRODUCT SPOTLIGHT BENTO (MultiDirectionSlideText) */}
      <Reveal className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-4">
        <div data-gsap-spotlight className="rounded-3xl bg-[#F3F2F0] border border-[#141414]/6 px-6 sm:px-12 py-12 sm:py-16 text-center flex flex-col items-center">
          <MultiDirectionSlideText
            textLeft={spotlightHeading.split(" ").slice(0, 4).join(" ")}
            textRight={
              spotlightHeading.split(" ").slice(4).join(" ") || "Doesn't End in the Office"
            }
            centerSlot={
              <div data-gsap-spotlight-bottle className="flex justify-center">
                <Link
                  href={heroProductHref}
                  className="relative w-44 sm:w-52 aspect-[3/4] rounded-3xl overflow-hidden bg-white shadow-md hover:scale-[1.03] transition-transform duration-300"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.bannerImage || "/images/prod-tumbler.jpg"}
                    alt={config.about?.bannerTitle || "Retail-Ready Case Packs"}
                    className="w-full h-full object-cover object-center"
                  />
                </Link>
              </div>
            }
          />

          <ScrollHighlightText
            className="mt-8 max-w-3xl mx-auto"
            text={
              config.about?.sourcingNote ||
              "Your daily home care is the foundation upon which lasting skin health is built. We curate an optimal selection of active formulations for 24/7 care."
            }
          />

          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full bg-[#0F0F10] hover:bg-[#9B0F23] text-white text-xs font-medium transition-colors"
          >
            <span>{config.about?.ctaButton || "Explore Catalog"}</span>
            <span className="w-6 h-6 rounded-full bg-white text-[#0F0F10] flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </Reveal>

      {/* SECTION 3: 2x2 PORTRAIT COLLAGE + "YOUR BEAUTY IN SAFE HANDS" */}
      <Reveal className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Left 2x2 Category / Brand Portrait Collage */}
          <div data-gsap-stagger-group className="lg:col-span-6 grid grid-cols-2 gap-4">
            {categoryCards.map((cat, idx) => (
              <Link
                key={idx}
                href={cat.href}
                data-gsap-stagger-item
                className="group relative aspect-square rounded-3xl overflow-hidden bg-[#9B0F23]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 text-[#141414] text-[11px] font-semibold capitalize shadow-sm">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Right: "Your Beauty in Safe Hands" Stone Bento Card */}
          <div className="lg:col-span-6 rounded-3xl bg-[#F3F2F0] border border-[#141414]/6 p-8 sm:p-12 flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl sm:text-4xl font-normal text-[#141414] tracking-tight leading-tight max-w-xs">
              {config.about?.bannerEyebrow || "Your Brand in Safe Hands"}
            </h2>

            <Link
              href={heroProductHref}
              className="my-7 relative w-40 sm:w-48 aspect-square rounded-3xl overflow-hidden bg-white shadow-sm hover:scale-105 transition-transform duration-300"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={config.faqSection?.image || "/images/prod-diffuser.jpg"}
                alt={config.about?.bannerTitle || "Retail-Ready Case Packs"}
                className="w-full h-full object-cover object-center"
              />
            </Link>

            <p className="text-xs sm:text-sm text-[#5C5958] max-w-sm leading-relaxed">
              {config.about?.b2bNote ||
                "Direct wholesale trade, authorized brand sourcing, and Amazon FBA distribution across verified supply channels."}
            </p>
          </div>
        </div>
      </Reveal>

      {/* SECTION 4: EDITORIAL STATEMENT WITH FLOATING PILLS */}
      <Reveal className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div id="mission" data-gsap-mission className="relative max-w-4xl mx-auto text-center py-6">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
            <span data-gsap-pill className="px-3.5 py-1.5 rounded-full bg-[#F3F2F0] border border-[#141414]/10 text-[#9B0F23] text-[11px] font-semibold">
              Authorized Brands
            </span>
            <span data-gsap-pill className="px-3.5 py-1.5 rounded-full bg-[#9B0F23] text-white text-[11px] font-semibold">
              Amazon FBA
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-normal text-[#141414] tracking-tight leading-[1.3]">
            {config.about?.mission ||
              "We partner with trusted global brands across every major retail category—delivering compliant, high-velocity Amazon FBA wholesale distribution."}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span data-gsap-pill className="px-3.5 py-1.5 rounded-full bg-[#9B0F23] text-white text-[11px] font-semibold">
              ALL CATEGORIES
            </span>
            <span data-gsap-pill className="px-3.5 py-1.5 rounded-full bg-[#F3F2F0] border border-[#141414]/10 text-[#141414] text-[11px] font-semibold">
              Verified Distributors
            </span>
          </div>
        </div>
      </Reveal>

      {/* SECTION 4B: OUR SERVICES (Interactive Sticky Card Stack) */}
      <StickyCardsShowcase />

      {/* SECTION 4C: INTERACTIVE FOLDER POCKET CARDS */}
      <Reveal>
        <FolderPocketSection />
      </Reveal>

      {/* SECTION 5: GLOBAL BESTSELLERS / FEATURED PRODUCTS */}
      <Reveal>
        <ProductShowcaseSection />
      </Reveal>

      {/* SECTION 6: FREQUENTLY ASKED QUESTIONS */}
      <Reveal>
        <FaqSection />
      </Reveal>

      {/* SECTION 8: CONTACT US */}
      <Reveal>
        <ContactSection />
      </Reveal>

      {/* FOOTER */}
      <Footer />

      {/* MOBILE STICKY QUICK BAR */}
      <MobileQuickBar />
    </div>
  );
}
