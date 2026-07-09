import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  HiOutlineBriefcase,
  HiOutlineMapPin,
  HiOutlineClock,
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

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at Samrik Solutions | BPO Jobs in Hyderabad & Remote" },
      {
        name: "description",
        content:
          "Join Samrik Solutions — explore open BPO jobs in customer support, healthcare, finance and IT. Build your career with a global outsourcing leader in Hyderabad, India.",
      },
      { property: "og:title", content: "Careers at Samrik Solutions | BPO Jobs" },
      {
        property: "og:description",
        content:
          "Explore career opportunities at Samrik Solutions — a global BPO leader with 12,000+ professionals across 25+ delivery centres. Apply now!",
      },
      { property: "og:url", content: "https://samrik.co.in/careers" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Careers at Samrik Solutions" },
      { name: "twitter:description", content: "BPO jobs in Hyderabad & Remote — customer support, healthcare, finance, IT and more. Apply today!" },
    ],
    links: [{ rel: "canonical", href: "https://samrik.co.in/careers" }],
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
    text: "Click 'Apply' on any role. You'll be taken to our application form in a new tab.",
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
    text: "Receive your offer, complete onboarding and join the Samrik Solutions family.",
  },
];

const APPLY_URL = "https://forms-samrik.vercel.app/";

function CareersPage() {
  return (
    <SiteLayout>
      <section className="bg-white border-b border-slate-100">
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
            <p className="mt-5 text-lg text-slate-500 leading-relaxed">
              Join 12,000+ professionals delivering world-class operations across 30+
              industries. We invest in people — your growth is our mission.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#open-roles"
                aria-label="View open job positions at Samrik Solutions"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-[var(--primary-hover)] transition-all duration-300"
              >
                View Open Roles
                <HiOutlineArrowRight className="h-4 w-4" />
              </a>
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apply now for a job at Samrik Solutions — opens application form"
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-white px-6 text-sm font-semibold text-ink hover:bg-surface hover:border-primary/30 transition-all duration-200"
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
                className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer p-6 text-center"
              >
                <div className="text-3xl font-bold text-gradient-primary">{s.value}</div>
                <div className="mt-1 text-sm text-ink-muted font-medium">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Samrik Solutions"
            title="More than a job — a place to thrive"
            description="We believe great operations start with great people. Here's what we offer every member of our team."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {PERKS.map((perk, i) => (
              <motion.article
                key={perk.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group bg-white rounded-xl border border-border shadow-sm hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1.5 hover:border-primary/30 transition-all duration-300 cursor-pointer p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors" aria-hidden="true">
                  <perk.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-bold text-ink">{perk.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{perk.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="open-roles" className="py-20 md:py-24 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Open Positions"
            title="Find your perfect role"
            description="We're hiring across multiple departments. See what's open today."
          />
          <div className="mt-12 space-y-4">
            {OPEN_ROLES.map((role, i) => (
              <motion.article
                key={role.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="bg-white rounded-xl border border-border shadow-sm hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1.5 hover:border-primary/30 transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5"
                aria-label={`${role.title} — ${role.department}, ${role.location}`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent text-primary" aria-hidden="true">
                    <HiOutlineBriefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">{role.title}</h3>
                    <p className="mt-1 text-sm text-ink-muted">{role.department}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-ink-muted/70">
                      <span className="flex items-center gap-1">
                        <HiOutlineMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <HiOutlineClock className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.type}
                      </span>
                    </div>
                  </div>
                </div>
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-[var(--primary-hover)] font-medium flex items-center gap-1 transition-colors duration-300 flex-shrink-0 text-sm"
                  aria-label={`Apply for ${role.title} position`}
                >
                  Apply
                  <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-ink-muted">
            Don't see a role that fits?{" "}
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send Samrik Solutions an open job application — opens application form"
              className="font-semibold text-primary hover:text-[var(--primary-hover)] transition-colors duration-300"
            >
              Send us an open application
            </a>{" "}
            — we'd still love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Hiring Process"
            title="Simple, transparent, fast"
            description="We respect your time. Here's exactly what to expect once you apply."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <motion.article
                key={s.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-xl border border-border shadow-sm hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1.5 hover:border-primary/30 transition-all duration-300 cursor-pointer relative p-7"
              >
                <div className="text-4xl font-bold text-accent tracking-tight" aria-hidden="true">{s.step}</div>
                <h3 className="mt-3 font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{s.text}</p>
                {i < STEPS.length - 1 && (
                  <HiOutlineArrowRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-border z-10" aria-hidden="true" />
                )}
              </motion.article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-slate-500 mb-4 text-base">
              Ready to take the next step in your career?
            </p>
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Apply now and start your career at Samrik Solutions — opens application form"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-[var(--primary-hover)] hover:shadow-lg transition-all duration-300"
            >
              Apply Now
              <HiOutlineArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
