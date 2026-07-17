"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, BarChart3, ShoppingBag, Users, Zap } from "lucide-react";

const cardData = [
  {
    id: 1,
    title: "Social Commerce",
    metric: "+182% Sales",
    desc: "Shopify & Instagram checkout",
    icon: ShoppingBag,
    color: "#050e26",
    className: "card-gold",
    chartColor: "#050e26",
    chart: [30, 45, 35, 60, 85, 70, 95],
  },
  {
    id: 2,
    title: "Paid Media & Ads",
    metric: "4.8x ROAS",
    desc: "Meta & TikTok acquisitions",
    icon: BarChart3,
    color: "#e5b842",
    className: "card-royalblue",
    chartColor: "#e5b842",
    chart: [20, 30, 50, 40, 75, 90, 110],
  },
  {
    id: 3,
    title: "Creator Program",
    metric: "2.4M Reach",
    desc: "Curated performance collabs",
    icon: Users,
    color: "#1d4ed8",
    className: "card-white",
    chartColor: "#1d4ed8",
    chart: [40, 35, 55, 65, 80, 75, 100],
  },
  {
    id: 4,
    title: "Growth Studio",
    metric: "Scale-up",
    desc: "Visibility to revenue funnel",
    icon: Zap,
    color: "#ffffff",
    className: "card-royalblue border-dashed border-[#e5b842]/40",
    chartColor: "#ffffff",
    chart: [15, 25, 45, 60, 55, 85, 120],
  },
];

export function HeroSection() {
  const [dropping, setDropping] = useState(false);
  const [cardList, setCardList] = useState([0, 1, 2, 3]);

  // Card slide-out dropping loop
  useEffect(() => {
    const interval = setInterval(() => {
      setDropping(true);
  
      setTimeout(() => {
        setCardList((prev) => {
          const next = [...prev];
          const last = next.pop()!;
          next.unshift(last); // Put the front card at the back of the stack
          return next;
        });
        setDropping(false);
      }, 800);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-sections relative min-h-[calc(100vh-4rem)] bg-[#050e26] text-white overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Glow Effects */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-[#2563eb]/10 blur-[130px]" />
        <div className="absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-[#e5b842]/8 blur-[130px]" />
      </div>

      <div className="container-editorial relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Left Content Column */}
        <div className="w-full lg:w-[58%] text-left space-y-8 once-in">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4.5 py-2 text-xs md:text-sm font-medium text-[#e5b842] backdrop-blur-md">
            <Sparkles className="h-4 w-4" />
            Growth partner for emerging brands
          </div>

          <h1 className="text-balance text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.08] lg:leading-[1.12]">
            From <span className="italic font-normal font-display text-[#e5b842]">Visibility</span>
            <br />
            &amp; Growth to Revenue.
          </h1>

          <p className="max-w-xl text-base md:text-lg lg:text-xl text-[#B5B5B5] leading-relaxed">
            We connect audience building, content production, ad spend and checkout flows into one measurable growth system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="/contact"
              className="group button-slide inline-flex items-center justify-center gap-2 rounded-full bg-[#e5b842] text-black font-semibold text-base px-8 py-4 transition-all hover:bg-[#d4a32c] shadow-[0_4px_25px_rgba(229,184,66,0.25)]"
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
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 font-semibold text-base px-8 py-4 transition-colors"
            >
              View services
            </a>
          </div>

          {/* Social Proof Stats */}
          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10 max-w-lg">
            {[
              { val: "6", lbl: "Growth Pillars" },
              { val: "10+", lbl: "Sales Channels" },
              { val: "100%", lbl: "Execution Focus" },
            ].map((s, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold text-white">{s.val}</div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-[#9db2e6]">
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Media Cards Stack Column */}
        <div className="relative w-full max-w-[340px] md:max-w-[380px] lg:max-w-none lg:w-[42%] h-[460px] flex items-center justify-center">
          <div className={`homeHeader__mediaCards relative w-[280px] h-[360px] z-10 ${dropping ? "dropping" : ""}`}>
            {cardList.map((cardIndex, stackPosition) => {
              const card = cardData[cardIndex];
              const Icon = card.icon;
              const isFront = stackPosition === 3;
              const isMiddleFront = stackPosition === 2;
              const isMiddleBack = stackPosition === 1;
              const isBack = stackPosition === 0;

              // Compute stack styles
              let rotate = 0;
              let scale = 1;
              let zIndex = stackPosition;
              let opacity = 1;

              if (isFront) {
                rotate = -8;
                scale = 1;
              } else if (isMiddleFront) {
                rotate = 0;
                scale = 0.95;
              } else if (isMiddleBack) {
                rotate = 8;
                scale = 0.9;
              } else if (isBack) {
                rotate = 16;
                scale = 0.85;
                opacity = dropping ? 0 : 0.6; // Fade in from the back when dropping
              }

              return (
                <div
                  key={card.id}
                  className={`homeHeader__mediaCard absolute inset-0 w-full h-full rounded-[2rem] p-6 shadow-2xl flex flex-col justify-between transition-all duration-700 ease-out origin-center ${
                    card.className
                  } ${
                    isFront && dropping ? "drop opacity-0 translate-y-[380px] rotate-[20deg] scale-90" : ""
                  }`}
                  style={{
                    transform: isFront && dropping ? undefined : `rotate(${rotate}deg) scale(${scale})`,
                    zIndex,
                    opacity: isFront && dropping ? undefined : opacity,
                    pointerEvents: isFront ? "auto" : "none",
                  }}
                >
                  {/* Card Header */}
                  <div className="flex justify-between items-start">
                    <div className="p-3.5 rounded-2xl bg-[#050e26]/10 border border-[#050e26]/10">
                      <Icon className="h-6 w-6" style={{ color: card.chartColor }} />
                    </div>
                    <span
                      className="text-sm font-semibold px-3 py-1.5 rounded-full bg-[#050e26]/5 border border-[#050e26]/10"
                      style={{ color: card.color }}
                    >
                      {card.metric}
                    </span>
                  </div>

                  {/* Card Body & Title */}
                  <div className="space-y-2.5">
                    <h3 className="text-2xl font-bold tracking-tight">{card.title}</h3>
                    <p className="text-xs leading-relaxed">{card.desc}</p>
                  </div>

                  {/* Card Custom Inline Chart Visualization */}
                  <div className="h-20 w-full flex items-end gap-1.5 pt-4 border-t border-[#050e26]/10">
                    {card.chart.map((val, barIdx) => (
                      <div
                        key={barIdx}
                        className="flex-1 rounded-t-sm transition-all duration-500"
                        style={{
                          height: `${(val / 120) * 100}%`,
                          opacity: barIdx === card.chart.length - 1 ? 1 : 0.2 + barIdx * 0.1,
                          backgroundColor: card.chartColor,
                        }}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}