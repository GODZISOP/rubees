"use client";

import React from "react";
import Link from "next/link";
import { useSiteConfig } from "@/context/SiteConfigContext";
import Logo from "./Logo";

export default function Footer() {
  const { config } = useSiteConfig();
  const companyName = config.companyName || "AKR RUBIS LLC";
  const ownerName = config.ownerFullName || config.ownerName || "AKR RUBIS Management";
  const email = config.email || "info@akrubisllc.com";
  const phone = config.phonePrimary || "+1 (555) 234-8910";
  const fullAddress =
    config.address?.full || "100 RUBIS PLAZA, SUITE 400, MIAMI, FL 33131";
  const jurisdiction = config.address?.jurisdiction || "Registered US LLC • Wholesale & E-Commerce";

  return (
    <footer className="w-full bg-[#0F0F10] text-[#FAF9F7] py-12 sm:py-16 px-4 sm:px-8 lg:px-12 mt-10">
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-6 space-y-4">
          <Logo variant="light" />
          <p className="text-xs sm:text-sm text-[#FAF9F7]/70 max-w-md leading-relaxed">
            {config.footer?.description ||
              "AKR RUBIS LLC engages in wholesale trade, authorized brand sourcing, e-commerce, and Amazon FBA distribution of quality consumer products across all major categories."}
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2 text-xs sm:text-sm">
          <span className="text-[11px] uppercase tracking-widest text-[#E8A0AA] font-semibold mb-1">
            Navigation
          </span>
          <Link href="/" className="text-[#FAF9F7]/85 hover:text-white transition-colors">Home</Link>
          <Link href="/products" className="text-[#FAF9F7]/85 hover:text-white transition-colors">Catalog</Link>
          <Link href="/#mission" className="text-[#FAF9F7]/85 hover:text-white transition-colors">Brand Mission</Link>
          <Link href="/#services" className="text-[#FAF9F7]/85 hover:text-white transition-colors">Services</Link>
          <Link href="/#faqs" className="text-[#FAF9F7]/85 hover:text-white transition-colors">FAQs</Link>
          <Link href="/#contact" className="text-[#FAF9F7]/85 hover:text-white transition-colors">Contact Us</Link>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2 text-xs sm:text-sm">
          <span className="text-[11px] uppercase tracking-widest text-[#E8A0AA] font-semibold mb-1">
            Contact &amp; Office
          </span>
          <span className="text-white font-medium">{ownerName}</span>
          <span className="text-[#FAF9F7]/85">{email}</span>
          <span className="text-[#FAF9F7]/85">{phone}</span>
          <span className="text-[#FAF9F7]/65 text-xs mt-1 leading-relaxed">
            {fullAddress}
          </span>
          <span className="text-[#FAF9F7]/50 text-[11px]">
            {jurisdiction}
          </span>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF9F7]/60">
        <span>&copy; {new Date().getFullYear()} {companyName}. All rights reserved.</span>
        <span>{email}</span>
      </div>
    </footer>
  );
}
