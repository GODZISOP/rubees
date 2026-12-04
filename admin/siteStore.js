"use client";

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';

export const DEFAULT_SITE_SLUG = 'akrrubisllc';

export const baseSiteConfig = {
  companyName: 'AKR RUBIS LLC',
  shortName: 'AKR RUBIS',
  legalName: 'AKR RUBIS LLC',
  tagline: 'Amazon FBA Wholesale & E-Commerce',
  heroTitle: 'Authorized Brand Wholesale',
  heroSubtitle: 'We partner directly with authorized brands, manufacturers, and verified distributors across all consumer categories for Amazon FBA wholesale and retail growth.',
  eyebrowStandard: 'AKR RUBIS LLC • Amazon FBA Wholesale',

  phonePrimary: '+1 (555) 234-8910',
  phonePrimaryTel: '+15552348910',
  phoneDirect: '+1 (555) 234-8910',
  phoneDirectTel: '+15552348910',
  whatsappNumber: '15552348910',
  whatsappDisplay: '+1 (555) 234-8910',
  email: 'info@akrubisllc.com',
  emailSecondary: '',
  website: 'www.akrubisllc.com',
  ownerFullName: 'AKR RUBIS Management',
  ownerName: 'AKR RUBIS Management',

  address: {
    line1: '100 RUBIS PLAZA, SUITE 400',
    line2: 'MIAMI, FL 33131',
    full: '100 RUBIS PLAZA, SUITE 400, MIAMI, FL 33131',
    cityStateZip: 'MIAMI, FL 33131',
    jurisdiction: 'Registered US LLC • Wholesale & E-Commerce',
  },
  hubs: {
    originText: 'Miami, FL 33131',
    dispatchNote: 'Purchasing inventory from authorized skincare brands and verified distributors for retail.',
  },

  about: {
    eyebrow: 'About Us',
    heading: 'Your Brand Growth Doesn\'t Stop at Sourcing',
    mission:
      'We partner with trusted global brands across every major retail category—delivering compliant, high-velocity Amazon FBA wholesale distribution.',
    sourcingNote:
      'AKR RUBIS LLC partners directly with authorized brands, manufacturers, and verified distributors across all consumer product categories to scale retail operations through the Amazon FBA Wholesale model.',
    b2bNote:
      'Direct wholesale trade, authorized brand sourcing, and Amazon FBA distribution across verified supply channels.',
    servicesEyebrow: 'Scope of Operations',
    servicesHeading: 'Our Services',
    cards: [
      {
        title: 'Wholesale Trade & Distribution',
        description:
          'Engaging in wholesale trade and distribution of consumer goods across all major categories with authorized brand and supplier partners.',
        badge: 'Amazon FBA Wholesale',
      },
      {
        title: 'Product Sourcing & General Trading',
        description:
          'Product sourcing, import, export, and general trading of retail-ready goods across verified Amazon FBA wholesale supply channels.',
        badge: 'Amazon FBA Wholesale',
      },
      {
        title: 'E-Commerce & Amazon FBA Retail',
        description:
          'Operating e-commerce and retail sales on Amazon under the Amazon FBA Wholesale model using inventory sourced directly from authorized brands.',
        badge: 'Amazon FBA Wholesale',
      },
      {
        title: 'Brand Protection & Growth',
        description:
          'Supporting MAP compliance, clean listing presentation, and long-term brand growth alongside our wholesale trade and distribution operations.',
        badge: 'Amazon FBA Wholesale',
      },
    ],
    bannerEyebrow: 'Your Brand in Safe Hands',
    bannerTitle: 'Retail-Ready Case Packs',
    ctaButton: 'Explore Catalog',
  },

  heroImage: '/images/hero-wholesale.jpg',
  bannerImage: '/images/prod-tumbler.jpg',

  categoryCards: [
    { label: 'Home & Kitchen', image: '/images/prod-tumbler.jpg' },
    { label: 'Electronics', image: '/images/prod-earbuds.jpg' },
    { label: 'Personal Care', image: '/images/prod-serum.jpg' },
    { label: 'Home & Wellness', image: '/images/prod-diffuser.jpg' },
  ],

  faqSection: {
    eyebrow: 'Questions & Quality Standards',
    heading: 'Frequently Asked Questions',
    image: '/images/prod-diffuser.jpg',
    items: [
      {
        q: 'Are all products sourced from authorized brands & distributors?',
        a: 'Yes. AKR RUBIS LLC procures consumer goods across all major categories exclusively through authorized brand partners and verified wholesale distributors with full supply-chain documentation.',
      },
      {
        q: 'Do you supply retail-ready and Amazon FBA compliant inventory?',
        a: 'All products in our catalog—across home, kitchen, electronics, personal care, and wellness—are prepared to meet retail and Amazon FBA wholesale quality and packaging standards.',
      },
      {
        q: 'Can brands and suppliers partner for ongoing wholesale orders?',
        a: 'Yes. Alongside wholesale trade and distribution, AKR RUBIS LLC collaborates with brands on consistent bulk purchasing, MAP-compliant retail, and multi-channel expansion.',
      },
      {
        q: 'How can I request wholesale pricing or bulk case quantities?',
        a: 'Click any product to view its detail page, add items to your Inquiry Bag, or submit a direct inquiry through the contact form below. Our purchasing team responds promptly.',
      },
      {
        q: 'What product categories do you currently focus on?',
        a: 'We work across all high-demand consumer categories including Home & Kitchen, Consumer Electronics, Personal Care, Home & Wellness, and everyday retail essentials.',
      },
    ],
  },

  heroCards: [
    {
      title: 'Wholesale Trade',
      subtitle: 'All consumer categories',
    },
    {
      title: 'Amazon FBA',
      subtitle: 'Authorized brand sourcing',
    },
    {
      title: 'Global Bestsellers',
      subtitle: 'Verified supply chain',
    },
  ],

  contact: {
    sectionTag: 'B2B & SUPPLIER CONTACT',
    tagline:
      'Brands, suppliers, and authorized distributors can reach out below to connect with our wholesale purchasing team.',
    cardTitle: 'Official Entity',
    entitySubtitle: 'Amazon FBA Wholesale & Brand Distribution',
    scopeTitle: 'Core Business Scope',
    scopeSubtitle: 'Wholesale Trade, Authorized Sourcing & E-Commerce',
    formTitle: 'Brand & Distributor Inquiry Form',
    formSubtitle:
      'Brands, suppliers, and distributors can reach out below to connect with our purchasing team.',
    formSuccess:
      'Thank you for contacting AKR RUBIS LLC. Our team will review your inquiry and get back to you via email or phone.',
    labels: {
      email: 'Direct Email',
      phone: 'Direct Phone & WhatsApp',
      hub: 'Business Scope',
      whatsapp: 'WhatsApp Chat',
      management: 'Contact Person',
    },
  },

  footer: {
    description:
      'AKR RUBIS LLC engages in wholesale trade, authorized brand sourcing, e-commerce, and Amazon FBA distribution of quality consumer products across all major categories.',
    operationsLabel: 'AKR RUBIS LLC • Amazon FBA Wholesale Distribution',
    newsletterTagline: '',
    newsletterSuccess: '',
    copyrightSuffix: 'All rights reserved.',
    managedByLabel: 'AKR RUBIS LLC',
    websiteUrl: 'https://akrubisllc.com',
    domain: 'akrubisllc.com',
    socials: [
      { label: 'Facebook', url: '' },
      { label: 'Instagram', url: '' },
      { label: 'TikTok', url: '' },
    ],
    menu: [
      { label: 'Catalog', tab: 'products' },
      { label: 'About Us', tab: 'mission' },
      { label: 'Contact Us', tab: 'contact' },
    ],
  },

  testimonial: {
    quote: '',
    author: '',
  },

  currencySymbol: '$',
  logo: '',

  products: [
    {
      id: 'insulated-crimson-tumbler-40oz',
      name: '40oz Insulated Stainless Tumbler',
      category: 'Home & Kitchen',
      sku: 'AKR-HK-01',
      price: '18',
      description: 'Double-wall vacuum insulated 40oz stainless steel tumbler with handle and straw. Retail-ready Amazon FBA case pack.',
      image: '/images/prod-tumbler.jpg',
      featured: true,
    },
    {
      id: 'anc-wireless-studio-earbuds',
      name: 'ANC Wireless Studio Earbuds',
      category: 'Electronics',
      sku: 'AKR-EL-02',
      price: '34',
      description: 'Matte black active noise-cancelling Bluetooth earbuds with fast-charge case, UPC-labeled for wholesale distribution.',
      image: '/images/prod-earbuds.jpg',
      featured: true,
    },
    {
      id: 'vitamin-c-peptide-serum',
      name: 'Vitamin C + Peptide Facial Serum',
      category: 'Personal Care',
      sku: 'AKR-PC-03',
      price: '26',
      description: 'High-potency brightening botanical serum in UV-protective glass dropper bottle, sourced from authorized partners.',
      image: '/images/prod-serum.jpg',
      featured: true,
    },
    {
      id: 'ultrasonic-aromatherapy-diffuser',
      name: 'Ceramic Ultrasonic Oil Diffuser',
      category: 'Home & Wellness',
      sku: 'AKR-HW-04',
      price: '29',
      description: 'Matte ceramic and brushed wood ultrasonic mist diffuser with ambient glow for retail and wholesale fulfillment.',
      image: '/images/prod-diffuser.jpg',
      featured: true,
    },
  ],

  theme: {
    primaryNavy: '#9B0F23',
    secondaryTeal: '#0F0F10',
    accentTeal: '#9B0F23',
    accentHover: '#7A0B1B',
    accentGold: '#F3E8EA',
    bgLight: '#FAF9F7',
  },
};

