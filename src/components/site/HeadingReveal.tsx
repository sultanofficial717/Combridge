"use client";

export function HeadingReveal({
  lines,
  className = "",
  highlightWords = [],
  highlightClass = "text-[#0891B2] italic font-normal font-display",
}: {
  lines: string[];
  className?: string;
  highlightWords?: string[];
  highlightClass?: string;
}) {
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

