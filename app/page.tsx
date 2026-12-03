"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ProductShowcaseSection, { CatalogProduct } from "@/components/ProductShowcaseSection";
import ServicesSection from "@/components/ServicesSection";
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
  const allProducts: CatalogProduct[] = Array.isArray(config.products) ? config.products : [];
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
      {/* Top Navbar */}
      <Navbar />

      {/* SECTION 1: TOP SPLIT BENTO HERO (Crimson Card + Close-Up Beauty Portrait) */}
      <section className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pt-2 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Left: Deep Crimson Editorial Card */}
          <div className="lg:col-span-6 rounded-3xl bg-[#9B0F23] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between min-h-[380px] sm:min-h-[480px] relative overflow-hidden">
            <div className="flex items-center justify-between gap-3">
              <span className="px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-medium tracking-wide uppercase">
                {config.eyebrowStandard || `${companyName} • Luxury Skincare`}
              </span>
            </div>

            <div className="my-auto py-8 text-center sm:text-left">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-normal tracking-tight leading-[1.08]">
                {config.heroTitle || "Preserving Your Uniqueness"}
              </h1>
              <p className="mt-4 text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
                {config.heroSubtitle ||
                  "We curate the finest global skincare and clinical beauty brands, combining wholesale trade, authorized sourcing, and retail excellence."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full bg-[#0F0F10] hover:bg-white hover:text-[#0F0F10] text-white text-xs font-medium transition-colors"
              >
                <span>Explore Catalog</span>
                <span className="w-6 h-6 rounded-full bg-white text-[#0F0F10] flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-medium transition-colors"
              >
                Wholesale Inquiry
              </Link>
            </div>
          </div>

          {/* Right: Macro Beauty Portrait with Floating Annotations */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden bg-[#E9E4E0] min-h-[380px] sm:min-h-[480px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={config.heroImage || "/images/hero-beauty.jpg"}
              alt={companyName}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

            {/* Subtle Floating Callout Pills matching Screenshot 1 */}
            <div className="hidden sm:flex absolute top-8 right-8 items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[#141414] text-[11px] font-medium shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#9B0F23]" />
              <span>{heroTags[0]}</span>
            </div>
            <div className="hidden sm:flex absolute top-1/2 left-8 items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[#141414] text-[11px] font-medium shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#9B0F23]" />
              <span>{heroTags[1]}</span>
            </div>
            <div className="absolute bottom-6 right-6 flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F10]/85 backdrop-blur-md text-white text-[11px] font-medium shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#E8A0AA]" />
              <span>{heroTags[2]}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CENTERED PRODUCT SPOTLIGHT BENTO */}
      <Reveal className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-4">
        <div className="rounded-3xl bg-[#F3F2F0] border border-[#141414]/6 px-6 sm:px-12 py-12 sm:py-16 text-center flex flex-col items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full max-w-5xl">
            <div className="lg:col-span-4 lg:text-right">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#141414] tracking-tight leading-tight">
                {spotlightHeading.split(" ").slice(0, 4).join(" ")}
              </h2>
            </div>

            <div className="lg:col-span-4 flex justify-center">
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

            <div className="lg:col-span-4 lg:text-left">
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
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {categoryCards.map((cat, idx) => (
              <Link
                key={idx}
                href={cat.href}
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
        <div id="mission" className="relative max-w-4xl mx-auto text-center py-6">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
            <span className="px-3.5 py-1.5 rounded-full bg-[#F3F2F0] border border-[#141414]/10 text-[#9B0F23] text-[11px] font-semibold">
              Global Bestsellers
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#9B0F23] text-white text-[11px] font-semibold">
              My Routine
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-normal text-[#141414] tracking-tight leading-[1.3]">
            {config.about?.mission ||
              "We have selected the best global brands and learned to combine them so that they perfectly suit your specific skin type, solving targeted tasks."}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="px-3.5 py-1.5 rounded-full bg-[#9B0F23] text-white text-[11px] font-semibold">
              PRO CARE
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#F3F2F0] border border-[#141414]/10 text-[#141414] text-[11px] font-semibold">
              Cosmetologists&apos; Choice
            </span>
          </div>
        </div>
      </Reveal>

      {/* SECTION 5: GLOBAL BESTSELLERS / FEATURED PRODUCTS */}
      <Reveal>
        <ProductShowcaseSection />
      </Reveal>

      {/* SECTION 6: OUR SERVICES */}
      <Reveal>
        <ServicesSection />
      </Reveal>

      {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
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
