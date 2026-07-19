"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight, ShoppingBag, BarChart3, Users, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import tcLogo from "@/tc logo.jpeg";

const debitCardStates = [
  {
    id: 1,
    title: "Social Commerce",
    metric: "+182% Sales",
    subtitle: "Shopify & TikTok integrations",
    number: "8842 9182 3840 2026",
    holder: "MUHAMMAD SULTAN",
    brand: "COMMERCE PLATINUM",
    bgGradient: "linear-gradient(135deg, #EC4899 0%, #F472B6 50%, #831843 100%)",
    shadowColor: "rgba(236, 72, 153, 0.35)",
    source: "Threads & Co. Case Study Q4",
  },
  {
    id: 2,
    title: "Paid Advertising",
    metric: "4.8x ROAS",
    subtitle: "Meta & TikTok Acquisitions",
    number: "4020 6384 9281 3720",
    holder: "COMRIDGE GROWTH",
    brand: "ROAS SIGNATURE",
    bgGradient: "linear-gradient(135deg, #0891B2 0%, #06b6d4 50%, #0e7490 100%)",
    shadowColor: "rgba(8, 145, 178, 0.35)",
    source: "Glow & Co. Meta/TikTok Audit",
  },
  {
    id: 3,
    title: "Creator Network",
    metric: "2.4M Reach",
    subtitle: "Pakistan Creator Placements",
    number: "7291 3820 4910 8822",
    holder: "CREATIVE VOICE",
    brand: "INFLUENCER VIP",
    bgGradient: "linear-gradient(135deg, #831843 0%, #a21caf 50%, #581c87 100%)",
    shadowColor: "rgba(131, 24, 67, 0.35)",
    source: "Glow & Co. Placement Campaign",
  },
  {
    id: 4,
    title: "Growth Strategy",
    metric: "Scale-up Flow",
    subtitle: "Visibility to Revenue Loop",
    number: "5020 9382 1290 4821",
    holder: "GROWTH LOOP",
    brand: "STRATEGY PRESTIGE",
    bgGradient: "linear-gradient(135deg, #e5b842 0%, #f59e0b 50%, #d97706 100%)",
    shadowColor: "rgba(229, 184, 66, 0.35)",
    source: "Growth Studio Framework Audit",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [introState, setIntroState] = useState<"popup" | "video" | "fadeout" | "complete">("popup");
  const [animateHero, setAnimateHero] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing Growth Engine...");

  // Auto-cycle debit card details and color gradient
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % debitCardStates.length);
    }, 3800); // changes details and background gradient every 3.8 seconds

    return () => clearInterval(interval);
  }, []);

  // Preloader progress bar simulation
  useEffect(() => {
    if (introState !== "popup") return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIntroState("video");
          }, 450); // elegant transition delay
          return 100;
        }
        
        // Random progress increment for a realistic feel
        const nextVal = prev + Math.floor(Math.random() * 8) + 4;
        const currentVal = Math.min(nextVal, 100);
        
        if (currentVal < 30) {
          setLoadingText("Configuring Creative Funnels...");
        } else if (currentVal < 60) {
          setLoadingText("Bridging Audience Channels...");
        } else if (currentVal < 85) {
          setLoadingText("Syncing Creator Placements...");
        } else {
          setLoadingText("System Ready");
        }
        
        return currentVal;
      });
    }, 70);

    return () => clearInterval(interval);
  }, [introState]);

  useEffect(() => {
    if (introState === "fadeout") {
      setAnimateHero(true);
    }
  }, [introState]);

  const currentCard = debitCardStates[activeIndex];

  return (
    <>
      {/* Intro Sequence Overlay */}
      {introState !== "complete" && (
        <div
          className={`fixed inset-0 z-[99999] flex items-center justify-center bg-[#050B14] transition-opacity duration-1000 ${
            introState === "fadeout" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {/* Deep luxury royal blue & dark navy gradient background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#030712] via-[#0b1736] to-[#030712]" />
          
          {/* Decorative ambient glowing backlights */}
          <div className="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-[#1d4ed8]/20 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-[#EC4899]/15 blur-[100px] pointer-events-none" />

          <AnimatePresence mode="wait">
            {introState === "popup" ? (
              /* Preloader Loader Screen */
              <motion.div
                key="preloader"
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="relative flex flex-col items-center justify-center space-y-6 z-10"
              >
                {/* Pulsing Double Ring Logo Container */}
                <div className="relative">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="relative h-20 w-20 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md shadow-[0_0_50px_rgba(29,78,216,0.3)]"
                  >
                    <div className="relative h-14 w-14 rounded-full overflow-hidden border border-white/20">
                      <Image
                        src={tcLogo}
                        alt="Comridge Logo"
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                  </motion.div>
                  {/* Outer rotating pulse rings */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                    className="absolute -inset-2.5 rounded-full border-t border-b border-r border-[#EC4899]/30 border-l-transparent"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                    className="absolute -inset-4 rounded-full border-t border-b border-l border-[#0891B2]/20 border-r-transparent"
                  />
                </div>

                {/* Premium Brand typography */}
                <div className="text-center space-y-2">
                  <h2 className="font-display font-black text-2xl md:text-3xl tracking-[0.3em] text-white uppercase ml-[0.3em]">
                    COMRIDGE
                  </h2>
                  <p className="text-[9px] uppercase tracking-[0.4em] text-[#EC4899] font-semibold">
                    Creative Performance Agency
                  </p>
                </div>

                {/* Custom high-fidelity loading bar */}
                <div className="flex flex-col items-center space-y-3 pt-4">
                  <div className="w-56 h-[3px] bg-white/5 overflow-hidden rounded-full border border-white/5">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[#EC4899] via-[#0891B2] to-[#EC4899] shadow-[0_0_12px_rgba(8,145,178,0.8)]"
                    />
                  </div>
                  <div className="text-[9px] font-mono tracking-widest text-white/50 uppercase">
                    {loadingText} ({progress}%)
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Premium Video Showcase overlay */
              <motion.div
                key="video-reveal"
                initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-[90vw] max-w-[850px] aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(29,78,216,0.25)] bg-black z-10"
              >
                {/* Ambient edge glow framing */}
                <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none z-30" />
                <div className="absolute -inset-[1px] bg-gradient-to-tr from-[#EC4899]/30 to-[#0891B2]/30 rounded-3xl blur-[2px] opacity-60 pointer-events-none" />

                <video
                  src="/intro.webm"
                  autoPlay
                  muted
                  playsInline
                  onEnded={() => {
                    setIntroState("fadeout");
                    setTimeout(() => setIntroState("complete"), 1000); // 1s slide out
                  }}
                  className="w-full h-full object-cover relative z-20"
                />
                {/* Skip Intro button with neon hover glow */}
                <button
                  onClick={() => {
                    setIntroState("fadeout");
                    setTimeout(() => setIntroState("complete"), 1000);
                  }}
                  className="absolute bottom-6 right-6 bg-black/60 hover:bg-black/80 hover:text-[#EC4899] border border-white/10 hover:border-[#EC4899]/50 text-white text-xs font-semibold px-5 py-2.5 rounded-full backdrop-blur-md transition-all duration-300 cursor-pointer z-50 shadow-lg tracking-wider"
                >
                  Skip Showcase
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <section className="hero-sections relative min-h-[calc(100vh-4rem)] bg-[#FDF2F8] text-[#831843] overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        {/* Decorative Background Glows */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-[#EC4899]/10 blur-[130px]" />
          <div className="absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-[#0891B2]/5 blur-[130px]" />
        </div>

        <div className="container-editorial relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Left Content Column */}
          <div className="w-full lg:w-[58%] text-left space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={animateHero ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FBCFE8] bg-white/60 px-4.5 py-2 text-xs md:text-sm font-semibold text-[#EC4899] backdrop-blur-md shadow-sm"
            >
              <Sparkles className="h-4 w-4" />
              Growth partner for emerging brands
            </motion.div>

            <div className="min-h-[110px] md:min-h-[160px] lg:min-h-[200px]">
              {animateHero && (
                <HeadingReveal
                  lines={["Turning visibility", "into revenue."]}
                  className="text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.08] lg:leading-[1.12]"
                  animate={true}
                />
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={animateHero ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="space-y-8"
            >
              <p className="max-w-xl text-base md:text-lg lg:text-xl text-[#831843]/80 leading-relaxed">
                We connect audience building, content production, ad spend and checkout flows into one measurable growth system.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="/contact"
                  className="group button-slide inline-flex items-center justify-center gap-2 rounded-full bg-[#0891B2] text-white font-semibold text-base px-8 py-4 transition-all hover:bg-[#0e7490] shadow-[0_4px_25px_rgba(8,145,178,0.25)] cursor-pointer"
                >
                  <div className="button-text-wrapper flex items-center gap-2">
                    <span className="button-text flex items-center gap-2">
                      Book a consultation
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span aria-hidden="true" className="button-text button-text-hover flex items-center gap-2">
                      Book a consultation
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
                <a
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-[#FBCFE8] bg-white text-[#831843] hover:bg-[#FDF2F8]/40 font-semibold text-base px-8 py-4 transition-colors"
                >
                  View services
                </a>
              </div>

              {/* Social Proof Stats */}
              <div className="grid grid-cols-3 gap-6 pt-10 border-t border-[#FBCFE8]/40 max-w-lg">
                {[
                  { val: "6", lbl: "Growth Pillars" },
                  { val: "10+", lbl: "Sales Channels" },
                  { val: "100%", lbl: "Execution Focus" },
                ].map((s, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-2xl md:text-3xl font-bold text-[#831843]">{s.val}</div>
                    <div className="text-[10px] md:text-xs uppercase tracking-widest text-[#EC4899]">
                      {s.lbl}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Animated Debit Card Column */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={animateHero ? { opacity: 1, y: -48, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[420px] lg:w-[42%] h-[380px] flex items-center justify-center"
          >
            <motion.div
              animate={{
                background: currentCard.bgGradient,
                boxShadow: `0 30px 60px -15px ${currentCard.shadowColor}`,
              }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="relative w-full aspect-[1.58/1] rounded-[2.2rem] p-6 md:p-8 text-white border border-white/20 overflow-hidden group flex flex-col justify-between shadow-2xl"
            >
              {/* Holographic light reflect overlay */}
              <div className="absolute -inset-y-20 -inset-x-40 bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-45 group-hover:translate-x-[450px] transition-transform duration-1000 ease-out pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="h-full flex flex-col justify-between w-full relative z-10"
                >
                  {/* Card Header: Brand & Contactless Icon */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-display font-black text-sm tracking-wider text-white">COMRIDGE</span>
                      <span className="block text-[7px] font-mono opacity-80 uppercase tracking-widest mt-0.5">
                        {currentCard.brand}
                      </span>
                    </div>

                    {/* Contactless symbol */}
                    <svg className="h-5 w-5 opacity-80 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="2" fill="currentColor" />
                      <path d="M15.5 8.5a5 5 0 010 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M18.5 5.5a9 9 0 010 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* EMV Chip & Metric Badge */}
                  <div className="flex justify-between items-center mt-1">
                    {/* Golden EMV Chip */}
                    <div className="w-11 h-8 rounded bg-gradient-to-br from-[#ffd700] via-[#e5b842] to-[#b8860b] relative flex items-center justify-center border border-yellow-600/30 overflow-hidden shadow-inner">
                      <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
                        <div className="border-r border-b border-black"></div>
                        <div className="border-r border-b border-black"></div>
                        <div className="border-b border-black"></div>
                        <div className="border-r border-b border-black"></div>
                        <div className="border-r border-b border-black"></div>
                        <div className="border-b border-black"></div>
                        <div className="border-r border-black"></div>
                        <div className="border-r border-black"></div>
                        <div></div>
                      </div>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20 text-white border border-white/20 shadow-sm backdrop-blur-sm">
                      {currentCard.metric}
                    </span>
                  </div>

                  {/* Card Numbers & Validation */}
                  <div className="space-y-3">
                    {/* Card Numbers */}
                    <div className="font-mono text-base md:text-lg tracking-[0.18em] text-white/95">
                      {currentCard.number}
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="space-y-0.5">
                        <span className="block text-[6px] font-mono opacity-80 uppercase tracking-widest leading-none">Cardholder</span>
                        <span className="font-mono text-xs font-semibold tracking-wider text-white">
                          {currentCard.holder}
                        </span>
                      </div>
                      <div className="text-right space-y-0.5">
                        <span className="block text-[6px] font-mono opacity-80 uppercase tracking-widest leading-none">Valid Thru</span>
                        <span className="font-mono text-xs font-semibold tracking-wider text-white">12/30</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Detail & Source */}
                  <div className="pt-2 border-t border-white/20 flex justify-between items-center text-[7.5px] font-mono">
                    <span className="text-white font-bold uppercase tracking-wider">{currentCard.title}</span>
                    <span className="opacity-80 tracking-wider font-semibold truncate max-w-[170px]">{currentCard.subtitle}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}