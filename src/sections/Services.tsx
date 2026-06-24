"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/lib/content";

const accentClasses: Record<string, { ring: string; chip: string; price: string }> = {
  brand: { ring: "group-hover:border-brand-300", chip: "bg-brand-50 text-brand-700", price: "text-brand-700" },
  cyan: { ring: "group-hover:border-cyan-300", chip: "bg-cyan-50 text-cyan-700", price: "text-cyan-700" },
  leaf: { ring: "group-hover:border-leaf-300", chip: "bg-leaf-50 text-leaf-700", price: "text-leaf-700" },
};

export function Services() {
  return (
    <section id="services" className="section relative bg-ink-50">
      <div className="container">
        <SectionHeading
          eyebrow="Our Services"
          title={<>Everything to keep your home <span className="text-gradient">connected</span></>}
          subtitle="Internet, TV and Home Phone from the nation's leading providers — bundle them together and save even more."
        />

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s) => {
            const a = accentClasses[s.accent] ?? accentClasses.brand;
            return (
              <RevealItem key={s.id}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`card card-hover group h-full p-7 ${a.ring}`}
                >
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${a.chip} transition-transform group-hover:scale-110`}>
                    <Icon name={s.icon} size={26} />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-ink-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{s.blurb}</p>

                  <ul className="mt-5 space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-ink-700">
                        <Icon name="check" className="text-leaf-500" /> {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-end justify-between border-t border-ink-100 pt-5">
                    <p className="text-sm text-ink-500">
                      Starting at{" "}
                      <span className={`text-2xl font-extrabold ${a.price}`}>${s.price}</span>
                      <span className="text-ink-400">/mo</span>
                    </p>
                    <a href="#packages" className="flex items-center gap-1 text-sm font-semibold text-brand-700 transition-transform group-hover:translate-x-1">
                      Plans <Icon name="arrow" />
                    </a>
                  </div>
                </motion.div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
