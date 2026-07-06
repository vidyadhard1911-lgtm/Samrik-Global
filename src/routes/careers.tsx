import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
    HiOutlineBriefcase,
    HiOutlineMapPin,
    HiOutlineClock,
    HiOutlineCheckCircle,
    HiOutlineArrowRight,
    HiOutlineUserGroup,
    HiOutlineAcademicCap,
    HiOutlineSparkles,
    HiOutlineGlobeAlt,
    HiOutlineHeart,
    HiOutlineCurrencyDollar,
} from "react-icons/hi2";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/ui/section-heading";
import { COMPANY } from "@/constants/company";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/careers")({
    head: () => ({
        meta: [
            { title: "Careers | Samkir Global Company" },
            {
                name: "description",
                content:
                    "Join the Samkir Global team — explore open positions across BPO, healthcare, finance and technology. Build your career with a global leader.",
            },
            { property: "og:title", content: "Careers at Samkir Global" },
            {
                property: "og:description",
                content:
                    "Explore career opportunities at Samkir Global — a global BPO leader with 12,000+ professionals across 25+ delivery centres.",
            },
            { property: "og:url", content: "/careers" },
        ],
        links: [{ rel: "canonical", href: "/careers" }],
    }),
    component: CareersPage,
});

const PERKS = [
    {
        icon: HiOutlineAcademicCap,
        title: "Learning & Development",
        text: "Structured learning paths, certifications and tuition reimbursement to fuel your growth.",
    },
    {
        icon: HiOutlineGlobeAlt,
        title: "Global Exposure",
        text: "Work with enterprise clients across 30+ industries and delivery centres worldwide.",
    },
    {
        icon: HiOutlineHeart,
        title: "Health & Wellbeing",
        text: "Comprehensive medical, dental and vision coverage plus employee assistance programs.",
    },
    {
        icon: HiOutlineCurrencyDollar,
        title: "Competitive Pay",
        text: "Market-leading salaries, performance bonuses and transparent promotion timelines.",
    },
    {
        icon: HiOutlineUserGroup,
        title: "Inclusive Culture",
        text: "A diverse, supportive community where every voice matters and ideas are celebrated.",
    },
    {
        icon: HiOutlineSparkles,
        title: "AI-Powered Work",
        text: "Be at the frontier — work alongside GenAI copilots and next-generation operations tools.",
    },
];

const OPEN_ROLES = [
    {
        id: 1,
        title: "Customer Support Associate",
        department: "Customer Experience",
        location: "Hyderabad, India",
        type: "Full-time",
    },
    {
        id: 2,
        title: "Healthcare RCM Specialist",
        department: "Healthcare BPO",
        location: "Hyderabad, India",
        type: "Full-time",
    },
    {
        id: 3,
        title: "Technical Support Engineer (L2)",
        department: "IT & Technical Support",
        location: "Remote / Hybrid",
        type: "Full-time",
    },
    {
        id: 4,
        title: "Data Entry & QA Analyst",
        department: "Back Office",
        location: "Hyderabad, India",
        type: "Full-time",
    },
    {
        id: 5,
        title: "Finance & Accounts Executive",
        department: "Finance & Accounting",
        location: "Hyderabad, India",
        type: "Full-time",
    },
    {
        id: 6,
        title: "HR Operations Specialist",
        department: "HR Outsourcing",
        location: "Remote",
        type: "Contract",
    },
];

const STEPS = [
    {
        step: "01",
        title: "Apply Online",
        text: "Fill in the form below with your details and the role you're interested in.",
    },
    {
        step: "02",
        title: "Initial Screening",
        text: "Our talent team reviews your application and reaches out within 3–5 business days.",
    },
    {
        step: "03",
        title: "Interview",
        text: "One or two rounds — role-specific assessment followed by a culture-fit conversation.",
    },
    {
        step: "04",
        title: "Offer & Onboard",
        text: "Receive your offer, complete onboarding and join the Samkir Global family.",
    },
];

type ApplicationValues = {
    name: string;
    email: string;
    phone: string;
    role: string;
    experience: string;
    coverNote: string;
};

