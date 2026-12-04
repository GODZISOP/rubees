"use client";

import React, { useRef } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

interface WordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function HighlightWord({ word, range, progress }: WordProps) {
  const color = useTransform(progress, range, ["#C4C2C0", "#141414"]);
  return (
    <motion.span style={{ color }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

interface ScrollHighlightTextProps {
  text: string;
  className?: string;
}

export default function ScrollHighlightText({
  text,
  className = "",
}: ScrollHighlightTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "end 48%"],
  });

  const words = text.trim().split(/\s+/);

  if (shouldReduceMotion) {
    return (
      <p
        ref={containerRef}
        className={`text-xl sm:text-2xl lg:text-[1.75rem] font-medium leading-[1.45] text-[#141414] ${className}`}
      >
        {text}
      </p>
    );
  }

  return (
    <p
      ref={containerRef}
      className={`text-xl sm:text-2xl lg:text-[1.75rem] font-medium leading-[1.45] tracking-tight ${className}`}
    >
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / words.length);
        return (
          <HighlightWord
            key={idx}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
}
