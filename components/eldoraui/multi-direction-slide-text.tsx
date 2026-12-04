"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface MultiDirectionSlideTextProps {
  textLeft?: string;
  textRight?: string;
  className?: string;
  centerSlot?: React.ReactNode;
}

export function MultiDirectionSlideText({
  textLeft = "",
  textRight = "",
  className = "",
  centerSlot,
}: MultiDirectionSlideTextProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 95%", "center 55%"],
  });

  const bottleY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-120, 0]);
  const bottleScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [0.88, 1]);
  const bottleOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    shouldReduceMotion ? [1, 1, 1] : [0, 1, 1]
  );

  const leftVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: "-8vw" },
    visible: { opacity: 1, x: 0 },
  };

  const rightVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: "8vw" },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div
      ref={rowRef}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full max-w-5xl overflow-x-clip ${className}`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.25 }}
        variants={leftVariants}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-4 lg:text-right"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#141414] tracking-tight leading-tight">
          {textLeft}
        </h2>
      </motion.div>

      {centerSlot && (
        <motion.div
          style={{ y: bottleY, scale: bottleScale, opacity: bottleOpacity }}
          className="lg:col-span-4 flex justify-center will-change-transform"
        >
          {centerSlot}
        </motion.div>
      )}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.25 }}
        variants={rightVariants}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-4 lg:text-left"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#141414] tracking-tight leading-tight">
          {textRight}
        </h2>
      </motion.div>
    </div>
  );
}
