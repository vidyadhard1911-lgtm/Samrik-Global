import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/ui/section-heading";
import { INDUSTRIES } from "@/constants/site";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | Samrik Solutions" },
      { name: "description", content: "Specialized BPO solutions for healthcare, retail, banking, insurance, telecom, education, travel, logistics, ecommerce and manufacturing." },
      { property: "og:title", content: "Industries — Samrik Solutions" },
      { property: "og:description", content: "Domain-trained BPO teams across 10+ industries." },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-b from-surface to-white">
        <div className="container-page py-16 md:py-24 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Industries
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-ink">
            Domain expertise <span className="text-gradient-primary">across every sector we serve.</span>
          </h1>
          <p className="mt-5 text-lg text-ink-muted leading-relaxed">
            From regulated healthcare and financial services to high-velocity retail and ecommerce,
            our teams come pre-trained in the workflows that matter to your industry.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.07 }}
              className="group rounded-xl border border-border bg-white p-7 hover:border-primary/40 hover:shadow-[var(--shadow-elegant)] transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <ind.icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-ink">{ind.name}</h2>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{ind.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <div className="rounded-3xl bg-[#1D2226] p-10 md:p-14 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Don't see your industry?</h2>
            <p className="mt-3 text-white/70 max-w-xl mx-auto">
              We've stood up specialized operations across regulated and emerging industries.
              Tell us what you need.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-[var(--primary-hover)]"
              >
                Talk to an expert <HiOutlineArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
