import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { HiOutlineCheckCircle } from "react-icons/hi2";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionHeading } from "@/components/ui/section-heading";
import aboutImg from "@/assets/about-team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Samrik Solutions — Global BPO Partner Since 2015" },
      { name: "description", content: "Learn about Samrik Solutions — our mission, vision, values and global footprint as an international BPO partner delivering CX, healthcare, finance and back-office outsourcing from Hyderabad." },
      { property: "og:title", content: "About Samrik Solutions | Global BPO Partner" },
      { property: "og:description", content: "Our story, mission and global footprint as an international BPO partner since 2015." },
      { property: "og:url", content: "https://samrik.co.in/about" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Samrik Solutions" },
      { name: "twitter:description", content: "From a 40-seat contact center in Hyderabad to 12,000+ professionals globally — learn our story." },
    ],
    links: [{ rel: "canonical", href: "https://samrik.co.in/about" }],
  }),
  component: AboutPage,
});

const VALUES = [
  { title: "Client Obsession", text: "Every metric, ritual and incentive is tied to our clients' outcomes." },
  { title: "Operational Excellence", text: "Disciplined operations powered by data, automation and continuous improvement." },
  { title: "Integrity", text: "Transparent reporting, ethical sourcing and uncompromising data security." },
  { title: "People First", text: "We invest in our agents — careers, wellbeing and continuous learning." },
];

const TIMELINE = [
  { year: "2015", title: "Founded in Hyderabad", text: "Started as a 40-seat contact center serving regional clients." },
  { year: "2018", title: "Healthcare BPO launch", text: "Built a dedicated US healthcare RCM practice." },
  { year: "2021", title: "Global expansion", text: "Opened delivery centers in the Philippines and LATAM." },
  { year: "2024", title: "AI-augmented operations", text: "Rolled out GenAI copilots and analytics across every line of business." },
  { year: "2026", title: "12,000+ professionals", text: "Serving enterprise clients across 30+ industries worldwide." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-b from-surface to-white">
        <div className="container-page py-16 md:py-24 grid gap-12 lg:grid-cols-2 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              About Samrik Solutions
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold text-ink leading-tight">
              We run the operations <span className="text-gradient-primary">global enterprises depend on.</span>
            </h1>
            <p className="mt-5 text-lg text-ink-muted leading-relaxed">
              From a 40-seat contact center in Hyderabad to a 12,000-person global delivery
              organization, our growth has been driven by one principle: be obsessed with
              client outcomes.
            </p>
          </motion.div>
          <motion.img
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            src={aboutImg}
            alt="Samrik Solutions leadership and operations team collaborating at the Hyderabad delivery centre"
            width={1400}
            height={1000}
            loading="eager"
            className="rounded-2xl shadow-xl ring-1 ring-black/5 object-cover aspect-[4/3]"
          />
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 md:py-24">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {[
            { label: "Mission", title: "Make world-class operations accessible to every enterprise.", text: "We combine talent, technology and global delivery to give our clients an unfair operational advantage." },
            { label: "Vision", title: "Be the most trusted BPO partner of the AI era.", text: "We're building the operating system for human + AI service operations — secure, measurable and scalable." },
          ].map((b, i) => (
            <motion.article
              key={b.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-white p-8"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-primary">{b.label}</div>
              <h2 className="mt-2 text-2xl font-bold text-ink">{b.title}</h2>
              <p className="mt-3 text-ink-muted leading-relaxed">{b.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-24 bg-surface">
        <div className="container-page">
          <SectionHeading eyebrow="Our Values" title="The principles behind every engagement" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-12">
            {VALUES.map((v, i) => (
              <motion.article
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-xl bg-white p-6 border border-border"
              >
                <HiOutlineCheckCircle className="h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{v.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Our Journey" title="Milestones that shaped Samrik Solutions" />
          <div className="relative mt-14 max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" aria-hidden />
            <ul className="space-y-10">
              {TIMELINE.map((t, i) => (
                <motion.li
                  key={t.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className={`relative grid md:grid-cols-2 gap-4 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}
                >
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-accent" />
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-10" : "md:pl-10"}`}>
                    <time className="text-primary font-bold" dateTime={t.year}>{t.year}</time>
                    <h3 className="text-lg font-bold text-ink">{t.title}</h3>
                    <p className="text-sm text-ink-muted mt-1">{t.text}</p>
                  </div>
                  <div />
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
