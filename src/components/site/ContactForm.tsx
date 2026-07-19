"use client";

import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  subject: z.string().trim().min(2, "Add a short subject").max(160),
  message: z.string().trim().min(10, "Tell us a little more").max(2000),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    console.log("contact submission", values);
    toast.success("Message sent. We'll be in touch within one business day.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-[2rem] card-royalblue border-0 p-6 md:p-10 shadow-xl relative overflow-hidden" noValidate>
      <div className="absolute inset-0 bg-radial-gradient from-[#0891B2]/20 via-transparent to-transparent pointer-events-none" />
      <div className="grid gap-5 md:grid-cols-2 relative z-10">
        <Field label="Name" error={errors.name?.message}>
          <input {...register("name")} className={inputClass} placeholder="Your name" />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input {...register("email")} type="email" className={inputClass} placeholder="you@brand.com" />
        </Field>
        <Field label="Phone (optional)" error={errors.phone?.message}>
          <input {...register("phone")} className={inputClass} placeholder="+92 300 0000000" />
        </Field>
        <Field label="Company (optional)" error={errors.company?.message}>
          <input {...register("company")} className={inputClass} placeholder="Company name" />
        </Field>
        <div className="md:col-span-2">
          <Field label="Subject" error={errors.subject?.message}>
            <input {...register("subject")} className={inputClass} placeholder="What's this about?" />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Message" error={errors.message?.message}>
            <textarea {...register("message")} rows={5} className={inputClass} placeholder="Tell us about your brand, goals and timeline." />
          </Field>
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0891B2] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0e7490] hover:scale-102 disabled:opacity-60 md:w-auto relative z-10 cursor-pointer shadow-md">
        {isSubmitting ? "Sending…" : "Send message"}
        <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>
      <p className="mt-4 text-xs text-white/70 relative z-10">
        By sending, you agree to be contacted about your inquiry. We don't share your info.
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/20 bg-white/10 text-white px-4 py-3 text-sm placeholder:text-white/60 outline-none transition focus:border-white focus:bg-white/20";

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-[10px] font-mono tracking-[0.2em] text-white font-bold uppercase mb-2 block">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-rose-300 font-semibold">{error}</span>}
    </label>
  );
}