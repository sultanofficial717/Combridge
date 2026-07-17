"use client";

import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  niche: z.string().trim().min(2, "Which niche?").max(80),
  followers: z.string().trim().min(1, "Approximate follower count").max(40),
  socials: z.string().trim().min(3, "Add at least one profile URL").max(500),
  portfolio: z.string().trim().max(400).optional().or(z.literal("")),
  pitch: z.string().trim().min(20, "Tell us a bit more").max(1500),
});

type FormValues = z.infer<typeof schema>;

const faqs = [
  ["Is there a minimum follower count?", "No hard minimum. Strong engagement, niche clarity and content quality matter more."],
  ["How and when are creators paid?", "Payment is per brief on delivery approval. Bank transfer for domestic, Wise or PayPal for international."],
  ["Do I need to be exclusive?", "No. You keep working with anyone you like. We only ask for exclusivity on specific paid campaigns."],
  ["Which cities do you work with?", "Everywhere in Pakistan. Some briefs require on-location shoots in Islamabad, Lahore or Karachi."],
  ["Can brands be Pakistan-based only?", "Most are — but we run global campaigns for select clients too."],
];

export function CreatorApplicationForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("creator application", values);
    toast.success("Application received. Look out for us in your inbox within 5 business days.");
    reset();
  };

  return (
    <>
      <div className="grid gap-16 md:grid-cols-[1fr_2fr] md:gap-24">
        <div>
          <p className="eyebrow">FAQs</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05]">Answered.</h2>
        </div>
        <div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map(([q, a], i) => (
              <AccordionItem key={q} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left text-lg font-display hover:no-underline hover:text-ember-glow">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      <div id="apply" className="mt-24 border-t border-border pt-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow text-center">Application</p>
          <h2 className="mt-4 text-center font-display text-5xl md:text-6xl leading-[1.05]">
            Join the program.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-center text-muted-foreground">
            Tell us about you and your work. We review every application personally.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-12 rounded-3xl border border-border bg-background p-6 md:p-10" noValidate>
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Name" error={errors.name?.message}>
                <input {...register("name")} className={inputClass} placeholder="Your name" />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input {...register("email")} type="email" className={inputClass} placeholder="you@creator.com" />
              </Field>
              <Field label="Phone (optional)" error={errors.phone?.message}>
                <input {...register("phone")} className={inputClass} placeholder="+92 300 0000000" />
              </Field>
              <Field label="Primary niche" error={errors.niche?.message}>
                <input {...register("niche")} className={inputClass} placeholder="Fashion, lifestyle, tech…" />
              </Field>
              <Field label="Approx. total followers" error={errors.followers?.message}>
                <input {...register("followers")} className={inputClass} placeholder="e.g. 45k" />
              </Field>
              <Field label="Portfolio / reel (optional)" error={errors.portfolio?.message}>
                <input {...register("portfolio")} className={inputClass} placeholder="Drive, Behance or YouTube link" />
              </Field>
              <div className="md:col-span-2">
                <Field label="Social profile URLs" error={errors.socials?.message}>
                  <input {...register("socials")} className={inputClass} placeholder="Instagram, TikTok, YouTube — comma separated" />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="Tell us about your work" error={errors.pitch?.message}>
                  <textarea {...register("pitch")} rows={5} className={inputClass} placeholder="What do you make? What brands would you love to work with?" />
                </Field>
              </div>
            </div>

            <button type="submit" disabled={isSubmitting} className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-7 py-4 text-sm font-medium text-primary-foreground transition hover:bg-ember-glow disabled:opacity-60">
              {isSubmitting ? "Sending…" : "Submit application"}
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm placeholder:text-muted-foreground/60 outline-none transition focus:border-ember focus:bg-background";

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-destructive">{error}</span>}
    </label>
  );
}