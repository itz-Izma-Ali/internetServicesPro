"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { faqs, company } from "@/lib/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-white">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title={<>Questions? <span className="text-gradient">We've got answers</span></>}
            subtitle="Everything you need to know about comparing, switching and activating your service."
          />
          <div className="mt-8 rounded-2xl border border-ink-100 bg-ink-50 p-6">
            <p className="font-bold text-ink-900">Still need help?</p>
            <p className="mt-1 text-sm text-ink-500">Our specialists are a phone call away.</p>
            <Button href={company.phoneHref} variant="ghost" className="mt-4">
              <Icon name="phone" /> {company.phone}
            </Button>
          </div>
        </div>

        <Reveal direction="left" className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen ? "border-brand-300 bg-brand-50/50" : "border-ink-100 bg-white"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-ink-900">{f.q}</span>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-all ${
                      isOpen ? "rotate-180 bg-brand-gradient text-white" : "bg-ink-100 text-ink-600"
                    }`}
                  >
                    <Icon name="chevron" size={16} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink-600">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
