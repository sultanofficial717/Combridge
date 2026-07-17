"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollVideoSection() {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const mediaContainerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!triggerRef.current || !mediaContainerRef.current) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    // Animate width, height, and border-radius to expand to full screen
    timeline.to(mediaContainerRef.current, {
      width: "100vw",
      height: "100vh",
      borderRadius: "0px",
      ease: "none",
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === triggerRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <div ref={triggerRef} className="relative w-full h-[200vh] bg-black z-10">
      {/* Sticky container that remains pinned */}
      <div className="sticky top-0 left-0 w-full h-vh flex items-center justify-center overflow-hidden">
        {/* Scale Container */}
        <div
          ref={mediaContainerRef}
          className="relative w-[85vw] h-[60vh] md:w-[75vw] md:h-[70vh] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl transition-all duration-300"
        >
          {/* Looping premium background video */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover scale-105"
            src="https://assets.mixkit.co/videos/preview/mixkit-hand-holding-a-smartphone-showing-data-analytics-42358-large.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

          {/* Overlay Text */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 z-20">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e5b842]/20 border border-[#e5b842]/30 text-xs font-semibold uppercase tracking-wider text-[#e5b842]">
                Integrated Growth Funnel
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
                Engineering Visibility <br />
                Into Direct Revenue.
              </h2>
              <p className="text-sm md:text-base text-[#929292] leading-relaxed max-w-lg">
                We bridge the gap between creative storytelling and performance marketing to turn attention into active buying customer bases.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