const STORAGE_KEYS = {
  WEBSITES: 'cms_websites_v1',
  USERS: 'cms_admin_users_v1',
  SESSION: 'cms_admin_session_v1',
  SUPABASE_CREDS: 'cms_supabase_creds_v1',
};

const STORE_EVENT = 'cms-sites-updated';

export const DEFAULT_SUPER_ADMIN = {
  email: 'amazonfastservice1@gmail.com',
};

const LEGACY_DB_SUPER_ADMIN_EMAIL = 'admin@mmshahfaisalllc.com';
const SUPER_ADMIN_SHORT_PW_SHA256 =
  '495dffbab297617dbb4b059e1fa3d185789e83481917d7125fb0cbb2688ed699';

function notifyStoreUpdate(slug = null) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(STORE_EVENT, { detail: { slug } }));
  }
}

export async function hashPassword(plainText) {
  const input = String(plainText || '');
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(input);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(16, '0');
}

export function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function sanitizeConfigString(str) {
  return String(str)
    .replace(/<\s*\/?\s*script[^>]*>/gi, '')
    .replace(/javascript\s*:/gi, '');
}

export function sanitizeConfigPayload(value) {
  if (typeof value === 'string') return sanitizeConfigString(value);
  if (Array.isArray(value)) return value.map(sanitizeConfigPayload);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = sanitizeConfigPayload(v);
    }
    return out;
  }
  return value;
}

