"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Logo from "./Logo";

const NAV_LINKS = [
  { href: "/products", label: "Catalog" },
  { href: "/#mission", label: "About Us" },
  { href: "/#featured", label: "Bestsellers" },
  { href: "/#services", label: "Services" },
  { href: "/#faqs", label: "FAQs" },
];

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full max-w-[1380px] mx-auto px-3.5 sm:px-8 lg:px-12 pt-3.5 pb-3.5 flex items-center justify-between gap-2 sm:gap-3 relative z-40">
      <Link href="/" className="min-w-0 flex-shrink">
        <Logo variant="dark" />
      </Link>

      {/* Center Clean Navigation Pill */}
      <nav className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F3F2F0] border border-[#141414]/8 text-[#141414] text-xs font-medium">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-4 py-1.5 rounded-full hover:bg-[#9B0F23] hover:text-white transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCartOpen(true)}
          className="relative px-3 sm:px-3.5 py-2 rounded-full bg-[#F3F2F0] hover:bg-white text-[#141414] text-xs font-medium border border-[#141414]/10 transition-colors flex items-center gap-1.5"
          aria-label="Inquiry List"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Bag</span>
          {cartCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#9B0F23] text-white text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </motion.button>

        <Link
          href="/#contact"
          className="hidden sm:inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full bg-[#0F0F10] hover:bg-[#9B0F23] text-white text-xs font-medium tracking-wide transition-colors shadow-sm"
        >
          <span>Contact Us</span>
          <span className="w-6 h-6 rounded-full bg-white text-[#0F0F10] flex items-center justify-center">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden w-9 h-9 rounded-full bg-[#F3F2F0] border border-[#141414]/10 flex items-center justify-center text-[#141414]"
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </motion.button>
      </div>

      {/* Animated Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-black/35 backdrop-blur-[2px] z-40"
            />
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="md:hidden fixed inset-x-3.5 top-16 z-50 p-4 rounded-3xl bg-white border border-[#141414]/10 shadow-2xl flex flex-col gap-1 text-sm font-medium text-[#141414]"
            >
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-2xl hover:bg-[#F3F2F0] transition-colors"
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-2xl hover:bg-[#F3F2F0] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 py-3.5 rounded-full bg-[#9B0F23] text-white text-center text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
