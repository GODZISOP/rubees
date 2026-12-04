import type { Metadata } from "next";
import "./globals.css";
import { SiteConfigProvider } from "@/context/SiteConfigContext";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";

export const metadata: Metadata = {
  title: "AKR RUBIS LLC | Amazon FBA Wholesale & Brand Distribution",
  description:
    "AKR RUBIS LLC — Wholesale trade, authorized brand sourcing, and Amazon FBA distribution across all major consumer categories.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen m-0 p-0 overflow-x-hidden bg-[#FAF9F7] text-[#141414] selection:bg-[#9B0F23] selection:text-white">
        <SiteConfigProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <ProductDetailModal />
          </CartProvider>
        </SiteConfigProvider>
      </body>
    </html>
  );
}
