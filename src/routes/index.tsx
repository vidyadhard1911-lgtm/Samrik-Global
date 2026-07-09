import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineSparkles,
  HiOutlineGlobeAlt,
  HiOutlineShieldCheck,
  HiOutlineBolt,
} from "react-icons/hi2";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/ui/section-heading";
import { SERVICES, INDUSTRIES, STATS } from "@/constants/site";
import { COMPANY } from "@/constants/company";
import heroImg from "@/assets/hero-bpo.jpg";
import globalImg from "@/assets/global-network.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${COMPANY.name} | Global BPO & Outsourcing Services from Hyderabad, India` },
      { name: "description", content: COMPANY.description },
      { property: "og:title", content: `${COMPANY.name} | Global BPO & Outsourcing Solutions` },
      { property: "og:description", content: COMPANY.description },
      { property: "og:url", content: "https://samrik.co.in/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${COMPANY.name} | Global BPO Solutions` },
      { name: "twitter:description", content: COMPANY.description },
    ],
    links: [{ rel: "canonical", href: "https://samrik.co.in/" }],
  }),
  component: HomePage,
});

const WHY = [
  { icon: HiOutlineGlobeAlt, title: "Global Delivery", text: "25+ delivery centers spanning India, the Philippines, LATAM and EMEA." },
  { icon: HiOutlineShieldCheck, title: "Enterprise Security", text: "ISO 27001 & SOC 2 aligned controls with HIPAA and PCI-DSS readiness." },
  { icon: HiOutlineBolt, title: "AI-Augmented Ops", text: "GenAI copilots, RPA and analytics built into every engagement." },
  { icon: HiOutlineSparkles, title: "Outcomes, Not Hours", text: "Transparent SLAs, CSAT and unit-economics-driven pricing." },
];

const PROCESS = [
  { step: "01", title: "Discover", text: "We map your customer journey, SLAs and unit economics to identify quick wins." },
  { step: "02", title: "Design", text: "A solution blueprint covering people, technology, locations and governance." },
  { step: "03", title: "Deploy", text: "We hire, train and stand up your operation with a clear ramp plan." },
  { step: "04", title: "Optimize", text: "Continuous improvement powered by analytics, automation and AI." },
];

const TESTIMONIALS = [
  { quote: "Samrik Solutions scaled our patient support operation from 30 to 220 agents in 90 days without missing a single SLA.", author: "VP of Operations", company: "US Healthcare Network" },
  { quote: "Their finance & accounting team feels like an extension of ours. CSAT is the highest we've ever measured.", author: "CFO", company: "European Retail Group" },
  { quote: "AI-driven QA and real-time analytics changed how we run our contact center. A truly modern BPO partner.", author: "Director of CX", company: "Global SaaS Company" },
];

const PARTNERS = ["Acme Corp", "Northwind", "Globex", "Initech", "Umbrella", "Stark Industries", "Wayne Enterprises", "Hooli"];