function CareersPage() {
    const [submitted, setSubmitted] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ApplicationValues>();

    const onSubmit = async (data: ApplicationValues) => {

        console.info("Career application submitted", data);
        await new Promise((r) => setTimeout(r, 700));
        setSubmitted(true);
        reset();
    };

    const inputCls =
        "h-11 w-full rounded-md border border-border bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all";

    return (
        <SiteLayout>

            <section className="bg-gradient-to-b from-surface to-white">
                <div className="container-page py-16 md:py-24 grid gap-12 lg:grid-cols-2 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                            Careers
                        </span>
                        <h1 className="mt-4 text-4xl md:text-5xl font-bold text-ink leading-tight">
                            Grow your career with a{" "}
                            <span className="text-gradient-primary">global BPO leader.</span>
                        </h1>
                        <p className="mt-5 text-lg text-ink-muted leading-relaxed">
                            Join 12,000+ professionals delivering world-class operations across 30+
                            industries. We invest in people — your growth is our mission.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="#open-roles"
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-[var(--primary-hover)] transition-all"
                            >
                                View Open Roles
                                <HiOutlineArrowRight className="h-4 w-4" />
                            </a>
                            <a
                                href="#apply"
                                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-white px-6 text-sm font-semibold text-ink hover:bg-surface transition-colors"
                            >
                                Apply Now
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {[
                            { value: "12K+", label: "Team Members" },
                            { value: "25+", label: "Delivery Centres" },
                            { value: "30+", label: "Industries" },
                            { value: "98%", label: "Retention Rate" },
                        ].map((s) => (
                            <div
                                key={s.label}
                                className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm"
                            >
                                <div className="text-3xl font-bold text-gradient-primary">{s.value}</div>
                                <div className="mt-1 text-sm text-ink-muted font-medium">{s.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <section className="py-20 md:py-24 bg-surface">
                <div className="container-page">
                    <SectionHeading
                        eyebrow="Why Samkir Global"
                        title="More than a job — a place to thrive"
                        description="We believe great operations start with great people. Here's what we offer every member of our team."
                    />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-12">
                        {PERKS.map((perk, i) => (
                            <motion.div
                                key={perk.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.07 }}
                                className="rounded-xl bg-white p-6 border border-border hover:shadow-md transition-shadow"
                            >
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-primary">
                                    <perk.icon className="h-6 w-6" />
                                </div>
                                <h3 className="mt-4 font-bold text-ink">{perk.title}</h3>
                                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{perk.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="open-roles" className="py-20 md:py-24">
                <div className="container-page">
                    <SectionHeading
                        eyebrow="Open Positions"
                        title="Find your perfect role"
                        description="We're hiring across multiple departments. See what's open today."
                    />
                    <div className="mt-12 space-y-4">
                        {OPEN_ROLES.map((role, i) => (
                            <motion.div
                                key={role.id}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: i * 0.06 }}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-border bg-white p-5 hover:border-primary/40 hover:shadow-sm transition-all group"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                                        <HiOutlineBriefcase className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-ink group-hover:text-primary transition-colors">
                                            {role.title}
                                        </div>
                                        <div className="mt-1 text-sm text-ink-muted">{role.department}</div>
                                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                                            <span className="flex items-center gap-1">
                                                <HiOutlineMapPin className="h-3.5 w-3.5" />
                                                {role.location}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <HiOutlineClock className="h-3.5 w-3.5" />
                                                {role.type}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <a
                                    href="#apply"
                                    className="inline-flex h-9 flex-shrink-0 items-center justify-center gap-1.5 rounded-md border border-primary px-4 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                                >
                                    Apply
                                    <HiOutlineArrowRight className="h-3.5 w-3.5" />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                    <p className="mt-8 text-center text-sm text-ink-muted">
                        Don't see a role that fits?{" "}
                        <a href="#apply" className="font-semibold text-primary hover:underline">
                            Send us an open application
                        </a>{" "}
                        — we'd still love to hear from you.
                    </p>
                </div>
            </section>

            <section className="py-20 md:py-24 bg-surface">
                <div className="container-page">
                    <SectionHeading
                        eyebrow="Hiring Process"
                        title="Simple, transparent, fast"
                        description="We respect your time. Here's exactly what to expect once you apply."
                    />
                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {STEPS.map((s, i) => (
                            <motion.div
                                key={s.step}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                                className="relative rounded-xl bg-white border border-border p-6"
                            >
                                <div className="text-4xl font-bold text-primary/10">{s.step}</div>
                                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{s.text}</p>
                                {i < STEPS.length - 1 && (
                                    <HiOutlineArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-border z-10" />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="apply" className="py-20 md:py-24">
                <div className="container-page grid gap-10 lg:grid-cols-3">
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                        className="lg:col-span-1 space-y-6"
                    >
                        <div>
                            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                                Apply
                            </span>
                            <h2 className="mt-4 text-3xl font-bold text-ink leading-snug">
                                Ready to join us?
                            </h2>
                            <p className="mt-3 text-ink-muted leading-relaxed">
                                Fill in your details below and our talent team will be in touch within
                                3–5 business days.
                            </p>
                        </div>
                        <div className="rounded-xl border border-border bg-white p-5 space-y-4">
                            {[
                                {
                                    icon: HiOutlineMapPin,
                                    label: "Location",
                                    value: `${COMPANY.address.line1}, ${COMPANY.address.line2}`,
                                },
                                { icon: HiOutlineClock, label: "Response time", value: "3–5 business days" },
                            ].map((item) => (
                                <div key={item.label} className="flex items-start gap-3">
                                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                                        <item.icon className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                            {item.label}
                                        </div>
                                        <div className="mt-0.5 text-sm font-medium text-ink">{item.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-2 rounded-2xl border border-border bg-white p-6 md:p-10 shadow-sm"
                    >
                        {submitted ? (
                            <div className="text-center py-14">
                                <HiOutlineCheckCircle className="h-14 w-14 text-primary mx-auto" />
                                <h2 className="mt-4 text-2xl font-bold text-ink">Application received!</h2>
                                <p className="mt-2 text-ink-muted">
                                    Thank you for your interest. We'll review your profile and reach out
                                    within 3–5 business days.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-[var(--primary-hover)] transition-all"
                                >
                                    Submit another application
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                                <h2 className="text-2xl font-bold text-ink">Your Application</h2>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <AppField label="Full name" error={errors.name?.message}>
                                        <input
                                            className={cn(inputCls, errors.name && "border-destructive focus:ring-destructive/30")}
                                            placeholder="Jane Doe"
                                            {...register("name", {
                                                required: "Name is required",
                                                maxLength: { value: 100, message: "Max 100 characters" },
                                            })}
                                        />
                                    </AppField>

                                    <AppField label="Email address" error={errors.email?.message}>
                                        <input
                                            type="email"
                                            className={cn(inputCls, errors.email && "border-destructive focus:ring-destructive/30")}
                                            placeholder="jane@example.com"
                                            {...register("email", {
                                                required: "Email is required",
                                                pattern: {
                                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                    message: "Enter a valid email",
                                                },
                                            })}
                                        />
                                    </AppField>

                                    <AppField label="Phone number" error={errors.phone?.message}>
                                        <input
                                            type="tel"
                                            className={cn(inputCls, errors.phone && "border-destructive focus:ring-destructive/30")}
                                            placeholder="+91 98765 43210"
                                            {...register("phone", {
                                                required: "Phone is required",
                                                maxLength: { value: 20, message: "Max 20 characters" },
                                            })}
                                        />
                                    </AppField>

                                    <AppField label="Years of experience" error={errors.experience?.message}>
                                        <select
                                            className={cn(
                                                inputCls,
                                                "cursor-pointer",
                                                errors.experience && "border-destructive focus:ring-destructive/30",
                                            )}
                                            {...register("experience", { required: "Please select experience" })}
                                        >
                                            <option value="">Select experience</option>
                                            <option value="0-1">0 – 1 year (Fresher)</option>
                                            <option value="1-3">1 – 3 years</option>
                                            <option value="3-5">3 – 5 years</option>
                                            <option value="5-8">5 – 8 years</option>
                                            <option value="8+">8+ years</option>
                                        </select>
                                    </AppField>
                                </div>

                                <AppField label="Role you're applying for" error={errors.role?.message}>
                                    <select
                                        className={cn(
                                            inputCls,
                                            "cursor-pointer",
                                            errors.role && "border-destructive focus:ring-destructive/30",
                                        )}
                                        {...register("role", { required: "Please select a role" })}
                                    >
                                        <option value="">Select a role</option>
                                        {OPEN_ROLES.map((r) => (
                                            <option key={r.id} value={r.title}>
                                                {r.title} — {r.department}
                                            </option>
                                        ))}
                                        <option value="Open Application">Open Application (any role)</option>
                                    </select>
                                </AppField>

                                <AppField label="Cover note" error={errors.coverNote?.message}>
                                    <textarea
                                        rows={5}
                                        className={cn(
                                            "w-full rounded-md border border-border bg-white px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-y",
                                            errors.coverNote && "border-destructive focus:ring-destructive/30",
                                        )}
                                        placeholder="Tell us about yourself, your experience and why you'd like to join Samkir Global."
                                        {...register("coverNote", {
                                            required: "Cover note is required",
                                            minLength: { value: 20, message: "At least 20 characters" },
                                            maxLength: { value: 2000, message: "Max 2000 characters" },
                                        })}
                                    />
                                </AppField>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-[var(--primary-hover)] transition-all disabled:opacity-60"
                                >
                                    {isSubmitting ? "Submitting…" : "Submit Application"}
                                    {!isSubmitting && <HiOutlineArrowRight className="h-4 w-4" />}
                                </button>

                                <p className="text-xs text-ink-muted">
                                    By submitting this form you confirm your details are accurate. We'll only
                                    contact you about your application. See our{" "}
                                    <a href="#" className="underline hover:text-primary">
                                        Privacy Policy
                                    </a>
                                    .
                                </p>
                            </form>
                        )}
                    </motion.div>
                </div>
            </section>
        </SiteLayout>
    );
}


function AppField({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <label className="block">
            <span className="block text-sm font-medium text-ink mb-1.5">{label}</span>
            {children}
            {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
        </label>
    );
}
