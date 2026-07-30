"use client";

import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState } from "react";

const creatorSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  niche: z.string().trim().min(2, "Which niche?").max(80),
  followers: z.string().trim().min(1, "Approximate follower count").max(40),
  socials: z.string().trim().min(3, "Add at least one profile URL").max(500),
  portfolio: z.string().trim().max(400).optional().or(z.literal("")),
  pitch: z.string().trim().min(20, "Tell us a bit more").max(1500),
});

const ambassadorSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  university: z.string().trim().min(2, "University name").max(100),
  program: z.string().trim().min(2, "Academic program").max(100),
  year: z.string().trim().min(1, "Year of study").max(20),
  socials: z.string().trim().min(3, "Add at least one profile URL").max(500),
  pitch: z.string().trim().min(20, "Why do you want to be an ambassador?").max(1500),
});

type CreatorFormValues = z.infer<typeof creatorSchema>;
type AmbassadorFormValues = z.infer<typeof ambassadorSchema>;

const faqs = [
  [
    "Is there a minimum follower count?",
    "No hard minimum. Strong engagement, niche clarity and content quality matter more.",
  ],
  [
    "How and when are creators paid?",
    "Payment is per brief on delivery approval. Bank transfer for domestic, Wise or PayPal for international.",
  ],
  [
    "Do I need to be exclusive?",
    "No. You keep working with anyone you like. We only ask for exclusivity on specific paid campaigns.",
  ],
  [
    "Which cities do you work with?",
    "Everywhere in Pakistan. Some briefs require on-location shoots in Islamabad, Lahore or Karachi.",
  ],
  [
    "Can brands be Pakistan-based only?",
    "Most are — but we run global campaigns for select clients too.",
  ],
];

