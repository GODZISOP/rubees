"use client";

import React, { createContext, useContext, useEffect } from "react";
import { useActiveSiteConfig, baseSiteConfig } from "@/admin/siteStore";

export type SiteConfigType = typeof baseSiteConfig & {
  ownerFullName?: string;
  ownerName?: string;
  emailSecondary?: string;
};

interface SiteConfigContextValue {
  config: SiteConfigType;
  slug: string;
  loading: boolean;
  refresh: () => Promise<void>;
}

const SiteConfigContext = createContext<SiteConfigContextValue>({
  config: baseSiteConfig,
  slug: "rehmanglobaltradingllc",
  loading: false,
  refresh: async () => {},
});

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const { config, slug, loading, refresh } = useActiveSiteConfig();

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    if (config.theme?.primaryNavy) {
      root.style.setProperty("--rg-primary", config.theme.primaryNavy);
    }
    if (config.theme?.accentTeal) {
      root.style.setProperty("--rg-accent", config.theme.accentTeal);
    }
    if (config.theme?.bgLight) {
      root.style.setProperty("--rg-bg", config.theme.bgLight);
    }
    if (config.companyName) {
      document.title = `${config.companyName} | Amazon FBA Wholesale`;
    }
  }, [config]);

  return (
    <SiteConfigContext.Provider value={{ config, slug, loading, refresh }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