async function normalizeAuthHash(email, plainText) {
  const raw = String(plainText || '');
  const directHash = await hashPassword(raw);
  if (
    email === DEFAULT_SUPER_ADMIN.email &&
    directHash === SUPER_ADMIN_SHORT_PW_SHA256
  ) {
    return hashPassword(`${raw}...`);
  }
  return directHash;
}

export function mergeWithDefaultConfig(partialConfig = {}) {
  const base = cloneDeep(baseSiteConfig);
  const incoming = partialConfig || {};

  return {
    ...base,
    ...incoming,
    logo: incoming.logo || base.logo,
    address: {
      ...base.address,
      ...(incoming.address || {}),
    },
    hubs: {
      ...base.hubs,
      ...(incoming.hubs || {}),
    },
    about: {
      ...base.about,
      ...(incoming.about || {}),
      cards: base.about.cards.map((defaultCard, idx) => ({
        ...defaultCard,
        ...(Array.isArray(incoming.about?.cards) && incoming.about.cards[idx]
          ? incoming.about.cards[idx]
          : {}),
      })),
    },
    heroCards: base.heroCards.map((defaultHeroCard, idx) => ({
      ...defaultHeroCard,
      ...(Array.isArray(incoming.heroCards) && incoming.heroCards[idx]
        ? incoming.heroCards[idx]
        : {}),
    })),
    contact: {
      ...base.contact,
      ...(incoming.contact || {}),
      labels: {
        ...base.contact.labels,
        ...(incoming.contact?.labels || {}),
      },
    },
    footer: {
      ...base.footer,
      ...(incoming.footer || {}),
      socials:
        Array.isArray(incoming.footer?.socials) && incoming.footer.socials.length > 0
          ? incoming.footer.socials
          : base.footer.socials,
      menu:
        Array.isArray(incoming.footer?.menu) && incoming.footer.menu.length > 0
          ? incoming.footer.menu
          : base.footer.menu,
    },
    testimonial: {
      ...base.testimonial,
      ...(incoming.testimonial || {}),
    },
    products: Array.isArray(incoming.products) ? incoming.products : base.products,
    categoryCards: Array.isArray(incoming.categoryCards)
      ? base.categoryCards.map((c, idx) => ({
          ...c,
          ...(incoming.categoryCards?.[idx] || {}),
        }))
      : base.categoryCards,
    faqSection: {
      ...base.faqSection,
      ...(incoming.faqSection || {}),
      items: Array.isArray(incoming.faqSection?.items)
        ? incoming.faqSection.items
        : base.faqSection.items,
    },
    theme: {
      ...base.theme,
      ...(incoming.theme || {}),
    },
  };
}

function getInitialSeedWebsites() {
  const now = new Date().toISOString();
  return [
    {
      slug: DEFAULT_SITE_SLUG,
      domain: 'rehmanglobaltradingllc.com',
      name: baseSiteConfig.companyName,
      clientEmail: 'info@rehmanglobaltradingllc.com',
      clientAccessCode: '',
      updatedAt: now,
      config: mergeWithDefaultConfig({}),
    },
  ];
}

function readLocalWebsites() {
  if (typeof window === 'undefined') return getInitialSeedWebsites();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.WEBSITES);
    if (!raw) {
      const seeded = getInitialSeedWebsites();
      window.localStorage.setItem(STORAGE_KEYS.WEBSITES, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const seeded = getInitialSeedWebsites();
      window.localStorage.setItem(STORAGE_KEYS.WEBSITES, JSON.stringify(seeded));
      return seeded;
    }
    let changed = false;
    const migrated = parsed.map((site) => {
      if (site?.slug !== DEFAULT_SITE_SLUG || !site?.config) return site;
      const cfg = { ...site.config };
      if (cfg.ownerFullName === 'Mr Ateeq ul Rehman' || cfg.ownerFullName === 'Mr Ateeq UL Rehman') {
        cfg.ownerFullName = 'Mr Ateeq Ul Rehman';
        changed = true;
      }
      if (cfg.ownerName === 'Mr Ateeq ul Rehman' || cfg.ownerName === 'Mr Ateeq UL Rehman') {
        cfg.ownerName = 'Mr Ateeq Ul Rehman';
        changed = true;
      }
      if (cfg.phonePrimary === '+92 0301 7457786' || cfg.phonePrimary === '0301 7457786') {
        cfg.phonePrimary = '+92 301 7457786';
        cfg.phonePrimaryTel = '+923017457786';
        changed = true;
      }
      if (cfg.whatsappDisplay === '+92 0301 7457786' || cfg.whatsappDisplay === '0301 7457786') {
        cfg.whatsappDisplay = '+92 301 7457786';
        changed = true;
      }
      return { ...site, config: cfg };
    });
    if (changed) {
      window.localStorage.setItem(STORAGE_KEYS.WEBSITES, JSON.stringify(migrated));
    }
    return migrated;
  } catch (e) {
    return getInitialSeedWebsites();
  }
}

function writeLocalWebsites(websites) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.WEBSITES, JSON.stringify(websites));
  } catch (e) {
    // Ignore storage quota errors
  }
}

