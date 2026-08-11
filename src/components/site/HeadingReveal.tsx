"use client";

import { motion } from "framer-motion";

export function HeadingReveal({
  lines,
  className = "",
  highlightWords = [],
  highlightClass = "text-[#b7ff33] italic font-normal font-display",
  animate = true,
}: {
  lines: string[];
  className?: string;
  highlightWords?: string[];
  highlightClass?: string;
  animate?: boolean;
}) {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    hidden: {
      opacity: 0,
      y: "100%",
    },
  };

  if (!animate) {
    return (
      <h1 className={`text-balance font-display font-bold tracking-tight text-white ${className}`}>
        {lines.map((line, lineIdx) => (
          <span key={lineIdx} className="block whitespace-normal">
            {line.split(" ").map((word, wIdx) => {
              const isHighlight = highlightWords.some(
                (hw) => hw.toLowerCase() === word.replace(/[^a-zA-Z]/g, "").toLowerCase()
              );
              return (
                <span key={wIdx} className={isHighlight ? highlightClass : ""}>
                  {word}{" "}
                </span>
              );
            })}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <motion.h1
      className={`text-balance font-display font-bold tracking-tight text-white ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block overflow-hidden py-[0.05em] whitespace-normal">
          {line.split(" ").map((word, wordIdx) => {
            const isHighlight = highlightWords.some(
              (hw) => hw.toLowerCase() === word.replace(/[^a-zA-Z]/g, "").toLowerCase()
            );
            return (
              <span
                key={wordIdx}
                className="overflow-hidden inline-block mr-[0.22em] py-[0.08em]"
              >
                <motion.span
                  variants={child}
                  className={`inline-block ${isHighlight ? highlightClass : ""}`}
                >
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
