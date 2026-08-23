"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowUpRight, CheckCircle2, HelpCircle } from "lucide-react";
import { FormSuccessModal } from "@/components/site/FormSuccessModal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
    "No hard minimum. Strong engagement, niche clarity and content quality matter more than vanity numbers.",
  ],
  [
    "How and when are creators paid?",
    "Payment is per brief on delivery approval. Bank transfer for domestic, Wise or PayPal for international creators.",
  ],
  [
    "Do I need to be exclusive?",
    "No. You keep working with anyone you like. We only ask for exclusivity on specific brand campaigns.",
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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("Application Received!");
  const [modalMessage, setModalMessage] = useState("Thank you for applying.");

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

  const onCreatorSubmit = async (values: CreatorFormValues) => {
    try {
      const payload = {
        formType: "creator",
        name: values.name,
        email: values.email,
        phone: values.phone || "",
        niche: values.niche,
        followerCount: values.followers,
        followers: values.followers,
        portfolioLink: values.portfolio || "",
        portfolio: values.portfolio || "",
        socialProfiles: values.socials,
        socials: values.socials,
        workDescription: values.pitch,
        pitch: values.pitch,
        type: "Creator",
      };

      const res = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: payload,
          ...payload,
        }),
      });

      if (res.ok) {
        toast.success("Creator application submitted successfully!");
        setModalTitle("Creator Application Received!");
        setModalMessage(
          "Thank you for applying to the Comridge Creator Program. Our network team will review your application and contact you shortly."
        );
        setIsSubmitted(true);
        setShowModal(true);
        creatorForm.reset();
      } else {
        toast.error("Failed to store application. Please try again.");
      }
    } catch (err) {
      console.error("Creator submit error:", err);
      toast.error("Network error. Please try again.");
    }
  };

  const onAmbassadorSubmit = async (values: AmbassadorFormValues) => {
    try {
      const payload = {
        formType: "ambassador",
        name: values.name,
        email: values.email,
        phone: values.phone || "",
        university: values.university,
        academicProgram: values.program,
        program: values.program,
        yearOfStudy: values.year,
        year: values.year,
        socialProfiles: values.socials,
        socials: values.socials,
        ambassadorReason: values.pitch,
        pitch: values.pitch,
        type: "Campus Ambassador",
      };

      const res = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: payload,
          ...payload,
        }),
      });

      if (res.ok) {
        toast.success("Campus Ambassador application submitted successfully!");
        setModalTitle("Ambassador Application Received!");
        setModalMessage(
          "Thank you for applying as a Campus Ambassador for Comridge. Our team will review your application and get in touch with you."
        );
        setIsSubmitted(true);
        setShowModal(true);
        ambassadorForm.reset();
      } else {
        toast.error("Failed to store application. Please try again.");
      }
    } catch (err) {
      console.error("Ambassador submit error:", err);
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <>
      <FormSuccessModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={modalTitle}
        message={modalMessage}
      />

      <div className="bg-[#0a0a0c] text-white py-12">
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16 items-start">
          {/* Left Side FAQs */}
          <div>
            <span className="sap-badge inline-flex items-center gap-1.5 mb-4">
              <HelpCircle className="w-3.5 h-3.5 text-[#b7ff33]" />
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-8">
              Got questions? <br />
              <span className="sap-gradient-text">We've got answers.</span>
            </h2>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map(([q, a], i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="sap-card border border-[#252532] px-6 py-2">
                  <AccordionTrigger className="text-left font-display font-bold text-white hover:text-[#b7ff33] text-lg">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-300 text-sm leading-relaxed pt-2">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Right Side Form */}
          <div>
            <div className="flex gap-2 p-1.5 rounded-full bg-[#141419] border border-[#252532] mb-6">
              <button
                type="button"
                onClick={() => setMode("creator")}
                className={`flex-1 py-3 px-4 rounded-full text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  mode === "creator"
                    ? "bg-[#b7ff33] text-[#0a0a0c] shadow-[0_0_20px_rgba(183,255,51,0.3)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Creator Application
              </button>
              <button
                type="button"
                onClick={() => setMode("ambassador")}
                className={`flex-1 py-3 px-4 rounded-full text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  mode === "ambassador"
                    ? "bg-[#b7ff33] text-[#0a0a0c] shadow-[0_0_20px_rgba(183,255,51,0.3)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Campus Ambassador
              </button>
            </div>

            {isSubmitted ? (
              <div className="sap-card border border-[#b7ff33]/40 p-8 md:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-[#b7ff33]/20 text-[#b7ff33] border border-[#b7ff33]/40 mx-auto shadow-[0_0_25px_rgba(183,255,51,0.3)]">
                  <CheckCircle2 size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-bold text-white font-display">Application Submitted!</h3>
                  <p className="text-sm md:text-base text-slate-300 max-w-md mx-auto leading-relaxed">
                    {mode === "creator"
                      ? "Thank you for applying to the Comridge Creator Program. Our network team has received your application and will contact you shortly."
                      : "Thank you for applying to become a Campus Ambassador. Our team will review your details and contact you shortly."}
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="sap-btn-dark text-xs px-6 py-3 font-semibold cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={
                  mode === "creator"
                    ? creatorForm.handleSubmit(onCreatorSubmit)
                    : ambassadorForm.handleSubmit(onAmbassadorSubmit)
                }
                className="sap-card border border-[#252532] p-6 md:p-10 shadow-2xl relative"
                noValidate
              >
                <div className="grid gap-5 md:grid-cols-2">
                  {mode === "creator" ? (
                    <>
                      <Field id="cr-name" label="Name" error={creatorForm.formState.errors.name?.message}>
                        <input id="cr-name" {...creatorForm.register("name")} className={inputClass} placeholder="Your name" />
                      </Field>
                      <Field id="cr-email" label="Email" error={creatorForm.formState.errors.email?.message}>
                        <input id="cr-email" {...creatorForm.register("email")} type="email" className={inputClass} placeholder="you@domain.com" />
                      </Field>
                      <Field id="cr-phone" label="Phone (optional)" error={creatorForm.formState.errors.phone?.message}>
                        <input id="cr-phone" {...creatorForm.register("phone")} className={inputClass} placeholder="+92 300 0000000" />
                      </Field>
                      <Field id="cr-niche" label="Niche" error={creatorForm.formState.errors.niche?.message}>
                        <input id="cr-niche" {...creatorForm.register("niche")} className={inputClass} placeholder="e.g. Fashion, Lifestyle, Tech" />
                      </Field>
                      <Field id="cr-followers" label="Follower Count" error={creatorForm.formState.errors.followers?.message}>
                        <input id="cr-followers" {...creatorForm.register("followers")} className={inputClass} placeholder="e.g. 15k on Instagram" />
                      </Field>
                      <Field id="cr-portfolio" label="Portfolio Link (optional)" error={creatorForm.formState.errors.portfolio?.message}>
                        <input id="cr-portfolio" {...creatorForm.register("portfolio")} className={inputClass} placeholder="Media kit or Drive link" />
                      </Field>
                      <div className="md:col-span-2">
                        <Field id="cr-socials" label="Social Profile URLs" error={creatorForm.formState.errors.socials?.message}>
                          <input id="cr-socials" {...creatorForm.register("socials")} className={inputClass} placeholder="Instagram, TikTok, YouTube — comma separated" />
                        </Field>
                      </div>
                      <div className="md:col-span-2">
                        <Field id="cr-pitch" label="Tell us about your work" error={creatorForm.formState.errors.pitch?.message}>
                          <textarea id="cr-pitch" {...creatorForm.register("pitch")} rows={5} className={inputClass} placeholder="What content do you make? What brands would you love to work with?" />
                        </Field>
                      </div>
                    </>
                  ) : (
                    <>
                      <Field id="amb-name" label="Name" error={ambassadorForm.formState.errors.name?.message}>
                        <input id="amb-name" {...ambassadorForm.register("name")} className={inputClass} placeholder="Your name" />
                      </Field>
                      <Field id="amb-email" label="Email" error={ambassadorForm.formState.errors.email?.message}>
                        <input id="amb-email" {...ambassadorForm.register("email")} type="email" className={inputClass} placeholder="you@university.edu" />
                      </Field>
                      <Field id="amb-phone" label="Phone (optional)" error={ambassadorForm.formState.errors.phone?.message}>
                        <input id="amb-phone" {...ambassadorForm.register("phone")} className={inputClass} placeholder="+92 300 0000000" />
                      </Field>
                      <Field id="amb-uni" label="University" error={ambassadorForm.formState.errors.university?.message}>
                        <input id="amb-uni" {...ambassadorForm.register("university")} className={inputClass} placeholder="University name" />
                      </Field>
                      <Field id="amb-prog" label="Academic Program" error={ambassadorForm.formState.errors.program?.message}>
                        <input id="amb-prog" {...ambassadorForm.register("program")} className={inputClass} placeholder="e.g. Computer Science, Business" />
                      </Field>
                      <Field id="amb-yr" label="Year of Study" error={ambassadorForm.formState.errors.year?.message}>
                        <input id="amb-yr" {...ambassadorForm.register("year")} className={inputClass} placeholder="e.g. 2nd year, Final year" />
                      </Field>
                      <div className="md:col-span-2">
                        <Field id="amb-soc" label="Social Profile URLs" error={ambassadorForm.formState.errors.socials?.message}>
                          <input id="amb-soc" {...ambassadorForm.register("socials")} className={inputClass} placeholder="Instagram, TikTok, YouTube — comma separated" />
                        </Field>
                      </div>
                      <div className="md:col-span-2">
                        <Field id="amb-pitch" label="Why do you want to be an ambassador?" error={ambassadorForm.formState.errors.pitch?.message}>
                          <textarea id="amb-pitch" {...ambassadorForm.register("pitch")} rows={5} className={inputClass} placeholder="Why do you want to represent Comridge on campus?" />
                        </Field>
                      </div>
                    </>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={mode === "creator" ? creatorForm.formState.isSubmitting : ambassadorForm.formState.isSubmitting}
                  className="sap-btn-lime mt-8 w-full text-sm py-4 font-bold cursor-pointer"
                >
                  <span>Submit Application</span>
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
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
