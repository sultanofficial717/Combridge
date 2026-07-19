"use client";

import Link from "next/link";
import { HelpCircle, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";

const faqs = [
  {
    q: "How does Comridge help brands scale sales?",
    a: "We align your digital channels. Instead of separating your content, advertising, and checkouts, we connect them into a single growth system. We handle your performance ads, creator collaborations, and storefront checkouts to make sure every visitor is funneled directly into a customer."
  },
  {
    q: "What is Social Commerce and how do you implement it?",
    a: "Social Commerce is selling products directly within social media platforms. We design and integrate native shopping setups across Instagram, TikTok, and WhatsApp, linking them to your Shopify or ERP backends so customers can checkout in one tap without leaving the social app."
  },
  {
    q: "How do you align content with paid advertising?",
    a: "Our Content Studio produces short-form videos, product films, and hooks specifically tailored for ad placements. We run creative testing matrices in Meta and TikTok campaigns, scaling high-performing hooks dynamically based on real ROAS rather than vanity engagement metrics."
  },
  {
    q: "How long does it take to see measurable growth?",
    a: "While brand positioning builds over time, paid campaigns and checkout optimizations typically show changes in customer conversion and order volumes within the first 30 days. We provide complete transparent reports on your sales dashboard monthly."
  },
  {
    q: "Do you work with global/cross-border e-commerce brands?",
    a: "Yes, we help brands scale both in Pakistan and globally, including cross-border trade into GCC and Western markets. We optimize campaigns, multi-currency Shopify checkouts, and shipping integrations for cross-border operations."
  },
  {
    q: "How is Comridge different from a traditional marketing agency?",
    a: "Traditional agencies focus on vanity metrics like impressions, clicks, and page likes. At Comridge, we align content, advertising, and checkout systems to turn visibility into revenue. We optimize the entire path to purchase and tie our success to actual customer orders and cash flow."
  }
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };

  return (
    <>
      {/* FAQPage Structured JSON-LD Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="min-h-screen bg-[#FDF2F8] text-[#831843] pt-32 pb-24 relative overflow-hidden">
        {/* Decorative Background Glows */}
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-[#EC4899]/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 h-[500px] w-[500px] rounded-full bg-[#0891B2]/5 blur-[120px] pointer-events-none" />

        <div className="container-editorial">
          {/* Header */}
          <div className="max-w-3xl space-y-6">
            <Reveal>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#831843]/60 hover:text-[#EC4899] transition-colors mb-4 group"
              >
                <ArrowLeft size={12} className="transform group-hover:-translate-x-1 transition-transform" />
                Back to Home
              </Link>
            </Reveal>

            <Reveal delay={0.05}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EC4899]/10 border border-[#EC4899]/20 text-xs font-semibold uppercase tracking-wider text-[#EC4899]">
                Support
              </span>
              <HeadingReveal
                lines={["Frequently Asked", "Questions."]}
                highlightWords={["Questions."]}
                className="text-4xl md:text-6xl font-bold tracking-tight mt-4"
              />
              <p className="text-base md:text-lg text-[#831843]/80 max-w-xl leading-relaxed mt-4">
                Clear, transparent answers about our growth framework, channels, checkouts, and pricing models.
              </p>
            </Reveal>
          </div>

          {/* Grid of FAQ Cards */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {faqs.map((f, i) => {
              let cardClass = "";
              let qClass = "";
              let aClass = "";
              let iconColor = "";

              if (i % 3 === 0) {
                cardClass = "card-royalblue border-0 shadow-sm";
                qClass = "text-white";
                aClass = "text-white/80";
                iconColor = "text-white/80";
              } else if (i % 3 === 1) {
                cardClass = "card-gold border-0 shadow-sm";
                qClass = "text-white";
                aClass = "text-white/80";
                iconColor = "text-white/80";
              } else {
                cardClass = "card-white border border-[#FBCFE8] shadow-sm";
                qClass = "text-[#831843]";
                aClass = "text-[#831843]/80";
                iconColor = "text-[#EC4899]";
              }

              return (
                <Reveal key={i} delay={i * 0.04}>
                  <div className={`p-8 md:p-10 rounded-[2.5rem] flex gap-5 items-start h-full transition-all duration-300 ${cardClass}`}>
                    <HelpCircle size={24} className={`mt-0.5 shrink-0 ${iconColor}`} />
                    <div>
                      <h3 className={`text-xl font-bold tracking-tight leading-snug ${qClass}`}>{f.q}</h3>
                      <p className={`mt-3 text-sm leading-relaxed ${aClass}`}>{f.a}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Call to Action Footer */}
          <div className="mt-20 text-center max-w-xl mx-auto space-y-6 border-t border-[#FBCFE8] pt-16">
            <Reveal>
              <h2 className="text-2xl font-bold text-[#831843]">Have a unique business model?</h2>
              <p className="text-sm text-[#831843]/80 mt-2">
                We're always ready to talk custom checkout integrations, localized payment options, or localized marketing campaigns.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-6 py-3 text-sm font-bold text-white hover:bg-[#0e7490] transition-all shadow-[0_4px_20px_rgba(8,145,178,0.2)] hover:scale-102"
                >
                  Get in touch <ArrowUpRight size={14} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </main>
    </>
  );
}