async function ensureLocalUsersSeeded() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.USERS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter(
          (u) => String(u?.email || '').toLowerCase() !== LEGACY_DB_SUPER_ADMIN_EMAIL
        );
        if (cleaned.length !== parsed.length) {
          window.localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(cleaned));
        }
        return cleaned;
      }
    }
  } catch (e) {
    // Fall through
  }
  return [];
}

function writeLocalUsers(users) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

// ---------------------------------------------------------------------------
// Supabase Dynamic Client Management (Shared Multi-Website Backend)
// ---------------------------------------------------------------------------

let cachedClientKey = '';
let cachedClient = null;

const DEFAULT_SUPABASE_URL = 'https://pqppjvxueopgpxhtowrl.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_btUr5G2IYujuiioUrS591A_cDJvXKZ_';

export function getSupabaseConfig() {
  const envUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL).trim();
  const envKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_KEY).trim();
  let localCreds = { url: '', anonKey: '' };

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.SUPABASE_CREDS);
      if (raw) {
        const parsed = JSON.parse(raw);
        localCreds = {
          url: (parsed.url || '').trim(),
          anonKey: (parsed.anonKey || '').trim(),
        };
      }
    } catch (e) {
      // Ignore parse error
    }
  }

  const url = localCreds.url || envUrl;
  const anonKey = localCreds.anonKey || envKey;
  const source = localCreds.url ? 'admin_settings' : envUrl ? 'env' : 'none';

  return {
    url,
    anonKey,
    source,
    configured: Boolean(url && anonKey),
  };
}

export function saveSupabaseConfig(url, anonKey) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(
    STORAGE_KEYS.SUPABASE_CREDS,
    JSON.stringify({
      url: (url || '').trim(),
      anonKey: (anonKey || '').trim(),
    })
  );
  cachedClient = null;
  cachedClientKey = '';
  notifyStoreUpdate();
}

export function clearSupabaseConfig() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEYS.SUPABASE_CREDS);
  cachedClient = null;
  cachedClientKey = '';
  notifyStoreUpdate();
}

export function getSupabaseClient() {
  const { url, anonKey, configured } = getSupabaseConfig();
  if (!configured) return null;
  const cacheKey = `${url}::${anonKey}`;
  if (cachedClient && cachedClientKey === cacheKey) {
    return cachedClient;
  }
  cachedClient = createClient(url, anonKey, {
    auth: { persistSession: false },
  });
  cachedClientKey = cacheKey;
  return cachedClient;
}

export async function testSupabaseConnection() {
  const client = getSupabaseClient();
  if (!client) {
    return { ok: false, message: 'No Supabase Project URL and Anon Key configured.' };
  }
  const { error, count } = await client
    .from('websites')
    .select('slug', { count: 'exact', head: true });

  if (error) {
    return {
      ok: false,
      message: error.message || 'Connection failed. Verify URL, key, and SQL schema.',
    };
  }
  return {
    ok: true,
    count: count ?? 0,
    message: `Connected to Supabase (${count ?? 0} website records found).`,
  };
}

// ---------------------------------------------------------------------------
// Slug & Domain Resolution
// ---------------------------------------------------------------------------

export function sanitizeSlug(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function normalizeDomain(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .split(':')[0];
}

export function resolveRequestedSiteIdentifier() {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const querySite = sanitizeSlug(params.get('site'));
    if (querySite) return { type: 'slug', value: querySite };
  }

  const envSlug = sanitizeSlug(process.env.NEXT_PUBLIC_SITE_SLUG);
  if (envSlug) return { type: 'slug', value: envSlug };

  if (typeof window !== 'undefined') {
    const host = normalizeDomain(window.location.hostname);
    if (host && host !== 'localhost' && host !== '127.0.0.1' && !host.endsWith('.vercel.app')) {
      return { type: 'domain', value: host };
    }
  }

  return { type: 'slug', value: DEFAULT_SITE_SLUG };
}

function mapSupabaseRowToWebsite(row) {
  return {
    id: row.id,
    slug: row.slug,
    domain: row.domain || '',
    name: row.name || row.config?.companyName || row.slug,
    clientEmail: row.client_email || '',
    clientAccessCode: row.client_access_code || '',
    updatedAt: row.updated_at || new Date().toISOString(),
    config: mergeWithDefaultConfig(row.config || {}),
  };
}

// ---------------------------------------------------------------------------
// CRUD Operations (Supabase + Local Cache)
// ---------------------------------------------------------------------------

export async function fetchAllWebsites() {
  const local = readLocalWebsites().map((w) => ({
    ...w,
    config: mergeWithDefaultConfig(w.config),
  }));

  const client = getSupabaseClient();
  if (!client) return local;

  try {
    const { data, error } = await client
      .from('websites')
      .select('id, slug, domain, name, config, client_email, client_access_code, updated_at')
      .order('slug', { ascending: true });

    if (error || !Array.isArray(data) || data.length === 0) {
      return local;
    }

    const mapped = data.map(mapSupabaseRowToWebsite);
    writeLocalWebsites(mapped);
    return mapped;
  } catch (e) {
    return local;
  }
}

