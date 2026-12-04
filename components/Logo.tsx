"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface LogoProps {
  variant?: "dark" | "light";
}

export default function Logo({ variant = "dark" }: LogoProps) {
  const { config } = useSiteConfig();
  const isLight = variant === "light";
  const rawName = config.companyName || "AKR RUBIS LLC";

  const words = rawName.trim().split(/\s+/);
  const hasLlc = words.length > 1 && /^(LLC|L\.L\.C\.|INC\.?|LTD\.?)$/i.test(words[words.length - 1]);
  const mainWord = hasLlc ? words.slice(0, -1).join(" ") : rawName;
  const subWord = hasLlc ? words[words.length - 1] : "WHOLESALE";

  if (config.logo) {
    return (
      <div className="flex items-center select-none group">
        <div className="h-8 sm:h-9 max-w-[160px] flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={config.logo}
            alt={rawName}
            className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  const textColor = isLight ? "#FAF9F7" : "#141414";
  const subColor = isLight ? "#E8A0AA" : "#9B0F23";

  return (
    <div className="inline-flex items-center gap-2.5 select-none group min-w-0">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="12" fill="#9B0F23" />
        <path
          d="M20 9L28 17.5L20 31L12 17.5L20 9Z"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M12 17.5H28"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M20 9V31"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.3"
        />
      </svg>

      <div className="flex flex-col leading-none min-w-0">
        <span
          className="text-sm sm:text-base font-semibold tracking-tight truncate"
          style={{ color: textColor }}
        >
          {mainWord}
        </span>
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.18em] mt-0.5"
          style={{ color: subColor }}
        >
          {subWord}
        </span>
      </div>
    </div>
  );
}