export function CreatorApplicationForm() {
  const [mode, setMode] = useState<"creator" | "ambassador">("creator");

  const creatorForm = useForm<CreatorFormValues>({
    resolver: zodResolver(creatorSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      niche: "",
      followers: "",
      socials: "",
      portfolio: "",
      pitch: "",
    },
  });

  const ambassadorForm = useForm<AmbassadorFormValues>({
    resolver: zodResolver(ambassadorSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      university: "",
      program: "",
      year: "",
      socials: "",
      pitch: "",
    },
  });

  const onSubmit = async () => {
    if (mode === "creator") {
      const { handleSubmit } = creatorForm;
      await handleSubmit(async (values) => {
        await new Promise((r) => setTimeout(r, 800));
        console.log("creator application", values);
        toast.success(
          "Application received. Look out for us in your inbox within 5 business days.",
        );
        creatorForm.reset();
      })();
    } else {
      const { handleSubmit } = ambassadorForm;
      await handleSubmit(async (values) => {
        await new Promise((r) => setTimeout(r, 800));
        console.log("ambassador application", values);
        toast.success(
          "Application received. Look out for us in your inbox within 5 business days.",
        );
        ambassadorForm.reset();
      })();
    }
  };

  const toggleHandler = (m: "creator" | "ambassador") => {
    setMode(m);
    // Reset the form for the new mode
    if (m === "creator") {
      creatorForm.reset({
        name: "",
        email: "",
        phone: "",
        niche: "",
        followers: "",
        socials: "",
        portfolio: "",
        pitch: "",
      });
    } else {
      ambassadorForm.reset({
        name: "",
        email: "",
        phone: "",
        university: "",
        program: "",
        year: "",
        socials: "",
        pitch: "",
      });
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#FBCFE8] bg-[#FDF2F8]/30 px-4 py-3 text-sm text-[#831843] placeholder-[#831843]/50 outline-none transition focus:border-[#EC4899] focus:bg-white";

  function Field({
    label,
    error,
    children,
  }: {
    label: string;
    error?: string;
    children: ReactNode;
  }) {
    return (
      <label className="block">
        <span className="eyebrow mb-2 block text-[#EC4899]/70 font-semibold">{label}</span>
        {children}
        {error && <span className="mt-1.5 block text-xs text-rose-600 font-semibold">{error}</span>}
      </label>
    );
  }

  // Compute the thumb class for the slider
  const thumbClass = `flex-shrink-0 h-5 w-5 rounded-full bg-white shadow transition-all duration-200 ${mode === "ambassador" ? "translate-x-5" : "translate-x-0"}`;

  return (
    <>
      <div className="grid gap-16 md:grid-cols-[1fr_2fr] md:gap-24 bg-white">
        <div>
          <p className="eyebrow text-[#EC4899]">FAQs</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05] font-bold text-[#831843]">
            Answered.
          </h2>
        </div>
        <div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map(([q, a], i) => (
              <AccordionItem key={q} value={`item-${i}`} className="border-[#FBCFE8]/60">
                <AccordionTrigger className="text-left text-lg font-display font-semibold hover:no-underline text-[#831843] hover:text-[#EC4899] transition-colors">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-[#831843]/80 text-sm leading-relaxed">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      <div id="apply" className="mt-24 border-t border-[#FBCFE8]/40 pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow text-center text-[#EC4899]">Application</p>
          <h2 className="mt-4 text-center font-display text-5xl md:text-6xl leading-[1.05] font-bold text-[#831843]">
            Join the {mode === "creator" ? "Creator" : "University Ambassador"} Program.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-center text-[#831843]/80">
            Tell us about you and your work. We review every application personally.
          </p>

          {/* Toggle between Creator and Ambassador */}
          <div className="mb-6 flex items-center gap-4">
            <span className="text-[#831843]/80 font-medium">I want to apply as a:</span>
            <div className="relative h-6 w-11">
              <input
                type="checkbox"
                checked={mode === "ambassador"}
                onChange={(e) => toggleHandler(e.target.checked ? "ambassador" : "creator")}
                className="peer absolute inset-0 h-px w-px opacity-0"
              />
              <div className="flex h-6 w-11 items-center rounded-full bg-[#FDF2F8]/30 transition-all duration-200">
                {/* Slider thumb */}
                <div className={thumbClass} />
              </div>
              {/* Labels */}
              <div className="absolute inset-0 flex px-2 pointer-events-none">
                <span className="ml-auto mr-0.5 text-xs text-[#831843]/60">Creator</span>
                <span className="mr-auto ml-0.5 text-xs text-[#831843]/60">Ambassador</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={() => onSubmit()}
            className="mt-12 rounded-3xl border border-[#FBCFE8] bg-white p-6 md:p-10 shadow-sm"
            noValidate
          >
            <div className="grid gap-5 md:grid-cols-2">
              {mode === "creator" ? (
                <>
                  <Field label="Name" error={creatorForm.formState.errors.name?.message}>
                    <input
                      {...creatorForm.register("name")}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Email" error={creatorForm.formState.errors.email?.message}>
                    <input
                      {...creatorForm.register("email")}
                      type="email"
                      className={inputClass}
                      placeholder="you@creator.com"
                    />
                  </Field>
                  <Field
                    label="Phone (optional)"
                    error={creatorForm.formState.errors.phone?.message}
                  >
                    <input
                      {...creatorForm.register("phone")}
                      className={inputClass}
                      placeholder="+92 300 0000000"
                    />
                  </Field>
                  <Field label="Primary niche" error={creatorForm.formState.errors.niche?.message}>
                    <input
                      {...creatorForm.register("niche")}
                      className={inputClass}
                      placeholder="Fashion, lifestyle, tech…"
                    />
                  </Field>
                  <Field
                    label="Approx. total followers"
                    error={creatorForm.formState.errors.followers?.message}
                  >
                    <input
                      {...creatorForm.register("followers")}
                      className={inputClass}
                      placeholder="e.g. 45k"
                    />
                  </Field>
                  <Field
                    label="Portfolio / reel (optional)"
                    error={creatorForm.formState.errors.portfolio?.message}
                  >
                    <input
                      {...creatorForm.register("portfolio")}
                      className={inputClass}
                      placeholder="Drive, Behance or YouTube link"
                    />
                  </Field>
                  <div className="md:col-span-2">
                    <Field
                      label="Social profile URLs"
                      error={creatorForm.formState.errors.socials?.message}
                    >
                      <input
                        {...creatorForm.register("socials")}
                        className={inputClass}
                        placeholder="Instagram, TikTok, YouTube — comma separated"
                      />
                    </Field>
                  </div>
                  <div className="md:col-span-2">
                    <Field
                      label="Tell us about your work"
                      error={creatorForm.formState.errors.pitch?.message}
                    >
                      <textarea
                        {...creatorForm.register("pitch")}
                        rows={5}
                        className={inputClass}
                        placeholder="What do you make? What brands would you love to work with?"
                      />
                    </Field>
                  </div>
                </>
              ) : (
                <>
                  <Field label="Name" error={ambassadorForm.formState.errors.name?.message}>
                    <input
                      {...ambassadorForm.register("name")}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Email" error={ambassadorForm.formState.errors.email?.message}>
                    <input
                      {...ambassadorForm.register("email")}
                      type="email"
                      className={inputClass}
                      placeholder="you@university.edu"
                    />
                  </Field>
                  <Field
                    label="Phone (optional)"
                    error={ambassadorForm.formState.errors.phone?.message}
                  >
                    <input
                      {...ambassadorForm.register("phone")}
                      className={inputClass}
                      placeholder="+92 300 0000000"
                    />
                  </Field>
                  <Field
                    label="University"
                    error={ambassadorForm.formState.errors.university?.message}
                  >
                    <input
                      {...ambassadorForm.register("university")}
                      className={inputClass}
                      placeholder="University name"
                    />
                  </Field>
                  <Field
                    label="Academic program"
                    error={ambassadorForm.formState.errors.program?.message}
                  >
                    <input
                      {...ambassadorForm.register("program")}
                      className={inputClass}
                      placeholder="e.g. Computer Science, Business"
                    />
                  </Field>
                  <Field
                    label="Year of study"
                    error={ambassadorForm.formState.errors.year?.message}
                  >
                    <input
                      {...ambassadorForm.register("year")}
                      className={inputClass}
                      placeholder="e.g. 2nd year, Final year"
                    />
                  </Field>
                  <div className="md:col-span-2">
                    <Field
                      label="Social profile URLs"
                      error={ambassadorForm.formState.errors.socials?.message}
                    >
                      <input
                        {...ambassadorForm.register("socials")}
                        className={inputClass}
                        placeholder="Instagram, TikTok, YouTube — comma separated"
                      />
                    </Field>
                  </div>
                  <div className="md:col-span-2">
                    <Field
                      label="Tell us why you want to be an ambassador"
                      error={ambassadorForm.formState.errors.pitch?.message}
                    >
                      <textarea
                        {...ambassadorForm.register("pitch")}
                        rows={5}
                        className={inputClass}
                        placeholder="Why do you want to represent The Comridge on campus?"
                      />
                    </Field>
                  </div>
                </>
              )}
            </div>

            <button
              type="submit"
              disabled={
                mode === "creator"
                  ? creatorForm.formState.isSubmitting
                  : ambassadorForm.formState.isSubmitting
              }
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0891B2] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0e7490] hover:scale-102 disabled:opacity-60 shadow-[0_4px_20px_rgba(8,145,178,0.2)] cursor-pointer"
            >
              {mode === "creator"
                ? creatorForm.formState.isSubmitting
                  ? "Sending…"
                  : "Submit application"
                : ambassadorForm.formState.isSubmitting
                  ? "Sending…"
                  : "Submit application"}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
