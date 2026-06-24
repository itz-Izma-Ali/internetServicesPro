"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { plans } from "@/lib/content";

export function Packages() {
  const [annual, setAnnual] = useState(false);
  const factor = annual ? 0.85 : 1; // 15% off when billed annually

  return (
    <section id="packages" className="section relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-brand-gradient-soft" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Internet Packages"
          title={<>Pick the speed that <span className="text-gradient">fits your life</span></>}
          subtitle="Transparent monthly pricing, no hidden fees. Switch or cancel anytime on contract-free plans."
        />

        {/* billing toggle */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className={`text-sm font-semibold ${!annual ? "text-ink-900" : "text-ink-400"}`}>Monthly</span>
          <button
            role="switch"
            aria-checked={annual}
            onClick={() => setAnnual((v) => !v)}
            className={`relative h-7 w-14 rounded-full transition-colors ${annual ? "bg-brand-gradient" : "bg-ink-200"}`}
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow ${annual ? "right-1" : "left-1"}`}
            />
          </button>
          <span className={`text-sm font-semibold ${annual ? "text-ink-900" : "text-ink-400"}`}>
            Annual <span className="rounded-full bg-leaf-100 px-2 py-0.5 text-xs font-bold text-leaf-700">Save 15%</span>
          </span>
        </div>

        <RevealGroup className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p) => {
            const price = (parseFloat(p.price) * factor).toFixed(2);
            return (
              <RevealItem key={p.name} className="h-full">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`relative flex h-full flex-col rounded-3xl p-8 ${
                    p.popular
                      ? "bg-ink-900 text-white shadow-card-hover ring-2 ring-cyan-400"
                      : "card card-hover"
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-4 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-glow">
                      Most Popular
                    </span>
                  )}
                  <h3 className={`text-lg font-bold ${p.popular ? "text-white" : "text-ink-900"}`}>{p.name}</h3>
                  <p className={`text-sm ${p.popular ? "text-ink-300" : "text-ink-500"}`}>{p.best}</p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className={`text-5xl font-extrabold ${p.popular ? "text-white" : "text-ink-900"}`}>{p.speed}</span>
                    <span className={`text-sm font-semibold ${p.popular ? "text-cyan-300" : "text-brand-600"}`}>
                      {p.speedNote.includes("Gbps") ? "Gbps" : "Mbps"}
                    </span>
                  </div>

                  <div className={`mt-4 flex items-baseline gap-1 border-y py-4 ${p.popular ? "border-white/10" : "border-ink-100"}`}>
                    <span className={`text-3xl font-extrabold ${p.popular ? "text-white" : "text-ink-900"}`}>${price}</span>
                    <span className={p.popular ? "text-ink-300" : "text-ink-400"}>/mo</span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className={`flex items-start gap-2.5 text-sm ${p.popular ? "text-ink-100" : "text-ink-700"}`}>
                        <Icon name="check" className={`mt-0.5 shrink-0 ${p.popular ? "text-leaf-400" : "text-leaf-500"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    href="#contact"
                    variant={p.popular ? "white" : "primary"}
                    className="mt-7 w-full"
                  >
                    Get this plan <Icon name="arrow" className="transition-transform group-hover:translate-x-1" />
                  </Button>
                </motion.div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <p className="mt-8 text-center text-sm text-ink-400">
          Bundling Internet + TV + Phone? <a href="#contact" className="font-semibold text-brand-700 hover:underline">Ask about bundle discounts →</a>
        </p>
      </div>
    </section>
  );
}