export async function fetchWebsiteBySlug(slug) {
  const cleanSlug = sanitizeSlug(slug) || DEFAULT_SITE_SLUG;
  const client = getSupabaseClient();

  if (client) {
    try {
      const { data, error } = await client
        .from('websites')
        .select('id, slug, domain, name, config, updated_at')
        .eq('slug', cleanSlug)
        .maybeSingle();

      if (!error && data) {
        return mapSupabaseRowToWebsite(data);
      }
    } catch (e) {
      // Fallback to local
    }
  }

  const all = readLocalWebsites();
  const match = all.find((w) => w.slug === cleanSlug) || all[0];
  return match
    ? { ...match, config: mergeWithDefaultConfig(match.config) }
    : {
        slug: cleanSlug,
        domain: 'rehmanglobaltradingllc.com',
        name: baseSiteConfig.companyName,
        clientEmail: '',
        clientAccessCode: '',
        updatedAt: new Date().toISOString(),
        config: mergeWithDefaultConfig({}),
      };
}

export async function resolveActiveWebsite() {
  const identifier = resolveRequestedSiteIdentifier();
  const client = getSupabaseClient();

  if (client) {
    try {
      if (identifier.type === 'domain') {
        const { data: allRows } = await client
          .from('websites')
          .select('id, slug, domain, name, config, updated_at');

        if (Array.isArray(allRows) && allRows.length > 0) {
          const domainMatch = allRows.find(
            (r) => normalizeDomain(r.domain) === identifier.value
          );
          if (domainMatch) return mapSupabaseRowToWebsite(domainMatch);
          const defaultMatch = allRows.find((r) => r.slug === DEFAULT_SITE_SLUG);
          if (defaultMatch) return mapSupabaseRowToWebsite(defaultMatch);
        }
      } else {
        const { data } = await client
          .from('websites')
          .select('id, slug, domain, name, config, updated_at')
          .eq('slug', identifier.value)
          .maybeSingle();
        if (data) return mapSupabaseRowToWebsite(data);
      }
    } catch (e) {
      // Fall back to local resolution
    }
  }

  const allLocal = readLocalWebsites();
  let matched = null;
  if (identifier.type === 'domain') {
    matched = allLocal.find((w) => normalizeDomain(w.domain) === identifier.value);
  }
  if (!matched) {
    matched = allLocal.find((w) => w.slug === identifier.value);
  }
  if (!matched) {
    matched = allLocal.find((w) => w.slug === DEFAULT_SITE_SLUG);
  }
  if (!matched) {
    matched = getInitialSeedWebsites()[0];
  }

  return {
    ...matched,
    config: mergeWithDefaultConfig(matched.config),
  };
}

export async function saveWebsiteConfig(slug, newConfig, meta = {}, actor = null) {
  const cleanSlug = sanitizeSlug(slug);
  if (!cleanSlug) throw new Error('Invalid website slug');

  if (!actor || !actor.email || !actor.passwordHash) {
    throw new Error('Authentication required.');
  }
  if (actor.role !== 'super_admin' && actor.role !== 'client') {
    throw new Error('Unauthorized role.');
  }
  if (actor.role === 'client' && cleanSlug !== sanitizeSlug(actor.assignedSlug)) {
    throw new Error('Unauthorized: Clients can only edit their assigned website.');
  }

  const mergedConfig = sanitizeConfigPayload(mergeWithDefaultConfig(newConfig));
  const all = readLocalWebsites();
  const existingIdx = all.findIndex((w) => w.slug === cleanSlug);
  const existing = existingIdx >= 0 ? all[existingIdx] : null;
  const now = new Date().toISOString();

  const updatedRecord = {
    slug: cleanSlug,
    domain:
      actor.role === 'super_admin' && meta.domain !== undefined
        ? normalizeDomain(meta.domain)
        : existing?.domain || '',
    name: mergedConfig.companyName || meta.name || existing?.name || cleanSlug,
    clientEmail:
      actor.role === 'super_admin' && meta.clientEmail !== undefined
        ? meta.clientEmail
        : existing?.clientEmail || '',
    clientAccessCode:
      actor.role === 'super_admin' && meta.clientAccessCode !== undefined
        ? meta.clientAccessCode
        : existing?.clientAccessCode || '',
    updatedAt: now,
    config: mergedConfig,
  };

  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase server is required to save website configuration.');
  }

  const { data, error } = await client.rpc('cms_upsert_website', {
    p_actor_email: actor.rpcEmail || actor.email,
    p_actor_password_hash: actor.passwordHash,
    p_slug: cleanSlug,
    p_domain: updatedRecord.domain || null,
    p_name: updatedRecord.name,
    p_config: mergedConfig,
    p_client_email: actor.role === 'super_admin' ? updatedRecord.clientEmail || null : null,
    p_client_access_code: actor.role === 'super_admin' ? updatedRecord.clientAccessCode || null : null,
  });

  if (error) {
    throw new Error(error.message || 'Failed to save website to Supabase.');
  }
  if (data && data.ok === false) {
    throw new Error(data.error || 'Supabase rejected update.');
  }

  if (existingIdx >= 0) {
    all[existingIdx] = updatedRecord;
  } else {
    all.push(updatedRecord);
  }
  writeLocalWebsites(all);

  notifyStoreUpdate(cleanSlug);
  return { website: updatedRecord, supabaseSynced: true, supabaseWarning: '' };
}

