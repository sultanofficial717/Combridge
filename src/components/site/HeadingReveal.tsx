"use client";

import { motion } from "framer-motion";

export function HeadingReveal({
  lines,
  className = "",
  highlightWords = [],
  highlightClass = "text-[#0891B2] italic font-normal font-display",
  animate = false,
}: {
  lines: string[];
  className?: string;
  highlightWords?: string[];
  highlightClass?: string;
  animate?: boolean;
}) {
  if (!animate) {
    return (
      <h1 className={`text-balance font-bold tracking-tight text-[#831843] ${className}`}>
        {lines.map((line, lineIdx) => (
          <span key={lineIdx} className="block whitespace-normal">
            {line}
          </span>
        ))}
      </h1>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    hidden: {
      opacity: 0,
      y: "110%",
    },
  };

  return (
    <motion.h1
      className={`text-balance font-bold tracking-tight text-[#831843] ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block overflow-hidden py-[0.05em] whitespace-normal">
          {line.split(" ").map((word, wordIdx) => {
            return (
              <span
                key={wordIdx}
                className="overflow-hidden inline-block mr-[0.22em] py-[0.1em]"
              >
                <motion.span variants={child} className="inline-block">
                  {word}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </motion.h1>
  );
}

