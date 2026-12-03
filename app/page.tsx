"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import CinematicMotion from "@/components/CinematicMotion";
import StickyCardsShowcase from "@/components/v1/skiper34";
import FolderPocketSection from "@/components/FolderPocketSection";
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
  const router = useRouter();
  const [isAdminHash, setIsAdminHash] = useState(false);
  const [selectedHeroCategory, setSelectedHeroCategory] = useState("All");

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
  const heroCategories = useMemo(() => {
    const set = new Set<string>();
    allProducts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [allProducts]);
  const heroFeatured = allProducts.find((p) => p.featured) || allProducts[0];
  const heroProductHref = heroFeatured
    ? `/products/${encodeURIComponent(heroFeatured.id)}`
    : "/products";

  const categoryCards = [
    {
      label: config.categoryCards?.[0]?.label || "Face",
      image: config.categoryCards?.[0]?.image || "/images/cat-face.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[1]?.label || "Body",
      image: config.categoryCards?.[1]?.image || "/images/cat-body.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[2]?.label || "Hair",
      image: config.categoryCards?.[2]?.image || "/images/cat-hair.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[3]?.label || "Serums",
      image: config.categoryCards?.[3]?.image || "/images/safe-hands-serum.jpg",
      href: "/products",
    },
  ];

  const heroTags = [
    config.heroCards?.[0]?.title || "Deep Hydration",
    config.heroCards?.[1]?.title || "Pro Care",
    config.heroCards?.[2]?.title || "Global Bestsellers",
  ];

  const spotlightHeading =
    config.about?.heading || "Your Path to Perfection Doesn't End in the Office";

  return (
    <div className="w-full min-h-screen bg-[#FAF9F7] text-[#141414] pb-20 lg:pb-0">
      <CinematicMotion />
      {/* Top Navbar */}
      <Navbar />

      {/* SECTION 1: FULL-BLEED CORAL-CRIMSON GRADIENT HERO (No side gaps) */}
      <section className="w-full pb-6">
        <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#F25C54] via-[#D92638] to-[#9B0F23] text-white py-10 sm:py-14 lg:py-16">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Column: Eyebrow, Bold Headline, Subtitle, Category Bar, Happy Customers, Partner CTA */}
            <div className="lg:col-span-6 relative z-10 flex flex-col items-start">
              <span data-gsap-hero-item className="text-xs sm:text-sm font-medium text-white/90 tracking-wide mb-3">
                {config.eyebrowStandard || `Exclusive Wholesale & Skincare • ${companyName}`}
              </span>

              <h1 data-gsap-hero-item className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-white">
                {config.heroTitle || "Preserving Your Uniqueness"}
              </h1>

              <p data-gsap-hero-item className="mt-4 text-xs sm:text-sm text-white/90 max-w-md leading-relaxed">
                {config.heroSubtitle ||
                  "Curated global skincare and clinical beauty brands, combining authorized sourcing and retail excellence."}
              </p>

              {/* Frosted Category Selector + White Shop Now Pill */}
              <div data-gsap-hero-item className="mt-6 w-full max-w-md p-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-between gap-2">
                <div className="relative flex-1 min-w-0">
                  <select
                    aria-label="Select Category"
                    value={selectedHeroCategory}
                    onChange={(e) => setSelectedHeroCategory(e.target.value)}
                    className="w-full appearance-none bg-transparent text-white text-xs sm:text-sm font-medium pl-4 pr-8 py-2.5 focus:outline-none cursor-pointer"
                  >
                    {heroCategories.map((cat) => (
                      <option key={cat} value={cat} className="text-[#141414] bg-white">
                        {cat === "All" ? "Select Category" : cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-white/85 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const query =
                      selectedHeroCategory && selectedHeroCategory !== "All"
                        ? `?category=${encodeURIComponent(selectedHeroCategory)}`
                        : "";
                    router.push(`/products${query}`);
                  }}
                  className="px-5 py-2.5 rounded-full bg-white hover:bg-[#FAF9F7] text-[#141414] text-xs font-semibold tracking-wide transition-colors shadow-sm flex-shrink-0"
                >
                  Shop Now
                </button>
              </div>

              {/* Happy Customers Trust Card */}
              <div data-gsap-hero-item className="mt-6 inline-flex flex-col items-center sm:items-start p-4 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20">
                <div className="flex items-center -space-x-2.5 mb-2">
                  {[
                    categoryCards[0].image,
                    categoryCards[1].image,
                    categoryCards[2].image,
                  ].map((imgSrc, idx) => (
                    <div
                      key={idx}
                      className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm bg-white"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgSrc}
                        alt="Customer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-semibold text-white">
                  {heroTags[2] || "Our Happy Customers"}
                </span>
                <div className="flex items-center gap-1 mt-1 text-[11px] text-white/90">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span className="font-semibold">4.9</span>
                  <span className="text-white/75">(Authorized B2B &amp; Retail)</span>
                </div>
              </div>

              {/* Bottom Partner Row */}
              <div data-gsap-hero-item className="mt-6 flex items-center gap-3 text-xs">
                <span className="text-white/85">Wholesale Partner?</span>
                <Link
                  href="/#contact"
                  className="px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/25 text-white font-medium transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Right Column: Circular Halo + Framed Beauty Portrait */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[320px] sm:min-h-[420px]">
              {/* Soft Translucent Circle Halo */}
              <div data-gsap-hero-portrait className="w-[290px] h-[290px] sm:w-[410px] sm:h-[410px] rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white/30 bg-[#9B0F23]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.heroImage || "/images/hero-beauty.jpg"}
                    alt={companyName}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Subtle Floating Pill */}
              <div data-gsap-float className="hidden sm:flex absolute bottom-4 right-4 items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F10]/85 backdrop-blur-md text-white text-[11px] font-medium shadow-lg">
                <span className="w-2 h-2 rounded-full bg-[#E8A0AA]" />
                <span>{heroTags[0]} • {heroTags[1]}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CENTERED PRODUCT SPOTLIGHT BENTO */}
      <Reveal className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-4">
        <div data-gsap-spotlight className="rounded-3xl bg-[#F3F2F0] border border-[#141414]/6 px-6 sm:px-12 py-12 sm:py-16 text-center flex flex-col items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full max-w-5xl">
            <div data-gsap-spotlight-left className="lg:col-span-4 lg:text-right">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#141414] tracking-tight leading-tight">
                {spotlightHeading.split(" ").slice(0, 4).join(" ")}
              </h2>
            </div>

            <div data-gsap-spotlight-bottle className="lg:col-span-4 flex justify-center">
              <Link
                href={heroProductHref}
                className="relative w-44 sm:w-52 aspect-[3/4] rounded-3xl overflow-hidden bg-white shadow-md hover:scale-[1.03] transition-transform duration-300"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={config.bannerImage || "/images/spotlight-serum.jpg"}
                  alt={config.about?.bannerTitle || "Ruby Glow Active Serum"}
                  className="w-full h-full object-cover object-center"
                />
              </Link>
            </div>

            <div data-gsap-spotlight-right className="lg:col-span-4 lg:text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#141414] tracking-tight leading-tight">
                {spotlightHeading.split(" ").slice(4).join(" ") || "Doesn't End in the Office"}
              </h2>
            </div>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-[#5C5958] max-w-xl leading-relaxed">
            {config.about?.sourcingNote ||
              "Your daily home care is the foundation upon which lasting skin health is built. We curate an optimal selection of active formulations for 24/7 care."}
          </p>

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
              {config.about?.bannerEyebrow || "Your Beauty in Safe Hands"}
            </h2>

            <Link
              href={heroProductHref}
              className="my-7 relative w-40 sm:w-48 aspect-square rounded-3xl overflow-hidden bg-white shadow-sm hover:scale-105 transition-transform duration-300"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={config.faqSection?.image || "/images/safe-hands-serum.jpg"}
                alt={config.about?.bannerTitle || "Ruby Glow Serum"}
                className="w-full h-full object-cover object-center"
              />
            </Link>

            <p className="text-xs sm:text-sm text-[#5C5958] max-w-sm leading-relaxed">
              {config.about?.b2bNote ||
                "We select the ideal combination of active ingredients for every skin goal—from deep hydration to targeted renewal, ensuring continuous care."}
            </p>
          </div>
        </div>
      </Reveal>

      {/* SECTION 4: EDITORIAL STATEMENT WITH FLOATING PILLS */}
      <Reveal className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div id="mission" data-gsap-mission className="relative max-w-4xl mx-auto text-center py-6">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
            <span data-gsap-pill className="px-3.5 py-1.5 rounded-full bg-[#F3F2F0] border border-[#141414]/10 text-[#9B0F23] text-[11px] font-semibold">
              Global Bestsellers
            </span>
            <span data-gsap-pill className="px-3.5 py-1.5 rounded-full bg-[#9B0F23] text-white text-[11px] font-semibold">
              My Routine
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-normal text-[#141414] tracking-tight leading-[1.3]">
            {config.about?.mission ||
              "We have selected the best global brands and learned to combine them so that they perfectly suit your specific skin type, solving targeted tasks."}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span data-gsap-pill className="px-3.5 py-1.5 rounded-full bg-[#9B0F23] text-white text-[11px] font-semibold">
              PRO CARE
            </span>
            <span data-gsap-pill className="px-3.5 py-1.5 rounded-full bg-[#F3F2F0] border border-[#141414]/10 text-[#141414] text-[11px] font-semibold">
              Cosmetologists&apos; Choice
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