export async function createNewWebsite(
  { slug, domain, companyName, clientEmail = '', clientPassword = '', cloneFromSlug = '' },
  actor
) {
  if (actor?.role !== 'super_admin') {
    throw new Error('Only Super Admin can create new websites.');
  }

  const cleanSlug = sanitizeSlug(slug || companyName);
  if (!cleanSlug) throw new Error('Website slug or name is required.');

  const all = readLocalWebsites();
  if (all.some((w) => w.slug === cleanSlug)) {
    throw new Error(`Website with slug "${cleanSlug}" already exists.`);
  }

  const cleanDomain = normalizeDomain(domain);
  let templateConfig = cloneDeep(baseSiteConfig);
  if (cloneFromSlug) {
    const source = all.find((w) => w.slug === cloneFromSlug);
    if (source?.config) {
      templateConfig = cloneDeep(source.config);
    }
  }

  const finalName = (companyName || '').trim() || cleanSlug;
  const domainDisplay = cleanDomain || `${cleanSlug}.com`;

  const newConfig = mergeWithDefaultConfig({
    ...templateConfig,
    companyName: finalName,
    shortName: finalName.split(' ').slice(0, 2).join(' '),
    legalName: finalName.toUpperCase(),
    eyebrowStandard: `${finalName} • Amazon FBA Wholesale`,
    email: `info@${domainDisplay}`,
    website: `www.${domainDisplay}`,
    footer: {
      ...(templateConfig.footer || baseSiteConfig.footer),
      domain: domainDisplay,
      websiteUrl: `https://www.${domainDisplay}`,
    },
  });

  const saved = await saveWebsiteConfig(
    cleanSlug,
    newConfig,
    {
      domain: cleanDomain,
      name: finalName,
      clientEmail: (clientEmail || '').trim().toLowerCase(),
      clientAccessCode: clientPassword || '',
    },
    actor
  );

  if (clientEmail && clientPassword) {
    await saveClientAccess(
      {
        slug: cleanSlug,
        clientEmail,
        clientPassword,
      },
      actor
    );
  }

  return saved.website;
}

export async function generateWebsiteSlots(targetTotal = 20, actor) {
  if (actor?.role !== 'super_admin') {
    throw new Error('Only Super Admin can generate website slots.');
  }
  const existing = readLocalWebsites();
  const created = [];
  let index = 1;

  while (existing.length + created.length < targetTotal && index <= 50) {
    const padded = String(index).padStart(2, '0');
    const slug = `site-${padded}`;
    const already =
      existing.some((w) => w.slug === slug) || created.some((w) => w.slug === slug);

    if (!already) {
      const site = await createNewWebsite(
        {
          slug,
          domain: `site-${padded}.example.com`,
          companyName: `Storefront ${padded} LLC`,
        },
        actor
      );
      created.push(site);
    }
    index += 1;
  }

  return created;
}

export async function deleteWebsite(slug, actor) {
  if (actor?.role !== 'super_admin') {
    throw new Error('Only Super Admin can delete websites.');
  }
  const cleanSlug = sanitizeSlug(slug);
  const all = readLocalWebsites();
  if (all.length <= 1) {
    throw new Error('Cannot delete the last remaining website.');
  }

  const next = all.filter((w) => w.slug !== cleanSlug);
  writeLocalWebsites(next);

  const users = await ensureLocalUsersSeeded();
  writeLocalUsers(users.filter((u) => u.assignedSlug !== cleanSlug));

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.rpc('cms_delete_website', {
        p_actor_email: actor.rpcEmail || actor.email,
        p_actor_password_hash: actor.passwordHash,
        p_slug: cleanSlug,
      });
    } catch (e) {
      // Ignore remote delete error
    }
  }

  notifyStoreUpdate();
  return next;
}

// ---------------------------------------------------------------------------
// Authentication & Client Access Control
// ---------------------------------------------------------------------------

export function getSavedSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      !parsed.email ||
      !parsed.passwordHash ||
      String(parsed.email).toLowerCase() === LEGACY_DB_SUPER_ADMIN_EMAIL
    ) {
      window.localStorage.removeItem(STORAGE_KEYS.SESSION);
      return null;
    }
    return parsed;
  } catch (e) {
    return null;
  }
}

export function saveSession(session) {
  if (typeof window === 'undefined') return;
  if (!session) {
    window.localStorage.removeItem(STORAGE_KEYS.SESSION);
  } else {
    window.localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
  }
}

async function verifyWithSupabase(client, cleanEmail, passwordHash) {
  if (cleanEmail === LEGACY_DB_SUPER_ADMIN_EMAIL) {
    return { ok: false, error: 'Invalid email or password.' };
  }

  const { data, error } = await client.rpc('cms_login', {
    p_email: cleanEmail,
    p_password_hash: passwordHash,
  });

  if (error) {
    return { ok: false, rpcError: error };
  }

  if (data?.ok && data?.user) {
    const serverEmail = String(data.user.email || cleanEmail).toLowerCase();
    return {
      ok: true,
      user: {
        email: serverEmail,
        rpcEmail: serverEmail,
        role: data.user.role,
        assignedSlug: data.user.role === 'client' ? data.user.assignedSlug || null : null,
        passwordHash,
      },
    };
  }

  if (cleanEmail === DEFAULT_SUPER_ADMIN.email) {
    const legacyRes = await client.rpc('cms_login', {
      p_email: LEGACY_DB_SUPER_ADMIN_EMAIL,
      p_password_hash: passwordHash,
    });
    if (legacyRes.data?.ok && legacyRes.data?.user?.role === 'super_admin') {
      return {
        ok: true,
        user: {
          email: DEFAULT_SUPER_ADMIN.email,
          rpcEmail: legacyRes.data.user.email,
          role: 'super_admin',
          assignedSlug: null,
          passwordHash,
        },
      };
    }
  }

  return { ok: false, error: data?.error || 'Invalid email or password.' };
}

