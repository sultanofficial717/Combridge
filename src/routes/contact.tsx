import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Music2, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Comridge" },
      { name: "description", content: "Book a consultation with The Comridge — Islamabad, Pakistan. Let's build something great." },
      { property: "og:title", content: "Contact — The Comridge" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  subject: z.string().trim().min(2, "Add a short subject").max(160),
  message: z.string().trim().min(10, "Tell us a little more").max(2000),
});
type FormValues = z.infer<typeof schema>;

function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    console.log("contact submission", values);
    toast.success("Message sent. We'll be in touch within one business day.");
    reset();
  };

  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-40">
        <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[600px] rounded-full bg-ember/20 blur-[130px]" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-5xl text-balance text-6xl md:text-8xl leading-[0.98]">
              Let's build something <em className="italic-serif text-ember-glow">great.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Book a consultation, request a quote or just say hello. We reply within one business day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-editorial pb-28 md:pb-40">
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
          {/* Details */}
          <Reveal>
            <div className="space-y-8">
              <div>
                <p className="eyebrow">Head office</p>
                <div className="mt-4 flex items-start gap-3">
                  <MapPin size={18} className="mt-1 text-ember shrink-0" />
                  <p className="text-lg">Islamabad, Pakistan</p>
                </div>
              </div>
              <div>
                <p className="eyebrow">Email</p>
                <a href="mailto:info@thecomridge.com" className="mt-4 flex items-start gap-3 hover:text-ember-glow transition">
                  <Mail size={18} className="mt-1 text-ember shrink-0" />
                  <span className="text-lg">info@thecomridge.com</span>
                </a>
              </div>
              <div>
                <p className="eyebrow">Phone</p>
                <div className="mt-4 space-y-2">
                  <a href="tel:+923312125602" className="flex items-start gap-3 hover:text-ember-glow transition">
                    <Phone size={18} className="mt-1 text-ember shrink-0" />
                    <span className="text-lg">+92 331 2125602</span>
                  </a>
                  <a href="tel:+923008905720" className="flex items-start gap-3 hover:text-ember-glow transition">
                    <Phone size={18} className="mt-1 text-ember shrink-0" />
                    <span className="text-lg">+92 300 8905720</span>
                  </a>
                </div>
              </div>
              <div>
                <p className="eyebrow">Social</p>
                <div className="mt-4 flex gap-2">
                  {[Instagram, Facebook, Music2, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="grid h-11 w-11 place-items-center rounded-full border border-border hover:bg-ember hover:text-primary-foreground hover:border-transparent transition">
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="Islamabad map"
                  src="https://www.google.com/maps?q=Islamabad,%20Pakistan&output=embed"
                  className="h-64 w-full grayscale contrast-125 opacity-80"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.05}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-3xl border border-border bg-card p-6 md:p-10"
              noValidate
            >
              <div className="grid gap-5 md:grid-cols-2">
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

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-7 py-4 text-sm font-medium text-primary-foreground hover:bg-ember-glow transition disabled:opacity-60 md:w-auto"
              >
                {isSubmitting ? "Sending…" : "Send message"}
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <p className="mt-4 text-xs text-muted-foreground">
                By sending, you agree to be contacted about your inquiry. We don't share your info.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm placeholder:text-muted-foreground/60 outline-none focus:border-ember focus:bg-background transition";

function Field({
  label, error, children,
}: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