function HomePage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface to-white">
        <div className="container-page grid gap-12 lg:grid-cols-2 items-center py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <HiOutlineSparkles className="h-3.5 w-3.5" />
              Trusted by global enterprises
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-ink leading-[1.05]">
              Global outsourcing,{" "}
              <span className="text-gradient-primary">engineered for scale.</span>
            </h1>
            <p className="text-lg text-ink-muted max-w-xl leading-relaxed">
              {COMPANY.shortName} runs mission-critical customer experience, healthcare,
              finance and back-office operations for ambitious enterprises across 30+ industries.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                aria-label="Request a BPO outsourcing quote from Samrik Solutions"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] hover:bg-[var(--primary-hover)] transition-all"
              >
                Request a Quote
                <HiOutlineArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                aria-label="Explore all BPO services offered by Samrik Solutions"
                className="inline-flex h-12 items-center rounded-md border border-border bg-white px-6 text-sm font-semibold text-ink hover:bg-surface transition-colors"
              >
                Explore Services
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-y-2 pt-4 max-w-md">
              {["24/7 Multilingual", "ISO 27001 Aligned", "HIPAA Compliant", "AI + RPA Native"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm text-ink-muted">
                  <HiOutlineCheckCircle className="h-4 w-4 text-primary" />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-2xl" aria-hidden />
            <img
              src={heroImg}
              alt="Samrik Solutions contact center team supporting enterprise clients"
              width={1600}
              height={1100}
              className="relative rounded-2xl shadow-2xl ring-1 ring-black/5 object-cover w-full aspect-[4/3]"
            />
            <aside className="absolute -bottom-6 -left-6 hidden md:block bg-white rounded-xl shadow-xl p-4 ring-1 ring-black/5" aria-label="Customer satisfaction score: 96.4%, above industry average">
              <div className="text-xs text-ink-muted uppercase tracking-wider">CSAT</div>
              <div className="text-2xl font-bold text-ink">96.4%</div>
              <div className="text-xs text-primary font-semibold">↑ vs industry avg</div>
            </aside>
          </motion.div>
        </div>
      </section>

      <section aria-label="Key performance metrics" className="border-y border-border bg-white">
        <dl className="container-page py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center"
            >
              <dd className="text-3xl md:text-4xl font-bold text-gradient-primary">{s.value}</dd>
              <dt className="text-sm text-ink-muted mt-1">{s.label}</dt>
            </motion.div>
          ))}
        </dl>
      </section>

      {/* Why */}
      <section aria-labelledby="why-heading" className="py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            id="why-heading"
            eyebrow="Why Samrik Solutions"
            title="A modern BPO partner, built for outcomes"
            description="We combine deep operational expertise with AI, automation and global delivery to move the metrics that matter."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-12">
            {WHY.map((w, i) => (
              <motion.article
                key={w.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="group relative rounded-xl border border-border bg-white p-6 hover:border-primary/40 hover:shadow-[var(--shadow-elegant)] transition-all"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors" aria-hidden="true">
                  <w.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{w.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{w.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-heading" className="py-20 md:py-28 bg-surface">
        <div className="container-page">
          <SectionHeading
            id="services-heading"
            eyebrow="Our Services"
            title="End-to-end outsourcing capabilities"
            description="From contact center to healthcare RCM and finance operations — one accountable partner."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {SERVICES.slice(0, 9).map((s, i) => (
              <motion.article
                key={s.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="group relative rounded-xl bg-white p-6 border border-border hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[#0a4ea0] text-white" aria-hidden="true">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{s.description}</p>
                <Link
                  to="/services"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`Learn more about our ${s.title} services — view full details on our Services page`}
                >
                  Learn more <HiOutlineArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-[var(--primary-hover)]"
            >
              View all services <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-heading" className="py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            id="industries-heading"
            eyebrow="Industries"
            title="Specialized expertise across 10+ industries"
            description="Domain-trained agents, supervisors and analysts who understand your business from day one."
          />
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-12">
            {INDUSTRIES.map((ind, i) => (
              <motion.article
                key={ind.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (i % 5) * 0.05 }}
                className="flex flex-col items-center text-center rounded-xl border border-border bg-white p-5 hover:border-primary hover:bg-accent/40 transition-all"
                aria-label={`${ind.name} BPO services`}
              >
                <ind.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-semibold text-ink">{ind.name}</h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="py-20 md:py-28 bg-[#1D2226] text-white relative overflow-hidden">
        <img
          src={globalImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1600}
          height={900}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="container-page relative">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              Our Process
            </span>
            <h2 id="process-heading" className="text-3xl md:text-4xl font-bold">From discovery to optimization in weeks, not quarters</h2>
            <p className="text-white/70 text-lg">A proven four-step engagement model that de-risks every transition.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-12">
            {PROCESS.map((p, i) => (
              <motion.article
                key={p.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 hover:bg-white/10 transition-colors"
              >
                <div className="text-primary text-3xl font-bold" aria-hidden="true">{p.step}</div>
                <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">{p.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Client Stories"
            title="Outcomes our clients talk about"
          />
          <div className="grid gap-5 md:grid-cols-3 mt-12">
            {TESTIMONIALS.map((t, i) => (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-xl bg-white border border-border p-7 flex flex-col"
              >
                <div className="text-primary text-4xl leading-none font-serif">"</div>
                <blockquote className="mt-2 text-ink leading-relaxed flex-1">{t.quote}</blockquote>
                <figcaption className="mt-5 pt-5 border-t border-border">
                  <div className="font-semibold text-ink text-sm">{t.author}</div>
                  <div className="text-xs text-ink-muted">{t.company}</div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section aria-label="Trusted enterprise clients and partners" className="py-16 border-y border-border bg-white">
        <div className="container-page">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted mb-8">
            Trusted by leading enterprises worldwide
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 items-center" role="list">
            {PARTNERS.map((p) => (
              <li
                key={p}
                className="text-center text-ink-muted/60 font-bold text-lg hover:text-primary transition-colors"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-[#0a4ea0] p-10 md:p-16 text-white">
            <div className="absolute inset-0 opacity-20" aria-hidden>
              <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            </div>
            <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold">Ready to outsource with confidence?</h2>
                <p className="mt-3 text-white/80 text-lg max-w-xl">
                  Tell us about your operation. We'll respond with a tailored proposal in 48 hours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  aria-label="Request a tailored BPO outsourcing proposal from Samrik Solutions"
                  className="inline-flex h-12 items-center rounded-md bg-white px-6 text-sm font-semibold text-primary hover:bg-white/90"
                >
                  Request a Quote
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  aria-label={`Call Samrik Solutions at ${COMPANY.phone}`}
                  className="inline-flex h-12 items-center rounded-md border border-white/30 px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