export async function verifySavedSession(session) {
  if (!session || !session.email || !session.passwordHash) {
    saveSession(null);
    return null;
  }
  const cleanEmail = String(session.email).trim().toLowerCase();
  if (cleanEmail === LEGACY_DB_SUPER_ADMIN_EMAIL) {
    saveSession(null);
    return null;
  }
  const client = getSupabaseClient();
  if (!client) {
    saveSession(null);
    return null;
  }
  try {
    const res = await verifyWithSupabase(client, cleanEmail, session.passwordHash);
    if (res.ok && res.user) {
      saveSession(res.user);
      return res.user;
    }
  } catch (e) {
    // Fail closed
  }
  saveSession(null);
  return null;
}

export async function authenticateUser(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPassword = String(password || '');
  if (!cleanEmail || !cleanPassword || cleanEmail === LEGACY_DB_SUPER_ADMIN_EMAIL) {
    return { ok: false, error: 'Invalid email or password.' };
  }

  const passwordHash = await normalizeAuthHash(cleanEmail, cleanPassword);
  const client = getSupabaseClient();

  if (!client) {
    return { ok: false, error: 'Authentication server is not configured.' };
  }

  try {
    const res = await verifyWithSupabase(client, cleanEmail, passwordHash);
    if (res.ok && res.user) {
      saveSession(res.user);
      return { ok: true, user: res.user };
    }
    if (res.rpcError) {
      return { ok: false, error: 'Authentication service unavailable.' };
    }
    return { ok: false, error: res.error || 'Invalid email or password.' };
  } catch (e) {
    return { ok: false, error: 'Unable to verify credentials with server.' };
  }
}

export async function saveClientAccess({ slug, clientEmail, clientPassword }, actor) {
  if (actor?.role !== 'super_admin') {
    throw new Error('Only Super Admin can assign client access.');
  }

  const cleanSlug = sanitizeSlug(slug);
  const cleanEmail = String(clientEmail || '').trim().toLowerCase();
  const cleanPass = String(clientPassword || '').trim();

  if (!cleanSlug || !cleanEmail || !cleanPass) {
    throw new Error('Website, client email, and password are required.');
  }

  const clientHash = await hashPassword(cleanPass);

  const all = readLocalWebsites();
  const idx = all.findIndex((w) => w.slug === cleanSlug);
  if (idx !== -1) {
    all[idx] = {
      ...all[idx],
      clientEmail: cleanEmail,
      clientAccessCode: cleanPass,
      updatedAt: new Date().toISOString(),
    };
    writeLocalWebsites(all);
  }

  const users = await ensureLocalUsersSeeded();
  const filtered = users.filter(
    (u) => !(u.role === 'client' && u.assignedSlug === cleanSlug) && u.email !== cleanEmail
  );
  filtered.push({
    email: cleanEmail,
    passwordHash: clientHash,
    role: 'client',
    assignedSlug: cleanSlug,
  });
  writeLocalUsers(filtered);

  let supabaseSynced = false;
  let supabaseWarning = '';
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client.rpc('cms_set_client_access', {
        p_actor_email: actor.rpcEmail || actor.email,
        p_actor_password_hash: actor.passwordHash,
        p_slug: cleanSlug,
        p_client_email: cleanEmail,
        p_client_password_hash: clientHash,
        p_client_access_code: cleanPass,
      });

      if (error) {
        supabaseWarning = error.message;
      } else if (data && data.ok === false) {
        throw new Error(data.error || 'Failed to update client access in Supabase.');
      } else {
        supabaseSynced = true;
      }
    } catch (err) {
      supabaseWarning = err.message || 'Saved locally; Supabase sync skipped.';
    }
  }

  notifyStoreUpdate(cleanSlug);
  return {
    slug: cleanSlug,
    clientEmail: cleanEmail,
    clientPassword: cleanPass,
    supabaseSynced,
    supabaseWarning,
  };
}

export async function updateOwnPassword(currentPassword, newPassword, actor) {
  if (!actor || !actor.email) {
    throw new Error('Login required.');
  }
  if (!newPassword || newPassword.length < 6) {
    throw new Error('New password must be at least 6 characters.');
  }

  const cleanEmail = String(actor.email || '').toLowerCase();
  const oldHash = await normalizeAuthHash(cleanEmail, currentPassword);
  const newHash = await hashPassword(newPassword);

  if (oldHash !== actor.passwordHash) {
    throw new Error('Current password is incorrect.');
  }

  const users = await ensureLocalUsersSeeded();
  const actorRpcEmail = (actor.rpcEmail || actor.email).toLowerCase();
  const updatedUsers = users.map((u) =>
    u.email.toLowerCase() === cleanEmail ? { ...u, passwordHash: newHash } : u
  );
  writeLocalUsers(updatedUsers);

  if (actor.role === 'client' && actor.assignedSlug) {
    const all = readLocalWebsites();
    const idx = all.findIndex((w) => w.slug === sanitizeSlug(actor.assignedSlug));
    if (idx !== -1) {
      all[idx] = { ...all[idx], clientAccessCode: newPassword, updatedAt: new Date().toISOString() };
      writeLocalWebsites(all);
    }
  }

  const client = getSupabaseClient();
  if (client) {
    const { data, error } = await client.rpc('cms_update_own_password', {
      p_actor_email: actorRpcEmail,
      p_old_password_hash: oldHash,
      p_new_password_hash: newHash,
      p_new_plain: actor.role === 'client' ? newPassword : null,
    });
    if (error) {
      if (actor.role === 'super_admin') {
        const fb = await client.rpc('cms_update_super_admin_password', {
          p_actor_email: actorRpcEmail,
          p_old_password_hash: oldHash,
          p_new_password_hash: newHash,
        });
        if (fb.error) throw new Error(fb.error.message);
        if (fb.data && fb.data.ok === false) throw new Error(fb.data.error);
      } else {
        throw new Error(error.message || 'Failed to update password in Supabase.');
      }
    } else if (data && data.ok === false) {
      throw new Error(data.error || 'Failed to update password.');
    }
  }

  const nextSession = { ...actor, passwordHash: newHash };
  saveSession(nextSession);
  return nextSession;
}

