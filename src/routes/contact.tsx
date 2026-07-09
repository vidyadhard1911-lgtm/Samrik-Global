import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlineCheckCircle,
} from "react-icons/hi2";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { COMPANY } from "@/constants/company";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Samrik Solutions — BPO & Outsourcing Partner" },
      { name: "description", content: "Get in touch with Samrik Solutions. Request a quote for BPO and outsourcing services in Hyderabad, India — we respond within 48 hours." },
      { property: "og:title", content: "Contact Samrik Solutions | Request a BPO Quote" },
      { property: "og:description", content: "Request a quote or talk to an outsourcing expert today. We respond within 48 business hours." },
      { property: "og:url", content: "https://samrik.co.in/contact" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact Samrik Solutions" },
      { name: "twitter:description", content: "Get in touch with our BPO experts. Request a tailored outsourcing proposal in 48 hours." },
    ],
    links: [{ rel: "canonical", href: "https://samrik.co.in/contact" }],
  }),
  component: ContactPage,
});

type FormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
};

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    // Wire to your Spring Boot backend, e.g.:
    // await axios.post(`${import.meta.env.VITE_API_URL}/api/contact`, data)
    console.info("Contact submission", data);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
    reset();
  };

  const inputCls =
    "h-11 w-full rounded-md border border-border bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all";

  const contactCards = [
    { icon: HiOutlinePhone, label: "Phone", value: COMPANY.phone, href: COMPANY.phoneHref },
    { icon: HiOutlineEnvelope, label: "Email", value: COMPANY.email, href: COMPANY.emailHref },
    { icon: HiOutlineMapPin, label: "Office", value: `${COMPANY.address.line1}, ${COMPANY.address.line2}` },
    { icon: HiOutlineClock, label: "Hours", value: COMPANY.hours },
  ];

  return (
    <SiteLayout>
      <section className="bg-gradient-to-b from-surface to-white">
        <div className="container-page py-16 md:py-20 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Contact
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-ink">
            Let's discuss your <span className="text-gradient-primary">outsourcing roadmap.</span>
          </h1>
          <p className="mt-5 text-lg text-ink-muted">
            Share a few details and we'll respond with a tailored proposal within 48 hours.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page grid gap-8 lg:grid-cols-3">
          {/* Contact cards */}
          <div className="lg:col-span-1 space-y-4">
            {contactCards.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="rounded-xl border border-border bg-white p-5 flex items-start gap-4"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{c.label}</div>
                  {c.href ? (
                    <a href={c.href} className="mt-0.5 text-ink font-medium hover:text-primary break-words">{c.value}</a>
                  ) : (
                    <div className="mt-0.5 text-ink font-medium">{c.value}</div>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="rounded-xl overflow-hidden border border-border bg-white">
              <div
                className="w-full h-[220px] bg-surface flex flex-col items-center justify-center gap-2 text-ink-muted select-none"
                aria-label="Samrik Solutions office location — Hyderabad, Telangana, India"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <p className="text-sm font-medium text-ink">Hyderabad, Telangana, India</p>
                <p className="text-xs text-ink-muted">📍 Our delivery centre location</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 rounded-2xl border border-border bg-white p-6 md:p-10 shadow-sm"
          >
            {submitted ? (
              <div className="text-center py-12">
                <HiOutlineCheckCircle className="h-14 w-14 text-primary mx-auto" />
                <h2 className="mt-4 text-2xl font-bold text-ink">Thank you!</h2>
                <p className="mt-2 text-ink-muted">Your message has been received. We'll respond within 48 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-[var(--primary-hover)]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <h2 className="text-2xl font-bold text-ink">Request a Quote</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" error={errors.name?.message}>
                    <input
                      className={cn(inputCls, errors.name && "border-destructive focus:ring-destructive/30")}
                      placeholder="Jane Doe"
                      {...register("name", { required: "Name is required", maxLength: { value: 100, message: "Max 100 characters" } })}
                    />
                  </Field>
                  <Field label="Work email" error={errors.email?.message}>
                    <input
                      type="email"
                      className={cn(inputCls, errors.email && "border-destructive focus:ring-destructive/30")}
                      placeholder="jane@company.com"
                      {...register("email", {
                        required: "Email is required",
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
                      })}
                    />
                  </Field>
                  <Field label="Phone" error={errors.phone?.message}>
                    <input
                      type="tel"
                      className={cn(inputCls, errors.phone && "border-destructive focus:ring-destructive/30")}
                      placeholder="+1 555 123 4567"
                      {...register("phone", { required: "Phone is required", maxLength: 20 })}
                    />
                  </Field>
                  <Field label="Company" error={errors.company?.message}>
                    <input
                      className={cn(inputCls, errors.company && "border-destructive focus:ring-destructive/30")}
                      placeholder="Company name"
                      {...register("company", { required: "Company is required", maxLength: 120 })}
                    />
                  </Field>
                </div>
                <Field label="Subject" error={errors.subject?.message}>
                  <input
                    className={cn(inputCls, errors.subject && "border-destructive focus:ring-destructive/30")}
                    placeholder="What are you looking to outsource?"
                    {...register("subject", { required: "Subject is required", maxLength: 200 })}
                  />
                </Field>
                <Field label="Message" error={errors.message?.message}>
                  <textarea
                    rows={5}
                    className={cn(
                      "w-full rounded-md border border-border bg-white px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-y",
                      errors.message && "border-destructive focus:ring-destructive/30",
                    )}
                    placeholder="Tell us about your operation, volumes, and timelines."
                    {...register("message", { required: "Message is required", minLength: { value: 10, message: "At least 10 characters" }, maxLength: 2000 })}
                  />
                </Field>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-[var(--primary-hover)] transition-all disabled:opacity-60"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
                <p className="text-xs text-ink-muted">
                  By submitting this form, you agree to our privacy policy. We respond within 48 business hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-ink mb-1.5">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
