import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Sparkles, DollarSign, Users, TrendingUp, ArrowUpRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import glowImg from "@/assets/glow.jpg";

export const Route = createFileRoute("/creator-program")({
  head: () => ({
    meta: [
      { title: "Creator Program — The Comridge" },
      { name: "description", content: "Partner with The Comridge Creator Program. Get paid to build with brands you love — briefs, payouts, growth support." },
      { property: "og:title", content: "Creator Program — The Comridge" },
      { property: "og:url", content: "/creator-program" },
    ],
    links: [{ rel: "canonical", href: "/creator-program" }],
  }),
  component: CreatorPage,
});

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

const benefits = [
  { icon: DollarSign, t: "Paid collaborations", d: "Sponsored briefs, performance bonuses and long-term partnerships with vetted brands." },
  { icon: Sparkles, t: "Creative freedom", d: "Briefs, not scripts. We hire you for your voice — then get out of the way." },
  { icon: TrendingUp, t: "Growth support", d: "Content coaching, analytics reviews and access to production resources." },
  { icon: Users, t: "Community", d: "Join a private network of Pakistan's most exciting creators." },
];

const eligibility = [
  "Active on at least one platform: Instagram, TikTok, YouTube or Facebook",
  "Consistent content output over the last 90 days",
  "A clear niche — fashion, lifestyle, tech, beauty, food, fitness or culture",
  "Real engagement (comments and DMs), not just follower counts",
];

const steps = [
  ["01", "Apply", "Submit the form with your socials and a short pitch."],
  ["02", "Review", "Our team reviews within 5 business days and books an intro call."],
  ["03", "Match", "We match you with brand briefs that fit your voice and audience."],
  ["04", "Create", "Produce content on your terms — we handle deliverables and payment."],
];

const faqs = [
  ["Is there a minimum follower count?", "No hard minimum. Strong engagement, niche clarity and content quality matter more."],
  ["How and when are creators paid?", "Payment is per brief on delivery approval. Bank transfer for domestic, Wise or PayPal for international."],
  ["Do I need to be exclusive?", "No. You keep working with anyone you like. We only ask for exclusivity on specific paid campaigns."],
  ["Which cities do you work with?", "Everywhere in Pakistan. Some briefs require on-location shoots in Islamabad, Lahore or Karachi."],
  ["Can brands be Pakistan-based only?", "Most are — but we run global campaigns for select clients too."],
];

function CreatorPage() {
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
      <section className="relative overflow-hidden pt-24 pb-24 md:pt-40 md:pb-32">
        <img src={glowImg} alt="" width={1400} height={1000} className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow">The Comridge Creator Program</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-5xl text-balance text-6xl md:text-8xl leading-[0.98]">
              Get paid to make things <em className="italic-serif text-ember-glow">people love.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
              Join a curated network of creators partnering with Pakistan's most exciting emerging
              brands — paid briefs, real creative freedom and long-term collaborations.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a href="#apply" className="mt-10 inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-sm font-medium text-primary-foreground hover:bg-ember-glow transition">
              Apply now <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-editorial py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <Reveal>
            <p className="eyebrow">Benefits</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05]">What you get.</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.t} delay={i * 0.05}>
                <div className="group h-full rounded-2xl border border-border p-6 md:p-8 hover:border-ember hover:bg-card transition">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ember/10 text-ember group-hover:bg-ember group-hover:text-primary-foreground transition">
                    <b.icon size={18} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl">{b.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + Process */}
      <section className="border-y border-border bg-card py-24 md:py-32">
        <div className="container-editorial grid gap-16 md:grid-cols-2 md:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow">Eligibility</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05]">Who we look for.</h2>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {eligibility.map((e, i) => (
                <Reveal key={e} delay={i * 0.05}>
                  <li className="flex gap-4 border-b border-border pb-4">
                    <span className="font-mono text-xs text-ember">0{i + 1}</span>
                    <span className="text-lg">{e}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Reveal>
              <p className="eyebrow">Collaboration process</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05]">How it works.</h2>
            </Reveal>
            <div className="mt-8 space-y-4">
              {steps.map(([n, t, d], i) => (
                <Reveal key={n} delay={i * 0.05}>
                  <div className="flex gap-6 rounded-2xl border border-border p-6 hover:border-ember transition">
                    <span className="font-display text-4xl text-ember">{n}</span>
                    <div>
                      <h3 className="font-display text-xl">{t}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-editorial py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
          <Reveal>
            <p className="eyebrow">FAQs</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05]">Answered.</h2>
          </Reveal>
          <div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map(([q, a], i) => (
                <AccordionItem key={q} value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="text-left text-lg font-display hover:text-ember-glow hover:no-underline">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="border-t border-border bg-card py-24 md:py-32">
        <div className="container-editorial">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="eyebrow text-center">Application</p>
              <h2 className="mt-4 text-center font-display text-5xl md:text-6xl leading-[1.05]">
                Join the program.
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-center text-muted-foreground">
                Tell us about you and your work. We review every application personally.
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-12 rounded-3xl border border-border bg-background p-6 md:p-10"
                noValidate
              >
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

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-7 py-4 text-sm font-medium text-primary-foreground hover:bg-ember-glow transition disabled:opacity-60"
                >
                  {isSubmitting ? "Sending…" : "Submit application"}
                  <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </form>
            </Reveal>
          </div>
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
