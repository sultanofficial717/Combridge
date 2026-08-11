"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Sparkles } from "lucide-react";

export function CTASection({
  eyebrow = "Ready to Elevate Your Brand?",
  title = "Let's build & scale your business.",
  subtitle = "Partner with Comridge SAP to connect your social commerce checkouts, paid media, and creator placements into compound revenue growth.",
  primary = { label: "Get Started Now", to: "/contact" as const },
  secondary,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  primary?: { label: string; to: "/contact" | "/services" | "/creator-program" };
  secondary?: { label: string; to: "/services" | "/creator-program" | "/process" };
}) {
  return (
    <section className="relative overflow-hidden py-28 md:py-40 bg-[#0a0a0c] border-t border-[#252532]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b7ff33]/10 blur-[150px]" />
      </div>
      <div className="container-editorial relative z-10 text-center">
        <Reveal>
          <span className="sap-badge inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-4xl text-balance text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.02] text-white">
            {title.split(" ").slice(0, -2).join(" ")}{" "}
            <span className="sap-gradient-text">{title.split(" ").slice(-2).join(" ")}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-slate-300 leading-relaxed">{subtitle}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              href={primary.to}
              className="sap-btn-lime text-base px-8 py-4 font-bold"
            >
              <span>{primary.label}</span>
              <ArrowUpRight className="w-5 h-5" />
            </Link>
            {secondary && (
              <Link
                href={secondary.to}
                className="sap-btn-dark text-base px-8 py-4 font-semibold"
              >
                <span>{secondary.label}</span>
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