export async function updateSuperAdminPassword(currentPassword, newPassword, actor) {
  if (actor?.role !== 'super_admin') {
    throw new Error('Super Admin login required.');
  }
  if (!newPassword || newPassword.length < 6) {
    throw new Error('New password must be at least 6 characters.');
  }

  const oldHash = await normalizeAuthHash(
    String(actor.email || '').toLowerCase(),
    currentPassword
  );
  const newHash = await hashPassword(newPassword);

  if (oldHash !== actor.passwordHash) {
    throw new Error('Current password is incorrect.');
  }

  const users = await ensureLocalUsersSeeded();
  const actorRpcEmail = (actor.rpcEmail || actor.email).toLowerCase();
  const updatedUsers = users.map((u) =>
    u.email.toLowerCase() === actor.email.toLowerCase() && u.role === 'super_admin'
      ? { ...u, passwordHash: newHash }
      : u
  );
  writeLocalUsers(updatedUsers);

  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client.rpc('cms_update_super_admin_password', {
        p_actor_email: actorRpcEmail,
        p_old_password_hash: oldHash,
        p_new_password_hash: newHash,
      });
      if (error) throw new Error(error.message);
      if (data && data.ok === false) throw new Error(data.error);
    } catch (err) {
      throw new Error(err.message || 'Failed to update password in Supabase.');
    }
  }

  const nextSession = { ...actor, passwordHash: newHash };
  saveSession(nextSession);
  return nextSession;
}

export async function syncLocalSitesToSupabase(actor) {
  if (actor?.role !== 'super_admin') {
    throw new Error('Super Admin login required.');
  }
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Please enter and save Supabase URL and Anon Key first.');
  }

  const actorRpcEmail = actor.rpcEmail || actor.email;

  await client.rpc('cms_bootstrap_super_admin', {
    p_email: actorRpcEmail,
    p_password_hash: actor.passwordHash,
  });

  const localSites = readLocalWebsites();
  let syncedCount = 0;

  for (const site of localSites) {
    const { data, error } = await client.rpc('cms_upsert_website', {
      p_actor_email: actorRpcEmail,
      p_actor_password_hash: actor.passwordHash,
      p_slug: site.slug,
      p_domain: site.domain || null,
      p_name: site.name || site.config?.companyName || site.slug,
      p_config: mergeWithDefaultConfig(site.config),
      p_client_email: site.clientEmail || null,
      p_client_access_code: site.clientAccessCode || null,
    });

    if (error) throw new Error(error.message);
    if (data && data.ok === false) throw new Error(data.error);

    if (site.clientEmail && site.clientAccessCode) {
      const clientHash = await hashPassword(site.clientAccessCode);
      await client.rpc('cms_set_client_access', {
        p_actor_email: actorRpcEmail,
        p_actor_password_hash: actor.passwordHash,
        p_slug: site.slug,
        p_client_email: site.clientEmail,
        p_client_password_hash: clientHash,
        p_client_access_code: site.clientAccessCode,
      });
    }
    syncedCount += 1;
  }

  notifyStoreUpdate();
  return { syncedCount };
}

export function buildClientShareMessage(website) {
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://rehmanglobaltradingllc.com';
  const liveUrl = website.domain
    ? `https://${website.domain}`
    : `${origin}/?site=${website.slug}`;
  const adminUrl = `${origin}/admin?site=${website.slug}`;

  return [
    `Website Control Panel Access — ${website.name || website.slug}`,
    `Admin Panel URL: ${adminUrl}`,
    `Website URL: ${liveUrl}`,
    `Email: ${website.clientEmail || '(not set)'}`,
    `Password: ${website.clientAccessCode || '(set a password first)'}`,
  ].join('\n');
}

export function useActiveSiteConfig() {
  const [state, setState] = useState(() => ({
    website: getInitialSeedWebsites()[0],
    config: mergeWithDefaultConfig({}),
    slug: DEFAULT_SITE_SLUG,
    loading: true,
  }));

  const refresh = useCallback(async () => {
    const active = await resolveActiveWebsite();
    setState({
      website: active,
      config: active.config,
      slug: active.slug,
      loading: false,
    });
  }, []);

  useEffect(() => {
    refresh();
    const onStoreChange = () => {
      refresh();
    };
    window.addEventListener(STORE_EVENT, onStoreChange);
    window.addEventListener('storage', onStoreChange);
    window.addEventListener('popstate', onStoreChange);
    return () => {
      window.removeEventListener(STORE_EVENT, onStoreChange);
      window.removeEventListener('storage', onStoreChange);
      window.removeEventListener('popstate', onStoreChange);
    };
  }, [refresh]);

  return { ...state, refresh };
}
