"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Top Crimson Scroll Progress Bar
      gsap.to("[data-gsap-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
        },
      });

      // 2. Hero Entrance Choreography
      const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      heroTl
        .fromTo(
          "[data-gsap-hero-item]",
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.95, stagger: 0.085, clearProps: "transform" }
        )
        .fromTo(
          "[data-gsap-hero-portrait]",
          { opacity: 0, scale: 0.86, rotate: -2 },
          { opacity: 1, scale: 1, rotate: 0, duration: 1.2, ease: "expo.out", clearProps: "transform" },
          "-=0.75"
        );

      // Subtle continuous ambient float on Hero badge
      gsap.to("[data-gsap-float]", {
        y: -7,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 3. Spotlight Split Typography & Serum Bottle Scrubbed Parallax
      const spotlight = document.querySelector("[data-gsap-spotlight]");
      if (spotlight) {
        gsap.fromTo(
          "[data-gsap-spotlight-left]",
          { x: -36, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: spotlight, start: "top 80%", once: true },
          }
        );
        gsap.fromTo(
          "[data-gsap-spotlight-right]",
          { x: 36, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: spotlight, start: "top 80%", once: true },
          }
        );
        gsap.fromTo(
          "[data-gsap-spotlight-bottle]",
          { y: -95, scale: 0.88, opacity: 0.5 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: spotlight,
              start: "top 95%",
              end: "center 52%",
              scrub: 0.9,
            },
          }
        );
      }

      // 4. Staggered Bento / Card Groups (Collage, Bestsellers, Services)
      gsap.utils.toArray<HTMLElement>("[data-gsap-stagger-group]").forEach((group) => {
        const items = group.querySelectorAll("[data-gsap-stagger-item]");
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 28, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      // 5. Floating Statement Pills
      const mission = document.querySelector("[data-gsap-mission]");
      if (mission) {
        gsap.fromTo(
          "[data-gsap-pill]",
          { opacity: 0, scale: 0.82, y: 14 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "back.out(1.6)",
            clearProps: "transform",
            scrollTrigger: {
              trigger: mission,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      data-gsap-progress
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#F25C54] via-[#9B0F23] to-[#0F0F10] origin-left scale-x-0 z-50 pointer-events-none"
    />
  );
}
