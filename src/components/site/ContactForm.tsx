"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FormSuccessModal } from "@/components/site/FormSuccessModal";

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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "contact", data: values }),
      });

      if (res.ok) {
        toast.success("Message sent and saved successfully!");
        setIsSubmitted(true);
        setShowModal(true);
        reset();
      } else {
        toast.error("Failed to save submission. Please try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("Network error. Please check your connection.");
    }
  };

  return (
    <>
      <FormSuccessModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Submission Successful!"
        message="Thank you for contacting Comridge. Our team has received your message and will contact you shortly."
      />

      {isSubmitted ? (
        <div className="sap-card border border-[#b7ff33]/40 p-8 md:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#b7ff33]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="grid h-16 w-16 place-items-center rounded-full bg-[#b7ff33]/20 text-[#b7ff33] border border-[#b7ff33]/40 mx-auto shadow-[0_0_25px_rgba(183,255,51,0.3)]">
            <CheckCircle2 size={32} />
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-bold text-white font-display">Message Received!</h3>
            <p className="text-sm md:text-base text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you for contacting Comridge. Your details have been stored and our team will contact you shortly.
            </p>
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="sap-btn-dark text-xs px-6 py-3 font-semibold cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="sap-card border border-[#252532] p-6 md:p-10 shadow-2xl relative overflow-hidden" noValidate>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#b7ff33]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="grid gap-5 md:grid-cols-2 relative z-10">
            <Field id="contact-name" label="Name" error={errors.name?.message}>
              <input id="contact-name" {...register("name")} className={inputClass} placeholder="Your name" />
            </Field>
            <Field id="contact-email" label="Email" error={errors.email?.message}>
              <input id="contact-email" {...register("email")} type="email" className={inputClass} placeholder="you@brand.com" />
            </Field>
            <Field id="contact-phone" label="Phone (optional)" error={errors.phone?.message}>
              <input id="contact-phone" {...register("phone")} className={inputClass} placeholder="+92 300 0000000" />
            </Field>
            <Field id="contact-company" label="Company (optional)" error={errors.company?.message}>
              <input id="contact-company" {...register("company")} className={inputClass} placeholder="Company name" />
            </Field>
            <div className="md:col-span-2">
              <Field id="contact-subject" label="Subject" error={errors.subject?.message}>
                <input id="contact-subject" {...register("subject")} className={inputClass} placeholder="What's this about?" />
              </Field>
            </div>
            <div className="md:col-span-2">
              <Field id="contact-message" label="Message" error={errors.message?.message}>
                <textarea id="contact-message" {...register("message")} rows={5} className={inputClass} placeholder="Tell us about your brand, goals and timeline." />
              </Field>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="sap-btn-lime mt-8 w-full md:w-auto text-sm py-4 px-8 font-bold cursor-pointer">
            {isSubmitting ? "Sending…" : "Send Message"}
            <ArrowUpRight size={16} />
          </button>
          <p className="mt-4 text-xs text-slate-400 relative z-10">
            By sending, you agree to be contacted about your inquiry. We don't share your information.
          </p>
        </form>
      )}
    </>
  );
}

const inputClass =
  "w-full rounded-xl border border-[#252532] bg-[#0a0a0c] text-white px-4 py-3 text-sm placeholder:text-slate-500 outline-none transition focus:border-[#b7ff33]";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[10px] font-mono tracking-widest text-[#b7ff33] font-semibold uppercase mb-2 block cursor-pointer">
        {label}
      </label>
      {children}
      {error && <span className="mt-1.5 block text-xs text-rose-400 font-semibold">{error}</span>}
    </div>
  );
}