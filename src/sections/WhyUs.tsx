"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { features } from "@/lib/content";

export function WhyUs() {
  return (
    <section id="why-us" className="section relative overflow-hidden bg-ink-900 text-white">
      <div className="absolute inset-0 bg-hero-radial opacity-60" />
      <div className="absolute inset-0 bg-grid-faint [background-size:46px_46px] opacity-10" />
      <div className="container relative">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title={<>Built to get you the <span className="text-gradient">best deal</span>, fast</>}
          subtitle="Independent, transparent and genuinely helpful — here's what sets Internet Services Pro apart."
        />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <RevealItem key={f.title}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:border-cyan-400/40 hover:bg-white/[0.08]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow transition-transform group-hover:scale-110">
                  <Icon name={f.icon} size={22} />
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{f.desc}</p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
