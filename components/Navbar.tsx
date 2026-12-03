"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Logo from "./Logo";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full max-w-[1380px] mx-auto px-3.5 sm:px-8 lg:px-12 pt-4 pb-3.5 flex items-center justify-between gap-3 relative z-30">
      <Link href="/" className="min-w-0 flex-shrink">
        <Logo variant="dark" />
      </Link>

      {/* Center Clean Navigation Pill */}
      <nav className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F3F2F0] border border-[#141414]/8 text-[#141414] text-xs font-medium">
        <Link
          href="/products"
          className="px-4 py-1.5 rounded-full hover:bg-[#9B0F23] hover:text-white transition-colors"
        >
          Catalog
        </Link>
        <Link
          href="/#mission"
          className="px-4 py-1.5 rounded-full hover:bg-[#9B0F23] hover:text-white transition-colors"
        >
          About Us
        </Link>
        <Link
          href="/#featured"
          className="px-4 py-1.5 rounded-full hover:bg-[#9B0F23] hover:text-white transition-colors"
        >
          Bestsellers
        </Link>
        <Link
          href="/#services"
          className="px-4 py-1.5 rounded-full hover:bg-[#9B0F23] hover:text-white transition-colors"
        >
          Services
        </Link>
        <Link
          href="/#faqs"
          className="px-4 py-1.5 rounded-full hover:bg-[#9B0F23] hover:text-white transition-colors"
        >
          FAQs
        </Link>
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative px-3.5 py-2 rounded-full bg-[#F3F2F0] hover:bg-white text-[#141414] text-xs font-medium border border-[#141414]/10 transition-colors flex items-center gap-1.5"
          aria-label="Inquiry List"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Bag</span>
          {cartCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#9B0F23] text-white text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        <Link
          href="/#contact"
          className="hidden sm:inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-[#0F0F10] hover:bg-[#9B0F23] text-white text-xs font-medium tracking-wide transition-colors shadow-sm"
        >
          <span>Contact Us</span>
          <span className="w-6 h-6 rounded-full bg-white text-[#0F0F10] flex items-center justify-center">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden w-9 h-9 rounded-full bg-[#F3F2F0] border border-[#141414]/10 flex items-center justify-center text-[#141414]"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-3.5 top-16 z-50 p-4 rounded-3xl bg-white border border-[#141414]/10 shadow-2xl flex flex-col gap-1.5 text-sm font-medium text-[#141414]">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-[#F3F2F0]">
            Home
          </Link>
          <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-[#F3F2F0]">
            Catalog
          </Link>
          <Link href="/#mission" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-[#F3F2F0]">
            About Us
          </Link>
          <Link href="/#services" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-[#F3F2F0]">
            Services
          </Link>
          <Link href="/#faqs" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-[#F3F2F0]">
            FAQs
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 py-3 rounded-full bg-[#9B0F23] text-white text-center text-xs font-semibold"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
