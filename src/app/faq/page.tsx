"use client";

import Link from "next/link";
import { HelpCircle, ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

const faqs = [
  {
    q: "How does Comridge SAP help brands scale sales?",
    a: "We align your digital channels into a single growth system. We handle your performance ads, creator seeding collaborations, and storefront checkouts to ensure every visitor is funneled directly into a paying customer."
  },
  {
    q: "What is Social Commerce SAP and how do you implement it?",
    a: "Social Commerce SAP is selling products directly within social media platforms. We design and integrate native shopping setups across Instagram, TikTok, and WhatsApp, linking them to your Shopify or ERP backends so customers can checkout in one tap."
  },
  {
    q: "How do you align content with paid advertising?",
    a: "Our Content Studio produces short-form videos, product films, and hooks specifically tailored for ad placements. We run creative testing matrices in Meta and TikTok campaigns, scaling high-performing hooks dynamically based on real ROAS."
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
    q: "How is Comridge SAP different from a traditional marketing agency?",
    a: "Traditional agencies focus on vanity metrics like impressions, clicks, and page likes. At Comridge SAP, we align content, advertising, and checkout systems to turn visibility into revenue. We optimize the entire path to purchase and tie our success to actual customer orders and cash flow."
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
    <div className="min-h-screen bg-[#0a0a0c] text-white pt-28 pb-24 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Decorative Background Glows */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-[#b7ff33]/5 blur-[140px] pointer-events-none" />

      <div className="container-editorial relative z-10">
        {/* Header */}
        <div className="max-w-3xl space-y-6">
          <Breadcrumbs items={[{ label: "FAQ" }]} />

          <Reveal delay={0.05}>
            <span className="sap-badge inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
              Support & Answers
            </span>
            <HeadingReveal
              lines={["Frequently Asked", "Questions."]}
              highlightWords={["Questions."]}
              className="text-4xl md:text-6xl font-bold tracking-tight mt-4 text-white"
            />
            <p className="text-base md:text-lg text-slate-300 max-w-xl leading-relaxed mt-4">
              Clear, transparent answers about our SAP growth framework, channels, checkouts, and performance models.
            </p>
          </Reveal>
        </div>

        {/* Grid of FAQ Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="sap-card p-8 md:p-10 flex gap-5 items-start h-full border border-[#252532] group">
                <HelpCircle size={22} className="mt-0.5 shrink-0 text-[#b7ff33] group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="text-xl font-bold tracking-tight leading-snug text-white group-hover:text-[#b7ff33] transition-colors">
                    {f.q}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Call to Action Footer */}
        <div className="mt-20 text-center max-w-xl mx-auto space-y-6 border-t border-[#252532] pt-16">
          <Reveal>
            <h2 className="text-2xl font-bold text-white">Have a unique business model?</h2>
            <p className="text-sm text-slate-300 mt-2">
              We're always ready to talk custom checkout integrations, localized payment options, or performance marketing campaigns.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="sap-btn-lime inline-flex items-center gap-2 text-sm px-6 py-3 font-bold"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
