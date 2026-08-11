"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, ArrowUpRight, BarChart3, Zap } from "lucide-react";

export function ScrollVideoSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Smooth scroll progress binding without heavy GSAP layout pins that conflict with Lenis
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.1, 0.5], [0.88, 1]);
  const borderRadius = useTransform(scrollYProgress, [0.1, 0.5], ["2rem", "1rem"]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [0.4, 1]);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 md:py-32 bg-[#0a0a0c] overflow-hidden z-10 border-t border-[#252532]"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#b7ff33]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-editorial relative z-10">
        <motion.div
          style={{ scale, borderRadius, opacity }}
          className="sap-card relative w-full aspect-[16/9] min-h-[380px] md:min-h-[500px] overflow-hidden border border-[#252532] shadow-[0_20px_50px_rgba(0,0,0,0.9)] bg-[#141419]"
        >
          {/* Fast Local Video Stream */}
          <video
            className="w-full h-full object-cover scale-105 opacity-60"
            src="/intro.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />

          {/* Dark Glass Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/40 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/90 via-[#0a0a0c]/40 to-transparent pointer-events-none" />

          {/* SAP Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-14 z-20">
            <div className="max-w-2xl space-y-4">
              <span className="sap-badge inline-flex items-center gap-1.5 text-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
                Integrated Growth Funnel
              </span>

              <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.08]">
                Engineering Visibility <br />
                <span className="text-[#b7ff33] drop-shadow-[0_0_25px_rgba(183,255,51,0.4)]">
                  Into Direct Revenue.
                </span>
              </h2>

              <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-lg">
                We bridge the gap between creative storytelling, paid media acquisition, and automated storefront checkouts to turn audience attention into compound sales.
              </p>

              <div className="pt-2 flex items-center gap-6 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5 text-white font-semibold">
                  <BarChart3 className="w-4 h-4 text-[#b7ff33]" />
                  Real-time Attribution
                </span>
                <span className="flex items-center gap-1.5 text-white font-semibold">
                  <Zap className="w-4 h-4 text-[#b7ff33]" />
                  Automated Checkouts
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
