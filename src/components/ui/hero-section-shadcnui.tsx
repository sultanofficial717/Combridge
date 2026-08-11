"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowUpRight, Check, ShieldCheck, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import tcLogo from "@/tc logo.jpeg";
import { toast } from "sonner";
import { FormSuccessModal } from "@/components/site/FormSuccessModal";

const debitCardStates = [
  {
    id: 1,
    title: "Social Commerce SAP",
    metric: "+214% Revenue",
    subtitle: "Shopify & TikTok Shop automation",
    number: "8842 9182 3840 2026",
    holder: "MUHAMMAD SULTAN",
    brand: "COMMERCE PLATINUM",
    bgGradient: "linear-gradient(135deg, #141419 0%, #1c2612 100%)",
    shadowColor: "rgba(183, 255, 51, 0.25)",
    source: "Threads & Co. Case Study Q4",
  },
  {
    id: 2,
    title: "Paid Media Scale",
    metric: "4.8x ROAS",
    subtitle: "Meta & TikTok Acquisitions",
    number: "4020 6384 9281 3720",
    holder: "COMRIDGE GROWTH",
    brand: "ROAS SIGNATURE",
    bgGradient: "linear-gradient(135deg, #141419 0%, #0e242c 100%)",
    shadowColor: "rgba(0, 216, 246, 0.25)",
    source: "Glow & Co. Meta/TikTok Audit",
  },
  {
    id: 3,
    title: "Creator Seeding",
    metric: "3.2M Reach",
    subtitle: "Creator Seeding Placements",
    number: "7291 3820 4910 8822",
    holder: "CREATIVE VOICE",
    brand: "INFLUENCER VIP",
    bgGradient: "linear-gradient(135deg, #141419 0%, #201428 100%)",
    shadowColor: "rgba(168, 85, 247, 0.25)",
    source: "Glow & Co. Seeding Campaign",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [joinedWaitlist, setJoinedWaitlist] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedWaitlist = localStorage.getItem("waitlistJoined");
      if (savedWaitlist === "true") {
        setJoinedWaitlist(true);
      }
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % debitCardStates.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const currentCard = debitCardStates[activeIndex];

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "waitlist", data: { email, source: "Hero Waitlist" } }),
      });

      if (res.ok) {
        setJoinedWaitlist(true);
        setShowModal(true);
        toast.success("Joined waitlist & saved!");
        if (typeof window !== "undefined") {
          localStorage.setItem("waitlistJoined", "true");
        }
      } else {
        toast.error("Failed to join waitlist. Please try again.");
      }
    } catch (err) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <FormSuccessModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Joined Waitlist!"
        message="Thank you for signing up. You have been added to the Comridge VIP waitlist and our team will contact you shortly with early access."
      />

      <section className="relative min-h-[calc(100vh-4rem)] bg-[#0a0a0c] text-white overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        {/* Ambient Radial Background Glows */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-[#b7ff33]/10 blur-[140px]" />
          <div className="absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-[#00d8f6]/5 blur-[140px]" />
        </div>

        <div className="container-editorial relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Left Column */}
          <div className="w-full lg:w-[58%] text-left space-y-8">
            <div className="sap-badge inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#b7ff33]" />
              Clean & Modern SAP Template Integration
            </div>

            {/* Main Hero Title - Neon Lime & Display Typography */}
            <div className="space-y-2">
              <h1 className="text-5xl md:text-7xl xl:text-8xl font-display font-extrabold tracking-tight leading-[1.05] text-white">
                Streamline Your Brand, <br />
                <span className="text-[#b7ff33] drop-shadow-[0_0_35px_rgba(183,255,51,0.4)]">
                  From Visibility to Revenue.
                </span>
              </h1>
            </div>

            <div className="space-y-8 pt-2">
              <p className="max-w-xl text-base md:text-lg lg:text-xl text-slate-300 leading-relaxed font-normal">
                Connect social commerce checkouts, paid media acquisition, creator seeding, and custom growth loops into one high-converting system.
              </p>

              {/* Waitlist Form / Action Buttons */}
              <div className="space-y-4 max-w-lg">
                <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="hero-waitlist-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email..."
                      className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#141419] border border-[#252532] text-white placeholder-slate-500 focus:outline-none focus:border-[#b7ff33] text-sm"
                      required
                    />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="sap-btn-lime text-sm py-3.5 px-7 font-bold cursor-pointer">
                    <span>{joinedWaitlist ? "Joined Waitlist!" : isSubmitting ? "Saving..." : "Join Waitlist"}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#b7ff33]" />
                    Join 3k+ Members
                  </span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#b7ff33]" />
                    No credit card required
                  </span>
                </div>
              </div>

              {/* Social Proof Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#252532] max-w-lg">
                {[
                  { val: "+214%", lbl: "Sales Growth" },
                  { val: "4.8x", lbl: "Scaled ROAS" },
                  { val: "3.2M", lbl: "Audience Reach" },
                ].map((s, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-2xl md:text-3xl font-extrabold text-[#b7ff33] font-display">{s.val}</div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                      {s.lbl}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Animated Bento Card */}
          <div className="relative w-full max-w-[440px] lg:w-[42%] h-[390px] flex items-center justify-center">
            <motion.div
              animate={{
                background: currentCard.bgGradient,
                boxShadow: `0 30px 60px -15px ${currentCard.shadowColor}`,
              }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="relative w-full aspect-[1.58/1] rounded-[2rem] p-6 md:p-8 text-white border border-[#252532] overflow-hidden group flex flex-col justify-between shadow-2xl"
            >
              <div className="flex items-center justify-between z-10">
                <span className="text-xs font-mono text-[#b7ff33] uppercase tracking-wider font-semibold">
                  {currentCard.brand}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#b7ff33]/15 text-[#b7ff33] text-[10px] font-mono border border-[#b7ff33]/30">
                  LIVE METRIC
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="z-10 space-y-2 my-auto"
                >
                  <div className="text-4xl md:text-5xl font-extrabold font-display text-white">
                    {currentCard.metric}
                  </div>
                  <div className="text-sm font-semibold text-[#b7ff33]">{currentCard.title}</div>
                  <div className="text-xs text-slate-300">{currentCard.subtitle}</div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between text-xs text-slate-400 border-t border-[#252532] pt-4 z-10">
                <span>{currentCard.holder}</span>
                <span className="font-mono text-slate-300">{currentCard.number.slice(-9)}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}