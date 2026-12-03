export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "skin" | "body" | "hair" | "sets";
  wholesalePrice: number;
  msrp: number;
  asin: string;
  upc: string;
  moq: number; // Case pack minimum
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  inStock: boolean;
  fbaReady: boolean;
  ungatingGuaranteed: boolean;
  specs: {
    size: string;
    caseWeight: string;
    unitsPerCase: number;
    shelfLife: string;
  };
}

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Exfoliating Botanical Body Polish & Scrub",
    brand: "bare.",
    category: "body",
    wholesalePrice: 8.5,
    msrp: 28.0,
    asin: "B09X7K2M1L",
    upc: "850021482910",
    moq: 24,
    rating: 4.9,
    reviewsCount: 1420,
    image: "/products/scrub-open.jpg",
    description: "Finely milled walnut shell with organic cold-pressed jojoba and vitamin E. High-velocity Amazon beauty best-seller with 69% profit margin.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "280g / 9.8 oz",
      caseWeight: "16.8 lbs",
      unitsPerCase: 24,
      shelfLife: "36 Months",
    },
  },
  {
    id: "prod-2",
    name: "Niacinamide 10% + Zinc Botanical Radiance Serum",
    brand: "Sage",
    category: "skin",
    wholesalePrice: 6.2,
    msrp: 22.0,
    asin: "B08Z1N4P7Q",
    upc: "850021482927",
    moq: 36,
    rating: 4.8,
    reviewsCount: 2890,
    image: "/products/cat-skin.jpg",
    description: "Clinically proven brightening serum designed for daily barrier protection. Packaged in UV-protective amber glass dropper bottles.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "50ml / 1.7 fl oz",
      caseWeight: "12.4 lbs",
      unitsPerCase: 36,
      shelfLife: "24 Months",
    },
  },
  {
    id: "prod-3",
    name: "Deep Hydration Ceramide Whipped Soufflé Cream",
    brand: "Sage",
    category: "body",
    wholesalePrice: 9.8,
    msrp: 32.0,
    asin: "B09L5T8V2X",
    upc: "850021482934",
    moq: 24,
    rating: 4.9,
    reviewsCount: 1750,
    image: "/products/cat-body.jpg",
    description: "Multi-ceramide lipid repair complex for 72-hour moisture lock. Ranked #1 in luxury body creams on Amazon US.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "200ml / 6.7 fl oz",
      caseWeight: "14.2 lbs",
      unitsPerCase: 24,
      shelfLife: "30 Months",
    },
  },
  {
    id: "prod-4",
    name: "Nourishing Rosemary & Biotin Hair Density Elixir",
    brand: "bare.",
    category: "hair",
    wholesalePrice: 7.4,
    msrp: 24.5,
    asin: "B08V3C6K9M",
    upc: "850021482941",
    moq: 30,
    rating: 4.7,
    reviewsCount: 3410,
    image: "/products/cat-hair.jpg",
    description: "Lightweight scalp stimulating formula with organic peppermint, biotin, and pure rosemary oil. Top 100 hair care ASIN.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "100ml / 3.4 fl oz",
      caseWeight: "13.5 lbs",
      unitsPerCase: 30,
      shelfLife: "36 Months",
    },
  },
  {
    id: "prod-5",
    name: "Ultimate 4-Step Barrier Restoration Gift Box Set",
    brand: "Sage Luxe",
    category: "sets",
    wholesalePrice: 24.0,
    msrp: 75.0,
    asin: "B0BN4G8J1P",
    upc: "850021482958",
    moq: 12,
    rating: 5.0,
    reviewsCount: 890,
    image: "/products/cat-sets.jpg",
    description: "Luxury embossed rigid gift box containing Cleanser, Serum, Cream, and Gua Sha stone. High holiday sales velocity.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "4-Piece Set",
      caseWeight: "18.0 lbs",
      unitsPerCase: 12,
      shelfLife: "24 Months",
    },
  },
  {
    id: "prod-6",
    name: "Whipped Amber Botanical Soufflé Jar",
    brand: "bare.",
    category: "body",
    wholesalePrice: 11.0,
    msrp: 34.0,
    asin: "B0C1M9P3K8",
    upc: "850021482965",
    moq: 20,
    rating: 4.9,
    reviewsCount: 1120,
    image: "/products/scrub-hero.jpg",
    description: "Raw shea butter infused with cold-pressed rosehip and squalane in an amber glass jar with matte gold lid.",
    inStock: true,
    fbaReady: true,
    ungatingGuaranteed: true,
    specs: {
      size: "250g / 8.8 oz",
      caseWeight: "15.0 lbs",
      unitsPerCase: 20,
      shelfLife: "30 Months",
    },
  },
];
