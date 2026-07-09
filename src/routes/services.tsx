import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { HiOutlineCheckCircle, HiOutlineArrowRight } from "react-icons/hi2";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/ui/section-heading";
import { SERVICES } from "@/constants/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "BPO Services | Samrik Solutions — Customer Support, Healthcare, Finance & More" },
      { name: "description", content: "Explore Samrik Solutions' full BPO portfolio — customer support, healthcare RCM, finance & accounting, IT helpdesk, data entry and back-office outsourcing for global enterprises." },
      { property: "og:title", content: "BPO Services — Samrik Solutions" },
      { property: "og:description", content: "End-to-end BPO services across customer experience, healthcare, finance and back office — one accountable partner." },
      { property: "og:url", content: "https://samrik.co.in/services" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "BPO Services — Samrik Solutions" },
      { name: "twitter:description", content: "One partner. Every BPO capability. Customer support, healthcare, finance, IT helpdesk and more." },
    ],
    links: [{ rel: "canonical", href: "https://samrik.co.in/services" }],
  }),
  component: ServicesPage,
});

const BENEFITS = [
  "Dedicated, domain-trained teams",
  "24/7 multilingual coverage",
  "Transparent SLAs and analytics",
  "Onshore, nearshore and offshore options",
];

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-b from-surface to-white">
        <div className="container-page py-16 md:py-24 text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Services
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold text-ink">
              One partner. <span className="text-gradient-primary">Every BPO capability.</span>
            </h1>
            <p className="mt-5 text-lg text-ink-muted leading-relaxed">
              From contact center to healthcare revenue cycle and finance operations —
              we deliver outcomes across the full outsourcing portfolio.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              className="group rounded-xl border border-border bg-white p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)] hover:border-primary/30 transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[#0a4ea0] text-white">
                <s.icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-ink">{s.title}</h2>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{s.description}</p>
              <ul className="mt-4 space-y-1.5">
                {BENEFITS.slice(0, 2).map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs text-ink-muted">
                    <HiOutlineCheckCircle className="h-3.5 w-3.5 text-primary" /> {b}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Outsource to Samrik Solutions"
            title="The operational advantages our clients gain"
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 max-w-3xl mx-auto">
            {[...BENEFITS, "AI + RPA accelerators included", "Rapid 4–8 week ramp model", "ISO 27001 / SOC 2 aligned security", "Outcome-based commercial models"].map((b) => (
              <div key={b} className="flex items-center gap-3 rounded-lg bg-white border border-border px-4 py-3">
                <HiOutlineCheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-sm text-ink">{b}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/contact"
              aria-label="Discuss your BPO outsourcing requirement with Samrik Solutions"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-7 text-sm font-semibold text-primary-foreground hover:bg-[var(--primary-hover)]"
            >
              Discuss your requirement <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
